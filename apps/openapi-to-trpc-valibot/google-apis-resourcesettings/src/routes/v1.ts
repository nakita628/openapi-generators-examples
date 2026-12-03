import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GoogleCloudResourcesettingsV1ListSettingsResponseSchema,
  GoogleCloudResourcesettingsV1SettingMetadataSchema,
  GoogleCloudResourcesettingsV1SettingSchema,
  GoogleCloudResourcesettingsV1ValueSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        view: v.optional(
          v.picklist([
            'SETTING_VIEW_UNSPECIFIED',
            'SETTING_VIEW_BASIC',
            'SETTING_VIEW_EFFECTIVE_VALUE',
            'SETTING_VIEW_LOCAL_VALUE',
          ]),
        ),
      }),
    )
    .output(GoogleCloudResourcesettingsV1SettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        effectiveValue: v.optional(
          v.pipe(
            GoogleCloudResourcesettingsV1ValueSchema,
            v.description(
              "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
            ),
          ),
        ),
        localValue: v.optional(
          v.pipe(
            GoogleCloudResourcesettingsV1ValueSchema,
            v.description(
              'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            GoogleCloudResourcesettingsV1SettingMetadataSchema,
            v.description(
              'Output only. Metadata about a setting which is not editable by the end user.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(GoogleCloudResourcesettingsV1SettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentSettings: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        view: v.optional(
          v.picklist([
            'SETTING_VIEW_UNSPECIFIED',
            'SETTING_VIEW_BASIC',
            'SETTING_VIEW_EFFECTIVE_VALUE',
            'SETTING_VIEW_LOCAL_VALUE',
          ]),
        ),
      }),
    )
    .output(GoogleCloudResourcesettingsV1ListSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
