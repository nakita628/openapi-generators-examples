import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListEnvironmentsResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    description: 'Gets a list of Cloud9 development environment identifiers.',
    successDescription: 'Success',
  })
  .input(type({ 'maxResults?': type('string'), 'nextToken?': type('string') }))
  .output(ListEnvironmentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
