import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearchArticlesQueryQuery = os
  .route({
    method: 'GET',
    path: '/search/articles?query={query}',
    tags: ['Search'],
    summary: 'Search Articles',
    description:
      'Returns the list of `articles_ids` for the given search query results. (Max Length = 1000)\n',
  })
  .input(type({ query: type('string') }))
  .output(type({ 'articles?': 'string[]', 'search_query?': 'string' }))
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
  .input(type({ query: type('string') }))
  .output(type({ 'lists?': 'string[]', 'search_query?': 'string' }))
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
  .input(type({ query: type('string') }))
  .output(type({ 'publications?': 'string[]', 'search_query?': 'string' }))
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
  .input(type({ query: type('string') }))
  .output(type({ 'search_query?': 'string', 'tags?': 'string[]' }))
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
  .input(type({ query: type('string') }))
  .output(type({ 'search_query?': 'string', 'users?': 'string[]' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
