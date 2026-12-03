import { os } from '@orpc/server'
import { type } from 'arktype'
import { PutImagePolicyResponseSchema } from '../components'

export const putPutImagePolicy = os
  .route({
    method: 'PUT',
    path: '/PutImagePolicy',
    description:
      'Applies a policy to an image. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImagePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
    successDescription: 'Success',
  })
  .input(
    type({
      imageArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the image that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply.'),
    }),
  )
  .output(PutImagePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
