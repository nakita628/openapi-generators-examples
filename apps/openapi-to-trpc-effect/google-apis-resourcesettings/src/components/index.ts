import { Schema } from 'effect'

export const GoogleCloudResourcesettingsV1ValueEnumValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of this enum' })),
}).annotate({
  description:
    'A enum value that can hold any enum type setting values. Each enum type is represented by a number, this representation is stored in the definitions.',
})

export type GoogleCloudResourcesettingsV1ValueEnumValueSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueEnumValueSchema
>

export const GoogleCloudResourcesettingsV1ValueStringMapSchema = Schema.Struct({
  mappings: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'The key-value pairs in the map',
    }),
  ),
}).annotate({
  description:
    'A string->string map value that can hold a map of string keys to string values. The maximum length of each string is 200 characters and there can be a maximum of 50 key-value pairs in the map.',
})

export type GoogleCloudResourcesettingsV1ValueStringMapSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueStringMapSchema
>

export const GoogleCloudResourcesettingsV1ValueStringSetSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The strings in the set' }),
  ),
}).annotate({
  description:
    'A string set value that can hold a set of strings. The maximum length of each string is 200 characters and there can be a maximum of 50 strings in the string set.',
})

export type GoogleCloudResourcesettingsV1ValueStringSetSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueStringSetSchema
>

export const GoogleCloudResourcesettingsV1ValueSchema = Schema.Struct({
  booleanValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines this value as being a boolean value.' }),
  ),
  durationValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines this value as being a Duration.' }),
  ),
  enumValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueEnumValueSchema.annotate({
      description: 'Defines this value as being a Enum.',
    }),
  ),
  stringMapValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueStringMapSchema.annotate({
      description: 'Defines this value as being a StringMap.',
    }),
  ),
  stringSetValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueStringSetSchema.annotate({
      description: 'Defines this value as being a StringSet.',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines this value as being a string value.' }),
  ),
}).annotate({ description: 'The data in a setting value.' })

export type GoogleCloudResourcesettingsV1ValueSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ValueSchema
>

export const GoogleCloudResourcesettingsV1SettingMetadataSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
      'DATA_TYPE_UNSPECIFIED',
      'BOOLEAN',
      'STRING',
      'STRING_SET',
      'ENUM_VALUE',
      'DURATION_VALUE',
      'STRING_MAP',
    ]).annotate({ description: 'The data type for this setting.' }),
  ),
  defaultValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        'The value provided by Setting.effective_value if no setting value is explicitly set. Note: not all settings have a default value.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A detailed description of what this setting does.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable name for this setting.' }),
  ),
  readOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A flag indicating that values of this setting cannot be modified. See documentation for the specific setting for updates and reasons.',
    }),
  ),
}).annotate({ description: 'Metadata about a setting which is not editable by the end user.' })

export type GoogleCloudResourcesettingsV1SettingMetadataSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1SettingMetadataSchema
>

export const GoogleCloudResourcesettingsV1SettingSchema = Schema.Struct({
  effectiveValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        "Output only. The effective value of the setting at the given parent resource, evaluated based on the resource hierarchy The effective value evaluates to one of the following options, in this order. If an option is not valid or doesn't exist, then the next option is used: 1. The local setting value on the given resource: Setting.local_value 2. If one of the given resource's ancestors in the resource hierarchy have a local setting value, the local value at the nearest such ancestor. 3. The setting's default value: SettingMetadata.default_value 4. An empty value, defined as a `Value` with all fields unset. The data type of Value must always be consistent with the data type defined in Setting.metadata.",
      readOnly: true,
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A fingerprint used for optimistic concurrency. See UpdateSetting for more details.',
    }),
  ),
  localValue: Schema.optionalKey(
    GoogleCloudResourcesettingsV1ValueSchema.annotate({
      description:
        'The configured value of the setting at the given parent resource, ignoring the resource hierarchy. The data type of Value must always be consistent with the data type defined in Setting.metadata.',
    }),
  ),
  metadata: Schema.optionalKey(
    GoogleCloudResourcesettingsV1SettingMetadataSchema.annotate({
      description: 'Output only. Metadata about a setting which is not editable by the end user.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the setting. Must be in one of the following forms: * `projects/{project_number}/settings/{setting_name}` * `folders/{folder_id}/settings/{setting_name}` * `organizations/{organization_id}/settings/{setting_name}` For example, "/projects/123/settings/gcp-enableMyFeature"',
    }),
  ),
}).annotate({ description: 'The schema for settings.' })

export type GoogleCloudResourcesettingsV1SettingSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1SettingSchema
>

export const GoogleCloudResourcesettingsV1ListSettingsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unused. A page token used to retrieve the next page.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Array(GoogleCloudResourcesettingsV1SettingSchema).annotate({
      description: 'A list of settings that are available at the specified Cloud resource.',
    }),
  ),
}).annotate({ description: 'The response from ListSettings.' })

export type GoogleCloudResourcesettingsV1ListSettingsResponseSchema = Schema.Schema.Type<
  typeof GoogleCloudResourcesettingsV1ListSettingsResponseSchema
>
