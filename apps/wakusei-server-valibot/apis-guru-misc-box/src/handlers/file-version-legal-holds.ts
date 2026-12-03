import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileVersionLegalHoldSchema, FileVersionLegalHoldsSchema } from '../components'

export const getFileVersionLegalHolds = os
  .route({
    method: 'GET',
    path: '/file_version_legal_holds',
    tags: ['File version legal holds'],
    summary: 'List file version legal holds',
    description:
      'Get a list of file versions on legal hold for a legal hold\nassignment.\n\nDue to ongoing re-architecture efforts this API might not return all file\nversions for this policy ID.\n\nInstead, this API will only return file versions held in the legacy\narchitecture. Two new endpoints will available to request any file versions\nheld in the new architecture.\n\nFor file versions held in the new architecture, the `GET\n/legal_hold_policy_assignments/:id/file_versions_on_hold` API can be used to\nreturn all past file versions available for this policy assignment, and the\n`GET /legal_hold_policy_assignments/:id/files_on_hold` API can be used to\nreturn any current (latest) versions of a file under legal hold.\n\nThe `GET /legal_hold_policy_assignments?policy_id={id}` API can be used to\nfind a list of policy assignments for a given policy ID.\n\nOnce the re-architecture is completed this API will be deprecated.',
    successDescription:
      'Returns the list of file version legal holds for a specific legal\nhold policy.',
  })
  .input(
    v.object({
      policy_id: v.string(),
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
  .output(FileVersionLegalHoldsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileVersionLegalHoldsFileVersionLegalHoldId = os
  .route({
    method: 'GET',
    path: '/file_version_legal_holds/{file_version_legal_hold_id}',
    tags: ['File version legal holds'],
    summary: 'Get file version legal hold',
    description: 'Retrieves information about the legal hold policies\nassigned to a file version.',
    successDescription: 'Returns the legal hold policy assignments for the file version.',
  })
  .input(v.object({ file_version_legal_hold_id: v.string() }))
  .output(FileVersionLegalHoldSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
