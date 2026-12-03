import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DomainSchema, ListRecipesResponseSchema, RecipeProviderSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListRecipesRouter = t.router({
  postXAmzTargetAmazonPersonalizeListRecipes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
