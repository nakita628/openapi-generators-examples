import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListFlowsResponseSchema } from '../components'

export const postListFlows = os
  .route({
    method: 'POST',
    path: '/list-flows',
    description: ' Lists all of the flows associated with your account. ',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListFlowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
