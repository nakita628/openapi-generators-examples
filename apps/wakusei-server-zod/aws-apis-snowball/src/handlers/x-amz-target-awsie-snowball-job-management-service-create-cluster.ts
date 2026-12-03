import { os } from '@orpc/server'
import { CreateClusterRequestSchema, CreateClusterResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceCreateCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
    description:
      'Creates an empty cluster. Each cluster supports five nodes. You use the <a>CreateJob</a> action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created.',
    successDescription: 'Success',
  })
  .input(CreateClusterRequestSchema)
  .output(CreateClusterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
