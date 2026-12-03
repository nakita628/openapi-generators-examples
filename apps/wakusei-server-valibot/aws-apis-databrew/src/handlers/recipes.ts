import { os } from '@orpc/server'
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

export const postRecipesNameBatchDeleteRecipeVersion = os
  .route({
    method: 'POST',
    path: '/recipes/{name}/batchDeleteRecipeVersion',
    description:
      "<p>Deletes one or more versions of a recipe at a time.</p> <p>The entire request will be rejected if:</p> <ul> <li> <p>The recipe does not exist.</p> </li> <li> <p>There is an invalid version identifier in the list of versions.</p> </li> <li> <p>The version list is empty.</p> </li> <li> <p>The version list size exceeds 50.</p> </li> <li> <p>The version list contains duplicate entries.</p> </li> </ul> <p>The request will complete successfully, but with partial failures, if:</p> <ul> <li> <p>A version does not exist.</p> </li> <li> <p>A version is being used by a job.</p> </li> <li> <p>You specify <code>LATEST_WORKING</code>, but it's being used by a project.</p> </li> <li> <p>The version fails to be deleted.</p> </li> </ul> <p>The <code>LATEST_WORKING</code> version will only be deleted if the recipe has no other versions. If you try to delete <code>LATEST_WORKING</code> while other versions exist (or if they can't be deleted), then <code>LATEST_WORKING</code> will be listed as partial failure in the response.</p>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipes = os
  .route({
    method: 'GET',
    path: '/recipes',
    description: 'Lists all of the DataBrew recipes that are defined.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
      recipeVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListRecipesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipes = os
  .route({
    method: 'POST',
    path: '/recipes',
    description: 'Creates a new DataBrew recipe.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRecipesNameRecipeVersionRecipeVersion = os
  .route({
    method: 'DELETE',
    path: '/recipes/{name}/recipeVersion/{recipeVersion}',
    description: 'Deletes a single version of a DataBrew recipe.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    }),
  )
  .output(DeleteRecipeVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRecipesName = os
  .route({
    method: 'GET',
    path: '/recipes/{name}',
    description:
      'Returns the definition of a specific DataBrew recipe corresponding to a particular version.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      recipeVersion: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16))),
    }),
  )
  .output(DescribeRecipeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRecipesName = os
  .route({
    method: 'PUT',
    path: '/recipes/{name}',
    description:
      'Modifies the definition of the <code>LATEST_WORKING</code> version of a DataBrew recipe.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRecipesNamePublishRecipe = os
  .route({
    method: 'POST',
    path: '/recipes/{name}/publishRecipe',
    description: 'Publishes a new version of a DataBrew recipe.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
