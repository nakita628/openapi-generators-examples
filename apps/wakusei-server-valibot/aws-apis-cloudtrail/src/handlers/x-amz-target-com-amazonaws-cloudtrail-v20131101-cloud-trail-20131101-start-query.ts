import { os } from '@orpc/server'
import { StartQueryRequestSchema, StartQueryResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQuery = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.StartQuery',
    description:
      'Starts a CloudTrail Lake query. The required <code>QueryStatement</code> parameter provides your SQL query, enclosed in single quotation marks. Use the optional <code>DeliveryS3Uri</code> parameter to deliver the query results to an S3 bucket.',
    successDescription: 'Success',
  })
  .input(StartQueryRequestSchema)
  .output(StartQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
