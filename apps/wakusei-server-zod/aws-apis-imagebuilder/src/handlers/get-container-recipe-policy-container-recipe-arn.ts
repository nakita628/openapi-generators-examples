import { os } from '@orpc/server'
import * as z from 'zod'
import { GetContainerRecipePolicyResponseSchema } from '../components'

export const getGetContainerRecipePolicyContainerRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetContainerRecipePolicy#containerRecipeArn',
    description: 'Retrieves the policy for a container recipe.',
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
  .output(GetContainerRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
