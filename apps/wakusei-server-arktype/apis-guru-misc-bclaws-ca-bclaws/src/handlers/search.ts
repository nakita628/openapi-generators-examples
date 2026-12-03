import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSearchAspectIdFullsearch = os
  .route({
    method: 'GET',
    path: '/search/{aspectId}/fullsearch',
    tags: ['search'],
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    successDescription: 'List of metadata available for the specified aspect and search term',
  })
  .input(
    type({
      aspectId: type(
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
      ),
      q: type('string'),
      s: type('string'),
      e: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      nFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      lFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
