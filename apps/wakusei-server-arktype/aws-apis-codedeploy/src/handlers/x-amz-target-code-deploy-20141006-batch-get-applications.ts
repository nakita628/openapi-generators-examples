import { os } from '@orpc/server'
import { BatchGetApplicationsInputSchema, BatchGetApplicationsOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetApplications = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplications',
    description:
      'Gets information about one or more applications. The maximum number of applications that can be returned is 100.',
    successDescription: 'Success',
  })
  .input(BatchGetApplicationsInputSchema)
  .output(BatchGetApplicationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
