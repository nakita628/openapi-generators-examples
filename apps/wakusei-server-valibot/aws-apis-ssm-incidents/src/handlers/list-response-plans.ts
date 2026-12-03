import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListResponsePlansOutputSchema } from '../components'

export const postListResponsePlans = os
  .route({
    method: 'POST',
    path: '/listResponsePlans',
    description: 'Lists all response plans in your account.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListResponsePlansOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
