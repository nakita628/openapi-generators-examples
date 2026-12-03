import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkGroupsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListWorkGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
    description: 'Lists available workgroups for the account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListWorkGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
