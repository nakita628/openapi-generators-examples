import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      recipeProvider: v.optional(
        v.intersect([
          RecipeProviderSchema,
          v.pipe(v.any(), v.description('The default is <code>SERVICE</code>.')),
        ]),
      ),
      domain: v.optional(
        v.intersect([
          DomainSchema,
          v.pipe(
            v.any(),
            v.description(
              " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
