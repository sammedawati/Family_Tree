
import { motion } from "framer-motion";
import { TreeNode } from "@/lib/tree-utils";
import { User, Plus } from "lucide-react";

interface PersonNodeProps {
    node: TreeNode;
    onSelect: (node: TreeNode) => void;
}

export function PersonNode({ node, onSelect }: PersonNodeProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05, zIndex: 10 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => onSelect(node)}
        >
            <div className="group flex flex-col items-center gap-2">
                <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-primary bg-background shadow-xl transition-all group-hover:border-accent group-hover:shadow-accent/20">
                    {node.image_url ? (
                        <img src={node.image_url} alt={node.full_name} className="h-full w-full object-cover" />
                    ) : (
                        <User className="h-8 w-8 text-muted-foreground" />
                    )}
                    <div className="absolute inset-0 bg-accent/0 transition-colors group-hover:bg-accent/10" />
                </div>
                <div className="rounded-xl bg-card/90 px-3 py-1.5 text-center shadow-lg backdrop-blur-sm transition-all group-hover:bg-card">
                    <div className="text-sm font-semibold leading-none">{node.full_name}</div>
                    {(node.birth_date || node.death_date) && (
                        <div className="mt-1 text-[10px] text-muted-foreground font-medium">
                            {node.birth_date ? new Date(node.birth_date).getFullYear() : "?"}
                            {" - "}
                            {node.death_date ? new Date(node.death_date).getFullYear() : node.death_date === null ? "" : "?"}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
