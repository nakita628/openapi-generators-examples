import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(SessionDeleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
