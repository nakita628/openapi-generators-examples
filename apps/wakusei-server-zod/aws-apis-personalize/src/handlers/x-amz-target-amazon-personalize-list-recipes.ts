import { os } from '@orpc/server'
import * as z from 'zod'
import { DomainSchema, ListRecipesResponseSchema, RecipeProviderSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListRecipes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListRecipes',
    description:
      "Returns a list of available recipes. The response provides the properties for each recipe, including the recipe's Amazon Resource Name (ARN).",
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      recipeProvider: z
        .intersection(
          RecipeProviderSchema,
          z.any().meta({ description: 'The default is <code>SERVICE</code>.' }),
        )
        .exactOptional(),
      domain: z
        .intersection(
          DomainSchema,
          z
            .any()
            .meta({
              description:
                " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
