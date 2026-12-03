import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetImageRecipePolicyResponseSchema } from '../components'

export const getGetImageRecipePolicyImageRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetImageRecipePolicy#imageRecipeArn',
    description: 'Gets an image recipe policy.',
    successDescription: 'Success',
  })
  .input(
    type({
      imageRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    }),
  )
  .output(GetImageRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
