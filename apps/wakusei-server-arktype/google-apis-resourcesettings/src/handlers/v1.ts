import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
  GoogleCloudResourcesettingsV1SettingMetadataSchema,
  GoogleCloudResourcesettingsV1SettingSchema,
  GoogleCloudResourcesettingsV1ValueSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Returns a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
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
      'view?': type(
        "'SETTING_VIEW_UNSPECIFIED' | 'SETTING_VIEW_BASIC' | 'SETTING_VIEW_EFFECTIVE_VALUE' | 'SETTING_VIEW_LOCAL_VALUE'",
      ),
    }),
  )
  .output(GoogleCloudResourcesettingsV1SettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['projects'],
    description:
      'Updates a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.FAILED_PRECONDITION` if the setting is flagged as read only. Returns a `google.rpc.Status` with `google.rpc.Code.ABORTED` if the etag supplied in the request does not match the persisted etag of the setting value. On success, the response will contain only `name`, `local_value` and `etag`. The `metadata` and `effective_value` cannot be updated through this API. Note: the supplied setting will perform a full overwrite of the `local_value` field.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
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
      'effectiveValue?': GoogleCloudResourcesettingsV1ValueSchema,
      'etag?': type('string').describe(
        'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
      ),
      'localValue?': GoogleCloudResourcesettingsV1ValueSchema,
      'metadata?': GoogleCloudResourcesettingsV1SettingMetadataSchema,
    }),
  )
  .output(GoogleCloudResourcesettingsV1SettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ParentSettings = os
  .route({
    method: 'GET',
    path: '/v1/{parent}/settings',
    tags: ['projects'],
    description: 'Lists all the settings that are available on the Cloud resource `parent`.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      parent: type('string'),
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': type('string'),
      'view?': type(
        "'SETTING_VIEW_UNSPECIFIED' | 'SETTING_VIEW_BASIC' | 'SETTING_VIEW_EFFECTIVE_VALUE' | 'SETTING_VIEW_LOCAL_VALUE'",
      ),
    }),
  )
  .output(GoogleCloudResourcesettingsV1ListSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
