import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListFleetsResponseSchema } from '../components'

export const postListFleets = os
  .route({
    method: 'POST',
    path: '/listFleets',
    description: 'Retrieves a list of fleets for the current account and Region.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
