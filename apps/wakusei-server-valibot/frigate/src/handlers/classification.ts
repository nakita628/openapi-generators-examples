import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
} from '../components'

export const getClassificationNameDataset = os
  .route({
    method: 'GET',
    path: '/classification/{name}/dataset',
    tags: ['Classification'],
    summary: 'Get classification dataset',
    description:
      '**Access:** Admin role required.\n\nGets the dataset for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationAttributes = os
  .route({
    method: 'GET',
    path: '/classification/attributes',
    tags: ['Classification'],
    summary: 'Get custom classification attributes',
    description:
      "**Access:** Authenticated user with access to all cameras.\n\nReturns custom classification attributes for a given object type.\n    Only includes models with classification_type set to 'attribute'.\n    By default returns a flat sorted list of all attribute labels.\n    If group_by_model is true, returns attributes grouped by model name.",
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      object_type: v.optional(v.string()),
      group_by_model: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassificationNameTrain = os
  .route({
    method: 'GET',
    path: '/classification/{name}/train',
    tags: ['Classification'],
    summary: 'Get classification train images',
    description:
      '**Access:** Admin role required.\n\nGets the train images for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameTrain = os
  .route({
    method: 'POST',
    path: '/classification/{name}/train',
    tags: ['Classification'],
    summary: 'Train a classification model',
    description:
      '**Access:** Admin role required.\n\nTrains a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameDatasetCategoryDelete = os
  .route({
    method: 'POST',
    path: '/classification/{name}/dataset/{category}/delete',
    tags: ['Classification'],
    summary: 'Delete classification dataset images',
    description:
      '**Access:** Admin role required.\n\nDeletes specific dataset images for a given classification model and category.\n    The image IDs must belong to the specified category. Returns a success message or an error if the name or category is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string(), category: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameDatasetCategoryReclassify = os
  .route({
    method: 'POST',
    path: '/classification/{name}/dataset/{category}/reclassify',
    tags: ['Classification'],
    summary: 'Reclassify a dataset image to a different category',
    description:
      '**Access:** Admin role required.\n\nMoves a single dataset image from one category to another.\n    The image is re-saved as PNG in the target category and removed from the source.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string(), category: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassificationNameDatasetOldCategoryRename = os
  .route({
    method: 'PUT',
    path: '/classification/{name}/dataset/{old_category}/rename',
    tags: ['Classification'],
    summary: 'Rename a classification category',
    description:
      '**Access:** Admin role required.\n\nRenames a classification category for a given classification model.\n    The old category must exist and the new name must be valid. Returns a success message or an error if the name is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string(), old_category: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameDatasetCategorize = os
  .route({
    method: 'POST',
    path: '/classification/{name}/dataset/categorize',
    tags: ['Classification'],
    summary: 'Categorize a classification image',
    description:
      '**Access:** Admin role required.\n\nCategorizes a specific classification image for a given classification model and category.\n    The image must exist in the specified category. Returns a success message or an error if the name or category is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameDatasetCategoryCreate = os
  .route({
    method: 'POST',
    path: '/classification/{name}/dataset/{category}/create',
    tags: ['Classification'],
    summary: 'Create an empty classification category folder',
    description:
      "**Access:** Admin role required.\n\nCreates an empty folder for a classification category.\n    This is used to create folders for categories that don't have images yet.\n    Returns a success message or an error if the name is invalid.",
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string(), category: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationNameTrainDelete = os
  .route({
    method: 'POST',
    path: '/classification/{name}/train/delete',
    tags: ['Classification'],
    summary: 'Delete classification train images',
    description:
      '**Access:** Admin role required.\n\nDeletes specific train images for a given classification model.\n    The image IDs must belong to the specified train folder. Returns a success message or an error if the name is invalid.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationGenerateExamplesState = os
  .route({
    method: 'POST',
    path: '/classification/generate_examples/state',
    tags: ['Classification'],
    summary: 'Generate state classification examples',
    description: '**Access:** Admin role required.\n\nGenerate examples for state classification.',
    successDescription: 'Successful Response',
  })
  .input(GenerateStateExamplesBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassificationGenerateExamplesObject = os
  .route({
    method: 'POST',
    path: '/classification/generate_examples/object',
    tags: ['Classification'],
    summary: 'Generate object classification examples',
    description: '**Access:** Admin role required.\n\nGenerate examples for object classification.',
    successDescription: 'Successful Response',
  })
  .input(GenerateObjectExamplesBodySchema)
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassificationName = os
  .route({
    method: 'DELETE',
    path: '/classification/{name}',
    tags: ['Classification'],
    summary: 'Delete a classification model',
    description:
      '**Access:** Admin role required.\n\nDeletes a specific classification model and all its associated data.\n    Works even if the model is not in the config (e.g., partially created during wizard).\n    Returns a success message.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ name: v.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
