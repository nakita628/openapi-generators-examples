import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      path: v.optional(v.string()),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1)),
      path: v.optional(v.optional(v.string(), '')),
      context: v.optional(v.record(v.string(), v.any())),
      enabled: v.optional(v.boolean()),
      content: v.optional(v.string()),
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
  .input(
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchManagedBlueprintsInstanceUuid = os
  .route({
    method: 'PATCH',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      path: v.optional(v.optional(v.string(), '')),
      context: v.optional(v.record(v.string(), v.any())),
      enabled: v.optional(v.boolean()),
      content: v.optional(v.string()),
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
  .input(
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsInstanceUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/{instance_uuid}/used_by/',
    tags: ['managed'],
    description: 'Get a list of all objects that use this object',
  })
  .input(
    v.object({
      instance_uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsAvailable = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/available/',
    tags: ['managed'],
    description: 'Get blueprints',
  })
  .output(v.array(BlueprintFileSchema))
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
