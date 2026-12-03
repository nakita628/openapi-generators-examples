import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSearchIdTypeId = os
  .route({
    method: 'GET',
    path: '/search/{id_type}/{id}',
    tags: ['Search'],
    summary: 'Get ID lookup results',
    description:
      '#### &#128196; Pagination &#10024; Extended Info\n\nLookup items by their Trakt, IMDB, TMDB, or TVDB ID. If you use the search url without a `type` it might return multiple items if the `id_type` is not globally unique. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n| Type | URL |\n|---|---|\n| `trakt` | `/search/trakt/:id` |\n|  | `/search/trakt/:id?type=movie` |\n|  | `/search/trakt/:id?type=show` |\n|  | `/search/trakt/:id?type=episode` |\n|  | `/search/trakt/:id?type=person` |\n| `imdb` | `/search/imdb/:id` |\n| `tmdb` | `/search/tmdb/:id` |\n|  | `/search/tmdb/:id?type=movie` |\n|  | `/search/tmdb/:id?type=show` |\n|  | `/search/tmdb/:id?type=episode` |\n|  | `/search/tmdb/:id?type=person` |\n| `tvdb` | `/search/tvdb/:id` |\n|  | `/search/tvdb/:id?type=show` |\n|  | `/search/tvdb/:id?type=episode` |',
    successDescription: '```\n/search/trakt/12601?type=movie\n/search/imdb/tt1104001\n```',
  })
  .input(
    v.object({
      id_type: v.picklist(['trakt', 'imdb', 'tmdb', 'tvdb']),
      id: v.string(),
      type: v.optional(v.picklist(['movie', 'show', 'episode', 'person', 'list'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchType = os
  .route({
    method: 'GET',
    path: '/search/{type}',
    tags: ['Search'],
    summary: 'Get text query results',
    description:
      '#### &#128196; Pagination &#10024; Extended Info &#127898; Filters\n\nSearch all text fields that a media object contains (i.e. title, overview, etc). Results are ordered by the most relevant score. Specify the `type` of results by sending a single value or a comma delimited string for multiple types.\n\n#### Special Characters\n\nOur search engine (Solr) gives the following characters special meaning when they appear in a query:\n\n`+ - && || ! ( ) { } [ ] ^ " ~ * ? : /`\n\nTo interpret any of these characters literally (and not as a special character), precede the character with a backslash `\\` character.\n\n#### Search Fields\n\nBy default, all text fields are used to search for the `query`. You can optionally specify the `fields` parameter with a single value or comma delimited string for multiple fields. Each `type` has specific `fields` that can be specified. This can be useful if you want to support more strict searches (i.e. title only).\n\n| Type | Field |\n|---|---|\n| `movie` | `title` |\n|  | `tagline` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `show` | `title` |\n|  | `overview` |\n|  | `people` |\n|  | `translations` |\n|  | `aliases` |\n| `episode` | `title` |\n|  | `overview` |\n| `person` | `name` |\n|  | `biography` |\n| `list` | `name` |\n|  | `description` |',
    successDescription: '```\n/search/movie,show,episode,person,list?query=tron\n```',
  })
  .input(
    v.object({
      type: v.picklist(['movie', 'show', 'episode', 'person', 'list']),
      query: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
