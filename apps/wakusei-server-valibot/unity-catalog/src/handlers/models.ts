import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateModelVersionSchema,
  CreateRegisteredModelSchema,
  ListModelVersionsResponseSchema,
  ListRegisteredModelsResponseSchema,
  ModelVersionInfoSchema,
  RegisteredModelInfoSchema,
} from '../components'

export const getModels = os
  .route({
    method: 'GET',
    path: '/models',
    tags: ['RegisteredModels'],
    summary: 'List models',
    description:
      'Gets a paginated list of all available models either under the specified parent catalog and schema, or all models stored in UC.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The models list was successfully retrieved.',
  })
  .input(
    v.object({
      catalog_name: v.optional(v.string()),
      schema_name: v.optional(v.string()),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(50),
        ),
      ),
      page_token: v.optional(v.string()),
      include_browse: v.optional(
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
  .output(ListRegisteredModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModels = os
  .route({
    method: 'POST',
    path: '/models',
    tags: ['RegisteredModels'],
    summary:
      'Create a model.\nWARNING: This API is experimental and will change in future versions.\n',
    description:
      'Creates a new model instance.\nWARNING: This API is experimental and will change in future versions.\n',
    successDescription: 'The new registered model was successfully created.',
  })
  .input(CreateRegisteredModelSchema)
  .output(RegisteredModelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsFullName = os
  .route({
    method: 'GET',
    path: '/models/{full_name}',
    tags: ['RegisteredModels'],
    summary: 'Get a specified registered model',
    description: 'Gets a fully specified registered model.\n',
    successDescription: 'The registered model was successfully retrieved.',
  })
  .input(
    v.object({
      full_name: v.string(),
      include_browse: v.optional(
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
  .output(RegisteredModelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsFullName = os
  .route({
    method: 'DELETE',
    path: '/models/{full_name}',
    tags: ['RegisteredModels'],
    summary: 'Delete a specified registered model.',
    description:
      'Deletes a fully specified registered model. All versions of the model must have already been deleted.\n',
    successDescription: 'The registered model was successfully deleted.',
  })
  .input(
    v.object({
      full_name: v.string(),
      force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsFullName = os
  .route({
    method: 'PATCH',
    path: '/models/{full_name}',
    tags: ['RegisteredModels'],
    summary: 'Update a registered model',
    description: 'Updates the specified registered model.\n',
    successDescription: 'The registered model was successfully updated.',
  })
  .input(
    v.object({
      full_name: v.string(),
      owner: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Username of the new owner. Only a metastore admin can transfer a model to another user.',
          ),
        ),
      ),
      comment: v.optional(
        v.pipe(v.string(), v.description('User-provided free-form text description.')),
      ),
      new_name: v.optional(v.pipe(v.string(), v.description('New name for the model.'))),
    }),
  )
  .output(RegisteredModelInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postModelsVersions = os
  .route({
    method: 'POST',
    path: '/models/versions',
    tags: ['ModelVersions'],
    summary: 'Create a model version.\n',
    description: 'Creates a new model version instance.\n',
    successDescription: 'The new model version was successfully created.',
  })
  .input(CreateModelVersionSchema)
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsFullNameVersions = os
  .route({
    method: 'GET',
    path: '/models/{full_name}/versions',
    tags: ['ModelVersions'],
    summary: 'List model versions of the specified registered model.',
    description:
      'Gets the paginated list of all available model versions under the specified registered model.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
    successDescription: 'The model versions list was successfully retrieved.',
  })
  .input(
    v.object({
      full_name: v.string(),
      max_results: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(50),
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(ListModelVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getModelsFullNameVersionsVersion = os
  .route({
    method: 'GET',
    path: '/models/{full_name}/versions/{version}',
    tags: ['ModelVersions'],
    summary: 'Get a model version',
    description: 'Gets a specific model version for a specific model.\n',
    successDescription: 'The model version was successfully retrieved.',
  })
  .input(
    v.object({
      full_name: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteModelsFullNameVersionsVersion = os
  .route({
    method: 'DELETE',
    path: '/models/{full_name}/versions/{version}',
    tags: ['ModelVersions'],
    summary: 'Delete a model version',
    description: 'Deletes the specified model version.\n',
    successDescription: 'The model version was successfully deleted.',
  })
  .input(
    v.object({
      full_name: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsFullNameVersionsVersion = os
  .route({
    method: 'PATCH',
    path: '/models/{full_name}/versions/{version}',
    tags: ['ModelVersions'],
    summary: 'Update a model version',
    description: 'Updates the specified model version.\n',
    successDescription: 'The model version was successfully updated.',
  })
  .input(
    v.object({
      full_name: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      comment: v.optional(
        v.pipe(v.string(), v.description('User-provided free-form text description.')),
      ),
    }),
  )
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchModelsFullNameVersionsVersionFinalize = os
  .route({
    method: 'PATCH',
    path: '/models/{full_name}/versions/{version}/finalize',
    tags: ['ModelVersions'],
    summary: 'Finalize a model version',
    description: 'Finalizes the status of the specified model version.\n',
    successDescription: 'The model version was successfully finalized.',
  })
  .input(
    v.object({
      full_name: v.string(),
      version: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
