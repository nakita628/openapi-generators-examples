import { os } from '@orpc/server'
import { type } from 'arktype'
import { ColumnsSchema } from '../components'

export const getMetadataReportTypeColumns = os
  .route({
    method: 'GET',
    path: '/metadata/{reportType}/columns',
    tags: ['metadata'],
    description: 'Lists all columns for a report type',
    successDescription: 'Successful response',
  })
  .input(
    type({
      reportType: type('string'),
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(ColumnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
