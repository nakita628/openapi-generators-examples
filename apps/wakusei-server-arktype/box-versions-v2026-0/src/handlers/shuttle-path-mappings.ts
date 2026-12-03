import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      job_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ shuttle_path_mapping_id: type('string') }))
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
    type({
      shuttle_path_mapping_id: type('string'),
      'is_path_skipped?': type('boolean').describe(
        'Whether this source path should be skipped during the migration.',
      ),
      'source?': type(ShuttlePathMappingLocationInputSchema).and(
        type('unknown').describe('The source location to migrate from.'),
      ),
      'target?': type(ShuttlePathMappingTargetLocationInputSchema)
        .or(
          type(type({ '+': 'reject' }))
            .or('null')
            .describe('The definition for a null schema type in OpenAPI `3.0`.'),
        )
        .describe(
          'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
        ),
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
  .input(type({ shuttle_path_mapping_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
