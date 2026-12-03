import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListEnvironmentsResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    description: 'Gets a list of Cloud9 development environment identifiers.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListEnvironmentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
