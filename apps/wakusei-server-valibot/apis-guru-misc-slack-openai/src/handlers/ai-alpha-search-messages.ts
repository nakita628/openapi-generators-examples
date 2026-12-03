import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResultSchema, SearchRequestSchema } from '../components'

export const postAiAlphaSearchMessages = os
  .route({
    method: 'POST',
    path: '/ai.alpha.search.messages',
    description: 'Search for messages matching a query',
    successDescription: 'Success response',
  })
  .input(SearchRequestSchema)
  .output(
    v.object({
      ok: v.pipe(
        v.boolean(),
        v.description('Boolean indicating whether or not the request was successful'),
      ),
      results: v.optional(v.array(ResultSchema)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
