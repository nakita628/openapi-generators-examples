import { os } from '@orpc/server'
import * as z from 'zod'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

export const postXAmzTargetAmazonSSMGetResourcePolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    description: 'Returns an array of the <code>Policy</code> object.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ResourceArn: z.intersection(
        ResourceArnStringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
          }),
      ),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
