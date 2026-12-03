import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceSchema,
  PaginatedBlueprintInstanceListSchema,
  UsedBySchema,
} from '../components'

export const getManagedBlueprints = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(
    type({
      'name?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'path?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(PaginatedBlueprintInstanceListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedBlueprints = os
  .route({
    method: 'POST',
    path: '/managed/blueprints/',
    tags: ['managed'],
    description: 'Blueprint instances',
    successStatus: 201,
  })
  .input(BlueprintInstanceRequestSchema)
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsInstanceUuid = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(type({ instance_uuid: type('string.uuid') }))
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putManagedBlueprintsInstanceUuid = os
  .route({
    method: 'PUT',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(
    type({
      instance_uuid: type('string.uuid'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'path?': type('string'),
      'context?': type({ '[string]': 'unknown' }),
      'enabled?': type('boolean'),
      'content?': type('string'),
    }),
  )
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteManagedBlueprintsInstanceUuid = os
  .route({
    method: 'DELETE',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ instance_uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchManagedBlueprintsInstanceUuid = os
  .route({
    method: 'PATCH',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(
    type({
      instance_uuid: type('string.uuid'),
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'path?': type('string'),
      'context?': type({ '[string]': 'unknown' }),
      'enabled?': type('boolean'),
      'content?': type('string'),
    }),
  )
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedBlueprintsInstanceUuidApply = os
  .route({
    method: 'POST',
    path: '/managed/blueprints/{instance_uuid}/apply/',
    tags: ['managed'],
    description: 'Apply a blueprint',
  })
  .input(type({ instance_uuid: type('string.uuid') }))
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsInstanceUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/{instance_uuid}/used_by/',
    tags: ['managed'],
    description: 'Get a list of all objects that use this object',
  })
  .input(type({ instance_uuid: type('string.uuid') }))
  .output(type(UsedBySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsAvailable = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/available/',
    tags: ['managed'],
    description: 'Get blueprints',
  })
  .output(type(BlueprintFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedBlueprintsImport = os
  .route({
    method: 'POST',
    path: '/managed/blueprints/import/',
    tags: ['managed'],
    description: 'Import blueprint from .yaml file and apply it once, without creating an instance',
  })
  .output(BlueprintImportResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postManagedBlueprintsValidate = os
  .route({
    method: 'POST',
    path: '/managed/blueprints/validate/',
    tags: ['managed'],
    description: 'Validate blueprint from .yaml file and return any errors',
  })
  .output(BlueprintImportResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
