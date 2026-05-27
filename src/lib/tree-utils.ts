
import { Tables } from "@/integrations/supabase/types";

export type Person = Tables<"people">;
export type Relationship = Tables<"relationships">;

export interface TreeNode extends Person {
    x: number;
    y: number;
    gen: number;
}

export interface TreeEdge {
    fromId: string;
    toId: string;
    type: "parent" | "spouse";
}

/**
 * Basic tree layout algorithm:
 * 1. Assign generations (Gen 0 = oldest).
 * 2. Position nodes horizontally within each generation.
 */
export const calculateTreeLayout = (
    people: Person[],
    relationships: Relationship[]
): { nodes: TreeNode[]; edges: TreeEdge[] } => {
    if (people.length === 0) return { nodes: [], edges: [] };

    const nodes: TreeNode[] = people.map((p) => ({
        ...p,
        x: 0,
        y: 0,
        gen: 0,
    }));

    const edges: TreeEdge[] = relationships.map((r) => ({
        fromId: r.person_1_id,
        toId: r.person_2_id,
        type: r.type,
    }));

    // Assign generations
    // Simple heuristic: nodes with no parents are Gen 0.
    const hasParent = new Set(edges.filter((e) => e.type === "parent").map((e) => e.toId));

    const assignGen = (nodeId: string, gen: number, visited: Set<string>) => {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);

        const node = nodes.find((n) => n.id === nodeId);
        if (node) {
            node.gen = Math.max(node.gen, gen);
            const children = edges.filter((e) => e.fromId === nodeId && e.type === "parent");
            children.forEach((c) => assignGen(c.toId, gen + 1, visited));
        }
    };

    const roots = nodes.filter((n) => !hasParent.has(n.id));
    roots.forEach((root) => assignGen(root.id, 0, new Set()));

    // Position nodes
    const genGroups: Record<number, TreeNode[]> = {};
    nodes.forEach((n) => {
        if (!genGroups[n.gen]) genGroups[n.gen] = [];
        genGroups[n.gen].push(n);
    });

    Object.entries(genGroups).forEach(([gen, group]) => {
        const g = parseInt(gen);
        const spacing = 100 / (group.length + 1);
        group.forEach((node, i) => {
            node.x = spacing * (i + 1);
            node.y = 10 + g * 30; // 30% vertical spacing
        });
    });

    return { nodes, edges };
};
