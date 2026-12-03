import { os } from '@orpc/server'
import * as z from 'zod'
import { IndexIdSchema, ListAccessControlConfigurationsResponseSchema } from '../components'

export const postXAmzTargetAWSKendraFrontendServiceListAccessControlConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.ListAccessControlConfigurations',
    description:
      'Lists one or more access control configurations for an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IndexId: z.intersection(
        IndexIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier of the index for the access control configuration.',
          }),
      ),
    }),
  )
  .output(ListAccessControlConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
