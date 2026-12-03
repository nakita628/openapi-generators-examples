import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      policy_id: type('string'),
      'assign_to_type?': type(
        "'file' | 'file_version' | 'folder' | 'user' | 'ownership' | 'interactions' | 'metadata_template'",
      ),
      'assign_to_id?': type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      policy_id: type('string').describe('The ID of the policy to assign.'),
      assign_to: type({
        type: type(
          "'file' | 'file_version' | 'folder' | 'user' | 'ownership' | 'interactions' | 'metadata_template'",
        ).describe('The type of item to assign the policy to.'),
        id: type('string').describe('The ID of item to assign the policy to.'),
      }).describe('The item to assign the policy to.'),
      'filter_fields?': type(LegalHoldPolicyAssignmentFilterFieldSchema)
        .array()
        .describe(
          'List of metadata template field filters. Only required when `assign_to.type` is `metadata_template`.',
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
  .input(type({ legal_hold_policy_assignment_id: type('string') }))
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
  .input(type({ legal_hold_policy_assignment_id: type('string') }))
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
    type({
      legal_hold_policy_assignment_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      legal_hold_policy_assignment_id: type('string'),
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(FileVersionsOnHoldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
