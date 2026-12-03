import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListReplicationSetsOutputSchema } from '../components'

export const postListReplicationSets = os
  .route({
    method: 'POST',
    path: '/listReplicationSets',
    description: 'Lists details about the replication set configured in your account. ',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListReplicationSetsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
