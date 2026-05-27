
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePeople, useRelationships } from "@/hooks/use-family-tree";
import { calculateTreeLayout, TreeNode } from "@/lib/tree-utils";
import { PersonNode } from "./PersonNode";
import { MemberEditor } from "./MemberEditor";
import { RelationshipDialog } from "./RelationshipDialog";
import { Button } from "@/components/ui/button";
import { Plus, ZoomIn, ZoomOut, Maximize, Link as LinkIcon, UserPlus } from "lucide-react";

interface TreeCanvasProps {
    familyId: string;
}

export function TreeCanvas({ familyId }: TreeCanvasProps) {
    const { data: people, isLoading: loadingPeople } = usePeople(familyId);
    const { data: relationships, isLoading: loadingRel } = useRelationships(familyId);

    const [zoom, setZoom] = useState(1);
    const [editorOpen, setEditorOpen] = useState(false);
    const [relDialogOpen, setRelDialogOpen] = useState(false);
    const [editingPerson, setEditingPerson] = useState<TreeNode | null>(null);

    const { nodes, edges } = useMemo(() => {
        if (!people || !relationships) return { nodes: [], edges: [] };
        return calculateTreeLayout(people, relationships);
    }, [people, relationships]);

    const handleAddMember = () => {
        setEditingPerson(null);
        setEditorOpen(true);
    };

    const handleEditMember = (node: TreeNode) => {
        setEditingPerson(node);
        setEditorOpen(true);
    };

    if (loadingPeople || loadingRel) {
        return (
            <div className="flex h-[600px] w-full items-center justify-center rounded-3xl border border-dashed text-muted-foreground">
                <div className="flex flex-col items-center gap-2">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    <span>Loading family tree...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="relative h-[700px] w-full overflow-hidden rounded-[2.5rem] bg-muted/10 border border-border/50 shadow-inner">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] [background-size:40px_40px]" />

            {/* Toolbar */}
            <div className="absolute top-6 left-6 z-20 flex gap-2">
                <Button variant="secondary" className="rounded-full shadow-lg h-11 px-6 glass-strong" onClick={handleAddMember}>
                    <UserPlus className="mr-2 h-4 w-4" /> Add Member
                </Button>
                <Button variant="secondary" className="rounded-full shadow-lg h-11 px-6 glass-strong" onClick={() => setRelDialogOpen(true)} disabled={nodes.length < 2}>
                    <LinkIcon className="mr-2 h-4 w-4" /> Connect People
                </Button>
            </div>

            {/* Controls */}
            <div className="absolute bottom-10 right-10 z-20 flex flex-col gap-3">
                <div className="flex flex-col gap-1 rounded-2xl bg-background/80 p-1.5 shadow-2xl backdrop-blur-md border border-border/40">
                    <Button size="icon" variant="ghost" onClick={() => setZoom(z => Math.min(z + 0.1, 2))} className="rounded-xl">
                        <ZoomIn className="h-4 w-4" />
                    </Button>
                    <div className="h-[1px] bg-border/40 mx-2" />
                    <Button size="icon" variant="ghost" onClick={() => setZoom(z => Math.max(z - 0.1, 0.5))} className="rounded-xl">
                        <ZoomOut className="h-4 w-4" />
                    </Button>
                    <div className="h-[1px] bg-border/40 mx-2" />
                    <Button size="icon" variant="ghost" onClick={() => setZoom(1)} className="rounded-xl" title="Reset View">
                        <Maximize className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Main Canvas */}
            <motion.div
                animate={{ scale: zoom }}
                className="relative h-full w-full origin-center p-20"
            >
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full pointer-events-none overflow-visible">
                    <defs>
                        <linearGradient id="parent-link" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
                        </linearGradient>
                        <linearGradient id="spouse-link" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.6" />
                        </linearGradient>
                    </defs>
                    {edges.map((edge, i) => {
                        const from = nodes.find((n) => n.id === edge.fromId);
                        const to = nodes.find((n) => n.id === edge.toId);
                        if (!from || !to) return null;

                        if (edge.type === "parent") {
                            return (
                                <motion.path
                                    key={`${edge.fromId}-${edge.toId}`}
                                    d={`M ${from.x} ${from.y + 6} C ${from.x} ${(from.y + to.y) / 2}, ${to.x} ${(from.y + to.y) / 2}, ${to.x} ${to.y - 6}`}
                                    fill="none"
                                    stroke="url(#parent-link)"
                                    strokeWidth="0.4"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1, delay: i * 0.05 }}
                                />
                            );
                        }
                        if (edge.type === "spouse") {
                            return (
                                <motion.line
                                    key={`${edge.fromId}-${edge.toId}`}
                                    x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                                    stroke="url(#spouse-link)"
                                    strokeWidth="0.6"
                                    strokeDasharray="1,1"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.8 }}
                                />
                            );
                        }
                        return null;
                    })}
                </svg>

                <AnimatePresence>
                    {nodes.map((node) => (
                        <PersonNode
                            key={node.id}
                            node={node}
                            onSelect={handleEditMember}
                        />
                    ))}
                </AnimatePresence>
            </motion.div>

            {people && (
                <RelationshipDialog
                    familyId={familyId}
                    people={people}
                    open={relDialogOpen}
                    onOpenChange={setRelDialogOpen}
                />
            )}

            <MemberEditor
                familyId={familyId}
                open={editorOpen}
                onOpenChange={setEditorOpen}
                person={editingPerson}
            />
        </div>
    );
}
