import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListFlowsResponseSchema } from '../components'

export const postListFlows = os
  .route({
    method: 'POST',
    path: '/list-flows',
    description: ' Lists all of the flows associated with your account. ',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListFlowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
