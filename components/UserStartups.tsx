import React from 'react'
import StartupCard, {StartupCardType} from "@/components/StartupCard";
import {STARTUP_QUERY_BY_USER_ID, STARTUPS_QUERY} from "@/sanity/lib/queries";
import {client} from "@/sanity/lib/client";

const UserStartups = async ({id}:{id: string}) => {

    const posts = await client.fetch(STARTUP_QUERY_BY_USER_ID,{id})

    return (
        <>
            {posts?.length > 0 ? (
                posts.map((post: StartupCardType)=>(
                    <StartupCard key={post._id} post={post}/>
                ))) : (
                <p className="no-result">No Startups found</p>

            )}
        </>
    )
}
export default UserStartups
