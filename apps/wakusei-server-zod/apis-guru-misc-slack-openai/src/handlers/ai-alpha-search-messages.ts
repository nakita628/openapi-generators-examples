import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ok: z
        .boolean()
        .meta({ description: 'Boolean indicating whether or not the request was successful' }),
      results: z.array(ResultSchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
