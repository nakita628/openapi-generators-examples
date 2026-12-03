import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'file_id?': type('string'),
      'file_version_id?': type('string'),
      'policy_id?': type('string'),
      'disposition_action?': type("'permanently_delete' | 'remove_retention'"),
      'disposition_before?': type('string'),
      'disposition_after?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'marker?': type('string'),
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
  .input(type({ file_version_retention_id: type('string') }))
  .output(FileVersionRetentionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
