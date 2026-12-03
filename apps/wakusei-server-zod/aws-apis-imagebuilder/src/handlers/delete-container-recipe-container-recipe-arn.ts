import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteContainerRecipeResponseSchema } from '../components'

export const deleteDeleteContainerRecipeContainerRecipeArn = os
  .route({
    method: 'DELETE',
    path: '/DeleteContainerRecipe#containerRecipeArn',
    description: 'Deletes a container recipe.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      containerRecipeArn: z
        .string()
        .regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
    }),
  )
  .output(DeleteContainerRecipeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
