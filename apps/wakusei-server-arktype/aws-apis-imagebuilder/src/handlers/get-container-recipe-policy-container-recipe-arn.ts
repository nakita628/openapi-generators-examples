import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetContainerRecipePolicyResponseSchema } from '../components'

export const getGetContainerRecipePolicyContainerRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetContainerRecipePolicy#containerRecipeArn',
    description: 'Retrieves the policy for a container recipe.',
    successDescription: 'Success',
  })
  .input(
    type({
      containerRecipeArn: type('string').and(
        /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
      ),
    }),
  )
  .output(GetContainerRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
