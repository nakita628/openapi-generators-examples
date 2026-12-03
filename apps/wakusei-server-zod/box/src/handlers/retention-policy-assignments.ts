import { os } from '@orpc/server'
import * as z from 'zod'
import { FilesUnderRetentionSchema, RetentionPolicyAssignmentSchema } from '../components'

export const postRetentionPolicyAssignments = os
  .route({
    method: 'POST',
    path: '/retention_policy_assignments',
    tags: ['Retention policy assignments'],
    summary: 'Assign retention policy',
    description: 'Assigns a retention policy to an item.',
    successStatus: 201,
    successDescription: 'Returns a new retention policy assignment object.',
  })
  .input(
    z.object({
      policy_id: z
        .string()
        .meta({ description: 'The ID of the retention policy to assign.', examples: ['173463'] }),
      assign_to: z
        .object({
          type: z
            .enum(['enterprise', 'folder', 'metadata_template'])
            .meta({
              description: 'The type of item to assign the policy to.',
              examples: ['metadata_template'],
            }),
          id: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
              examples: ['6564564'],
            })
            .exactOptional(),
        })
        .meta({ description: 'The item to assign the policy to.' }),
      filter_fields: z
        .array(
          z.object({
            field: z
              .string()
              .meta({
                description: 'The metadata attribute key id.',
                examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'],
              })
              .exactOptional(),
            value: z
              .string()
              .meta({
                description:
                  'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'],
              })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
        })
        .exactOptional(),
      start_date_field: z
        .string()
        .meta({
          description:
            "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
          examples: ['upload_date'],
        })
        .exactOptional(),
    }),
  )
  .output(RetentionPolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentId = os
  .route({
    method: 'GET',
    path: '/retention_policy_assignments/{retention_policy_assignment_id}',
    tags: ['Retention policy assignments'],
    summary: 'Get retention policy assignment',
    description: 'Retrieves a retention policy assignment.',
    successDescription: 'Returns the retention policy assignment object.',
  })
  .input(
    z.object({
      retention_policy_assignment_id: z.string(),
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(RetentionPolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRetentionPolicyAssignmentsRetentionPolicyAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/retention_policy_assignments/{retention_policy_assignment_id}',
    tags: ['Retention policy assignments'],
    summary: 'Remove retention policy assignment',
    description: 'Removes a retention policy assignment\napplied to content.',
    successStatus: 204,
    successDescription:
      'Returns an empty response when the policy assignment\nis successfully deleted.',
  })
  .input(z.object({ retention_policy_assignment_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFilesUnderRetention = os
  .route({
    method: 'GET',
    path: '/retention_policy_assignments/{retention_policy_assignment_id}/files_under_retention',
    tags: ['Retention policy assignments'],
    summary: 'Get files under retention',
    description: 'Returns a list of files under retention for a retention policy assignment.',
    successDescription:
      'Returns a list of files under retention that are associated with the\nspecified retention policy assignment.',
  })
  .input(
    z.object({
      retention_policy_assignment_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(FilesUnderRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetentionPolicyAssignmentsRetentionPolicyAssignmentIdFileVersionsUnderRetention = os
  .route({
    method: 'GET',
    path: '/retention_policy_assignments/{retention_policy_assignment_id}/file_versions_under_retention',
    tags: ['Retention policy assignments'],
    summary: 'Get file versions under retention',
    description:
      'Returns a list of file versions under retention for a retention policy\nassignment.',
    successDescription:
      'Returns a list of file versions under retention that are associated with\nthe specified retention policy assignment.',
  })
  .input(
    z.object({
      retention_policy_assignment_id: z.string(),
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
    }),
  )
  .output(FilesUnderRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
