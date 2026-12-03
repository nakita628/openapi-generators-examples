import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      path: z.string().exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ instance_uuid: z.uuid() }))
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
    z.object({
      instance_uuid: z.uuid(),
      name: z.string().min(1),
      path: z.string().default('').exactOptional(),
      context: z.record(z.string(), z.any()).exactOptional(),
      enabled: z.boolean().exactOptional(),
      content: z.string().exactOptional(),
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
  .input(z.object({ instance_uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchManagedBlueprintsInstanceUuid = os
  .route({
    method: 'PATCH',
    path: '/managed/blueprints/{instance_uuid}/',
    tags: ['managed'],
    description: 'Blueprint instances',
  })
  .input(
    z.object({
      instance_uuid: z.uuid(),
      name: z.string().min(1).exactOptional(),
      path: z.string().default('').exactOptional(),
      context: z.record(z.string(), z.any()).exactOptional(),
      enabled: z.boolean().exactOptional(),
      content: z.string().exactOptional(),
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
  .input(z.object({ instance_uuid: z.uuid() }))
  .output(BlueprintInstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsInstanceUuidUsedBy = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/{instance_uuid}/used_by/',
    tags: ['managed'],
    description: 'Get a list of all objects that use this object',
  })
  .input(z.object({ instance_uuid: z.uuid() }))
  .output(z.array(UsedBySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getManagedBlueprintsAvailable = os
  .route({
    method: 'GET',
    path: '/managed/blueprints/available/',
    tags: ['managed'],
    description: 'Get blueprints',
  })
  .output(z.array(BlueprintFileSchema))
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
