import { os } from '@orpc/server'
import { type } from 'arktype'
import { AppListSchema, AppSchema } from '../components'

export const getApps = os
  .route({
    method: 'GET',
    path: '/apps',
    tags: ['apps'],
    description: "Lists a user's installed apps.",
    successDescription: 'Successful response',
  })
  .input(
    type({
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
      'appFilterExtensions?': type('string'),
      'appFilterMimeTypes?': type('string'),
      'languageCode?': type('string'),
    }),
  )
  .output(AppListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsAppId = os
  .route({
    method: 'GET',
    path: '/apps/{appId}',
    tags: ['apps'],
    description: 'Gets a specific app.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      appId: type('string'),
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
  .output(AppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
