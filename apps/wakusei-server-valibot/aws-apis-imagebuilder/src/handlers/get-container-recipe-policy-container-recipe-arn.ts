import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetContainerRecipePolicyResponseSchema } from '../components'

export const getGetContainerRecipePolicyContainerRecipeArn = os
  .route({
    method: 'GET',
    path: '/GetContainerRecipePolicy#containerRecipeArn',
    description: 'Retrieves the policy for a container recipe.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      containerRecipeArn: v.pipe(
        v.string(),
        v.regex(
          /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):container-recipe\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+$/,
        ),
      ),
    }),
  )
  .output(GetContainerRecipePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
