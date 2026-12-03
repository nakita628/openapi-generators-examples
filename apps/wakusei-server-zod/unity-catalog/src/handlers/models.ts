import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      catalog_name: z.string().exactOptional(),
      schema_name: z.string().exactOptional(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(50),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
    z.object({
      full_name: z.string(),
      include_browse: z.stringbool().default(false).exactOptional(),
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
  .input(z.object({ full_name: z.string(), force: z.stringbool().exactOptional() }))
  .output(z.any())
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
    z.object({
      full_name: z.string(),
      owner: z
        .string()
        .meta({
          description:
            'Username of the new owner. Only a metastore admin can transfer a model to another user.',
        })
        .exactOptional(),
      comment: z
        .string()
        .meta({ description: 'User-provided free-form text description.' })
        .exactOptional(),
      new_name: z.string().meta({ description: 'New name for the model.' }).exactOptional(),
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
    z.object({
      full_name: z.string(),
      max_results: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().max(50),
        )
        .exactOptional(),
      page_token: z.string().exactOptional(),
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
  .input(z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.any())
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
    z.object({
      full_name: z.string(),
      version: z.coerce.bigint().pipe(z.int64()),
      comment: z
        .string()
        .meta({ description: 'User-provided free-form text description.' })
        .exactOptional(),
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
  .input(z.object({ full_name: z.string(), version: z.coerce.bigint().pipe(z.int64()) }))
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
