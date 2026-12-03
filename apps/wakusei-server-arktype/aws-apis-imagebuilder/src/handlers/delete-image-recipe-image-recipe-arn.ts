import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteImageRecipeResponseSchema } from '../components'

export const deleteDeleteImageRecipeImageRecipeArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteImageRecipe#imageRecipeArn',
    description: 'Deletes an image recipe.',
    successDescription: 'Success',
  })
  .input(
    type({
      imageRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    }),
  )
  .output(DeleteImageRecipeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
