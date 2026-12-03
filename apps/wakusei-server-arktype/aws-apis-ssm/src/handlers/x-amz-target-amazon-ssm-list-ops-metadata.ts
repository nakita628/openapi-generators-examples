import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListOpsMetadataResultSchema, OpsMetadataFilterListSchema } from '../components'

export const postXAmzTargetAmazonSSMListOpsMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
    description:
      'Amazon Web Services Systems Manager calls this API operation when displaying all Application Manager OpsMetadata objects or blobs.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(OpsMetadataFilterListSchema).and(
        type('unknown').describe(
          'One or more filters to limit the number of OpsMetadata objects returned by the call.',
        ),
      ),
    }),
  )
  .output(ListOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
