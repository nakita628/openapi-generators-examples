import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWorkGroupsOutputSchema } from '../components'

export const postXAmzTargetAmazonAthenaListWorkGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.ListWorkGroups',
    description: 'Lists available workgroups for the account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListWorkGroupsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
