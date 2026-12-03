import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListFleetsResponseSchema } from '../components'

export const postListFleets = os
  .route({
    method: 'POST',
    path: '/listFleets',
    description: 'Retrieves a list of fleets for the current account and Region.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
