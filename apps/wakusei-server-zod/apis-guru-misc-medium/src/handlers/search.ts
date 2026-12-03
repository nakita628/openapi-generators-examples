import { os } from '@orpc/server'
import * as z from 'zod'

export const getSearchArticlesQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/articles?query={query}',
    tags: ['Search'],
    summary: 'Search Articles',
    description:
      'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(z.object({ query: z.string().meta({ examples: ['startup'] }) }))
  .output(
    z.object({
      articles: z.array(z.string().meta({ examples: ['6556feb21311'] })).exactOptional(),
      search_query: z
        .string()
        .meta({ examples: ['startup'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchListsQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/lists?query={query}',
    tags: ['Search'],
    summary: 'Search Lists',
    description:
      'Returns an array of `list_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(z.object({ query: z.string().meta({ examples: ['artificial intelligence'] }) }))
  .output(
    z.object({
      lists: z.array(z.string().meta({ examples: ['a8266c175cda'] })).exactOptional(),
      search_query: z
        .string()
        .meta({ examples: ['artificial intelligence'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchPublicationsQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/publications?query={query}',
    tags: ['Search'],
    summary: 'Search Publications',
    description:
      'Returns the list of `publication_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(z.object({ query: z.string().meta({ examples: ['mental health'] }) }))
  .output(
    z.object({
      publications: z.array(z.string().meta({ examples: ['8d6b8a439e32'] })).exactOptional(),
      search_query: z
        .string()
        .meta({ examples: ['mental health'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchTagsQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/tags?query={query}',
    tags: ['Search'],
    summary: 'Search Tags',
    description:
      'Returns a list of `tags` for the given search query results. (Max Length = 1000)\n',
  })
  .input(z.object({ query: z.string().meta({ examples: ['blockchain'] }) }))
  .output(
    z.object({
      search_query: z
        .string()
        .meta({ examples: ['blockchain'] })
        .exactOptional(),
      tags: z.array(z.string().meta({ examples: ['blockchain-technology'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchUsersQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/users?query={query}',
    tags: ['Search'],
    summary: 'Search Users',
    description:
      'Returns a list of `user_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(z.object({ query: z.string().meta({ examples: ['data engineer'] }) }))
  .output(
    z.object({
      search_query: z
        .string()
        .meta({ examples: ['data engineer'] })
        .exactOptional(),
      users: z.array(z.string().meta({ examples: ['1985b61817c3'] })).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
