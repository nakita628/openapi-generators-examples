import { os } from '@orpc/server'
import * as v from 'valibot'
import { PutComponentPolicyResponseSchema } from '../components'

export const putPutComponentPolicy = os
  .route({
    method: 'PUT',
    path: '/PutComponentPolicy',
    description:
      'Applies a policy to a component. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutComponentPolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      componentArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
        ),
      ),
      policy: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
        v.description('The policy to apply.'),
      ),
    }),
  )
  .output(PutComponentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
