import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFlowsResponseSchema } from '../components'

export const postListFlows = os
  .route({
    method: 'POST',
    path: '/list-flows',
    description: ' Lists all of the flows associated with your account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListFlowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
