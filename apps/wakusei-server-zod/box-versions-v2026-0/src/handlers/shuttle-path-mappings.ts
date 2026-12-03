import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingsSchema,
} from '../components'

export const getShuttlePathMappings = os
  .route({
    method: 'GET',
    path: '/shuttle_path_mappings',
    tags: ['Shuttle'],
    summary: 'List shuttle path mappings',
    description:
      'Returns a paginated list of path mappings for the shuttle job identified\nby `job_id`.',
    successDescription: 'Returns a paginated list of shuttle path mappings.',
  })
  .input(
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(ShuttlePathMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttlePathMappings = os
  .route({
    method: 'POST',
    path: '/shuttle_path_mappings',
    tags: ['Shuttle'],
    summary: 'Create shuttle path mapping',
    description:
      'Creates a path mapping that connects a source location on the migrated\nsystem to a destination in Box for the given shuttle job.',
    successStatus: 201,
    successDescription: 'Returns the newly created shuttle path mapping.',
  })
  .input(ShuttlePathMappingCreateRequestSchema)
  .output(ShuttlePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttlePathMappingsShuttlePathMappingId = os
  .route({
    method: 'GET',
    path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle path mapping by ID',
    description:
      'Returns details for a single shuttle path mapping identified by its ID,\nincluding the source location and destination, if any.',
    successDescription: 'Returns the shuttle path mapping.',
  })
  .input(z.object({ shuttle_path_mapping_id: z.string() }))
  .output(ShuttlePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShuttlePathMappingsShuttlePathMappingId = os
  .route({
    method: 'PUT',
    path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Update shuttle path mapping',
    description:
      'Updates the mutable properties of an existing shuttle path mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
    successDescription: 'Returns the updated shuttle path mapping.',
  })
  .input(
    z.object({
      shuttle_path_mapping_id: z.string(),
      is_path_skipped: z
        .boolean()
        .meta({
          description: 'Whether this source path should be skipped during the migration.',
          examples: [true],
        })
        .exactOptional(),
      source: z
        .intersection(
          ShuttlePathMappingLocationInputSchema,
          z.any().meta({ description: 'The source location to migrate from.' }),
        )
        .exactOptional(),
      target: z
        .xor([
          ShuttlePathMappingTargetLocationInputSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ])
        .meta({
          description:
            'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
          examples: [
            { type: 'account', path: '/HR Migration', account: { email: 'admin@company.box.com' } },
          ],
        })
        .exactOptional(),
    }),
  )
  .output(ShuttlePathMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShuttlePathMappingsShuttlePathMappingId = os
  .route({
    method: 'DELETE',
    path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Delete shuttle path mapping',
    description:
      'Permanently deletes the shuttle path mapping identified by its ID. This\ndoes not affect content that has already been migrated.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the shuttle path mapping was\nsuccessfully deleted.',
  })
  .input(z.object({ shuttle_path_mapping_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
