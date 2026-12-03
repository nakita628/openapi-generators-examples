import { os } from '@orpc/server'
import { type } from 'arktype'
import { CodeSearchResultsSchema } from '../components'

export const getSearchCode = os
  .route({
    method: 'GET',
    path: '/search/code',
    tags: ['repository'],
    summary: 'Search the code of all repositories',
    description:
      'Authentication is required. The default branches are searched with the code indexer. Regular expressions are not supported. The result window is limited to 1000 files (page * limit).',
    successDescription: 'CodeSearchResults',
  })
  .input(
    type({
      q: type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CodeSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
