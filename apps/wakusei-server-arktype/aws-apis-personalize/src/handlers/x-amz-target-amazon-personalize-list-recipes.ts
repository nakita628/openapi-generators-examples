import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'recipeProvider?': type(RecipeProviderSchema).and(
        type('unknown').describe('The default is <code>SERVICE</code>.'),
      ),
      'domain?': type(DomainSchema).and(
        type('unknown').describe(
          " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
        ),
      ),
    }),
  )
  .output(ListRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
