import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileVersionRetentionSchema, FileVersionRetentionsSchema } from '../components'

export const getFileVersionRetentions = os
  .route({
    method: 'GET',
    path: '/file_version_retentions',
    tags: ['File version retentions'],
    summary: 'List file version retentions',
    description:
      'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
    successDescription: 'Returns a list of all file version retentions for the enterprise.',
  })
  .input(
    v.object({
      file_id: v.optional(v.string()),
      file_version_id: v.optional(v.string()),
      policy_id: v.optional(v.string()),
      disposition_action: v.optional(v.picklist(['permanently_delete', 'remove_retention'])),
      disposition_before: v.optional(v.string()),
      disposition_after: v.optional(v.string()),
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
      marker: v.optional(v.string()),
    }),
  )
  .output(FileVersionRetentionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFileVersionRetentionsFileVersionRetentionId = os
  .route({
    method: 'GET',
    path: '/file_version_retentions/{file_version_retention_id}',
    tags: ['File version retentions'],
    summary: 'Get retention on file',
    description:
      'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
    successDescription: 'Returns a file version retention object.',
  })
  .input(v.object({ file_version_retention_id: v.string() }))
  .output(FileVersionRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
