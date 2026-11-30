import Post from "./Post";
import PostSkeleton from "../skeletons/PostSkeleton";
import { useEffect } from "react";



import {useQuery} from "@tanstack/react-query"

const Posts = ({feedType , userId, username}) => {

	const getEndPoint = () => {
		switch(feedType) {

		case "forYou":
			return "/api/posts/all"

		case "following":
			return "/api/posts/following";
		case "posts":
			return `/api/posts/user/${username}`;

		case "likes":
			return `/api/posts/likes/${userId}`;
		default: 
		return "/api/posts/all"	
	}
	};

	const postEndPoint = getEndPoint();

	
	const {data: posts, isLoading, isRefetching, refetch} = useQuery({
		queryKey: ["posts"],
		queryFn: async() => {
			try {
				const res = await fetch(getEndPoint());
			const data = await res.json();

			if(!res.ok) throw new Error(data.error || 'something went wrong');
			return data;

			} catch(error) {
				console.error(error);
				throw error
			}
			
		},


	});
	useEffect( () => {
		refetch();

	},[feedType,refetch,username]);


	return (
		<>
			{isLoading && isRefetching && (
				<div className='flex flex-col justify-center'>
					<PostSkeleton />
					<PostSkeleton />
					<PostSkeleton />
				</div>
			)}
			{!isLoading && !isRefetching && posts?.length === 0 && <p className='text-center my-4'>No posts in this tab. Switch 👻</p>}
			{!isLoading && !isRefetching && posts && (
				<div>
					{posts.map((post) => (
						<Post key={post._id} post={post} />
					))}
				</div>
			)}
		</>
	);
};
export default Posts;
