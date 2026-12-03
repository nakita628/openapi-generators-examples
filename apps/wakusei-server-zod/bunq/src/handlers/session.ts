import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(SessionDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
