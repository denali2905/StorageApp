import React, {Suspense} from 'react'
import SearchForm from "@/components/SearchForm";
import {sanityFetch} from "@/sanity/lib/live";
import {PLAYIST_BY_SLUG_QUERY, STARTUP_QUERY_BY_ID} from "@/sanity/lib/queries";
import {client} from "@/sanity/lib/client";
import StartupCard, {StartupCardType} from "@/components/StartupCard";
import {notFound} from "next/navigation";
import {formatDate} from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import markDownIt from "markdown-it";
import {Skeleton} from "@/components/ui/skeleton";
import View from "@/components/View";

export const experimental_ppr = true;

const md = markDownIt();


const Page = async ({params}:{params:Promise<{id:string}>}) => {
    const id = (await params).id;

    const post = await client.fetch(STARTUP_QUERY_BY_ID,{id})

    const {select: editorPosts} = await client.fetch(PLAYIST_BY_SLUG_QUERY, {slug: "day-ones"})

    if(!post) return notFound();

    const {_createdAt, views, author,title, category,_id, image, description, pitch} = post;
    const parsedContent = md.render(pitch || "");

    return (
        <>
            <section className="pink_container min-h-[230px]!">
                <p className="tag">{formatDate(_createdAt)}</p>
                <h1 className="heading"> {title} </h1>

                <p className="sub-heading max-w-3xl!">
                    {description}
                </p>
            </section>
            <section className="section_container">
                <img src = {image}
                     alt={`${title} Image`}
                     className="w-full h-auto rounded-2xl"/>
                <div className="space-y-5 mt-10 max-w-4xl mx-auto">
                    <div className="flex-between gap-5">
                        <Link href={`/user/${author?._id}`} className="flex gap-2 items-center mb-3">
                            <Image src = {author.image} alt="avatar" width={64} height={64} className="rounded-full"/>
                            <div>
                                <p className="text-20-medium">{author.name}</p>
                                <p className="text-16-medium !text-black-300">@{author.username}</p>
                            </div>
                        </Link>
                        <Link href={`/?query=${category?.toLowerCase()}`}>
                            <p className="category-tag"> { category }</p>
                        </Link>
                    </div>

                    <h3 className="text-30-bold">Pitch Details</h3>
                    {parsedContent ? (
                        <article
                            className="prose max-w-4xl font-work-sans break-all"
                            dangerouslySetInnerHTML={{__html: parsedContent}}/>
                    ) : (
                        <p className="no-result">
                            No pitch details available.
                        </p>
                    )}
                </div>

                <hr className="divider"/>

                {editorPosts.length>0 && (
                    <div className="max-w-4xl mx-auto">
                        <p className="text-30-semibold"> Editor Picks</p>

                        <ul className= "mt-7 card_grid">
                            {
                                editorPosts.map((post: StartupCardType , i:number)=>(
                                    <StartupCard key={i} post={post}/>
                                ))

                            }
                        </ul>
                    </div>
                )}

                <Suspense fallback={<Skeleton className="view_skeleton"/> }>
                    <View id={id}/>
                </Suspense>
            </section>
        </>
    )
}
export default Page
