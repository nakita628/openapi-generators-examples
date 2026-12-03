import { os } from '@orpc/server'
import {
  GetCloudFormationStackRecordsRequestSchema,
  GetCloudFormationStackRecordsResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetCloudFormationStackRecords = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetCloudFormationStackRecords',
    description:
      '<p>Returns the CloudFormation stack record created as a result of the <code>create cloud formation stack</code> operation.</p> <p>An AWS CloudFormation stack is used to create a new Amazon EC2 instance from an exported Lightsail snapshot.</p>',
    successDescription: 'Success',
  })
  .input(GetCloudFormationStackRecordsRequestSchema)
  .output(GetCloudFormationStackRecordsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
