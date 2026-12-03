import { os } from '@orpc/server'
import * as z from 'zod'
import { ListEnvironmentsResultSchema } from '../components'

export const postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCloud9WorkspaceManagementService.ListEnvironments',
    description: 'Gets a list of Cloud9 development environment identifiers.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListEnvironmentsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
