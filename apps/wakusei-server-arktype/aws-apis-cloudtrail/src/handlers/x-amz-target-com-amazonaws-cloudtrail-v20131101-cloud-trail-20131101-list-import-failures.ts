import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListImportFailuresResponseSchema, UUIDSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImportFailures = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImportFailures',
    description: ' Returns a list of failures for the specified import. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ImportId: type(UUIDSchema).and(type('unknown').describe(' The ID of the import. ')),
    }),
  )
  .output(ListImportFailuresResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
