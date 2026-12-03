import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetResourcePoliciesResponseSchema, ResourceArnStringSchema } from '../components'

export const postXAmzTargetAmazonSSMGetResourcePolicies = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetResourcePolicies',
    description: 'Returns an array of the <code>Policy</code> object.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ResourceArn: type(ResourceArnStringSchema).and(
        type('unknown').describe(
          'Amazon Resource Name (ARN) of the resource to which the policies are attached.',
        ),
      ),
    }),
  )
  .output(GetResourcePoliciesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
