import { os } from '@orpc/server'
import * as z from 'zod'
import { PutImageRecipePolicyResponseSchema } from '../components'

export const putPutImageRecipePolicy = os
  .route({
    method: 'PUT',
    path: '/PutImageRecipePolicy',
    description:
      'Applies a policy to an image recipe. We recommend that you call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_CreateResourceShare.html">CreateResourceShare</a> to share resources. If you call the Image Builder API <code>PutImageRecipePolicy</code>, you must also call the RAM API <a href="https://docs.aws.amazon.com/ram/latest/APIReference/API_PromoteResourceShareCreatedFromPolicy.html">PromoteResourceShareCreatedFromPolicy</a> in order for the resource to be visible to all principals with whom the resource is shared.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      imageRecipeArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        )
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the image recipe that this policy should be applied to.',
        }),
      policy: z.string().min(1).max(30000).meta({ description: 'The policy to apply.' }),
    }),
  )
  .output(PutImageRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
