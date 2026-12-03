import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DomainSchema, ListRecipesResponseSchema, RecipeProviderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListRecipesRouter = t.router({
  postXAmzTargetAmazonPersonalizeListRecipes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          recipeProvider: v.intersect([
            RecipeProviderSchema,
            v.pipe(v.any(), v.description('The default is <code>SERVICE</code>.')),
          ]),
          domain: v.intersect([
            DomainSchema,
            v.pipe(
              v.any(),
              v.description(
                " Filters returned recipes by domain for a Domain dataset group. Only recipes (Domain dataset group use cases) for this domain are included in the response. If you don't specify a domain, all recipes are returned. ",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListRecipesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
