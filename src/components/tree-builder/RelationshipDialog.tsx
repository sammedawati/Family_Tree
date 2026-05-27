
import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useAddRelationship } from "@/hooks/use-family-tree";
import { Person } from "@/lib/tree-utils";
import { supabase } from "@/integrations/supabase/client";

interface RelationshipDialogProps {
    familyId: string;
    people: Person[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function RelationshipDialog({ familyId, people, open, onOpenChange }: RelationshipDialogProps) {
    const [person1, setPerson1] = useState<string>("");
    const [person2, setPerson2] = useState<string>("");
    const [type, setType] = useState<"parent" | "spouse">("parent");

    const addRel = useAddRelationship();

    const handleSubmit = async () => {
        if (!person1 || !person2 || person1 === person2) return;

        try {
            const user = await supabase.auth.getUser();
            await addRel.mutateAsync({
                family_id: familyId,
                person_1_id: person1,
                person_2_id: person2,
                type,
                user_id: user.data.user?.id || null,
            });
            onOpenChange(false);
            setPerson1("");
            setPerson2("");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Add Relationship</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Person 1</label>
                        <Select value={person1} onValueChange={setPerson1}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select person" />
                            </SelectTrigger>
                            <SelectContent>
                                {people.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Relationship</label>
                        <Select value={type} onValueChange={(v: any) => setType(v)}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="parent">Is Parent Of</SelectItem>
                                <SelectItem value="spouse">Is Spouse Of</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Person 2</label>
                        <Select value={person2} onValueChange={setPerson2}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select person" />
                            </SelectTrigger>
                            <SelectContent>
                                {people.map((p) => (
                                    <SelectItem key={p.id} value={p.id}>{p.full_name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={handleSubmit} disabled={addRel.isPending || !person1 || !person2}>
                        {addRel.isPending ? "Connecting..." : "Create Link"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
