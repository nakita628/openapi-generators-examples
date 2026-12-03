import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorkGroupsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListWorkGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
    description: 'Lists available workgroups for the account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListWorkGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
