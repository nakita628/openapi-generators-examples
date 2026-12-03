import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleTargetSubjectInputSchema,
} from '../components'

export const getShuttleSubjectMappings = os
  .route({
    method: 'GET',
    path: '/shuttle_subject_mappings',
    tags: ['Shuttle'],
    summary: 'List shuttle subject mappings',
    description:
      'Returns a paginated list of subject mappings for the shuttle job identified\nby `job_id`.',
    successDescription: 'Returns a paginated list of shuttle subject mappings.',
  })
  .input(
    v.object({
      job_id: v.string(),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  )
  .output(ShuttleSubjectMappingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleSubjectMappings = os
  .route({
    method: 'POST',
    path: '/shuttle_subject_mappings',
    tags: ['Shuttle'],
    summary: 'Create shuttle subject mapping',
    description:
      'Creates a subject mapping that connects a discovered source subject to a\nBox user or group for the given shuttle job.',
    successStatus: 201,
    successDescription: 'Returns the newly created shuttle subject mapping.',
  })
  .input(ShuttleSubjectMappingCreateRequestSchema)
  .output(ShuttleSubjectMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleSubjectMappingsShuttleSubjectMappingId = os
  .route({
    method: 'GET',
    path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Get shuttle subject mapping by ID',
    description:
      'Returns details for a single shuttle subject mapping identified by its ID,\nincluding the source subject and Box target, if any.',
    successDescription: 'Returns the shuttle subject mapping.',
  })
  .input(v.object({ shuttle_subject_mapping_id: v.string() }))
  .output(ShuttleSubjectMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShuttleSubjectMappingsShuttleSubjectMappingId = os
  .route({
    method: 'PUT',
    path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Update shuttle subject mapping',
    description:
      'Updates the mutable properties of an existing shuttle subject mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
    successDescription: 'Returns the updated shuttle subject mapping.',
  })
  .input(
    v.object({
      shuttle_subject_mapping_id: v.string(),
      is_subject_skipped: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this subject should be skipped during the migration.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.union([
            ShuttleTargetSubjectInputSchema,
            v.pipe(
              v.nullable(v.partial(v.strictObject({}))),
              v.description('The definition for a null schema type in OpenAPI `3.0`.'),
            ),
          ]),
          v.description(
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
          ),
          v.metadata({ examples: [{ type: 'user', id: '12345678' }] }),
        ),
      ),
    }),
  )
  .output(ShuttleSubjectMappingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShuttleSubjectMappingsShuttleSubjectMappingId = os
  .route({
    method: 'DELETE',
    path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
    tags: ['Shuttle'],
    summary: 'Delete shuttle subject mapping',
    description: 'Permanently deletes the shuttle subject mapping identified by its ID.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the shuttle subject mapping was\nsuccessfully deleted.',
  })
  .input(v.object({ shuttle_subject_mapping_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
