import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FileVersionsOnHoldSchema,
  FilesOnHoldSchema,
  LegalHoldPolicyAssignmentFilterFieldSchema,
  LegalHoldPolicyAssignmentSchema,
  LegalHoldPolicyAssignmentsSchema,
} from '../components'

export const getLegalHoldPolicyAssignments = os
  .route({
    method: 'GET',
    path: '/legal_hold_policy_assignments',
    tags: ['Legal hold policy assignments'],
    summary: 'List legal hold policy assignments',
    description: 'Retrieves a list of items a legal hold policy has been assigned to.',
    successDescription: 'Returns a list of legal hold policy assignments.',
  })
  .input(
    v.object({
      policy_id: v.string(),
      assign_to_type: v.optional(
        v.picklist([
          'file',
          'file_version',
          'folder',
          'user',
          'ownership',
          'interactions',
          'metadata_template',
        ]),
      ),
      assign_to_id: v.optional(v.string()),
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
  .output(LegalHoldPolicyAssignmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalHoldPolicyAssignments = os
  .route({
    method: 'POST',
    path: '/legal_hold_policy_assignments',
    tags: ['Legal hold policy assignments'],
    summary: 'Assign legal hold policy',
    description:
      'Assign a legal hold to an item type of: file, file version, folder, user, ownership, interactions, or metadata template.',
    successStatus: 201,
    successDescription: 'Returns a new legal hold policy assignment.',
  })
  .input(
    v.object({
      policy_id: v.pipe(
        v.string(),
        v.description('The ID of the policy to assign.'),
        v.metadata({ examples: ['123244'] }),
      ),
      assign_to: v.pipe(
        v.object({
          type: v.pipe(
            v.picklist([
              'file',
              'file_version',
              'folder',
              'user',
              'ownership',
              'interactions',
              'metadata_template',
            ]),
            v.description('The type of item to assign the policy to.'),
            v.metadata({ examples: ['folder'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The ID of item to assign the policy to.'),
            v.metadata({ examples: ['6564564'] }),
          ),
        }),
        v.description('The item to assign the policy to.'),
      ),
      filter_fields: v.optional(
        v.pipe(
          v.array(LegalHoldPolicyAssignmentFilterFieldSchema),
          v.description(
            'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
          ),
        ),
      ),
    }),
  )
  .output(LegalHoldPolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId = os
  .route({
    method: 'GET',
    path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    tags: ['Legal hold policy assignments'],
    summary: 'Get legal hold policy assignment',
    description: 'Retrieve a legal hold policy assignment.',
    successDescription: 'Returns a legal hold policy object.',
  })
  .input(v.object({ legal_hold_policy_assignment_id: v.string() }))
  .output(LegalHoldPolicyAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}',
    tags: ['Legal hold policy assignments'],
    summary: 'Unassign legal hold policy',
    description:
      'Remove a legal hold from an item.\n\nThis is an asynchronous process. The policy will not be\nfully removed yet when the response returns.',
    successStatus: 202,
    successDescription: 'A blank response is returned if the assignment was\nsuccessfully deleted.',
  })
  .input(v.object({ legal_hold_policy_assignment_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFilesOnHold = os
  .route({
    method: 'GET',
    path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/files_on_hold',
    tags: ['Legal hold policy assignments'],
    summary: 'List files with current file versions for legal hold policy assignment',
    description:
      'Get a list of files with current file versions for a legal hold\nassignment.\n\nIn some cases you may want to get previous file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/file_versions_on_hold`\nAPI instead to return any previous versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions held for this policy ID. Instead, this API will only return the\nlatest file version held in the newly developed architecture. The `GET\n/file_version_legal_holds` API can be used to fetch current and past versions\nof files held within the legacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
    successDescription:
      'Returns the list of current file versions held under legal hold for a\nspecific legal hold policy assignment.',
  })
  .input(
    v.object({
      legal_hold_policy_assignment_id: v.string(),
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
  .output(FilesOnHoldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalHoldPolicyAssignmentsLegalHoldPolicyAssignmentIdFileVersionsOnHold = os
  .route({
    method: 'GET',
    path: '/legal_hold_policy_assignments/{legal_hold_policy_assignment_id}/file_versions_on_hold',
    tags: ['Legal hold policy assignments'],
    summary: 'List previous file versions for legal hold policy assignment',
    description:
      'Get a list of previous file versions for a legal hold\nassignment.\n\nIn some cases you may only need the latest file versions instead. In these\ncases, use the `GET  /legal_hold_policy_assignments/:id/files_on_hold` API\ninstead to return any current (latest) versions of a file for this legal hold\npolicy assignment.\n\nDue to ongoing re-architecture efforts this API might not return all files\nheld for this policy ID. Instead, this API will only return past file versions\nheld in the newly developed architecture. The `GET /file_version_legal_holds`\nAPI can be used to fetch current and past versions of files held within the\nlegacy architecture.\n\nThis endpoint does not support returning any content that is on hold due to\na Custodian collaborating on a Hub.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.',
    successDescription:
      'Returns the list of previous file versions held under legal hold for a\nspecific legal hold policy assignment.',
  })
  .input(
    v.object({
      legal_hold_policy_assignment_id: v.string(),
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
  .output(FileVersionsOnHoldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
