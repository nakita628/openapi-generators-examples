import { os } from '@orpc/server'
import { type } from 'arktype'
import { GoogleBytestreamMediaSchema } from '../components'

export const getDownloadResourceName = os
  .route({
    method: 'GET',
    path: '/download/{resourceName}',
    tags: ['media'],
    description:
      'Downloads media. Download is supported on the URI `/download/{resource_name=**}?alt=media.` **Note**: Download requests will not be successful without including `alt=media` query string.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      resourceName: type('string'),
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
  .output(GoogleBytestreamMediaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
