import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BatchDeleteRecipeVersionResponseSchema,
  CreateRecipeResponseSchema,
  DeleteRecipeVersionResponseSchema,
  DescribeRecipeResponseSchema,
  ListRecipesResponseSchema,
  PublishRecipeResponseSchema,
  RecipeStepSchema,
  RecipeVersionSchema,
  TagValueSchema,
  UpdateRecipeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const recipesRouter = t.router({
  postRecipesNameBatchDeleteRecipeVersion: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        RecipeVersions: v.pipe(
          v.pipe(v.array(RecipeVersionSchema), v.minLength(1), v.maxLength(50)),
          v.description(
            'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
          ),
        ),
      }),
    )
    .output(BatchDeleteRecipeVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListRecipesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipes: t.procedure
    .input(
      v.object({
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('A description for the recipe.'),
          ),
        ),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description(
            'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          ),
        ),
        Steps: v.pipe(
          v.array(RecipeStepSchema),
          v.description(
            'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Metadata tags to apply to this recipe.'),
          ),
        ),
      }),
    )
    .output(CreateRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipesNameRecipeVersionRecipeVersion: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
      }),
    )
    .output(DeleteRecipeVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        recipeVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16))),
      }),
    )
    .output(DescribeRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipesName: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description('A description of the recipe.'),
          ),
        ),
        Steps: v.optional(
          v.pipe(
            v.array(RecipeStepSchema),
            v.description(
              'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesNamePublishRecipe: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(1024)),
            v.description(
              'A description of the recipe to be published, for this version of the recipe.',
            ),
          ),
        ),
      }),
    )
    .output(PublishRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
