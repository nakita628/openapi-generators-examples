import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetImageRecipePolicyResponseSchema } from '../components'

export const getGetImageRecipePolicyImageRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetImageRecipePolicy#imageRecipeArn',
    description: 'Gets an image recipe policy.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      imageRecipeArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
    }),
  )
  .output(GetImageRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
