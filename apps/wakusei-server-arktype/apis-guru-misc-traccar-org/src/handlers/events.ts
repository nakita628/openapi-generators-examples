import { os } from '@orpc/server'
import { type } from 'arktype'
import { EventSchema } from '../components'

export const getEventsId = os
  .route({ method: 'GET', path: '/events/{id}', tags: ['Events'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
