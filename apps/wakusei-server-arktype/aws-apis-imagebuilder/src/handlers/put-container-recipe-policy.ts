import { os } from '@orpc/server'
import { type } from 'arktype'
import { PutContainerRecipePolicyResponseSchema } from '../components'

export const putPutContainerRecipePolicy = os
  .route({
    method: 'PUT',
    path: '/PutContainerRecipePolicy',
    description:
      'Applies a policy to a container image. We recommend that you call the RAM API CreateResourceShare (https://docs.aws.amazon.com//ram/latest/APIReference/API_CreateResourceShare.html) to share resources. If you call the Image Builder API <code>PutContainerImagePolicy</code>, you must also call the RAM API PromoteResourceShareCreatedFromPolicy (https://docs.aws.amazon.com//ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html) in order for the resource to be visible to all principals with whom the resource is shared.',
    successDescription: 'Success',
  })
  .input(
    type({
      containerRecipeArn: type('string')
        .and(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .describe(
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
        ),
      policy: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30000 || ctx.mustBe('at most 30000 characters'))
        .describe('The policy to apply to the container recipe.'),
    }),
  )
  .output(PutContainerRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
