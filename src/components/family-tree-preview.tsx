import { motion } from "framer-motion";


type Node = { id: string; name: string; year?: string; x: number; y: number; gen: number; image?: string };

const nodes: Node[] = [
  { id: "g1a", name: "Eleanor", year: "1932", x: 50, y: 10, gen: 1, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g1b", name: "Walter", year: "1930", x: 50, y: 10, gen: 1, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g2a", name: "Margaret", year: "1958", x: 20, y: 45, gen: 2, image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g2b", name: "James", year: "1962", x: 50, y: 45, gen: 2, image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g2c", name: "Robert", year: "1965", x: 80, y: 45, gen: 2, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g3a", name: "Sophie", year: "1988", x: 12, y: 82, gen: 3, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g3b", name: "Liam", year: "1990", x: 35, y: 82, gen: 3, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g3c", name: "Ava", year: "1995", x: 65, y: 82, gen: 3, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200" },
  { id: "g3d", name: "Noah", year: "1998", x: 88, y: 82, gen: 3, image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200" },
];

const links: Array<[string, string]> = [
  ["g1a", "g2a"], ["g1a", "g2b"], ["g1a", "g2c"],
  ["g2a", "g3a"], ["g2a", "g3b"],
  ["g2b", "g3c"],
  ["g2c", "g3d"],
];

export function FamilyTreePreview() {
  const findNode = (id: string) => nodes.find((n) => n.id === id)!;
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl glass-strong p-6 shadow-[var(--shadow-elegant)]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="link" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {links.map(([a, b], i) => {
          const A = findNode(a), B = findNode(b);
          return (
            <motion.path
              key={i}
              d={`M ${A.x} ${A.y + 6} C ${A.x} ${(A.y + B.y) / 2}, ${B.x} ${(A.y + B.y) / 2}, ${B.x} ${B.y - 6}`}
              fill="none"
              stroke="url(#link)"
              strokeWidth="0.4"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
            />
          );
        })}
      </svg>

      {nodes.map((n, i) => (
        <motion.div
          key={n.id}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.12, zIndex: 10 }}
          className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
        >
          <div className="group flex flex-col items-center gap-1">
            <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-accent to-primary text-primary-foreground font-display text-sm font-semibold shadow-lg ring-2 ring-background/80">
              {n.image ? (
                <img src={n.image} alt={n.name} className="h-full w-full object-cover" />
              ) : (
                n.name[0]
              )}
              <span className="absolute -inset-1 rounded-full bg-accent/30 blur-md opacity-0 group-hover:opacity-100 transition" />
            </div>
            <div className="rounded-md bg-card/90 px-1.5 py-0.5 text-[10px] font-medium shadow-sm whitespace-nowrap">
              {n.name} <span className="text-muted-foreground">· {n.year}</span>
            </div>
          </div>
        </motion.div>
      ))}


    </div>
  );
}
