import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      job_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
  .input(z.object({ shuttle_subject_mapping_id: z.string() }))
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
    z.object({
      shuttle_subject_mapping_id: z.string(),
      is_subject_skipped: z
        .boolean()
        .meta({
          description: 'Whether this subject should be skipped during the migration.',
          examples: [true],
        })
        .exactOptional(),
      target: z
        .xor([
          ShuttleTargetSubjectInputSchema,
          z
            .strictObject({})
            .nullable()
            .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
        ])
        .meta({
          description:
            'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
          examples: [{ type: 'user', id: '12345678' }],
        })
        .exactOptional(),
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
  .input(z.object({ shuttle_subject_mapping_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
