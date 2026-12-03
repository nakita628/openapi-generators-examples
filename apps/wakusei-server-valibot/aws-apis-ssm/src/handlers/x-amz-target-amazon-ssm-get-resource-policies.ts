import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

export const postXAmzTargetAmazonSSMGetResourcePolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    description: 'Returns an array of the <code>Policy</code> object.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceArn: v.intersect([
        ResourceArnStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
          ),
        ),
      ]),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
