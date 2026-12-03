import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          OpsMetadataFilterListSchema,
          z
            .any()
            .meta({
              description:
                'One or more filters to limit the number of OpsMetadata objects returned by the call.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListOpsMetadataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
