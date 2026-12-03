import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteContainerRecipeResponseSchema } from '../components'

export const deleteDeleteContainerRecipeContainerRecipeArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteContainerRecipe#containerRecipeArn',
    description: 'Deletes a container recipe.',
    successDescription: 'Success',
  })
  .input(
    type({
      containerRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    }),
  )
  .output(DeleteContainerRecipeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
