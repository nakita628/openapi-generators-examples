import { os } from '@orpc/server'
import * as z from 'zod'
import { ListReplicationSetsOutputSchema } from '../components'

export const postListReplicationSets = os
  .route({
    method: 'POST',
    path: '/listReplicationSets',
    description: 'Lists details about the replication set configured in your account. ',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListReplicationSetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
