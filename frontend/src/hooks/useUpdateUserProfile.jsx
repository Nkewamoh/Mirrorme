import toast from "react-hot-toast"
import { useMutation, useQueryClient } from "@tanstack/react-query"

const useUpdateUserProfile = () => {
    const queryClient = useQueryClient();

    const {mutate: updateProfile, isPending: isUpdatingProfile} = useMutation({
		
			mutationFn: async (formData) => {
				try {
					const res = await fetch('/api/users/update', {
						method: "POST",
						headers: {
							"Content-Type" :  "application/json"
						},
						body: JSON.stringify(formData)
					});
					const data = await res.json();
					if(!res.ok) throw new Error(data.error || "something went wrong");

					} catch (error) {
			throw error
		}
			},
			onSuccess: () => {
				toast.success("profile updated successfully")
				Promise.all(queryClient.invalidateQueries({ queryKey: ["posts"]}),[queryClient.invalidateQueries({queryKey: ['userProfile']})], queryClient.invalidateQueries({queryKey: ['authUser']}))
			},
			onError: (error) => {
				toast.error(error.message)
			}
			
	
	});

    return {updateProfile, isUpdatingProfile}
  
}

export default useUpdateUserProfile
