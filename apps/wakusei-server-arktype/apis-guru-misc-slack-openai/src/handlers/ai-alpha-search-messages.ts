import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ok: type('boolean').describe('Boolean indicating whether or not the request was successful'),
      'results?': type(ResultSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
