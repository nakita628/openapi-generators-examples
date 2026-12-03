import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListResponsePlansOutputSchema } from '../components'

export const postListResponsePlans = os
  .route({
    method: 'POST',
    path: '/listResponsePlans',
    description: 'Lists all response plans in your account.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListResponsePlansOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
