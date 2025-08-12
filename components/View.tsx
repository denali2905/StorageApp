import React from 'react'
import Ping from "@/components/Ping";
import {sanityFetch} from "@/sanity/lib/live";
import {STARTUPS_QUERY, VIEWS_QUERY_BY_ID} from "@/sanity/lib/queries";
import {client} from "@/sanity/lib/client";
import {writeClient} from "@/sanity/lib/write-client";
import { after} from "next/server";

const View = async ({id}:{id:string}) => {

    const {views: totalViews} = await client
        .withConfig({useCdn:false})
        .fetch(VIEWS_QUERY_BY_ID, {id})

    after( async () => {await writeClient
        .patch(id)
        .set({views: totalViews + 1})
        .commit()}
    )

    return (
        <div className="view-container">
            <div className="absolute -top-2 -right-2">
                <Ping/>
            </div>
            <p className="view-text">
                <span className="font-black">{totalViews} Views</span>
            </p>
        </div>
    )
}
export default View
