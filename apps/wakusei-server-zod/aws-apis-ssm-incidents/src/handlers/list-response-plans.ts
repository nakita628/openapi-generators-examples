import { os } from '@orpc/server'
import * as z from 'zod'
import { ListResponsePlansOutputSchema } from '../components'

export const postListResponsePlans = os
  .route({
    method: 'POST',
    path: '/listResponsePlans',
    description: 'Lists all response plans in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListResponsePlansOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
