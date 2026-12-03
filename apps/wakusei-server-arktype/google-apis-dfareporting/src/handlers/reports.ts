import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileSchema } from '../components'

export const getReportsReportIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/reports/{reportId}/files/{fileId}',
    tags: ['files'],
    description:
      'Retrieves a report file by its report ID and file ID. This method supports media download.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      reportId: type('string'),
      fileId: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
