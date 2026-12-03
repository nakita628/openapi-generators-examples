import { os } from '@orpc/server'
import * as z from 'zod'
import { GetContainerRecipeResponseSchema } from '../components'

export const getGetContainerRecipeContainerRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetContainerRecipe#containerRecipeArn',
    description: 'Retrieves a container recipe.',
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
  .output(GetContainerRecipeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
