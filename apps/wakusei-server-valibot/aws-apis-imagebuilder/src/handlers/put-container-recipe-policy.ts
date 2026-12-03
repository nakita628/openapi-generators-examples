import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      containerRecipeArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the container recipe that this policy should be applied to.',
        ),
      ),
      policy: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30000)),
        v.description('The policy to apply to the container recipe.'),
      ),
    }),
  )
  .output(PutContainerRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
