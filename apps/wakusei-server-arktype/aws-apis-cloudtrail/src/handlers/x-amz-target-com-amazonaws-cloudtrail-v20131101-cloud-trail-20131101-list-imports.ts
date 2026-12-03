import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EventDataStoreArnSchema,
  ImportStatusSchema,
  ListImportsResponseSchema,
} from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListImports = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListImports',
    description:
      ' Returns information on all imports, or a select set of imports by <code>ImportStatus</code> or <code>Destination</code>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Destination?': type(EventDataStoreArnSchema).and(
        type('unknown').describe(' The ARN of the destination event data store. '),
      ),
      'ImportStatus?': type(ImportStatusSchema).and(
        type('unknown').describe(' The status of the import. '),
      ),
    }),
  )
  .output(ListImportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
