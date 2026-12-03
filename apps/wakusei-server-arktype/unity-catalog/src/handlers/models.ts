import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'catalog_name?': type('string'),
      'schema_name?': type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      full_name: type('string'),
      'include_browse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      full_name: type('string'),
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('unknown'))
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
    type({
      full_name: type('string'),
      'owner?': type('string').describe(
        'Username of the new owner. Only a metastore admin can transfer a model to another user.',
      ),
      'comment?': type('string').describe('User-provided free-form text description.'),
      'new_name?': type('string').describe('New name for the model.'),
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
    type({
      full_name: type('string'),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 50'),
      'page_token?': type('string'),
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
    type({
      full_name: type('string'),
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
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
    type({
      full_name: type('string'),
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type('unknown'))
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
    type({
      full_name: type('string'),
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'comment?': type('string').describe('User-provided free-form text description.'),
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
    type({
      full_name: type('string'),
      version: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ModelVersionInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
