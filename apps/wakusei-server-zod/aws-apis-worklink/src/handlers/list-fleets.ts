import { os } from '@orpc/server'
import * as z from 'zod'
import { ListFleetsResponseSchema } from '../components'

export const postListFleets = os
  .route({
    method: 'POST',
    path: '/listFleets',
    description: 'Retrieves a list of fleets for the current account and Region.',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
