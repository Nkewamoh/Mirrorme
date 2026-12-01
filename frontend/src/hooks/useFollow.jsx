import { useQueryClient, useMutation } from "@tanstack/react-query";

const useFollow = () => {

    const queryClient = useQueryClient();
    const {mutate: follow, isPending} = useMutation({
        mutationFn: async (userId) => {
            try {
                const res = await fetch(`/api/users/follow/${userId}`, {
                    method: "POST"
                });
                const data = res.json();
                if(!res.ok) throw new Error(data.error || "Something went wrong")
                
            } catch (error) {
                console.error(error);
                throw error
                
            }
        },
        onSuccess: async () => {
           await Promise.all([
                queryClient.invalidateQueries({ queryKey: ['suggestedUsers']}), queryClient.invalidateQueries({  queryKey: ['authUser']})
            ])
        }
    })

  return {follow, isPending};
}

export default useFollow
