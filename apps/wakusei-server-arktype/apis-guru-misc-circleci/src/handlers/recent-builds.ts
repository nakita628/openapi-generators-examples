import { os } from '@orpc/server'
import { type } from 'arktype'
import { BuildsSchema } from '../components'

export const getRecentBuilds = os
  .route({
    method: 'GET',
    path: '/recent-builds',
    description: 'Build summary for each of the last 30 recent builds, ordered by build_num.\n',
    successDescription: 'Build summary for each of the last 30 recent builds',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BuildsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
