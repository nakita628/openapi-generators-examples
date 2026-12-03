import { os } from '@orpc/server'
import { type } from 'arktype'
import { SessionDeleteSchema } from '../components'

export const deleteSessionItemId = os
  .route({
    method: 'DELETE',
    path: '/session/{itemId}',
    tags: ['session'],
    description: 'Deletes the current session.',
    successDescription: 'Endpoint for operations over the current session.',
  })
  .input(
    type({
      itemId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SessionDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
