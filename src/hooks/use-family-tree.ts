
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { TablesInsert } from "@/integrations/supabase/types";
import { toast } from "sonner";

export const useFamilies = () => {
    return useQuery({
        queryKey: ["families"],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("families")
                .select("*")
                .order("created_at", { ascending: false });
            if (error) throw error;
            return data;
        },
    });
};

export const useMemories = (familyId: string | undefined) => {
    return useQuery({
        queryKey: ["memories", familyId],
        queryFn: async () => {
            if (!familyId) return [];
            const { data, error } = await supabase
                .from("memories")
                .select("*")
                .eq("family_id", familyId)
                .order("created_at", { ascending: false });
            if (error) throw error;
            return data;
        },
        enabled: !!familyId,
    });
};

export const usePeople = (familyId: string | undefined) => {
    return useQuery({
        queryKey: ["people", familyId],
        queryFn: async () => {
            if (!familyId) return [];
            const { data, error } = await supabase
                .from("people")
                .select("*")
                .eq("family_id", familyId)
                .order("full_name");
            if (error) throw error;
            return data;
        },
        enabled: !!familyId,
    });
};

export const useRelationships = (familyId: string | undefined) => {
    return useQuery({
        queryKey: ["relationships", familyId],
        queryFn: async () => {
            if (!familyId) return [];
            const { data, error } = await supabase
                .from("relationships")
                .select("*")
                .eq("family_id", familyId);
            if (error) throw error;
            return data;
        },
        enabled: !!familyId,
    });
};

export const useAddPerson = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (person: TablesInsert<"people">) => {
            const { data, error } = await supabase
                .from("people")
                .insert(person)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["people", data.family_id] });
            toast.success("Person added successfully");
        },
        onError: (error) => {
            toast.error(`Error adding person: ${error.message}`);
        },
    });
};

export const useAddRelationship = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (relationship: TablesInsert<"relationships">) => {
            const { data, error } = await supabase
                .from("relationships")
                .insert(relationship)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["relationships", data.family_id] });
            toast.success("Relationship added successfully");
        },
        onError: (error) => {
            toast.error(`Error adding relationship: ${error.message}`);
        },
    });
};
export const useAddMemory = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (memory: TablesInsert<"memories">) => {
            const { data, error } = await supabase
                .from("memories")
                .insert(memory)
                .select()
                .single();
            if (error) throw error;
            return data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["memories", data.family_id] });
            toast.success("Memory added successfully");
        },
        onError: (error) => {
            toast.error(`Error adding memory: ${error.message}`);
        },
    });
};
