import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      policy_id: v.pipe(
        v.string(),
        v.description('The ID of the retention policy to assign.'),
        v.metadata({ examples: ['173463'] }),
      ),
      assign_to: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist(['enterprise', 'folder', 'metadata_template']),
            v.description('The type of item to assign the policy to.'),
            v.metadata({ examples: ['metadata_template'] }),
          ),
          id: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of item to assign the policy to.\nSet to `null` or omit when `type` is set to\n`enterprise`.',
              ),
              v.metadata({ examples: ['6564564'] }),
            ),
          ),
        }),
        v.description('The item to assign the policy to.'),
      ),
      filter_fields: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(
                  v.string(),
                  v.description('The metadata attribute key id.'),
                  v.metadata({ examples: ['a0f4ee4e-1dc1-4h90-a8a9-aef55fc681d4'] }),
                ),
                value: v.pipe(
                  v.string(),
                  v.description(
                    'The metadata attribute field id. For value, only\nenum and multiselect types are supported.',
                  ),
                  v.metadata({ examples: ['0c27b756-0p87-4fe0-a43a-59fb661ccc4e'] }),
                ),
              }),
            ),
          ),
          v.description(
            'If the `assign_to` type is `metadata_template`,\nthen optionally add the `filter_fields` parameter which will\nrequire an array of objects with a field entry and a value entry.\nCurrently only one object of `field` and `value` is supported.',
          ),
        ),
      ),
      start_date_field: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "The date the retention policy assignment begins.\n\nIf the `assigned_to` type is `metadata_template`,\nthis field can be a date field's metadata attribute key id.",
          ),
          v.metadata({ examples: ['upload_date'] }),
        ),
      ),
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
    v.object({
      retention_policy_assignment_id: v.string(),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ retention_policy_assignment_id: v.string() }))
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
    v.object({
      retention_policy_assignment_id: v.string(),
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
    v.object({
      retention_policy_assignment_id: v.string(),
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
  .output(FilesUnderRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
