import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      componentArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):component\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the component that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply.'),
    }),
  )
  .output(PutComponentPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
