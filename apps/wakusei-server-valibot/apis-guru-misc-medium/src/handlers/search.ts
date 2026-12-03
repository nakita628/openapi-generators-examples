import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSearchArticlesQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/articles?query={query}',
    tags: ['Search'],
    summary: 'Search Articles',
    description:
      'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })) }))
  .output(
    v.partial(
      v.object({
        articles: v.array(v.pipe(v.string(), v.metadata({ examples: ['6556feb21311'] }))),
        search_query: v.pipe(v.string(), v.metadata({ examples: ['startup'] })),
      }),
    ),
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
  .input(
    v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })) }),
  )
  .output(
    v.partial(
      v.object({
        lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['a8266c175cda'] }))),
        search_query: v.pipe(v.string(), v.metadata({ examples: ['artificial intelligence'] })),
      }),
    ),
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
  .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })) }))
  .output(
    v.partial(
      v.object({
        publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['8d6b8a439e32'] }))),
        search_query: v.pipe(v.string(), v.metadata({ examples: ['mental health'] })),
      }),
    ),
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
  .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })) }))
  .output(
    v.partial(
      v.object({
        search_query: v.pipe(v.string(), v.metadata({ examples: ['blockchain'] })),
        tags: v.array(v.pipe(v.string(), v.metadata({ examples: ['blockchain-technology'] }))),
      }),
    ),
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
  .input(v.object({ query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })) }))
  .output(
    v.partial(
      v.object({
        search_query: v.pipe(v.string(), v.metadata({ examples: ['data engineer'] })),
        users: v.array(v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] }))),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
