import { os } from '@orpc/server'
import { type } from 'arktype'
import { LivePlayByPlaySchema } from '../components'

export const getLivePlays = os
  .route({
    method: 'GET',
    path: '/live/plays',
    tags: ['plays'],
    summary: 'Live metrics and PBP (Patreon only)',
    description: 'Get live metrics and PBP',
    successDescription: 'successful operation',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(LivePlayByPlaySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
