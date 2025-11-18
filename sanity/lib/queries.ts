import {defineQuery} from "groq";

export const STARTUPS_QUERY = defineQuery(`*[_type == "startup" && defined(slug.current) && !defined($search) || title match $search || category match $search || author->name match $search] | order(_createdAt desc) {
  _id,
  title,
  slug,
  _createdAt,
  author -> {
    _id,
    name,
    image,
    bio
  },
  views,
  description,
  category,
  image,
}
`);

export const STARTUP_QUERY_BY_ID = defineQuery(`*[_type == "startup" && _id == $id] [0]{
  _id,
  title,
  slug,
  _createdAt,
  author -> {
    _id,
    name,
    slug,
    image,
    bio,
    username
  },
  views,
  description,
  category,
  image,
    pitch,
}
`)

export const VIEWS_QUERY_BY_ID = defineQuery(`*[_type == "startup" && _id == $id] [0]{
  _id,
  views,
}
`)

export const AUTHOR_BY_GITHUB_ID_QUERY = defineQuery(
    `*[_type == "author" && id == $id][0]{
    _id,
    id,
    name,
    username,
    email,
    image,
    bio}`
);

export const AUTHOR_BY_ID_QUERY = defineQuery(
    `*[_type == "author" && _id == $id][0]{
    _id,
    id,
    name,
    username,
    email,
    image,
    bio}`
);

export const STARTUP_QUERY_BY_USER_ID = defineQuery(`*[_type == "startup" && author->_id == $id]{
  _id,
  title,
  slug,
  _createdAt,
  author -> {
    _id,
    name,
    image,
    bio
  },
  views,
  description,
  category,
  image,
}
`)

export const PLAYIST_BY_SLUG_QUERY = defineQuery(`*[_type == "playlist" && slug.current == $slug][0]{
  _id,
  title,
  slug,
  select[]-> {
       _id,
      title,
      slug,
      _createdAt,
      author -> {
        _id,
        name,
        image,
        bio
      },
      views,
      description,
      category,
      image,
    }
}
`)