import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
  GoogleCloudResourcesettingsV1SettingMetadataSchema,
  GoogleCloudResourcesettingsV1SettingSchema,
  GoogleCloudResourcesettingsV1ValueSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Returns a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z
          .enum([
            'SETTING_VIEW_UNSPECIFIED',
            'SETTING_VIEW_BASIC',
            'SETTING_VIEW_EFFECTIVE_VALUE',
            'SETTING_VIEW_LOCAL_VALUE',
          ])
          .exactOptional(),
      }),
    )
    .output(GoogleCloudResourcesettingsV1SettingSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates a specified setting. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the setting does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.FAILED_PRECONDITION` if the setting is flagged as read only. Returns a `google.rpc.Status` with `google.rpc.Code.ABORTED` if the etag supplied in the request does not match the persisted etag of the setting value. On success, the response will contain only `name`, `local_value` and `etag`. The `metadata` and `effective_value` cannot be updated through this API. Note: the supplied setting will perform a full overwrite of the `local_value` field.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        effectiveValue: GoogleCloudResourcesettingsV1ValueSchema.exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
          })
          .exactOptional(),
        localValue: GoogleCloudResourcesettingsV1ValueSchema.exactOptional(),
        metadata: GoogleCloudResourcesettingsV1SettingMetadataSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudResourcesettingsV1SettingSchema),
  getV1ParentSettings: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/settings',
      tags: ['projects'],
      description: 'Lists all the settings that are available on the Cloud resource `parent`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z
          .enum([
            'SETTING_VIEW_UNSPECIFIED',
            'SETTING_VIEW_BASIC',
            'SETTING_VIEW_EFFECTIVE_VALUE',
            'SETTING_VIEW_LOCAL_VALUE',
          ])
          .exactOptional(),
      }),
    )
    .output(GoogleCloudResourcesettingsV1ListSettingsResponseSchema),
}
