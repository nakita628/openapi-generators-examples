import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          RecipeVersions: Schema.Array(RecipeVersionSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({
              description:
                'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchDeleteRecipeVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          recipeVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecipesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description for the recipe.' }),
          ),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
          }),
          Steps: Schema.Array(RecipeStepSchema).annotate({
            description:
              'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
          }),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Metadata tags to apply to this recipe.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateRecipeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecipesNameRecipeVersionRecipeVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          recipeVersion: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16, {
              expected: 'a string of at most 16 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteRecipeVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          recipeVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRecipeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRecipesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the recipe.' }),
          ),
          Steps: Schema.optionalKey(
            Schema.Array(RecipeStepSchema).annotate({
              description:
                'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateRecipeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRecipesNamePublishRecipe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                'A description of the recipe to be published, for this version of the recipe.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublishRecipeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
