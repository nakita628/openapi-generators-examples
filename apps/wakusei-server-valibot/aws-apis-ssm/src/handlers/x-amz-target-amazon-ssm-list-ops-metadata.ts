import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          OpsMetadataFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'One or more filters to limit the number of OpsMetadata objects returned by the call.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
