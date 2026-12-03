import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.string().min(1).max(255),
        RecipeVersions: z
          .array(RecipeVersionSchema)
          .min(1)
          .max(50)
          .meta({
            description:
              'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
          }),
      }),
    )
    .output(BatchDeleteRecipeVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipes: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().min(1).max(2000).exactOptional(),
        recipeVersion: z.string().min(1).max(16).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRecipesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipes: t.procedure
    .input(
      z.object({
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'A description for the recipe.' })
          .exactOptional(),
        Name: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
        Steps: z
          .array(RecipeStepSchema)
          .meta({
            description:
              'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Metadata tags to apply to this recipe.' })
          .exactOptional(),
      }),
    )
    .output(CreateRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipesNameRecipeVersionRecipeVersion: t.procedure
    .input(z.object({ name: z.string().min(1).max(255), recipeVersion: z.string().min(1).max(16) }))
    .output(DeleteRecipeVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesName: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        recipeVersion: z.string().min(1).max(16).exactOptional(),
      }),
    )
    .output(DescribeRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipesName: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({ description: 'A description of the recipe.' })
          .exactOptional(),
        Steps: z
          .array(RecipeStepSchema)
          .meta({
            description:
              'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesNamePublishRecipe: t.procedure
    .input(
      z.object({
        name: z.string().min(1).max(255),
        Description: z
          .string()
          .max(1024)
          .meta({
            description:
              'A description of the recipe to be published, for this version of the recipe.',
          })
          .exactOptional(),
      }),
    )
    .output(PublishRecipeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
