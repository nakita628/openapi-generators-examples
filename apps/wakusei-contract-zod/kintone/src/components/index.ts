import * as z from 'zod'

export const AppAclGetRightSchema = z.object({
  recordImportable: z.boolean().exactOptional(),
  appEditable: z.boolean().exactOptional(),
  recordExportable: z.boolean().exactOptional(),
  recordAddable: z.boolean().exactOptional(),
  recordViewable: z.boolean().exactOptional(),
  recordEditable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  recordDeletable: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).exactOptional(),
    })
    .exactOptional(),
})

export type AppAclGetRightSchema = z.infer<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = z.object({
  recordImportable: z
    .boolean()
    .meta({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  appEditable: z
    .boolean()
    .meta({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    })
    .exactOptional(),
  recordExportable: z
    .boolean()
    .meta({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAddable: z
    .boolean()
    .meta({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordViewable: z
    .boolean()
    .meta({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordEditable: z
    .boolean()
    .meta({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordDeletable: z
    .boolean()
    .meta({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])
        .meta({
          description:
            'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type AppAclPutRightSchema = z.infer<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('RECORD_URL').exactOptional(),
})

export type AppActionsGetUrlMappingSchema = z.infer<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('FIELD').exactOptional(),
  srcField: z.string().exactOptional(),
})

export type AppActionsGetFieldMappingSchema = z.infer<typeof AppActionsGetFieldMappingSchema>

export const AppActionsGetEntitySchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'GROUP', 'ORGANIZATION']).exactOptional(),
})

export type AppActionsGetEntitySchema = z.infer<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = z.object({
  mappings: z
    .array(z.union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema]))
    .exactOptional(),
  entities: z.array(AppActionsGetEntitySchema).exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  destApp: z
    .object({
      app: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      code: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type AppActionsGetActionSchema = z.infer<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['URL', 'FILE']),
})

export type AppCustomizeGetFileContentFormSchema = z.infer<
  typeof AppCustomizeGetFileContentFormSchema
>

export const AppCustomizeGetUrlContentFormSchema = z.object({
  type: z.enum(['URL', 'FILE']),
  url: z.string(),
})

export type AppCustomizeGetUrlContentFormSchema = z.infer<
  typeof AppCustomizeGetUrlContentFormSchema
>

export const AppFormFieldsGetCalcFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().max(128).exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetCalcFieldFormSchema = z.infer<
  typeof AppFormFieldsGetCalcFieldFormSchema
>

export const AppFormFieldsGetCategoryFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetCategoryFieldFormSchema = z.infer<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDateFieldFormSchema = z.infer<
  typeof AppFormFieldsGetDateFieldFormSchema
>

export const AppFormFieldsGetDatetimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDatetimeFieldFormSchema = z.infer<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultValue: z.string().max(1000).exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unit: z.string().max(128).exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type AppFormFieldsGetDecimalFieldFormSchema = z.infer<
  typeof AppFormFieldsGetDecimalFieldFormSchema
>

export const AppFormFieldsGetEditorFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetEditorFieldFormSchema = z.infer<
  typeof AppFormFieldsGetEditorFieldFormSchema
>

export const AppFormFieldsGetEntityFormSchema = z.object({
  code: z.string(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type AppFormFieldsGetEntityFormSchema = z.infer<typeof AppFormFieldsGetEntityFormSchema>

export const AppFormFieldsGetFieldMappingFormSchema = z.object({
  relatedField: z.string().exactOptional(),
  field: z.string().exactOptional(),
})

export type AppFormFieldsGetFieldMappingFormSchema = z.infer<
  typeof AppFormFieldsGetFieldMappingFormSchema
>

export const AppFormFieldsGetFileFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetFileFieldFormSchema = z.infer<
  typeof AppFormFieldsGetFileFieldFormSchema
>

export const AppFormFieldsGetGroupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  openGroup: z.boolean().exactOptional(),
})

export type AppFormFieldsGetGroupFieldFormSchema = z.infer<
  typeof AppFormFieldsGetGroupFieldFormSchema
>

export const AppFormFieldsGetGroupSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetGroupSelectFieldFormSchema = z.infer<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetLinkFieldFormSchema = z.infer<
  typeof AppFormFieldsGetLinkFieldFormSchema
>

export const AppFormFieldsGetLookupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z.array(z.string()).exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z.array(AppFormFieldsGetFieldMappingFormSchema).exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetLookupFieldFormSchema = z.infer<
  typeof AppFormFieldsGetLookupFieldFormSchema
>

export const AppFormFieldsGetModifiedAtFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type AppFormFieldsGetModifiedAtFieldFormSchema = z.infer<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type AppFormFieldsGetModifierFieldFormSchema = z.infer<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = z.object({
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  label: z.string().min(1).max(128).exactOptional(),
})

export type AppFormFieldsGetOptionFormSchema = z.infer<typeof AppFormFieldsGetOptionFormSchema>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleCheckFieldFormSchema = z.infer<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleLineTextFieldFormSchema = z.infer<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetMultipleSelectFieldFormSchema = z.infer<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetOrganizationSelectFieldFormSchema = z.infer<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type AppFormFieldsGetRecordIdFieldFormSchema = z.infer<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  referenceTable: z
    .object({
      condition: z
        .object({ relatedField: z.string().exactOptional(), field: z.string().exactOptional() })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
      displayFields: z.array(z.string()).exactOptional(),
    })
    .nullable()
    .exactOptional(),
})

export type AppFormFieldsGetReferenceTableFieldFormSchema = z.infer<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().min(1).max(128).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleCheckFieldFormSchema = z.infer<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleLineTextFieldFormSchema = z.infer<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().max(128).exactOptional(),
  options: z.record(z.string(), AppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetSingleSelectFieldFormSchema = z.infer<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetStatusAssigneeFieldFormSchema = z.infer<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type AppFormFieldsGetStatusFieldFormSchema = z.infer<
  typeof AppFormFieldsGetStatusFieldFormSchema
>

export const AppFormFieldsGetTimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetTimeFieldFormSchema = z.infer<
  typeof AppFormFieldsGetTimeFieldFormSchema
>

export const AppFormFieldsGetUserSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(AppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type AppFormFieldsGetUserSelectFieldFormSchema = z.infer<
  typeof AppFormFieldsGetUserSelectFieldFormSchema
>

type AppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof AppFormFieldsGetCalcFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetCategoryFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDateFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDatetimeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetDecimalFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetEditorFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetFileFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetGroupFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetGroupSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetLinkFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetLookupFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetModifiedAtFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetModifierFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleCheckFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleLineTextFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetMultipleSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetOrganizationSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetRecordIdFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetReferenceTableFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleCheckFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleLineTextFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetSingleSelectFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetStatusAssigneeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetStatusFieldFormSchema>
      | AppFormFieldsGetTableFormType
      | z.infer<typeof AppFormFieldsGetTimeFieldFormSchema>
      | z.infer<typeof AppFormFieldsGetUserSelectFieldFormSchema>
  }
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const AppFormFieldsGetTableFormSchema: z.ZodType<AppFormFieldsGetTableFormType> = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  fields: z
    .record(
      z.string(),
      z.union([
        AppFormFieldsGetCalcFieldFormSchema,
        AppFormFieldsGetCategoryFieldFormSchema,
        AppFormFieldsGetDateFieldFormSchema,
        AppFormFieldsGetDatetimeFieldFormSchema,
        AppFormFieldsGetDecimalFieldFormSchema,
        AppFormFieldsGetEditorFieldFormSchema,
        AppFormFieldsGetFileFieldFormSchema,
        AppFormFieldsGetGroupFieldFormSchema,
        AppFormFieldsGetGroupSelectFieldFormSchema,
        AppFormFieldsGetLinkFieldFormSchema,
        AppFormFieldsGetLookupFieldFormSchema,
        AppFormFieldsGetModifiedAtFieldFormSchema,
        AppFormFieldsGetModifierFieldFormSchema,
        AppFormFieldsGetMultipleCheckFieldFormSchema,
        AppFormFieldsGetMultipleLineTextFieldFormSchema,
        AppFormFieldsGetMultipleSelectFieldFormSchema,
        AppFormFieldsGetOrganizationSelectFieldFormSchema,
        AppFormFieldsGetRecordIdFieldFormSchema,
        AppFormFieldsGetReferenceTableFieldFormSchema,
        AppFormFieldsGetSingleCheckFieldFormSchema,
        AppFormFieldsGetSingleLineTextFieldFormSchema,
        AppFormFieldsGetSingleSelectFieldFormSchema,
        AppFormFieldsGetStatusAssigneeFieldFormSchema,
        AppFormFieldsGetStatusFieldFormSchema,
        z.lazy(() => AppFormFieldsGetTableFormSchema),
        AppFormFieldsGetTimeFieldFormSchema,
        AppFormFieldsGetUserSelectFieldFormSchema,
      ]),
    )
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type AppFormFieldsGetTableFormSchema = z.infer<typeof AppFormFieldsGetTableFormSchema>

export const AppFormLayoutGetCalcFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetCalcFieldSchema = z.infer<typeof AppFormLayoutGetCalcFieldSchema>

export const AppFormLayoutGetCreatedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetCreatedAtFieldSchema = z.infer<
  typeof AppFormLayoutGetCreatedAtFieldSchema
>

export const AppFormLayoutGetCreatorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetCreatorFieldSchema = z.infer<typeof AppFormLayoutGetCreatorFieldSchema>

export const AppFormLayoutGetDateFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetDateFieldSchema = z.infer<typeof AppFormLayoutGetDateFieldSchema>

export const AppFormLayoutGetDatetimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetDatetimeFieldSchema = z.infer<
  typeof AppFormLayoutGetDatetimeFieldSchema
>

export const AppFormLayoutGetDecimalFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetDecimalFieldSchema = z.infer<typeof AppFormLayoutGetDecimalFieldSchema>

export const AppFormLayoutGetEditorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetEditorFieldSchema = z.infer<typeof AppFormLayoutGetEditorFieldSchema>

export const AppFormLayoutGetFileFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetFileFieldSchema = z.infer<typeof AppFormLayoutGetFileFieldSchema>

export const AppFormLayoutGetLabelFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetLabelFieldSchema = z.infer<typeof AppFormLayoutGetLabelFieldSchema>

export const AppFormLayoutGetSingleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetSingleLineTextFieldSchema = z.infer<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetMultipleLineTextFieldSchema = z.infer<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetMultipleCheckFieldSchema = z.infer<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetSingleCheckFieldSchema = z.infer<
  typeof AppFormLayoutGetSingleCheckFieldSchema
>

export const AppFormLayoutGetSingleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetSingleSelectFieldSchema = z.infer<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetMultipleSelectFieldSchema = z.infer<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetTimeFieldSchema = z.infer<typeof AppFormLayoutGetTimeFieldSchema>

export const AppFormLayoutGetUserSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetUserSelectFieldSchema = z.infer<
  typeof AppFormLayoutGetUserSelectFieldSchema
>

export const AppFormLayoutGetLinkFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetLinkFieldSchema = z.infer<typeof AppFormLayoutGetLinkFieldSchema>

export const AppFormLayoutGetLookupFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetLookupFieldSchema = z.infer<typeof AppFormLayoutGetLookupFieldSchema>

export const AppFormLayoutGetReferenceTableFieldSchema = z.object({
  code: z.string().max(128),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetReferenceTableFieldSchema = z.infer<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetSpacerFieldSchema = z.infer<typeof AppFormLayoutGetSpacerFieldSchema>

export const AppFormLayoutGetHrFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetHrFieldSchema = z.infer<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetRecordIdFieldSchema = z.infer<
  typeof AppFormLayoutGetRecordIdFieldSchema
>

export const AppFormLayoutGetModifierFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetModifierFieldSchema = z.infer<
  typeof AppFormLayoutGetModifierFieldSchema
>

export const AppFormLayoutGetModifiedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type AppFormLayoutGetModifiedAtFieldSchema = z.infer<
  typeof AppFormLayoutGetModifiedAtFieldSchema
>

export const AppFormLayoutGetRowSchema = z.object({
  fields: z.array(
    z.union([
      AppFormLayoutGetLabelFieldSchema,
      AppFormLayoutGetSingleLineTextFieldSchema,
      AppFormLayoutGetMultipleLineTextFieldSchema,
      AppFormLayoutGetEditorFieldSchema,
      AppFormLayoutGetDecimalFieldSchema,
      AppFormLayoutGetCalcFieldSchema,
      AppFormLayoutGetMultipleCheckFieldSchema,
      AppFormLayoutGetSingleCheckFieldSchema,
      AppFormLayoutGetSingleSelectFieldSchema,
      AppFormLayoutGetMultipleSelectFieldSchema,
      AppFormLayoutGetFileFieldSchema,
      AppFormLayoutGetDateFieldSchema,
      AppFormLayoutGetDatetimeFieldSchema,
      AppFormLayoutGetTimeFieldSchema,
      AppFormLayoutGetUserSelectFieldSchema,
      AppFormLayoutGetLinkFieldSchema,
      AppFormLayoutGetLookupFieldSchema,
      AppFormLayoutGetReferenceTableFieldSchema,
      AppFormLayoutGetSpacerFieldSchema,
      AppFormLayoutGetHrFieldSchema,
      AppFormLayoutGetRecordIdFieldSchema,
      AppFormLayoutGetCreatorFieldSchema,
      AppFormLayoutGetCreatedAtFieldSchema,
      AppFormLayoutGetModifierFieldSchema,
      AppFormLayoutGetModifiedAtFieldSchema,
    ]),
  ),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetRowSchema = z.infer<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = z.object({
  layout: z.array(AppFormLayoutGetRowSchema).exactOptional(),
  code: z.string().max(128),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetGroupRowSchema = z.infer<typeof AppFormLayoutGetGroupRowSchema>

export const AppFormLayoutGetSubtableRowSchema = z.object({
  code: z.string().max(128),
  fields: z.array(
    z.union([
      AppFormLayoutGetLabelFieldSchema,
      AppFormLayoutGetSingleLineTextFieldSchema,
      AppFormLayoutGetMultipleLineTextFieldSchema,
      AppFormLayoutGetEditorFieldSchema,
      AppFormLayoutGetDecimalFieldSchema,
      AppFormLayoutGetCalcFieldSchema,
      AppFormLayoutGetMultipleCheckFieldSchema,
      AppFormLayoutGetSingleCheckFieldSchema,
      AppFormLayoutGetSingleSelectFieldSchema,
      AppFormLayoutGetMultipleSelectFieldSchema,
      AppFormLayoutGetFileFieldSchema,
      AppFormLayoutGetDateFieldSchema,
      AppFormLayoutGetDatetimeFieldSchema,
      AppFormLayoutGetTimeFieldSchema,
      AppFormLayoutGetUserSelectFieldSchema,
      AppFormLayoutGetLinkFieldSchema,
      AppFormLayoutGetLookupFieldSchema,
      AppFormLayoutGetReferenceTableFieldSchema,
      AppFormLayoutGetSpacerFieldSchema,
      AppFormLayoutGetHrFieldSchema,
      AppFormLayoutGetRecordIdFieldSchema,
      AppFormLayoutGetCreatorFieldSchema,
      AppFormLayoutGetCreatedAtFieldSchema,
      AppFormLayoutGetModifierFieldSchema,
      AppFormLayoutGetModifiedAtFieldSchema,
    ]),
  ),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetSubtableRowSchema = z.infer<typeof AppFormLayoutGetSubtableRowSchema>

export const AppNotificationsGeneralGetNotificationSchema = z.object({
  recordEdited: z.boolean().exactOptional(),
  recordAdded: z.boolean().exactOptional(),
  statusChanged: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
  fileImported: z.boolean().exactOptional(),
  commentAdded: z.boolean().exactOptional(),
})

export type AppNotificationsGeneralGetNotificationSchema = z.infer<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppNotificationsPerRecordGetTargetSchema = z.infer<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = z.object({
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(AppNotificationsPerRecordGetTargetSchema).exactOptional(),
})

export type AppNotificationsPerRecordGetNotificationSchema = z.infer<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  code: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppNotificationsReminderGetTimingRelativeSchema = z.infer<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = z.object({
  code: z.string().exactOptional(),
  time: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppNotificationsReminderGetTimingAbsoluteSchema = z.infer<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppNotificationsReminderGetTargetSchema = z.infer<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = z.object({
  timing: z
    .union([
      AppNotificationsReminderGetTimingRelativeSchema,
      AppNotificationsReminderGetTimingAbsoluteSchema,
    ])
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(AppNotificationsReminderGetTargetSchema).exactOptional(),
})

export type AppNotificationsReminderGetNotificationSchema = z.infer<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type AppPluginsGetPluginFormSchema = z.infer<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['SUM', 'AVERAGE', 'MAX', 'MIN']).exactOptional(),
})

export type AppReportsGetFieldAggregationSchema = z.infer<
  typeof AppReportsGetFieldAggregationSchema
>

export const AppReportsGetGroupSchema = z.object({ code: z.string().exactOptional() })

export type AppReportsGetGroupSchema = z.infer<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']).exactOptional(),
})

export type AppReportsGetGroupDateSchema = z.infer<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']).exactOptional(),
})

export type AppReportsGetGroupDateTimeSchema = z.infer<typeof AppReportsGetGroupDateTimeSchema>

export const AppReportsGetGroupTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['HOUR', 'MINUTE']).exactOptional(),
})

export type AppReportsGetGroupTimeSchema = z.infer<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = z.object({
  time: z.string().exactOptional(),
  every: z.literal('DAY').exactOptional(),
})

export type AppReportsGetPeriodDaySchema = z.infer<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = z.object({
  every: z.literal('HOUR').exactOptional(),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type AppReportsGetPeriodHourSchema = z.infer<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('MONTH').exactOptional(),
})

export type AppReportsGetPeriodMonthSchema = z.infer<typeof AppReportsGetPeriodMonthSchema>

export const AppReportsGetPeriodQuarterSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  pattern: z.enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']).exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('QUARTER').exactOptional(),
})

export type AppReportsGetPeriodQuarterSchema = z.infer<typeof AppReportsGetPeriodQuarterSchema>

export const AppReportsGetPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('WEEK').exactOptional(),
})

export type AppReportsGetPeriodWeekSchema = z.infer<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('YEAR').exactOptional(),
})

export type AppReportsGetPeriodYearSchema = z.infer<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = z.object({
  type: z.literal('COUNT').exactOptional(),
})

export type AppReportsGetRecordAggregationSchema = z.infer<
  typeof AppReportsGetRecordAggregationSchema
>

export const AppReportsGetSortSchema = z.object({
  by: z.enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']).exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type AppReportsGetSortSchema = z.infer<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          AppReportsGetPeriodYearSchema,
          AppReportsGetPeriodQuarterSchema,
          AppReportsGetPeriodMonthSchema,
          AppReportsGetPeriodWeekSchema,
          AppReportsGetPeriodDaySchema,
          AppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(z.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]))
    .exactOptional(),
  sorts: z.array(AppReportsGetSortSchema).exactOptional(),
})

export type AppReportsGetReportSchema = z.infer<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          AppReportsGetPeriodYearSchema,
          AppReportsGetPeriodQuarterSchema,
          AppReportsGetPeriodMonthSchema,
          AppReportsGetPeriodWeekSchema,
          AppReportsGetPeriodDaySchema,
          AppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  chartMode: z.enum(['NORMAL', 'STACKED', 'PERCENTAGE']).exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(z.union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]))
    .exactOptional(),
  sorts: z.array(AppReportsGetSortSchema).exactOptional(),
})

export type AppReportsGetReportWithChartModeSchema = z.infer<
  typeof AppReportsGetReportWithChartModeSchema
>

export const AppSettingsGetIconFileFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['FILE', 'PRESET']),
})

export type AppSettingsGetIconFileFormSchema = z.infer<typeof AppSettingsGetIconFileFormSchema>

export const AppSettingsGetIconPresetFormSchema = z.object({
  type: z.enum(['FILE', 'PRESET']),
  key: z.enum([
    'APP1',
    'APP2',
    'APP3',
    'APP4',
    'APP5',
    'APP6',
    'APP7',
    'APP8',
    'APP9',
    'APP10',
    'APP11',
    'APP12',
    'APP13',
    'APP14',
    'APP15',
    'APP16',
    'APP17',
    'APP18',
    'APP19',
    'APP20',
    'APP21',
    'APP22',
    'APP23',
    'APP24',
    'APP25',
    'APP26',
    'APP27',
    'APP28',
    'APP29',
    'APP30',
    'APP31',
    'APP32',
    'APP33',
    'APP34',
    'APP35',
    'APP36',
    'APP37',
    'APP38',
    'APP39',
    'APP40',
    'APP41',
    'APP42',
    'APP43',
    'APP44',
    'APP45',
    'APP46',
    'APP47',
    'APP48',
    'APP49',
    'APP50',
    'APP51',
    'APP52',
    'APP53',
    'APP54',
    'APP55',
    'APP56',
    'APP57',
    'APP58',
    'APP59',
    'APP60',
    'APP61',
    'APP62',
    'APP63',
    'APP64',
    'APP65',
    'APP66',
    'APP67',
    'APP68',
    'APP69',
    'APP70',
    'APP71',
    'APP72',
    'APP73',
    'APP74',
    'APP75',
    'APP76',
    'APP77',
    'APP78',
    'APP79',
    'APP80',
    'APP81',
    'APP82',
    'APP83',
    'APP84',
    'APP85',
    'APP86',
    'APP87',
    'APP88',
    'APP89',
    'APP90',
  ]),
})

export type AppSettingsGetIconPresetFormSchema = z.infer<typeof AppSettingsGetIconPresetFormSchema>

export const AppSettingsGetNumberPrecisionSchema = z.object({
  roundingMode: z.enum(['HALF_EVEN', 'UP', 'DOWN']).exactOptional(),
  decimalPlaces: z.string().exactOptional(),
  digits: z.string().exactOptional(),
})

export type AppSettingsGetNumberPrecisionSchema = z.infer<
  typeof AppSettingsGetNumberPrecisionSchema
>

export const AppSettingsGetTitleFieldSchema = z.object({
  code: z.string().exactOptional(),
  selectionMode: z.enum(['AUTO', 'MANUAL']),
})

export type AppSettingsGetTitleFieldSchema = z.infer<typeof AppSettingsGetTitleFieldSchema>

export const AppsGetAppWithSpaceIdFormSchema = z.object({
  threadId: z.string().nullable().exactOptional(),
  spaceId: z.string().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  code: z.string().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  appId: z.string().exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type AppsGetAppWithSpaceIdFormSchema = z.infer<typeof AppsGetAppWithSpaceIdFormSchema>

export const AppsStatisticsGetAppFormSchema = z.object({
  fieldCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  customized: z.boolean().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  recordCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  apiTokenCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  space: z
    .object({
      name: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  recordUpdatedAt: z.iso.datetime({ offset: true }).exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  webhookCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dailyRequestCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  appGroup: z.string().exactOptional(),
  storageUsage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  name: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['NOT_ACTIVATED', 'ACTIVATED', 'CHANGED']).exactOptional(),
})

export type AppsStatisticsGetAppFormSchema = z.infer<typeof AppsStatisticsGetAppFormSchema>

export const AppStatusGetExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetExecutableUserEntityFormSchema = z.infer<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = z.object({
  name: z.string().exactOptional(),
  executableUser: z
    .object({ entities: z.array(AppStatusGetExecutableUserEntityFormSchema).exactOptional() })
    .exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
  filterCond: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type AppStatusGetActionFormSchema = z.infer<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetAssigneeEntityFormSchema = z.infer<
  typeof AppStatusGetAssigneeEntityFormSchema
>

export const AppStatusGetStateFormSchema = z.object({
  instructions: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  assignee: z
    .object({
      entities: z.array(AppStatusGetAssigneeEntityFormSchema).exactOptional(),
      type: z.enum(['ONE', 'ALL', 'ANY']).exactOptional(),
    })
    .exactOptional(),
})

export type AppStatusGetStateFormSchema = z.infer<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type AppViewsGetBuiltinCalendarViewOutputFormSchema = z.infer<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type AppViewsGetBuiltinListViewOutputFormSchema = z.infer<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type AppViewsGetCalendarViewOutputFormSchema = z.infer<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = z.object({
  pager: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  html: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  device: z.enum(['DESKTOP', 'ANY']).exactOptional(),
})

export type AppViewsGetCustomViewOutputFormSchema = z.infer<
  typeof AppViewsGetCustomViewOutputFormSchema
>

export const AppViewsGetListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type AppViewsGetListViewOutputFormSchema = z.infer<
  typeof AppViewsGetListViewOutputFormSchema
>

export const BulkRequestPostRecordAssigneesPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignees: z.array(z.string()),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordAssigneesPutFormSchema = z.infer<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordAssigneesPutOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordBeanSchema = z.infer<typeof BulkRequestPostRecordBeanSchema>

export const BulkRequestPostUpdateKeySchema = z.object({
  field: z.string(),
  value: z.string().max(64),
})

export type BulkRequestPostUpdateKeySchema = z.infer<typeof BulkRequestPostUpdateKeySchema>

export const SingleFileSimpleValueSchema = z.object({
  size: z.string().exactOptional(),
  name: z.string().exactOptional(),
  fileKey: z.string(),
  contentType: z.string().exactOptional(),
})

export type SingleFileSimpleValueSchema = z.infer<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type GroupEntitySimpleValueSchema = z.infer<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type OrganizationEntitySimpleValueSchema = z.infer<
  typeof OrganizationEntitySimpleValueSchema
>

export const UserEntitySimpleValueSchema = z.object({
  code: z.string(),
  name: z.string().exactOptional(),
})

export type UserEntitySimpleValueSchema = z.infer<typeof UserEntitySimpleValueSchema>

type RecordWritableObjectType =
  | { type?: 'CHECK_BOX'; value: string[] }
  | { type?: 'DATE'; value?: string | null }
  | { type?: 'DATETIME'; value?: string | null }
  | { type?: 'NUMBER'; value?: string }
  | { type?: 'RICH_TEXT'; value?: string }
  | { type?: 'FILE'; value: z.infer<typeof SingleFileSimpleValueSchema>[] }
  | { type?: 'GROUP_SELECT'; value: z.infer<typeof GroupEntitySimpleValueSchema>[] }
  | { type?: 'LINK'; value?: string }
  | { type?: 'MULTI_LINE_TEXT'; value?: string }
  | { type?: 'MULTI_SELECT'; value: string[] }
  | { type?: 'ORGANIZATION_SELECT'; value: z.infer<typeof OrganizationEntitySimpleValueSchema>[] }
  | { type?: 'RADIO_BUTTON'; value?: string }
  | { type?: 'SUBTABLE'; value?: z.infer<typeof SimpleRowWritableValueSchema>[] }
  | { type?: 'SINGLE_LINE_TEXT'; value?: string }
  | { type?: 'DROP_DOWN'; value?: string | null }
  | { type?: 'TIME'; value?: string | null }
  | { type?: 'USER_SELECT'; value: z.infer<typeof UserEntitySimpleValueSchema>[] }

export const RecordWritableObjectSchema: z.ZodType<RecordWritableObjectType> = z
  .union([
    z
      .object({ type: z.literal('CHECK_BOX').exactOptional(), value: z.array(z.string()) })
      .meta({ description: 'Check box' }),
    z
      .object({
        type: z.literal('DATE').exactOptional(),
        value: z.iso.date().nullable().exactOptional(),
      })
      .meta({ description: 'Date' }),
    z
      .object({
        type: z.literal('DATETIME').exactOptional(),
        value: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      })
      .meta({ description: 'Date and time' }),
    z
      .object({ type: z.literal('NUMBER').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Number' }),
    z
      .object({ type: z.literal('RICH_TEXT').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Rich text' }),
    z
      .object({
        type: z.literal('FILE').exactOptional(),
        value: z.array(SingleFileSimpleValueSchema),
      })
      .meta({ description: 'Attachment' }),
    z
      .object({
        type: z.literal('GROUP_SELECT').exactOptional(),
        value: z.array(GroupEntitySimpleValueSchema),
      })
      .meta({ description: 'Group Selection' }),
    z
      .object({ type: z.literal('LINK').exactOptional(), value: z.string().exactOptional() })
      .meta({ description: 'Link' }),
    z
      .object({
        type: z.literal('MULTI_LINE_TEXT').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Text area' }),
    z
      .object({ type: z.literal('MULTI_SELECT').exactOptional(), value: z.array(z.string()) })
      .meta({ description: 'Multi-choice' }),
    z
      .object({
        type: z.literal('ORGANIZATION_SELECT').exactOptional(),
        value: z.array(OrganizationEntitySimpleValueSchema),
      })
      .meta({ description: 'Department Selection' }),
    z
      .object({
        type: z.literal('RADIO_BUTTON').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Radio button' }),
    z
      .object({
        type: z.literal('SUBTABLE').exactOptional(),
        value: z.array(z.lazy(() => SimpleRowWritableValueSchema)).exactOptional(),
      })
      .meta({ description: 'Table' }),
    z
      .object({
        type: z.literal('SINGLE_LINE_TEXT').exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'Text' }),
    z
      .object({
        type: z.literal('DROP_DOWN').exactOptional(),
        value: z.string().nullable().exactOptional(),
      })
      .meta({ description: 'Drop-down' }),
    z
      .object({
        type: z.literal('TIME').exactOptional(),
        value: z.string().nullable().exactOptional(),
      })
      .meta({ description: 'Time' }),
    z
      .object({
        type: z.literal('USER_SELECT').exactOptional(),
        value: z.array(UserEntitySimpleValueSchema),
      })
      .meta({ description: 'User selection' }),
  ])
  .meta({
    description:
      'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  })

export type RecordWritableObjectSchema = z.infer<typeof RecordWritableObjectSchema>

type SimpleRowWritableValueType = {
  id?: string
  value?: { [key: string]: z.infer<typeof RecordWritableObjectSchema> }
}

export const SimpleRowWritableValueSchema: z.ZodType<SimpleRowWritableValueType> = z
  .object({
    id: z.string().exactOptional(),
    value: z
      .record(
        z.string(),
        z.lazy(() => RecordWritableObjectSchema),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  })

export type SimpleRowWritableValueSchema = z.infer<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = z.object({
  updateKey: BulkRequestPostUpdateKeySchema.exactOptional(),
  record: z.record(z.string(), RecordWritableObjectSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordFormSchema = z.infer<typeof BulkRequestPostRecordFormSchema>

export const BulkRequestPostRecordPostFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  record: z.record(z.string(), RecordWritableObjectSchema),
})

export type BulkRequestPostRecordPostFormSchema = z.infer<
  typeof BulkRequestPostRecordPostFormSchema
>

export const BulkRequestPostRecordPostOutputFormSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordPostOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  updateKey: BulkRequestPostUpdateKeySchema.exactOptional(),
  record: z.record(z.string(), RecordWritableObjectSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordPutFormSchema = z.infer<typeof BulkRequestPostRecordPutFormSchema>

export const BulkRequestPostRecordPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordPutOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  ids: z.array(
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  ),
  revisions: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type BulkRequestPostRecordsDeleteFormSchema = z.infer<
  typeof BulkRequestPostRecordsDeleteFormSchema
>

export const BulkRequestPostRecordsDeleteOutputFormSchema = z.any()

export type BulkRequestPostRecordsDeleteOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(z.record(z.string(), RecordWritableObjectSchema)),
})

export type BulkRequestPostRecordsPostFormSchema = z.infer<
  typeof BulkRequestPostRecordsPostFormSchema
>

export const BulkRequestPostRecordsPostOutputFormSchema = z.object({
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
  revisions: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .exactOptional(),
})

export type BulkRequestPostRecordsPostOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(BulkRequestPostRecordFormSchema),
  upsert: z.boolean().exactOptional(),
})

export type BulkRequestPostRecordsPutFormSchema = z.infer<
  typeof BulkRequestPostRecordsPutFormSchema
>

export const BulkRequestPostUpsertRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  operation: z.enum(['INSERT', 'UPDATE']).exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostUpsertRecordBeanSchema = z.infer<
  typeof BulkRequestPostUpsertRecordBeanSchema
>

export const BulkRequestPostRecordsPutOutputFormSchema = z.object({
  records: z
    .xor([z.array(BulkRequestPostRecordBeanSchema), z.array(BulkRequestPostUpsertRecordBeanSchema)])
    .exactOptional(),
})

export type BulkRequestPostRecordsPutOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = z.object({
  action: z.string(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignee: z.string().exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordsStatusPutFormRecordSchema = z.infer<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  records: z.array(BulkRequestPostRecordsStatusPutFormRecordSchema),
})

export type BulkRequestPostRecordsStatusPutFormSchema = z.infer<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordsStatusPutOutputFormRecordSchema = z.infer<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = z.object({
  records: z.array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema).exactOptional(),
})

export type BulkRequestPostRecordsStatusPutOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  action: z.string(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  assignee: z.string().exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type BulkRequestPostRecordStatusPutFormSchema = z.infer<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = z.object({
  revision: z.string().exactOptional(),
})

export type BulkRequestPostRecordStatusPutOutputFormSchema = z.infer<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = z.object({
  method: z.string().meta({ description: 'The API method for the request.' }),
  payload: z
    .union([
      BulkRequestPostRecordPostFormSchema,
      BulkRequestPostRecordPutFormSchema,
      BulkRequestPostRecordStatusPutFormSchema,
      BulkRequestPostRecordAssigneesPutFormSchema,
      BulkRequestPostRecordsDeleteFormSchema,
      BulkRequestPostRecordsPostFormSchema,
      BulkRequestPostRecordsPutFormSchema,
      BulkRequestPostRecordsStatusPutFormSchema,
    ])
    .meta({
      description:
        'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
    }),
  api: z.string().meta({ description: 'The path of the API for the request.' }),
})

export type BulkRequestPostRequestFormSchema = z.infer<typeof BulkRequestPostRequestFormSchema>

export const CalcSimpleValueSchema = z
  .object({ type: z.literal('CALC'), value: z.string().exactOptional() })
  .meta({ description: 'Calculated', examples: [{ type: 'CALC', value: '777888999' }] })

export type CalcSimpleValueSchema = z.infer<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = z
  .object({ type: z.literal('CATEGORY'), value: z.array(z.string()).exactOptional() })
  .meta({
    description: 'Categories',
    examples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }],
  })

export type CategorySimpleValueSchema = z.infer<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = z
  .object({ type: z.literal('CHECK_BOX'), value: z.array(z.string()) })
  .meta({
    description: 'Check box',
    examples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }],
  })

export type CheckBoxSimpleValueSchema = z.infer<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = z
  .object({ type: z.literal('CREATED_TIME'), value: z.iso.datetime({ offset: true }) })
  .meta({
    description: 'Created datetime',
    examples: [{ type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' }],
  })

export type CreatedTimeSimpleValueSchema = z.infer<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = z
  .object({ type: z.literal('CREATOR'), value: UserEntitySimpleValueSchema })
  .meta({
    description: 'Created by',
    examples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }],
  })

export type CreatorSimpleValueSchema = z.infer<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = z
  .object({ type: z.literal('DATE'), value: z.iso.date().nullable().exactOptional() })
  .meta({ description: 'Date', examples: [{ type: 'DATE', value: '2015-04-15' }] })

export type DateSimpleValueSchema = z.infer<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = z
  .object({
    type: z.literal('DATETIME'),
    value: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  })
  .meta({
    description: 'Date and time',
    examples: [{ type: 'DATETIME', value: '2015-03-17T10:20:00Z' }],
  })

export type DatetimeSimpleValueSchema = z.infer<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = z
  .object({ type: z.literal('NUMBER'), value: z.string().exactOptional() })
  .meta({ description: 'Number', examples: [{ type: 'NUMBER', value: '777' }] })

export type DecimalSimpleValueSchema = z.infer<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = z
  .object({ type: z.literal('RICH_TEXT'), value: z.string().exactOptional() })
  .meta({ description: 'Rich text' })

export type EditorSimpleValueSchema = z.infer<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = z.object({
  accessibility: z.enum(['WRITE', 'READ', 'NONE']).exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type FieldAclGetEntityRightSchema = z.infer<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = z.object({
  code: z.string().exactOptional(),
  entities: z.array(FieldAclGetEntityRightSchema).exactOptional(),
})

export type FieldAclGetRightSchema = z.infer<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = z.object({
  accessibility: z
    .enum(['WRITE', 'READ', 'NONE'])
    .meta({
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type FieldAclPutFieldRightEntitySchema = z.infer<typeof FieldAclPutFieldRightEntitySchema>

export const FieldAclPutRightSchema = z.object({
  code: z.string().meta({ description: 'The field code of the field to set permissions around.' }),
  entities: z
    .array(FieldAclPutFieldRightEntitySchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
})

export type FieldAclPutRightSchema = z.infer<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = z
  .object({ type: z.literal('FILE'), value: z.array(SingleFileSimpleValueSchema) })
  .meta({
    description: 'Attachment',
    examples: [
      {
        type: 'FILE',
        value: [
          {
            contentType: 'text/plain',
            fileKey: '20150417022053715283FF97DC413CBC4B7A41C',
            name: 'kintoneUpdates.txt',
            size: '25302',
          },
          {
            contentType: 'text/plain',
            fileKey: '20150417022159ECFC1223C4B34C939E1B9BD25',
            name: 'APIUpdatestxt',
            size: '20311',
          },
        ],
      },
    ],
  })

export type FileSimpleValueSchema = z.infer<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type FormGetBultinPropertiesSchema = z.infer<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().nullable().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetCalcSimplePropertiesSchema = z.infer<typeof FormGetCalcSimplePropertiesSchema>

export const FormGetDateSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetDateSimplePropertiesSchema = z.infer<typeof FormGetDateSimplePropertiesSchema>

export const FormGetDatetimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetDatetimeSimplePropertiesSchema = z.infer<
  typeof FormGetDatetimeSimplePropertiesSchema
>

export const FormGetDecimalSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unit: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type FormGetDecimalSimplePropertiesSchema = z.infer<
  typeof FormGetDecimalSimplePropertiesSchema
>

export const FormGetEditorSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetEditorSimplePropertiesSchema = z.infer<
  typeof FormGetEditorSimplePropertiesSchema
>

export const FormGetFileSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetFileSimplePropertiesSchema = z.infer<typeof FormGetFileSimplePropertiesSchema>

export const FormGetGroupSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetGroupSelectSimplePropertiesSchema = z.infer<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = z.object({
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type FormGetLabelPropertiesSchema = z.infer<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = z.object({
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type FormGetLayoutPropertiesSchema = z.infer<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetLinkSimplePropertiesSchema = z.infer<typeof FormGetLinkSimplePropertiesSchema>

export const FormGetLookupSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetLookupSimplePropertiesSchema = z.infer<
  typeof FormGetLookupSimplePropertiesSchema
>

export const FormGetMultipleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetMultipleLineTextSimplePropertiesSchema = z.infer<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.array(z.string()).nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetMultipleSelectSimplePropertiesSchema = z.infer<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetOrganizationSelectSimplePropertiesSchema = z.infer<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type FormGetReferenceTableLayoutPropertiesSchema = z.infer<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetSingleLineTextSimplePropertiesSchema = z.infer<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetSingleSelectSimplePropertiesSchema = z.infer<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = z.object({
  elementId: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type FormGetSpacerPropertiesSchema = z.infer<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetTimeSimplePropertiesSchema = z.infer<typeof FormGetTimeSimplePropertiesSchema>

export const FormGetUserSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type FormGetUserSelectSimplePropertiesSchema = z.infer<
  typeof FormGetUserSelectSimplePropertiesSchema
>

type FormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: (
    | z.infer<typeof FormGetLayoutPropertiesSchema>
    | z.infer<typeof FormGetLabelPropertiesSchema>
    | z.infer<typeof FormGetBultinPropertiesSchema>
    | z.infer<typeof FormGetCalcSimplePropertiesSchema>
    | z.infer<typeof FormGetDateSimplePropertiesSchema>
    | z.infer<typeof FormGetDatetimeSimplePropertiesSchema>
    | z.infer<typeof FormGetDecimalSimplePropertiesSchema>
    | z.infer<typeof FormGetEditorSimplePropertiesSchema>
    | z.infer<typeof FormGetFileSimplePropertiesSchema>
    | z.infer<typeof FormGetLinkSimplePropertiesSchema>
    | z.infer<typeof FormGetMultipleLineTextSimplePropertiesSchema>
    | z.infer<typeof FormGetMultipleSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetSingleLineTextSimplePropertiesSchema>
    | z.infer<typeof FormGetSingleSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetTimeSimplePropertiesSchema>
    | z.infer<typeof FormGetUserSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetOrganizationSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetGroupSelectSimplePropertiesSchema>
    | z.infer<typeof FormGetLookupSimplePropertiesSchema>
    | z.infer<typeof FormGetReferenceTableLayoutPropertiesSchema>
    | FormGetSubTableLayoutPropertiesType
    | z.infer<typeof FormGetSpacerPropertiesSchema>
  )[]
  type?:
    | 'LABEL'
    | 'SPACER'
    | 'HR'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'NUMBER'
    | 'CALC'
    | 'RICH_TEXT'
    | 'FILE'
    | 'UPDATED_TIME'
    | 'MODIFIER'
    | 'CHECK_BOX'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'RECORD_NUMBER'
    | 'RADIO_BUTTON'
    | 'SINGLE_LINE_TEXT'
    | 'DROP_DOWN'
    | 'SUBTABLE'
    | 'TIME'
    | 'USER_SELECT'
    | 'ORGANIZATION_SELECT'
    | 'GROUP_SELECT'
    | 'REFERENCE_TABLE'
    | 'LINK'
}

export const FormGetSubTableLayoutPropertiesSchema: z.ZodType<FormGetSubTableLayoutPropertiesType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z
      .array(
        z.union([
          FormGetLayoutPropertiesSchema,
          FormGetLabelPropertiesSchema,
          FormGetBultinPropertiesSchema,
          FormGetCalcSimplePropertiesSchema,
          FormGetDateSimplePropertiesSchema,
          FormGetDatetimeSimplePropertiesSchema,
          FormGetDecimalSimplePropertiesSchema,
          FormGetEditorSimplePropertiesSchema,
          FormGetFileSimplePropertiesSchema,
          FormGetLinkSimplePropertiesSchema,
          FormGetMultipleLineTextSimplePropertiesSchema,
          FormGetMultipleSelectSimplePropertiesSchema,
          FormGetSingleLineTextSimplePropertiesSchema,
          FormGetSingleSelectSimplePropertiesSchema,
          FormGetTimeSimplePropertiesSchema,
          FormGetUserSelectSimplePropertiesSchema,
          FormGetOrganizationSelectSimplePropertiesSchema,
          FormGetGroupSelectSimplePropertiesSchema,
          FormGetLookupSimplePropertiesSchema,
          FormGetReferenceTableLayoutPropertiesSchema,
          z.lazy(() => FormGetSubTableLayoutPropertiesSchema),
          FormGetSpacerPropertiesSchema,
        ]),
      )
      .exactOptional(),
    type: z
      .enum([
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ])
      .exactOptional(),
  })

export type FormGetSubTableLayoutPropertiesSchema = z.infer<
  typeof FormGetSubTableLayoutPropertiesSchema
>

export const GroupSelectSimpleValueSchema = z
  .object({ type: z.literal('GROUP_SELECT'), value: z.array(GroupEntitySimpleValueSchema) })
  .meta({
    description: 'Group Selection',
    examples: [
      {
        type: 'GROUP_SELECT',
        value: [
          { code: 'project_manager', name: 'Project Manager' },
          { code: 'team_leader', name: 'Team Leader' },
        ],
      },
    ],
  })

export type GroupSelectSimpleValueSchema = z.infer<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = z.object({
  division: z
    .string()
    .max(100)
    .meta({
      description:
        "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  callto: z
    .string()
    .max(256)
    .meta({
      description: 'The Skype Name of the Guest user.\nThe maximum limit is 256 characters.',
    })
    .exactOptional(),
  image: z
    .string()
    .meta({
      description:
        'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
    })
    .exactOptional(),
  password: z
    .string()
    .min(3)
    .max(64)
    .meta({ description: 'The log in password of the Guest user.' }),
  code: z.email().meta({ description: 'The email address (log in name) of the Guest user.' }),
  phone: z
    .string()
    .max(100)
    .meta({
      description:
        "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  timezone: z.string().meta({ description: 'The timezone of the Guest user.' }),
  name: z
    .string()
    .min(1)
    .max(128)
    .meta({ description: 'The display name of the user.\nMust be between 1 - 128 characters.' }),
  surNameReading: z
    .string()
    .max(64)
    .meta({
      description:
        'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
    })
    .exactOptional(),
  company: z
    .string()
    .max(100)
    .meta({
      description:
        "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    })
    .exactOptional(),
  locale: z.string().exactOptional(),
  givenNameReading: z
    .string()
    .max(64)
    .meta({
      description:
        'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
    })
    .exactOptional(),
})

export type GuestsPostGuestUserFormSchema = z.infer<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = z
  .object({
    id: z.string().meta({ description: 'Error ID. Provide this when contacting support.' }),
    code: z
      .string()
      .meta({ description: 'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).' }),
    message: z
      .string()
      .meta({
        description:
          'Error message. The output language depends on the display-language setting of the user who executed the API.',
      }),
  })
  .meta({
    description: 'Common error response of the Kintone REST API (shared body across all APIs).',
  })

export type KintoneErrorSchema = z.infer<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = z
  .object({ type: z.literal('LINK'), value: z.string().exactOptional() })
  .meta({ description: 'Link', examples: [{ type: 'LINK', value: 'https://www.kintone.com/' }] })

export type LinkSimpleValueSchema = z.infer<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = z
  .object({
    type: z.literal('UPDATED_TIME'),
    value: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description: 'Updated datetime',
    examples: [{ type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' }],
  })

export type ModifiedAtSimpleValueSchema = z.infer<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = z
  .object({
    type: z.literal('MODIFIER'),
    value: z.object({ code: z.string(), name: z.string().exactOptional() }),
  })
  .meta({
    description: 'Updated by',
    examples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }],
  })

export type ModifierSimpleValueSchema = z.infer<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = z
  .object({ type: z.literal('MULTI_LINE_TEXT'), value: z.string().exactOptional() })
  .meta({
    description: 'Text area',
    examples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }],
  })

export type MultipleLineTextSimpleValueSchema = z.infer<typeof MultipleLineTextSimpleValueSchema>

export const MultipleSelectSimpleValueSchema = z
  .object({ type: z.literal('MULTI_SELECT'), value: z.array(z.string()) })
  .meta({
    description: 'Multi-choice',
    examples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }],
  })

export type MultipleSelectSimpleValueSchema = z.infer<typeof MultipleSelectSimpleValueSchema>

export const OrganizationSelectSimpleValueSchema = z
  .object({
    type: z.literal('ORGANIZATION_SELECT'),
    value: z.array(OrganizationEntitySimpleValueSchema),
  })
  .meta({
    description: 'Department Selection',
    examples: [
      {
        type: 'ORGANIZATION_SELECT',
        value: [
          { code: 'human_resources', name: 'Human Resources' },
          { code: 'sales', name: 'Sales' },
        ],
      },
    ],
  })

export type OrganizationSelectSimpleValueSchema = z.infer<
  typeof OrganizationSelectSimpleValueSchema
>

export const PluginAppsGetAppDtoSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type PluginAppsGetAppDtoSchema = z.infer<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = z.object({
  isMarketPlugin: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type PluginsGetPluginDtoSchema = z.infer<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = z.object({
  isMarketPlugin: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
})

export type PluginsRequiredGetPluginDtoSchema = z.infer<typeof PluginsRequiredGetPluginDtoSchema>

export const PreviewAppAclGetRightSchema = z.object({
  recordImportable: z.boolean().exactOptional(),
  appEditable: z.boolean().exactOptional(),
  recordExportable: z.boolean().exactOptional(),
  recordAddable: z.boolean().exactOptional(),
  recordViewable: z.boolean().exactOptional(),
  recordEditable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  recordDeletable: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppAclGetRightSchema = z.infer<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = z.object({
  recordImportable: z
    .boolean()
    .meta({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  appEditable: z
    .boolean()
    .meta({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    })
    .exactOptional(),
  recordExportable: z
    .boolean()
    .meta({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAddable: z
    .boolean()
    .meta({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordViewable: z
    .boolean()
    .meta({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordEditable: z
    .boolean()
    .meta({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordDeletable: z
    .boolean()
    .meta({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])
        .meta({
          description:
            'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type PreviewAppAclPutRightSchema = z.infer<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('RECORD_URL').exactOptional(),
})

export type PreviewAppActionsGetUrlMappingSchema = z.infer<
  typeof PreviewAppActionsGetUrlMappingSchema
>

export const PreviewAppActionsGetFieldMappingSchema = z.object({
  destField: z.string().exactOptional(),
  srcType: z.literal('FIELD').exactOptional(),
  srcField: z.string().exactOptional(),
})

export type PreviewAppActionsGetFieldMappingSchema = z.infer<
  typeof PreviewAppActionsGetFieldMappingSchema
>

export const PreviewAppActionsGetEntitySchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'GROUP', 'ORGANIZATION']).exactOptional(),
})

export type PreviewAppActionsGetEntitySchema = z.infer<typeof PreviewAppActionsGetEntitySchema>

export const PreviewAppActionsGetActionSchema = z.object({
  mappings: z
    .array(z.union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]))
    .exactOptional(),
  entities: z.array(PreviewAppActionsGetEntitySchema).exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  destApp: z
    .object({
      app: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      code: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppActionsGetActionSchema = z.infer<typeof PreviewAppActionsGetActionSchema>

export const PreviewAppActionsPutFieldMappingSchema = z.object({
  destField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
  srcType: z
    .literal('FIELD')
    .meta({
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
  srcField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
    }),
})

export type PreviewAppActionsPutFieldMappingSchema = z.infer<
  typeof PreviewAppActionsPutFieldMappingSchema
>

export const PreviewAppActionsPutUrlMappingSchema = z.object({
  destField: z
    .string()
    .meta({
      description:
        'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
    }),
  srcType: z
    .literal('RECORD_URL')
    .meta({
      description:
        "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
    }),
})

export type PreviewAppActionsPutUrlMappingSchema = z.infer<
  typeof PreviewAppActionsPutUrlMappingSchema
>

export const PreviewAppActionsPutEntitySchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
  type: z
    .enum(['USER', 'GROUP', 'ORGANIZATION'])
    .meta({
      description:
        'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
    }),
})

export type PreviewAppActionsPutEntitySchema = z.infer<typeof PreviewAppActionsPutEntitySchema>

export const PreviewAppActionsPutActionSchema = z
  .object({
    mappings: z
      .array(
        z.union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
      )
      .meta({
        description:
          'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
      })
      .exactOptional(),
    entities: z
      .array(PreviewAppActionsPutEntitySchema)
      .meta({
        description:
          'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(32)
      .meta({
        description:
          "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
      })
      .exactOptional(),
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
      }),
    filterCond: z
      .string()
      .meta({
        description:
          'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
      })
      .exactOptional(),
    destApp: z
      .object({
        app: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
          })
          .exactOptional(),
        code: z
          .string()
          .meta({
            description:
              'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
  })

export type PreviewAppActionsPutActionSchema = z.infer<typeof PreviewAppActionsPutActionSchema>

export const PreviewAppActionsPutActionResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppActionsPutActionResultSchema = z.infer<
  typeof PreviewAppActionsPutActionResultSchema
>

export const PreviewAppCustomizeGetFileContentFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['URL', 'FILE']),
})

export type PreviewAppCustomizeGetFileContentFormSchema = z.infer<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = z.object({
  type: z.enum(['URL', 'FILE']),
  url: z.string(),
})

export type PreviewAppCustomizeGetUrlContentFormSchema = z.infer<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = z.object({
  file: z
    .object({
      size: z.string().exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z
        .string()
        .meta({
          description:
            'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
        }),
      contentType: z.string().exactOptional(),
    })
    .meta({
      description:
        'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
    }),
  type: z
    .enum(['URL', 'FILE'])
    .meta({
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
})

export type PreviewAppCustomizePutFileContentFormSchema = z.infer<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = z.object({
  type: z
    .enum(['URL', 'FILE'])
    .meta({
      description:
        'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
    }),
  url: z
    .string()
    .meta({
      description:
        'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
    }),
})

export type PreviewAppCustomizePutUrlContentFormSchema = z.infer<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  status: z.enum(['PROCESSING', 'SUCCESS', 'FAIL', 'CANCEL']).exactOptional(),
})

export type PreviewAppDeployGetAppFormSchema = z.infer<typeof PreviewAppDeployGetAppFormSchema>

export const PreviewAppDeployPostAppFormSchema = z.object({
  app: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The App ID.' }),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    })
    .exactOptional(),
})

export type PreviewAppDeployPostAppFormSchema = z.infer<typeof PreviewAppDeployPostAppFormSchema>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().max(128).exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetCalcFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetCategoryFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDateFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  unique: z.boolean().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDatetimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  defaultValue: z.string().max(1000).exactOptional(),
  unitPosition: z.enum(['BEFORE', 'AFTER']).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unit: z.string().max(128).exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetDecimalFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetEditorFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = z.object({
  code: z.string(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type PreviewAppFormFieldsGetEntityFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = z.object({
  relatedField: z.string().exactOptional(),
  field: z.string().exactOptional(),
})

export type PreviewAppFormFieldsGetFieldMappingFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetFileFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  openGroup: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetGroupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetGroupSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetLinkFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z.array(z.string()).exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z.array(PreviewAppFormFieldsGetFieldMappingFormSchema).exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetLookupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type PreviewAppFormFieldsGetModifiedAtFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type PreviewAppFormFieldsGetModifierFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = z.object({
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  label: z.string().min(1).max(128).exactOptional(),
})

export type PreviewAppFormFieldsGetOptionFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.array(z.string()).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
})

export type PreviewAppFormFieldsGetRecordIdFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  referenceTable: z
    .object({
      condition: z
        .object({ relatedField: z.string().exactOptional(), field: z.string().exactOptional() })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      sort: z.string().exactOptional(),
      filterCond: z.string().exactOptional(),
      displayFields: z.array(z.string()).exactOptional(),
    })
    .nullable()
    .exactOptional(),
})

export type PreviewAppFormFieldsGetReferenceTableFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().min(1).max(128).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  align: z.enum(['HORIZONTAL', 'VERTICAL']).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().max(128).exactOptional(),
  options: z.record(z.string(), PreviewAppFormFieldsGetOptionFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetSingleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = z.object({
  code: z.string().min(1).max(128).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetStatusFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  defaultValue: z.string().exactOptional(),
  defaultNowValue: z.boolean().exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetTimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().min(1).max(128).exactOptional(),
  entities: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  defaultValue: z.array(PreviewAppFormFieldsGetEntityFormSchema).exactOptional(),
  label: z.string().min(1).max(128).exactOptional(),
  type: z.enum([
    'CALC',
    'CATEGORY',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'GROUP',
    'GROUP_SELECT',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'ORGANIZATION_SELECT',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'STATUS',
    'STATUS_ASSIGNEE',
    'SUBTABLE',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
  ]),
  required: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsGetUserSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema
>

type PreviewAppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsGetCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetStatusFieldFormSchema>
      | PreviewAppFormFieldsGetTableFormType
      | z.infer<typeof PreviewAppFormFieldsGetTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema>
  }
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsGetTableFormSchema: z.ZodType<PreviewAppFormFieldsGetTableFormType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().min(1).max(128).exactOptional(),
    label: z.string().min(1).max(128).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
          PreviewAppFormFieldsGetCalcFieldFormSchema,
          PreviewAppFormFieldsGetCategoryFieldFormSchema,
          PreviewAppFormFieldsGetDateFieldFormSchema,
          PreviewAppFormFieldsGetDatetimeFieldFormSchema,
          PreviewAppFormFieldsGetDecimalFieldFormSchema,
          PreviewAppFormFieldsGetEditorFieldFormSchema,
          PreviewAppFormFieldsGetFileFieldFormSchema,
          PreviewAppFormFieldsGetGroupFieldFormSchema,
          PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
          PreviewAppFormFieldsGetLinkFieldFormSchema,
          PreviewAppFormFieldsGetLookupFieldFormSchema,
          PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
          PreviewAppFormFieldsGetModifierFieldFormSchema,
          PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
          PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
          PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
          PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
          PreviewAppFormFieldsGetRecordIdFieldFormSchema,
          PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
          PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
          PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
          PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
          PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
          PreviewAppFormFieldsGetStatusFieldFormSchema,
          z.lazy(() => PreviewAppFormFieldsGetTableFormSchema),
          PreviewAppFormFieldsGetTimeFieldFormSchema,
          PreviewAppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      )
      .exactOptional(),
    type: z.enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ]),
  })

export type PreviewAppFormFieldsGetTableFormSchema = z.infer<
  typeof PreviewAppFormFieldsGetTableFormSchema
>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  expression: z
    .string()
    .meta({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .meta({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostCalcFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostCategoryFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDateFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDatetimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of characters for the field.' })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(1000)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of characters for the field.' })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  digit: z
    .boolean()
    .meta({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostDecimalFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostEditorFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'])
    .meta({
      description:
        'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    }),
})

export type PreviewAppFormFieldsPostEntityFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = z.object({
  relatedField: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostFieldMappingFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostFileFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  openGroup: z
    .boolean()
    .meta({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostGroupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostGroupSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  protocol: z
    .enum(['WEB', 'CALL', 'MAIL'])
    .meta({
      description:
        'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostLinkFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        })
        .exactOptional(),
      relatedKeyField: z
        .string()
        .meta({
          description:
            'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        })
        .exactOptional(),
      fieldMappings: z
        .array(PreviewAppFormFieldsPostFieldMappingFormSchema)
        .meta({ description: 'A list of data set for the **Field Mappings** setting.' })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostLookupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostModifiedAtFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostModifierFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = z
  .object({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      }),
    label: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  })

export type PreviewAppFormFieldsPostOptionFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPostRecordIdFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  referenceTable: z
    .object({
      condition: z
        .object({
          relatedField: z
            .string()
            .meta({
              description:
                'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description:
                'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
      displayFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostReferenceTableFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  expression: z
    .string()
    .meta({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPostOptionFormSchema)
    .meta({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostSingleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPostStatusFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostTimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPostEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPostUserSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPostTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsPostCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostStatusFieldFormSchema>
      | PreviewAppFormFieldsPostTableFormType
      | z.infer<typeof PreviewAppFormFieldsPostTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema>
  }
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsPostTableFormSchema: z.ZodType<PreviewAppFormFieldsPostTableFormType> =
  z.object({
    noLabel: z
      .boolean()
      .meta({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
      })
      .exactOptional(),
    code: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      })
      .exactOptional(),
    label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
          PreviewAppFormFieldsPostCalcFieldFormSchema,
          PreviewAppFormFieldsPostCategoryFieldFormSchema,
          PreviewAppFormFieldsPostDateFieldFormSchema,
          PreviewAppFormFieldsPostDatetimeFieldFormSchema,
          PreviewAppFormFieldsPostDecimalFieldFormSchema,
          PreviewAppFormFieldsPostEditorFieldFormSchema,
          PreviewAppFormFieldsPostFileFieldFormSchema,
          PreviewAppFormFieldsPostGroupFieldFormSchema,
          PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
          PreviewAppFormFieldsPostLinkFieldFormSchema,
          PreviewAppFormFieldsPostLookupFieldFormSchema,
          PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
          PreviewAppFormFieldsPostModifierFieldFormSchema,
          PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
          PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
          PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
          PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
          PreviewAppFormFieldsPostRecordIdFieldFormSchema,
          PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
          PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
          PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
          PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
          PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
          PreviewAppFormFieldsPostStatusFieldFormSchema,
          z.lazy(() => PreviewAppFormFieldsPostTableFormSchema),
          PreviewAppFormFieldsPostTimeFieldFormSchema,
          PreviewAppFormFieldsPostUserSelectFieldFormSchema,
        ]),
      )
      .meta({
        description:
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
      })
      .exactOptional(),
    type: z
      .enum([
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ])
      .meta({
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      }),
  })

export type PreviewAppFormFieldsPostTableFormSchema = z.infer<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  expression: z
    .string()
    .meta({ description: 'The formula expression used in the field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .meta({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutCalcFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutCategoryFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDateFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDatetimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of characters for the field.' })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(1000)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  unitPosition: z
    .enum(['BEFORE', 'AFTER'])
    .meta({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of characters for the field.' })
    .exactOptional(),
  unit: z
    .string()
    .max(128)
    .meta({ description: 'The Currency settings of the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The number of decimal places to display for the field.' })
    .exactOptional(),
  digit: z
    .boolean()
    .meta({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutDecimalFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutEditorFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION'])
    .meta({
      description:
        'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
    }),
})

export type PreviewAppFormFieldsPutEntityFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = z.object({
  relatedField: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
    })
    .exactOptional(),
  field: z
    .string()
    .meta({
      description:
        'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutFieldMappingFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  thumbnailSize: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutFileFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  openGroup: z
    .boolean()
    .meta({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutGroupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutGroupSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  protocol: z
    .enum(['WEB', 'CALL', 'MAIL'])
    .meta({
      description:
        'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutLinkFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  lookup: z
    .object({
      lookupPickerFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        })
        .exactOptional(),
      relatedKeyField: z.string().exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          code: z.string().exactOptional(),
        })
        .exactOptional(),
      fieldMappings: z
        .array(PreviewAppFormFieldsPutFieldMappingFormSchema)
        .meta({ description: 'A list of data set for the **Field Mappings** setting.' })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
    })
    .meta({ description: 'An object containing the settings of the Lookup field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutLookupFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutModifiedAtFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutModifierFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = z
  .object({
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
      }),
    label: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
  })

export type PreviewAppFormFieldsPutOptionFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .array(z.string())
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormFieldsPutRecordIdFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  referenceTable: z
    .object({
      condition: z
        .object({
          relatedField: z
            .string()
            .meta({
              description: 'The field code of the field selected for **Field in datasource app**.',
            })
            .exactOptional(),
          field: z
            .string()
            .meta({
              description: 'The field code of the field selected for **Field in this app**.',
            })
            .exactOptional(),
        })
        .meta({ description: 'An object containing data of the **Fetch Criteria** setting.' })
        .exactOptional(),
      size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
        })
        .exactOptional(),
      relatedApp: z
        .object({
          app: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description:
                'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
          code: z
            .string()
            .meta({
              description:
                'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
        })
        .exactOptional(),
      sort: z
        .string()
        .meta({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        })
        .exactOptional(),
      filterCond: z
        .string()
        .meta({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        })
        .exactOptional(),
      displayFields: z
        .array(z.string())
        .meta({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
        })
        .exactOptional(),
    })
    .meta({ description: 'An object containing the settings of the Related Records field.' })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutReferenceTableFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  align: z
    .enum(['HORIZONTAL', 'VERTICAL'])
    .meta({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleCheckFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  expression: z
    .string()
    .meta({ description: 'The formula expression used in the field.' })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The minimum number of digits for the field.' })
    .exactOptional(),
  unique: z
    .boolean()
    .meta({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The maximum number of digits for the field.' })
    .exactOptional(),
  hideExpression: z
    .boolean()
    .meta({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    })
    .exactOptional(),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .max(128)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  options: z
    .record(z.string(), PreviewAppFormFieldsPutOptionFormSchema)
    .meta({ description: "An object including data of the field's options." })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutSingleSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = z.object({
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppFormFieldsPutStatusFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  defaultValue: z
    .string()
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  defaultNowValue: z
    .boolean()
    .meta({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutTimeFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = z.object({
  noLabel: z
    .boolean()
    .meta({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    })
    .exactOptional(),
  code: z
    .string()
    .min(1)
    .max(128)
    .meta({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    })
    .exactOptional(),
  entities: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({ description: 'An array listing the preset users for the field.' })
    .exactOptional(),
  defaultValue: z
    .array(PreviewAppFormFieldsPutEntityFormSchema)
    .meta({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    })
    .exactOptional(),
  label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
  type: z
    .enum([
      'CALC',
      'CATEGORY',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'GROUP',
      'GROUP_SELECT',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'ORGANIZATION_SELECT',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'STATUS',
      'STATUS_ASSIGNEE',
      'SUBTABLE',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
    ])
    .meta({
      description:
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
  required: z
    .boolean()
    .meta({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    })
    .exactOptional(),
})

export type PreviewAppFormFieldsPutUserSelectFieldFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPutTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | z.infer<typeof PreviewAppFormFieldsPutCalcFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutCategoryFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDateFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutDecimalFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutEditorFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutFileFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutGroupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutLinkFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutLookupFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutModifierFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutStatusFieldFormSchema>
      | PreviewAppFormFieldsPutTableFormType
      | z.infer<typeof PreviewAppFormFieldsPutTimeFieldFormSchema>
      | z.infer<typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema>
  }
  type:
    | 'CALC'
    | 'CATEGORY'
    | 'CHECK_BOX'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'DROP_DOWN'
    | 'FILE'
    | 'GROUP'
    | 'GROUP_SELECT'
    | 'LINK'
    | 'MODIFIER'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'NUMBER'
    | 'ORGANIZATION_SELECT'
    | 'RADIO_BUTTON'
    | 'RECORD_NUMBER'
    | 'REFERENCE_TABLE'
    | 'RICH_TEXT'
    | 'SINGLE_LINE_TEXT'
    | 'STATUS'
    | 'STATUS_ASSIGNEE'
    | 'SUBTABLE'
    | 'TIME'
    | 'UPDATED_TIME'
    | 'USER_SELECT'
}

export const PreviewAppFormFieldsPutTableFormSchema: z.ZodType<PreviewAppFormFieldsPutTableFormType> =
  z.object({
    noLabel: z
      .boolean()
      .meta({
        description:
          "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
      })
      .exactOptional(),
    code: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      })
      .exactOptional(),
    label: z.string().min(1).max(128).meta({ description: 'The field name.' }).exactOptional(),
    fields: z
      .record(
        z.string(),
        z.union([
          PreviewAppFormFieldsPutCalcFieldFormSchema,
          PreviewAppFormFieldsPutCategoryFieldFormSchema,
          PreviewAppFormFieldsPutDateFieldFormSchema,
          PreviewAppFormFieldsPutDatetimeFieldFormSchema,
          PreviewAppFormFieldsPutDecimalFieldFormSchema,
          PreviewAppFormFieldsPutEditorFieldFormSchema,
          PreviewAppFormFieldsPutFileFieldFormSchema,
          PreviewAppFormFieldsPutGroupFieldFormSchema,
          PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
          PreviewAppFormFieldsPutLinkFieldFormSchema,
          PreviewAppFormFieldsPutLookupFieldFormSchema,
          PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
          PreviewAppFormFieldsPutModifierFieldFormSchema,
          PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
          PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
          PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
          PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
          PreviewAppFormFieldsPutRecordIdFieldFormSchema,
          PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
          PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
          PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
          PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
          PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
          PreviewAppFormFieldsPutStatusFieldFormSchema,
          z.lazy(() => PreviewAppFormFieldsPutTableFormSchema),
          PreviewAppFormFieldsPutTimeFieldFormSchema,
          PreviewAppFormFieldsPutUserSelectFieldFormSchema,
        ]),
      )
      .meta({
        description:
          'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
      })
      .exactOptional(),
    type: z
      .enum([
        'CALC',
        'CATEGORY',
        'CHECK_BOX',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'DROP_DOWN',
        'FILE',
        'GROUP',
        'GROUP_SELECT',
        'LINK',
        'MODIFIER',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'NUMBER',
        'ORGANIZATION_SELECT',
        'RADIO_BUTTON',
        'RECORD_NUMBER',
        'REFERENCE_TABLE',
        'RICH_TEXT',
        'SINGLE_LINE_TEXT',
        'STATUS',
        'STATUS_ASSIGNEE',
        'SUBTABLE',
        'TIME',
        'UPDATED_TIME',
        'USER_SELECT',
      ])
      .meta({
        description:
          "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      }),
  })

export type PreviewAppFormFieldsPutTableFormSchema = z.infer<
  typeof PreviewAppFormFieldsPutTableFormSchema
>

export const PreviewAppFormLayoutGetCalcFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetCalcFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetCalcFieldSchema
>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetCreatedAtFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetCreatorFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetDateFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetDateFieldSchema
>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetDatetimeFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetDecimalFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetEditorFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetFileFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetFileFieldSchema
>

export const PreviewAppFormLayoutGetLabelFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetLabelFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetSingleLineTextFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetMultipleLineTextFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetMultipleCheckFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetSingleCheckFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetSingleSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetMultipleSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetTimeFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetTimeFieldSchema
>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetUserSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetLinkFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetLinkFieldSchema
>

export const PreviewAppFormLayoutGetLookupFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetLookupFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = z.object({
  code: z.string().max(128),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetReferenceTableFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetSpacerFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = z.object({
  elementId: z.string().max(64).exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetHrFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetHrFieldSchema
>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetRecordIdFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetModifierFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = z.object({
  code: z.string().max(128),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    })
    .exactOptional(),
  type: z.enum([
    'CALC',
    'CHECK_BOX',
    'CREATED_TIME',
    'CREATOR',
    'DATE',
    'DATETIME',
    'DROP_DOWN',
    'FILE',
    'HR',
    'LABEL',
    'LINK',
    'MODIFIER',
    'MULTI_LINE_TEXT',
    'MULTI_SELECT',
    'NUMBER',
    'RADIO_BUTTON',
    'RECORD_NUMBER',
    'REFERENCE_TABLE',
    'RICH_TEXT',
    'SINGLE_LINE_TEXT',
    'SPACER',
    'TIME',
    'UPDATED_TIME',
    'USER_SELECT',
    'ORGANIZATION_SELECT',
    'GROUP_SELECT',
  ]),
})

export type PreviewAppFormLayoutGetModifiedAtFieldSchema = z.infer<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = z.object({
  fields: z.array(
    z.union([
      PreviewAppFormLayoutGetLabelFieldSchema,
      PreviewAppFormLayoutGetSingleLineTextFieldSchema,
      PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
      PreviewAppFormLayoutGetEditorFieldSchema,
      PreviewAppFormLayoutGetDecimalFieldSchema,
      PreviewAppFormLayoutGetCalcFieldSchema,
      PreviewAppFormLayoutGetMultipleCheckFieldSchema,
      PreviewAppFormLayoutGetSingleCheckFieldSchema,
      PreviewAppFormLayoutGetSingleSelectFieldSchema,
      PreviewAppFormLayoutGetMultipleSelectFieldSchema,
      PreviewAppFormLayoutGetFileFieldSchema,
      PreviewAppFormLayoutGetDateFieldSchema,
      PreviewAppFormLayoutGetDatetimeFieldSchema,
      PreviewAppFormLayoutGetTimeFieldSchema,
      PreviewAppFormLayoutGetUserSelectFieldSchema,
      PreviewAppFormLayoutGetLinkFieldSchema,
      PreviewAppFormLayoutGetLookupFieldSchema,
      PreviewAppFormLayoutGetReferenceTableFieldSchema,
      PreviewAppFormLayoutGetSpacerFieldSchema,
      PreviewAppFormLayoutGetHrFieldSchema,
      PreviewAppFormLayoutGetRecordIdFieldSchema,
      PreviewAppFormLayoutGetCreatorFieldSchema,
      PreviewAppFormLayoutGetCreatedAtFieldSchema,
      PreviewAppFormLayoutGetModifierFieldSchema,
      PreviewAppFormLayoutGetModifiedAtFieldSchema,
    ]),
  ),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetRowSchema = z.infer<typeof PreviewAppFormLayoutGetRowSchema>

export const PreviewAppFormLayoutGetGroupRowSchema = z.object({
  layout: z.array(PreviewAppFormLayoutGetRowSchema).exactOptional(),
  code: z.string().max(128),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetGroupRowSchema = z.infer<
  typeof PreviewAppFormLayoutGetGroupRowSchema
>

export const PreviewAppFormLayoutGetSubtableRowSchema = z.object({
  code: z.string().max(128),
  fields: z.array(
    z.union([
      PreviewAppFormLayoutGetLabelFieldSchema,
      PreviewAppFormLayoutGetSingleLineTextFieldSchema,
      PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
      PreviewAppFormLayoutGetEditorFieldSchema,
      PreviewAppFormLayoutGetDecimalFieldSchema,
      PreviewAppFormLayoutGetCalcFieldSchema,
      PreviewAppFormLayoutGetMultipleCheckFieldSchema,
      PreviewAppFormLayoutGetSingleCheckFieldSchema,
      PreviewAppFormLayoutGetSingleSelectFieldSchema,
      PreviewAppFormLayoutGetMultipleSelectFieldSchema,
      PreviewAppFormLayoutGetFileFieldSchema,
      PreviewAppFormLayoutGetDateFieldSchema,
      PreviewAppFormLayoutGetDatetimeFieldSchema,
      PreviewAppFormLayoutGetTimeFieldSchema,
      PreviewAppFormLayoutGetUserSelectFieldSchema,
      PreviewAppFormLayoutGetLinkFieldSchema,
      PreviewAppFormLayoutGetLookupFieldSchema,
      PreviewAppFormLayoutGetReferenceTableFieldSchema,
      PreviewAppFormLayoutGetSpacerFieldSchema,
      PreviewAppFormLayoutGetHrFieldSchema,
      PreviewAppFormLayoutGetRecordIdFieldSchema,
      PreviewAppFormLayoutGetCreatorFieldSchema,
      PreviewAppFormLayoutGetCreatedAtFieldSchema,
      PreviewAppFormLayoutGetModifierFieldSchema,
      PreviewAppFormLayoutGetModifiedAtFieldSchema,
    ]),
  ),
  type: z.enum(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetSubtableRowSchema = z.infer<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCalcFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutCalcFieldSchema
>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCreatedAtFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutCreatorFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDateFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutDateFieldSchema
>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDatetimeFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutDecimalFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
        })
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutEditorFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutFileFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutFileFieldSchema
>

export const PreviewAppFormLayoutPutLabelFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  label: z
    .string()
    .meta({
      description:
        'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLabelFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleLineTextFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      innerHeight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
        })
        .exactOptional(),
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleLineTextFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleCheckFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleCheckFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSingleSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutMultipleSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutTimeFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutTimeFieldSchema
>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutUserSelectFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLinkFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutLinkFieldSchema
>

export const PreviewAppFormLayoutPutLookupFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutLookupFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutReferenceTableFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
      height: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutSpacerFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = z.object({
  elementId: z
    .string()
    .max(64)
    .meta({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    })
    .exactOptional(),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutHrFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutHrFieldSchema
>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutRecordIdFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutModifierFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    }),
  size: z
    .object({
      width: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    })
    .exactOptional(),
  type: z
    .enum([
      'CALC',
      'CHECK_BOX',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'DROP_DOWN',
      'FILE',
      'HR',
      'LABEL',
      'LINK',
      'MODIFIER',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'NUMBER',
      'RADIO_BUTTON',
      'RECORD_NUMBER',
      'REFERENCE_TABLE',
      'RICH_TEXT',
      'SINGLE_LINE_TEXT',
      'SPACER',
      'TIME',
      'UPDATED_TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
    ])
    .meta({
      description:
        "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    }),
})

export type PreviewAppFormLayoutPutModifiedAtFieldSchema = z.infer<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = z.object({
  fields: z
    .array(
      z.union([
        PreviewAppFormLayoutPutLabelFieldSchema,
        PreviewAppFormLayoutPutSingleLineTextFieldSchema,
        PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
        PreviewAppFormLayoutPutEditorFieldSchema,
        PreviewAppFormLayoutPutDecimalFieldSchema,
        PreviewAppFormLayoutPutCalcFieldSchema,
        PreviewAppFormLayoutPutMultipleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleSelectFieldSchema,
        PreviewAppFormLayoutPutMultipleSelectFieldSchema,
        PreviewAppFormLayoutPutFileFieldSchema,
        PreviewAppFormLayoutPutDateFieldSchema,
        PreviewAppFormLayoutPutDatetimeFieldSchema,
        PreviewAppFormLayoutPutTimeFieldSchema,
        PreviewAppFormLayoutPutUserSelectFieldSchema,
        PreviewAppFormLayoutPutLinkFieldSchema,
        PreviewAppFormLayoutPutLookupFieldSchema,
        PreviewAppFormLayoutPutReferenceTableFieldSchema,
        PreviewAppFormLayoutPutSpacerFieldSchema,
        PreviewAppFormLayoutPutHrFieldSchema,
        PreviewAppFormLayoutPutRecordIdFieldSchema,
        PreviewAppFormLayoutPutCreatorFieldSchema,
        PreviewAppFormLayoutPutCreatedAtFieldSchema,
        PreviewAppFormLayoutPutModifierFieldSchema,
        PreviewAppFormLayoutPutModifiedAtFieldSchema,
      ]),
    )
    .meta({ description: 'The list of fields in the row.' }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutRowSchema = z.infer<typeof PreviewAppFormLayoutPutRowSchema>

export const PreviewAppFormLayoutPutGroupRowSchema = z.object({
  layout: z
    .array(PreviewAppFormLayoutPutRowSchema)
    .meta({
      description:
        'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
    })
    .exactOptional(),
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutGroupRowSchema = z.infer<
  typeof PreviewAppFormLayoutPutGroupRowSchema
>

export const PreviewAppFormLayoutPutSubtableRowSchema = z.object({
  code: z
    .string()
    .max(128)
    .meta({
      description:
        'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    }),
  fields: z
    .array(
      z.union([
        PreviewAppFormLayoutPutLabelFieldSchema,
        PreviewAppFormLayoutPutSingleLineTextFieldSchema,
        PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
        PreviewAppFormLayoutPutEditorFieldSchema,
        PreviewAppFormLayoutPutDecimalFieldSchema,
        PreviewAppFormLayoutPutCalcFieldSchema,
        PreviewAppFormLayoutPutMultipleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleCheckFieldSchema,
        PreviewAppFormLayoutPutSingleSelectFieldSchema,
        PreviewAppFormLayoutPutMultipleSelectFieldSchema,
        PreviewAppFormLayoutPutFileFieldSchema,
        PreviewAppFormLayoutPutDateFieldSchema,
        PreviewAppFormLayoutPutDatetimeFieldSchema,
        PreviewAppFormLayoutPutTimeFieldSchema,
        PreviewAppFormLayoutPutUserSelectFieldSchema,
        PreviewAppFormLayoutPutLinkFieldSchema,
        PreviewAppFormLayoutPutLookupFieldSchema,
        PreviewAppFormLayoutPutReferenceTableFieldSchema,
        PreviewAppFormLayoutPutSpacerFieldSchema,
        PreviewAppFormLayoutPutHrFieldSchema,
        PreviewAppFormLayoutPutRecordIdFieldSchema,
        PreviewAppFormLayoutPutCreatorFieldSchema,
        PreviewAppFormLayoutPutCreatedAtFieldSchema,
        PreviewAppFormLayoutPutModifierFieldSchema,
        PreviewAppFormLayoutPutModifiedAtFieldSchema,
      ]),
    )
    .meta({ description: 'The list of fields in the row.' }),
  type: z
    .enum(['ROW', 'SUBTABLE', 'GROUP'])
    .meta({
      description:
        'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
    }),
})

export type PreviewAppFormLayoutPutSubtableRowSchema = z.infer<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = z.object({
  recordEdited: z.boolean().exactOptional(),
  recordAdded: z.boolean().exactOptional(),
  statusChanged: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
  fileImported: z.boolean().exactOptional(),
  commentAdded: z.boolean().exactOptional(),
})

export type PreviewAppNotificationsGeneralGetNotificationSchema = z.infer<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = z.object({
  recordEdited: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
    })
    .exactOptional(),
  recordAdded: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
    })
    .exactOptional(),
  statusChanged: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
    }),
  fileImported: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
    })
    .exactOptional(),
  commentAdded: z
    .boolean()
    .meta({
      description:
        'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
    })
    .exactOptional(),
})

export type PreviewAppNotificationsGeneralPutNotificationSchema = z.infer<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppNotificationsPerRecordGetTargetSchema = z.infer<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = z.object({
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(PreviewAppNotificationsPerRecordGetTargetSchema).exactOptional(),
})

export type PreviewAppNotificationsPerRecordGetNotificationSchema = z.infer<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsPerRecordPutTargetSchema = z.infer<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = z.object({
  filterCond: z
    .string()
    .meta({
      description:
        "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
    }),
  title: z
    .string()
    .max(100)
    .meta({
      description:
        'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
    })
    .exactOptional(),
  targets: z
    .array(PreviewAppNotificationsPerRecordPutTargetSchema)
    .meta({
      description:
        'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsPerRecordPutNotificationSchema = z.infer<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  code: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTimingRelativeSchema = z.infer<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = z.object({
  code: z.string().exactOptional(),
  time: z.string().exactOptional(),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTimingAbsoluteSchema = z.infer<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppNotificationsReminderGetTargetSchema = z.infer<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = z.object({
  timing: z
    .union([
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    ])
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  title: z.string().exactOptional(),
  targets: z.array(PreviewAppNotificationsReminderGetTargetSchema).exactOptional(),
})

export type PreviewAppNotificationsReminderGetNotificationSchema = z.infer<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = z.object({
  hoursLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    }),
  code: z
    .string()
    .meta({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingRelativeSchema = z.infer<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
    }),
  daysLater: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingAbsoluteSchema = z.infer<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
        }),
    })
    .meta({
      description:
        'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTargetSchema = z.infer<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = z.object({
  timing: z
    .union([
      PreviewAppNotificationsReminderPutTimingRelativeSchema,
      PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
    ])
    .meta({
      description:
        "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  title: z
    .string()
    .max(100)
    .meta({
      description:
        'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
    })
    .exactOptional(),
  targets: z
    .array(PreviewAppNotificationsReminderPutTargetSchema)
    .meta({
      description:
        'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutNotificationSchema = z.infer<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = z.object({
  name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
})

export type PreviewAppPluginsGetPluginFormSchema = z.infer<
  typeof PreviewAppPluginsGetPluginFormSchema
>

export const PreviewAppReportsGetFieldAggregationSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['SUM', 'AVERAGE', 'MAX', 'MIN']).exactOptional(),
})

export type PreviewAppReportsGetFieldAggregationSchema = z.infer<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = z.object({ code: z.string().exactOptional() })

export type PreviewAppReportsGetGroupSchema = z.infer<typeof PreviewAppReportsGetGroupSchema>

export const PreviewAppReportsGetGroupDateSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY']).exactOptional(),
})

export type PreviewAppReportsGetGroupDateSchema = z.infer<
  typeof PreviewAppReportsGetGroupDateSchema
>

export const PreviewAppReportsGetGroupDateTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']).exactOptional(),
})

export type PreviewAppReportsGetGroupDateTimeSchema = z.infer<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = z.object({
  code: z.string().exactOptional(),
  per: z.enum(['HOUR', 'MINUTE']).exactOptional(),
})

export type PreviewAppReportsGetGroupTimeSchema = z.infer<
  typeof PreviewAppReportsGetGroupTimeSchema
>

export const PreviewAppReportsGetPeriodDaySchema = z.object({
  time: z.string().exactOptional(),
  every: z.literal('DAY').exactOptional(),
})

export type PreviewAppReportsGetPeriodDaySchema = z.infer<
  typeof PreviewAppReportsGetPeriodDaySchema
>

export const PreviewAppReportsGetPeriodHourSchema = z.object({
  every: z.literal('HOUR').exactOptional(),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppReportsGetPeriodHourSchema = z.infer<
  typeof PreviewAppReportsGetPeriodHourSchema
>

export const PreviewAppReportsGetPeriodMonthSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('MONTH').exactOptional(),
})

export type PreviewAppReportsGetPeriodMonthSchema = z.infer<
  typeof PreviewAppReportsGetPeriodMonthSchema
>

export const PreviewAppReportsGetPeriodQuarterSchema = z.object({
  dayOfMonth: z.string().exactOptional(),
  pattern: z.enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']).exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('QUARTER').exactOptional(),
})

export type PreviewAppReportsGetPeriodQuarterSchema = z.infer<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('WEEK').exactOptional(),
})

export type PreviewAppReportsGetPeriodWeekSchema = z.infer<
  typeof PreviewAppReportsGetPeriodWeekSchema
>

export const PreviewAppReportsGetPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  time: z.string().exactOptional(),
  every: z.literal('YEAR').exactOptional(),
})

export type PreviewAppReportsGetPeriodYearSchema = z.infer<
  typeof PreviewAppReportsGetPeriodYearSchema
>

export const PreviewAppReportsGetRecordAggregationSchema = z.object({
  type: z.literal('COUNT').exactOptional(),
})

export type PreviewAppReportsGetRecordAggregationSchema = z.infer<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = z.object({
  by: z.enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']).exactOptional(),
  order: z.enum(['ASC', 'DESC']).exactOptional(),
})

export type PreviewAppReportsGetSortSchema = z.infer<typeof PreviewAppReportsGetSortSchema>

export const PreviewAppReportsGetReportSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          PreviewAppReportsGetPeriodYearSchema,
          PreviewAppReportsGetPeriodQuarterSchema,
          PreviewAppReportsGetPeriodMonthSchema,
          PreviewAppReportsGetPeriodWeekSchema,
          PreviewAppReportsGetPeriodDaySchema,
          PreviewAppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    )
    .exactOptional(),
  sorts: z.array(PreviewAppReportsGetSortSchema).exactOptional(),
})

export type PreviewAppReportsGetReportSchema = z.infer<typeof PreviewAppReportsGetReportSchema>

export const PreviewAppReportsGetReportWithChartModeSchema = z.object({
  periodicReport: z
    .object({
      period: z
        .union([
          PreviewAppReportsGetPeriodYearSchema,
          PreviewAppReportsGetPeriodQuarterSchema,
          PreviewAppReportsGetPeriodMonthSchema,
          PreviewAppReportsGetPeriodWeekSchema,
          PreviewAppReportsGetPeriodDaySchema,
          PreviewAppReportsGetPeriodHourSchema,
        ])
        .exactOptional(),
      active: z.boolean().exactOptional(),
    })
    .nullable()
    .exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  groups: z
    .array(
      z.union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    )
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  chartMode: z.enum(['NORMAL', 'STACKED', 'PERCENTAGE']).exactOptional(),
  filterCond: z.string().exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    )
    .exactOptional(),
  sorts: z.array(PreviewAppReportsGetSortSchema).exactOptional(),
})

export type PreviewAppReportsGetReportWithChartModeSchema = z.infer<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
    }),
  type: z
    .enum(['SUM', 'AVERAGE', 'MAX', 'MIN'])
    .meta({
      description:
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    }),
})

export type PreviewAppReportsPutFieldAggregationSchema = z.infer<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
    }),
  per: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE'])
    .meta({
      description:
        'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutGroupSchema = z.infer<typeof PreviewAppReportsPutGroupSchema>

export const PreviewAppReportsPutPeriodDaySchema = z.object({
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodDaySchema = z.infer<
  typeof PreviewAppReportsPutPeriodDaySchema
>

export const PreviewAppReportsPutPeriodHourSchema = z.object({
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
  minute: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    }),
})

export type PreviewAppReportsPutPeriodHourSchema = z.infer<
  typeof PreviewAppReportsPutPeriodHourSchema
>

export const PreviewAppReportsPutPeriodYearSchema = z.object({
  month: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    }),
  dayOfMonth: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodYearSchema = z.infer<
  typeof PreviewAppReportsPutPeriodYearSchema
>

export const PreviewAppReportsPutPeriodQuarterSchema = z.object({
  dayOfMonth: z
    .string()
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  pattern: z
    .enum(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC'])
    .meta({
      description:
        'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodQuarterSchema = z.infer<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = z.object({
  dayOfMonth: z
    .string()
    .meta({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodMonthSchema = z.infer<
  typeof PreviewAppReportsPutPeriodMonthSchema
>

export const PreviewAppReportsPutPeriodWeekSchema = z.object({
  dayOfWeek: z
    .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
    .meta({
      description:
        'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
    }),
  time: z
    .string()
    .meta({
      description:
        'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
    }),
  every: z
    .enum(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR'])
    .meta({
      description:
        'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
    }),
})

export type PreviewAppReportsPutPeriodWeekSchema = z.infer<
  typeof PreviewAppReportsPutPeriodWeekSchema
>

export const PreviewAppReportsPutPeriodicReportSchema = z
  .object({
    period: z
      .union([
        PreviewAppReportsPutPeriodYearSchema,
        PreviewAppReportsPutPeriodQuarterSchema,
        PreviewAppReportsPutPeriodMonthSchema,
        PreviewAppReportsPutPeriodWeekSchema,
        PreviewAppReportsPutPeriodDaySchema,
        PreviewAppReportsPutPeriodHourSchema,
      ])
      .meta({
        description:
          'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
      })
      .exactOptional(),
    active: z
      .boolean()
      .meta({
        description:
          'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
  })

export type PreviewAppReportsPutPeriodicReportSchema = z.infer<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = z.object({
  type: z
    .literal('COUNT')
    .meta({
      description:
        'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
    }),
})

export type PreviewAppReportsPutRecordAggregationSchema = z.infer<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = z.object({
  by: z
    .enum(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'])
    .meta({
      description:
        'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    }),
  order: z
    .enum(['ASC', 'DESC'])
    .meta({
      description:
        'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
    }),
})

export type PreviewAppReportsPutSortSchema = z.infer<typeof PreviewAppReportsPutSortSchema>

export const PreviewAppReportsPutReportSchema = z.object({
  periodicReport: PreviewAppReportsPutPeriodicReportSchema.exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .meta({
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    }),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: z
    .array(PreviewAppReportsPutGroupSchema)
    .meta({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    )
    .meta({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  sorts: z
    .array(PreviewAppReportsPutSortSchema)
    .meta({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutReportSchema = z.infer<typeof PreviewAppReportsPutReportSchema>

export const PreviewAppReportsPutReportResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppReportsPutReportResultSchema = z.infer<
  typeof PreviewAppReportsPutReportResultSchema
>

export const PreviewAppReportsPutReportWithChartModeSchema = z.object({
  periodicReport: PreviewAppReportsPutPeriodicReportSchema.exactOptional(),
  chartType: z
    .enum(['PIE', 'LINE', 'SPLINE', 'TABLE', 'PIVOT_TABLE', 'BAR', 'COLUMN', 'AREA', 'SPLINE_AREA'])
    .meta({
      description:
        'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
    }),
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: z
    .array(PreviewAppReportsPutGroupSchema)
    .meta({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  chartMode: z
    .enum(['NORMAL', 'STACKED', 'PERCENTAGE'])
    .meta({
      description:
        'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    })
    .exactOptional(),
  aggregations: z
    .array(
      z.union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    )
    .meta({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
  sorts: z
    .array(PreviewAppReportsPutSortSchema)
    .meta({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    })
    .exactOptional(),
})

export type PreviewAppReportsPutReportWithChartModeSchema = z.infer<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = z.object({
  file: z.object({
    size: z.string().exactOptional(),
    name: z.string().exactOptional(),
    fileKey: z.string(),
    contentType: z.string().exactOptional(),
  }),
  type: z.enum(['FILE', 'PRESET']),
})

export type PreviewAppSettingsGetIconFileFormSchema = z.infer<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = z.object({
  type: z.enum(['FILE', 'PRESET']),
  key: z.enum([
    'APP1',
    'APP2',
    'APP3',
    'APP4',
    'APP5',
    'APP6',
    'APP7',
    'APP8',
    'APP9',
    'APP10',
    'APP11',
    'APP12',
    'APP13',
    'APP14',
    'APP15',
    'APP16',
    'APP17',
    'APP18',
    'APP19',
    'APP20',
    'APP21',
    'APP22',
    'APP23',
    'APP24',
    'APP25',
    'APP26',
    'APP27',
    'APP28',
    'APP29',
    'APP30',
    'APP31',
    'APP32',
    'APP33',
    'APP34',
    'APP35',
    'APP36',
    'APP37',
    'APP38',
    'APP39',
    'APP40',
    'APP41',
    'APP42',
    'APP43',
    'APP44',
    'APP45',
    'APP46',
    'APP47',
    'APP48',
    'APP49',
    'APP50',
    'APP51',
    'APP52',
    'APP53',
    'APP54',
    'APP55',
    'APP56',
    'APP57',
    'APP58',
    'APP59',
    'APP60',
    'APP61',
    'APP62',
    'APP63',
    'APP64',
    'APP65',
    'APP66',
    'APP67',
    'APP68',
    'APP69',
    'APP70',
    'APP71',
    'APP72',
    'APP73',
    'APP74',
    'APP75',
    'APP76',
    'APP77',
    'APP78',
    'APP79',
    'APP80',
    'APP81',
    'APP82',
    'APP83',
    'APP84',
    'APP85',
    'APP86',
    'APP87',
    'APP88',
    'APP89',
    'APP90',
  ]),
})

export type PreviewAppSettingsGetIconPresetFormSchema = z.infer<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = z.object({
  roundingMode: z.enum(['HALF_EVEN', 'UP', 'DOWN']).exactOptional(),
  decimalPlaces: z.string().exactOptional(),
  digits: z.string().exactOptional(),
})

export type PreviewAppSettingsGetNumberPrecisionSchema = z.infer<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = z.object({
  code: z.string().exactOptional(),
  selectionMode: z.enum(['AUTO', 'MANUAL']),
})

export type PreviewAppSettingsGetTitleFieldSchema = z.infer<
  typeof PreviewAppSettingsGetTitleFieldSchema
>

export const PreviewAppSettingsPutIconFileFormSchema = z.object({
  file: z
    .object({
      size: z.string().exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z
        .string()
        .meta({
          description:
            'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
        }),
      contentType: z.string().exactOptional(),
    })
    .meta({
      description:
        'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    }),
  type: z
    .enum(['FILE', 'PRESET'])
    .meta({
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
})

export type PreviewAppSettingsPutIconFileFormSchema = z.infer<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = z.object({
  type: z
    .enum(['FILE', 'PRESET'])
    .meta({
      description:
        'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
    }),
  key: z
    .enum([
      'APP1',
      'APP2',
      'APP3',
      'APP4',
      'APP5',
      'APP6',
      'APP7',
      'APP8',
      'APP9',
      'APP10',
      'APP11',
      'APP12',
      'APP13',
      'APP14',
      'APP15',
      'APP16',
      'APP17',
      'APP18',
      'APP19',
      'APP20',
      'APP21',
      'APP22',
      'APP23',
      'APP24',
      'APP25',
      'APP26',
      'APP27',
      'APP28',
      'APP29',
      'APP30',
      'APP31',
      'APP32',
      'APP33',
      'APP34',
      'APP35',
      'APP36',
      'APP37',
      'APP38',
      'APP39',
      'APP40',
      'APP41',
      'APP42',
      'APP43',
      'APP44',
      'APP45',
      'APP46',
      'APP47',
      'APP48',
      'APP49',
      'APP50',
      'APP51',
      'APP52',
      'APP53',
      'APP54',
      'APP55',
      'APP56',
      'APP57',
      'APP58',
      'APP59',
      'APP60',
      'APP61',
      'APP62',
      'APP63',
      'APP64',
      'APP65',
      'APP66',
      'APP67',
      'APP68',
      'APP69',
      'APP70',
      'APP71',
      'APP72',
      'APP73',
      'APP74',
      'APP75',
      'APP76',
      'APP77',
      'APP78',
      'APP79',
      'APP80',
      'APP81',
      'APP82',
      'APP83',
      'APP84',
      'APP85',
      'APP86',
      'APP87',
      'APP88',
      'APP89',
      'APP90',
    ])
    .meta({
      description:
        'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
    }),
})

export type PreviewAppSettingsPutIconPresetFormSchema = z.infer<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = z.object({
  roundingMode: z
    .enum(['HALF_EVEN', 'UP', 'DOWN'])
    .meta({
      description:
        'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
    })
    .exactOptional(),
  decimalPlaces: z
    .number()
    .meta({
      description:
        'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
    })
    .exactOptional(),
  digits: z
    .number()
    .meta({
      description: 'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
    })
    .exactOptional(),
})

export type PreviewAppSettingsPutNumberPrecisionSchema = z.infer<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
    })
    .exactOptional(),
  selectionMode: z
    .enum(['AUTO', 'MANUAL'])
    .meta({
      description:
        'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
    }),
})

export type PreviewAppSettingsPutTitleFieldSchema = z.infer<
  typeof PreviewAppSettingsPutTitleFieldSchema
>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetExecutableUserEntityFormSchema = z.infer<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = z.object({
  name: z.string().exactOptional(),
  executableUser: z
    .object({
      entities: z.array(PreviewAppStatusGetExecutableUserEntityFormSchema).exactOptional(),
    })
    .exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
  filterCond: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type PreviewAppStatusGetActionFormSchema = z.infer<
  typeof PreviewAppStatusGetActionFormSchema
>

export const PreviewAppStatusGetAssigneeEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().nullable().exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetAssigneeEntityFormSchema = z.infer<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = z.object({
  instructions: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  assignee: z
    .object({
      entities: z.array(PreviewAppStatusGetAssigneeEntityFormSchema).exactOptional(),
      type: z.enum(['ONE', 'ALL', 'ANY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewAppStatusGetStateFormSchema = z.infer<typeof PreviewAppStatusGetStateFormSchema>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = z.object({
  includeSubs: z.boolean().exactOptional(),
  entity: z.object({
    code: z.string().exactOptional(),
    type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
  }),
})

export type PreviewAppStatusPutExecutableUserEntityFormSchema = z.infer<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = z.object({
  name: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
    }),
  executableUser: z
    .object({ entities: z.array(PreviewAppStatusPutExecutableUserEntityFormSchema) })
    .exactOptional(),
  from: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
  to: z
    .string()
    .min(1)
    .max(64)
    .meta({
      description:
        'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    })
    .exactOptional(),
  type: z.enum(['PRIMARY', 'SECONDARY']).exactOptional(),
})

export type PreviewAppStatusPutActionFormSchema = z.infer<
  typeof PreviewAppStatusPutActionFormSchema
>

export const PreviewAppStatusPutAssigneeEntityFormSchema = z.object({
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY', 'CREATOR', 'CUSTOM_FIELD'])
        .meta({
          description:
            'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
        }),
    })
    .meta({
      description:
        'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
    }),
})

export type PreviewAppStatusPutAssigneeEntityFormSchema = z.infer<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = z
  .object({
    instructions: z
      .string()
      .max(10000)
      .meta({
        description:
          'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
      })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description:
          'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
      })
      .exactOptional(),
    index: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
      }),
    assignee: z
      .object({
        entities: z
          .array(PreviewAppStatusPutAssigneeEntityFormSchema)
          .meta({
            description:
              'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
        type: z
          .enum(['ONE', 'ALL', 'ANY'])
          .meta({
            description:
              'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
          }),
      })
      .meta({ description: 'An object containing data of the Assignee settings.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
  })

export type PreviewAppStatusPutStateFormSchema = z.infer<typeof PreviewAppStatusPutStateFormSchema>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = z.infer<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsGetBuiltinListViewOutputFormSchema = z.infer<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = z.object({
  date: z.string().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  title: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewAppViewsGetCalendarViewOutputFormSchema = z.infer<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = z.object({
  pager: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  html: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
  device: z.enum(['DESKTOP', 'ANY']).exactOptional(),
})

export type PreviewAppViewsGetCustomViewOutputFormSchema = z.infer<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = z.object({
  name: z.string().exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  sort: z.string().exactOptional(),
  fields: z.array(z.string()).exactOptional(),
  type: z.enum(['LIST', 'CALENDAR', 'CUSTOM']).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewAppViewsGetListViewOutputFormSchema = z.infer<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = z.object({
  date: z
    .string()
    .meta({
      description:
        'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutCalendarViewFormSchema = z.infer<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = z.object({
  pager: z
    .boolean()
    .meta({
      description:
        'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  html: z
    .string()
    .meta({ description: 'Used for Custom Views.\nThe HTML code to set for the Custom View.' })
    .exactOptional(),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  device: z
    .enum(['DESKTOP', 'ANY'])
    .meta({
      description:
        'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutCustomViewFormSchema = z.infer<
  typeof PreviewAppViewsPutCustomViewFormSchema
>

export const PreviewAppViewsPutListViewFormSchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    })
    .exactOptional(),
  index: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: z
    .string()
    .meta({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    })
    .exactOptional(),
  fields: z
    .array(z.string())
    .meta({
      description:
        'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
    })
    .exactOptional(),
  type: z
    .enum(['LIST', 'CALENDAR', 'CUSTOM'])
    .meta({
      description:
        'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    })
    .exactOptional(),
  builtinType: z.literal('ASSIGNEE').exactOptional(),
})

export type PreviewAppViewsPutListViewFormSchema = z.infer<
  typeof PreviewAppViewsPutListViewFormSchema
>

export const PreviewAppViewsPutResultSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type PreviewAppViewsPutResultSchema = z.infer<typeof PreviewAppViewsPutResultSchema>

export const PreviewFieldAclGetEntityRightSchema = z.object({
  accessibility: z.enum(['WRITE', 'READ', 'NONE']).exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewFieldAclGetEntityRightSchema = z.infer<
  typeof PreviewFieldAclGetEntityRightSchema
>

export const PreviewFieldAclGetRightSchema = z.object({
  code: z.string().exactOptional(),
  entities: z.array(PreviewFieldAclGetEntityRightSchema).exactOptional(),
})

export type PreviewFieldAclGetRightSchema = z.infer<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = z.object({
  accessibility: z
    .enum(['WRITE', 'READ', 'NONE'])
    .meta({
      description:
        'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
    }),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
        }),
    })
    .meta({ description: 'An object containing data of the entity the permission is granted to.' }),
})

export type PreviewFieldAclPutFieldRightEntitySchema = z.infer<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = z.object({
  code: z.string().meta({ description: 'The field code of the field to set permissions around.' }),
  entities: z
    .array(PreviewFieldAclPutFieldRightEntitySchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
})

export type PreviewFieldAclPutRightSchema = z.infer<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type PreviewFormGetBultinPropertiesSchema = z.infer<
  typeof PreviewFormGetBultinPropertiesSchema
>

export const PreviewFormGetCalcSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  unit: z.string().nullable().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  format: z
    .enum(['NUMBER', 'NUMBER_DIGIT', 'DATETIME', 'DATE', 'TIME', 'HOUR_MINUTE', 'DAY_HOUR_MINUTE'])
    .exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetCalcSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetDateSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetDatetimeSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  maxValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  unitPosition: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
  minValue: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unit: z.string().nullable().exactOptional(),
  unique: z.boolean().exactOptional(),
  displayScale: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  digit: z.boolean().exactOptional(),
})

export type PreviewFormGetDecimalSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetEditorSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetFileSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetGroupSelectSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = z.object({
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type PreviewFormGetLabelPropertiesSchema = z.infer<
  typeof PreviewFormGetLabelPropertiesSchema
>

export const PreviewFormGetLayoutPropertiesSchema = z.object({
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type PreviewFormGetLayoutPropertiesSchema = z.infer<
  typeof PreviewFormGetLayoutPropertiesSchema
>

export const PreviewFormGetLinkSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  protocol: z.enum(['WEB', 'CALL', 'MAIL']).exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetLinkSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetLookupSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetMultipleLineTextSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.array(z.string()).nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetMultipleSelectSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetOrganizationSelectSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  relatedApp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type PreviewFormGetReferenceTableLayoutPropertiesSchema = z.infer<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  expression: z.string().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  minLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  unique: z.boolean().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  maxLength: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable()
    .exactOptional(),
  hideExpression: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetSingleLineTextSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  options: z.array(z.string()).exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetSingleSelectSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = z.object({
  elementId: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
})

export type PreviewFormGetSpacerPropertiesSchema = z.infer<
  typeof PreviewFormGetSpacerPropertiesSchema
>

export const PreviewFormGetTimeSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  defaultValue: z.string().nullable().exactOptional(),
  defaultExpression: z.string().nullable().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetTimeSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = z.object({
  noLabel: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
  type: z
    .enum([
      'LABEL',
      'SPACER',
      'HR',
      'CREATED_TIME',
      'CREATOR',
      'DATE',
      'DATETIME',
      'NUMBER',
      'CALC',
      'RICH_TEXT',
      'FILE',
      'UPDATED_TIME',
      'MODIFIER',
      'CHECK_BOX',
      'MULTI_LINE_TEXT',
      'MULTI_SELECT',
      'RECORD_NUMBER',
      'RADIO_BUTTON',
      'SINGLE_LINE_TEXT',
      'DROP_DOWN',
      'SUBTABLE',
      'TIME',
      'USER_SELECT',
      'ORGANIZATION_SELECT',
      'GROUP_SELECT',
      'REFERENCE_TABLE',
      'LINK',
    ])
    .exactOptional(),
  required: z.boolean().exactOptional(),
})

export type PreviewFormGetUserSelectSimplePropertiesSchema = z.infer<
  typeof PreviewFormGetUserSelectSimplePropertiesSchema
>

type PreviewFormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: (
    | z.infer<typeof PreviewFormGetLayoutPropertiesSchema>
    | z.infer<typeof PreviewFormGetLabelPropertiesSchema>
    | z.infer<typeof PreviewFormGetBultinPropertiesSchema>
    | z.infer<typeof PreviewFormGetCalcSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDateSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDatetimeSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetDecimalSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetEditorSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetFileSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetLinkSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetMultipleSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetSingleLineTextSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetSingleSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetTimeSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetUserSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetGroupSelectSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetLookupSimplePropertiesSchema>
    | z.infer<typeof PreviewFormGetReferenceTableLayoutPropertiesSchema>
    | PreviewFormGetSubTableLayoutPropertiesType
    | z.infer<typeof PreviewFormGetSpacerPropertiesSchema>
  )[]
  type?:
    | 'LABEL'
    | 'SPACER'
    | 'HR'
    | 'CREATED_TIME'
    | 'CREATOR'
    | 'DATE'
    | 'DATETIME'
    | 'NUMBER'
    | 'CALC'
    | 'RICH_TEXT'
    | 'FILE'
    | 'UPDATED_TIME'
    | 'MODIFIER'
    | 'CHECK_BOX'
    | 'MULTI_LINE_TEXT'
    | 'MULTI_SELECT'
    | 'RECORD_NUMBER'
    | 'RADIO_BUTTON'
    | 'SINGLE_LINE_TEXT'
    | 'DROP_DOWN'
    | 'SUBTABLE'
    | 'TIME'
    | 'USER_SELECT'
    | 'ORGANIZATION_SELECT'
    | 'GROUP_SELECT'
    | 'REFERENCE_TABLE'
    | 'LINK'
}

export const PreviewFormGetSubTableLayoutPropertiesSchema: z.ZodType<PreviewFormGetSubTableLayoutPropertiesType> =
  z.object({
    noLabel: z.boolean().exactOptional(),
    code: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z
      .array(
        z.union([
          PreviewFormGetLayoutPropertiesSchema,
          PreviewFormGetLabelPropertiesSchema,
          PreviewFormGetBultinPropertiesSchema,
          PreviewFormGetCalcSimplePropertiesSchema,
          PreviewFormGetDateSimplePropertiesSchema,
          PreviewFormGetDatetimeSimplePropertiesSchema,
          PreviewFormGetDecimalSimplePropertiesSchema,
          PreviewFormGetEditorSimplePropertiesSchema,
          PreviewFormGetFileSimplePropertiesSchema,
          PreviewFormGetLinkSimplePropertiesSchema,
          PreviewFormGetMultipleLineTextSimplePropertiesSchema,
          PreviewFormGetMultipleSelectSimplePropertiesSchema,
          PreviewFormGetSingleLineTextSimplePropertiesSchema,
          PreviewFormGetSingleSelectSimplePropertiesSchema,
          PreviewFormGetTimeSimplePropertiesSchema,
          PreviewFormGetUserSelectSimplePropertiesSchema,
          PreviewFormGetOrganizationSelectSimplePropertiesSchema,
          PreviewFormGetGroupSelectSimplePropertiesSchema,
          PreviewFormGetLookupSimplePropertiesSchema,
          PreviewFormGetReferenceTableLayoutPropertiesSchema,
          z.lazy(() => PreviewFormGetSubTableLayoutPropertiesSchema),
          PreviewFormGetSpacerPropertiesSchema,
        ]),
      )
      .exactOptional(),
    type: z
      .enum([
        'LABEL',
        'SPACER',
        'HR',
        'CREATED_TIME',
        'CREATOR',
        'DATE',
        'DATETIME',
        'NUMBER',
        'CALC',
        'RICH_TEXT',
        'FILE',
        'UPDATED_TIME',
        'MODIFIER',
        'CHECK_BOX',
        'MULTI_LINE_TEXT',
        'MULTI_SELECT',
        'RECORD_NUMBER',
        'RADIO_BUTTON',
        'SINGLE_LINE_TEXT',
        'DROP_DOWN',
        'SUBTABLE',
        'TIME',
        'USER_SELECT',
        'ORGANIZATION_SELECT',
        'GROUP_SELECT',
        'REFERENCE_TABLE',
        'LINK',
      ])
      .exactOptional(),
  })

export type PreviewFormGetSubTableLayoutPropertiesSchema = z.infer<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type PreviewRecordAclGetEntityRightSchema = z.infer<
  typeof PreviewRecordAclGetEntityRightSchema
>

export const PreviewRecordAclGetRightSchema = z.object({
  entities: z.array(PreviewRecordAclGetEntityRightSchema).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type PreviewRecordAclGetRightSchema = z.infer<typeof PreviewRecordAclGetRightSchema>

export const PreviewRecordAclPutEntityRightFormSchema = z.object({
  viewable: z
    .boolean()
    .meta({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    })
    .exactOptional(),
  editable: z
    .boolean()
    .meta({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  deletable: z
    .boolean()
    .meta({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        }),
    })
    .meta({
      description: 'An object containing data of the entity the permissions are granted to.',
    }),
})

export type PreviewRecordAclPutEntityRightFormSchema = z.infer<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = z.object({
  entities: z
    .array(PreviewRecordAclPutEntityRightFormSchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    })
    .exactOptional(),
})

export type PreviewRecordAclPutRightFormSchema = z.infer<typeof PreviewRecordAclPutRightFormSchema>

export const RadioButtonSimpleValueSchema = z
  .object({ type: z.literal('RADIO_BUTTON'), value: z.string().exactOptional() })
  .meta({ description: 'Radio button', examples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }] })

export type RadioButtonSimpleValueSchema = z.infer<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = z
  .object({ type: z.literal('__ID__'), value: z.string().exactOptional() })
  .meta({ description: 'Record ID', examples: [{ type: '__ID__', value: '3' }] })

export type RawRecordIdSimpleValueSchema = z.infer<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({
      code: z.string().exactOptional(),
      type: z.enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).exactOptional(),
    })
    .exactOptional(),
})

export type RecordAclGetEntityRightSchema = z.infer<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = z.object({
  entities: z.array(RecordAclGetEntityRightSchema).exactOptional(),
  filterCond: z.string().exactOptional(),
})

export type RecordAclGetRightSchema = z.infer<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = z.object({
  viewable: z
    .boolean()
    .meta({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    })
    .exactOptional(),
  editable: z
    .boolean()
    .meta({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  deletable: z
    .boolean()
    .meta({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z
        .string()
        .meta({
          description:
            'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
        })
        .exactOptional(),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])
        .meta({
          description:
            'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
        }),
    })
    .meta({
      description: 'An object containing data of the entity the permissions are granted to.',
    }),
})

export type RecordAclPutEntityRightFormSchema = z.infer<typeof RecordAclPutEntityRightFormSchema>

export const RecordAclPutRightFormSchema = z.object({
  entities: z
    .array(RecordAclPutEntityRightFormSchema)
    .meta({
      description:
        'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    }),
  filterCond: z
    .string()
    .meta({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    })
    .exactOptional(),
})

export type RecordAclPutRightFormSchema = z.infer<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP'])
    .meta({
      description:
        'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
    }),
})

export type RecordCommentPostMentionFormSchema = z.infer<typeof RecordCommentPostMentionFormSchema>

export const RecordCommentsGetMentionOutputFormSchema = z.object({
  code: z.string().exactOptional(),
  type: z.enum(['USER', 'ORGANIZATION', 'GROUP']).exactOptional(),
})

export type RecordCommentsGetMentionOutputFormSchema = z.infer<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  mentions: z.array(RecordCommentsGetMentionOutputFormSchema).exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  text: z.string().exactOptional(),
})

export type RecordCommentsGetCommentOutputFormSchema = z.infer<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = z
  .object({ type: z.literal('RECORD_NUMBER'), value: z.string().exactOptional() })
  .meta({ description: 'Record number', examples: [{ type: 'RECORD_NUMBER', value: '7' }] })

export type RecordIdSimpleValueSchema = z.infer<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = z
  .object({ type: z.literal('__REVISION__'), value: z.string().exactOptional() })
  .meta({ description: 'Revision', examples: [{ type: '__REVISION__', value: '9' }] })

export type RevisionSimpleValueSchema = z.infer<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = z
  .object({ type: z.literal('SINGLE_LINE_TEXT'), value: z.string().exactOptional() })
  .meta({ description: 'Text', examples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }] })

export type SingleLineTextSimpleValueSchema = z.infer<typeof SingleLineTextSimpleValueSchema>

export const SingleSelectSimpleValueSchema = z
  .object({ type: z.literal('DROP_DOWN'), value: z.string().nullable().exactOptional() })
  .meta({ description: 'Drop-down', examples: [{ type: 'DROP_DOWN', value: 'Choice 1' }] })

export type SingleSelectSimpleValueSchema = z.infer<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = z
  .object({ type: z.literal('STATUS_ASSIGNEE'), value: z.array(UserEntitySimpleValueSchema) })
  .meta({
    description: 'Assignee (Assignee of the process management status)',
    examples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
  })

export type StatusAssigneeSimpleValueSchema = z.infer<typeof StatusAssigneeSimpleValueSchema>

export const StatusSimpleValueSchema = z
  .object({ type: z.literal('STATUS'), value: z.string().exactOptional() })
  .meta({
    description: 'Status (Process management status)',
    examples: [{ type: 'STATUS', value: 'Not started' }],
  })

export type StatusSimpleValueSchema = z.infer<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = z
  .object({ type: z.literal('TIME'), value: z.string().nullable().exactOptional() })
  .meta({ description: 'Time', examples: [{ type: 'TIME', value: '09:00' }] })

export type TimeSimpleValueSchema = z.infer<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = z
  .object({ type: z.literal('USER_SELECT'), value: z.array(UserEntitySimpleValueSchema) })
  .meta({
    description: 'User selection',
    examples: [
      {
        type: 'USER_SELECT',
        value: [
          { code: 'john-d', name: 'John Doe' },
          { code: 'jane-r', name: 'Jane Roe' },
        ],
      },
    ],
  })

export type UserSelectSimpleValueSchema = z.infer<typeof UserSelectSimpleValueSchema>

type RecordObjectType =
  | z.infer<typeof CalcSimpleValueSchema>
  | z.infer<typeof CategorySimpleValueSchema>
  | z.infer<typeof CheckBoxSimpleValueSchema>
  | z.infer<typeof CreatedTimeSimpleValueSchema>
  | z.infer<typeof CreatorSimpleValueSchema>
  | z.infer<typeof DateSimpleValueSchema>
  | z.infer<typeof DatetimeSimpleValueSchema>
  | z.infer<typeof DecimalSimpleValueSchema>
  | z.infer<typeof EditorSimpleValueSchema>
  | z.infer<typeof FileSimpleValueSchema>
  | z.infer<typeof GroupSelectSimpleValueSchema>
  | z.infer<typeof LinkSimpleValueSchema>
  | z.infer<typeof ModifiedAtSimpleValueSchema>
  | z.infer<typeof ModifierSimpleValueSchema>
  | z.infer<typeof MultipleLineTextSimpleValueSchema>
  | z.infer<typeof MultipleSelectSimpleValueSchema>
  | z.infer<typeof OrganizationSelectSimpleValueSchema>
  | z.infer<typeof RadioButtonSimpleValueSchema>
  | z.infer<typeof RawRecordIdSimpleValueSchema>
  | z.infer<typeof RecordIdSimpleValueSchema>
  | z.infer<typeof RevisionSimpleValueSchema>
  | z.infer<typeof SimpleTableValueSchema>
  | z.infer<typeof SingleLineTextSimpleValueSchema>
  | z.infer<typeof SingleSelectSimpleValueSchema>
  | z.infer<typeof StatusAssigneeSimpleValueSchema>
  | z.infer<typeof StatusSimpleValueSchema>
  | z.infer<typeof TimeSimpleValueSchema>
  | z.infer<typeof UserSelectSimpleValueSchema>

export const RecordObjectSchema: z.ZodType<RecordObjectType> = z.xor([
  z.intersection(CalcSimpleValueSchema, z.object({ type: z.literal('CALC') })),
  z.intersection(CategorySimpleValueSchema, z.object({ type: z.literal('CATEGORY') })),
  z.intersection(CheckBoxSimpleValueSchema, z.object({ type: z.literal('CHECK_BOX') })),
  z.intersection(CreatedTimeSimpleValueSchema, z.object({ type: z.literal('CREATED_TIME') })),
  z.intersection(CreatorSimpleValueSchema, z.object({ type: z.literal('CREATOR') })),
  z.intersection(DateSimpleValueSchema, z.object({ type: z.literal('DATE') })),
  z.intersection(DatetimeSimpleValueSchema, z.object({ type: z.literal('DATETIME') })),
  z.intersection(DecimalSimpleValueSchema, z.object({ type: z.literal('NUMBER') })),
  z.intersection(EditorSimpleValueSchema, z.object({ type: z.literal('RICH_TEXT') })),
  z.intersection(FileSimpleValueSchema, z.object({ type: z.literal('FILE') })),
  z.intersection(GroupSelectSimpleValueSchema, z.object({ type: z.literal('GROUP_SELECT') })),
  z.intersection(LinkSimpleValueSchema, z.object({ type: z.literal('LINK') })),
  z.intersection(ModifiedAtSimpleValueSchema, z.object({ type: z.literal('UPDATED_TIME') })),
  z.intersection(ModifierSimpleValueSchema, z.object({ type: z.literal('MODIFIER') })),
  z.intersection(
    MultipleLineTextSimpleValueSchema,
    z.object({ type: z.literal('MULTI_LINE_TEXT') }),
  ),
  z.intersection(MultipleSelectSimpleValueSchema, z.object({ type: z.literal('MULTI_SELECT') })),
  z.intersection(
    OrganizationSelectSimpleValueSchema,
    z.object({ type: z.literal('ORGANIZATION_SELECT') }),
  ),
  z.intersection(RadioButtonSimpleValueSchema, z.object({ type: z.literal('RADIO_BUTTON') })),
  z.intersection(RawRecordIdSimpleValueSchema, z.object({ type: z.literal('__ID__') })),
  z.intersection(RecordIdSimpleValueSchema, z.object({ type: z.literal('RECORD_NUMBER') })),
  z.intersection(RevisionSimpleValueSchema, z.object({ type: z.literal('__REVISION__') })),
  z.intersection(
    z.lazy(() => SimpleTableValueSchema),
    z.object({ type: z.literal('SUBTABLE') }),
  ),
  z.intersection(
    SingleLineTextSimpleValueSchema,
    z.object({ type: z.literal('SINGLE_LINE_TEXT') }),
  ),
  z.intersection(SingleSelectSimpleValueSchema, z.object({ type: z.literal('DROP_DOWN') })),
  z.intersection(StatusAssigneeSimpleValueSchema, z.object({ type: z.literal('STATUS_ASSIGNEE') })),
  z.intersection(StatusSimpleValueSchema, z.object({ type: z.literal('STATUS') })),
  z.intersection(TimeSimpleValueSchema, z.object({ type: z.literal('TIME') })),
  z.intersection(UserSelectSimpleValueSchema, z.object({ type: z.literal('USER_SELECT') })),
])

export type RecordObjectSchema = z.infer<typeof RecordObjectSchema>

type SimpleTableValueType = { type: 'SUBTABLE'; value?: z.infer<typeof SimpleRowValueSchema>[] }

export const SimpleTableValueSchema: z.ZodType<SimpleTableValueType> = z
  .object({
    type: z.literal('SUBTABLE'),
    value: z.array(z.lazy(() => SimpleRowValueSchema)).exactOptional(),
  })
  .meta({
    description: 'Table',
    examples: [
      {
        type: 'SUBTABLE',
        value: [
          {
            id: '48277',
            value: {
              textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 1' },
              numberfield_0: { type: 'NUMBER', value: '5' },
              checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice1'] },
            },
          },
          {
            id: '48278',
            value: {
              textfield_0: { type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone 2' },
              numberfield_0: { type: 'NUMBER', value: '7' },
              checkboxfield_0: { type: 'CHECK_BOX', value: ['Choice2'] },
            },
          },
        ],
      },
    ],
  })

export type SimpleTableValueSchema = z.infer<typeof SimpleTableValueSchema>

type SimpleRowValueType = {
  id?: string
  value?: { [key: string]: z.infer<typeof RecordObjectSchema> }
}

export const SimpleRowValueSchema: z.ZodType<SimpleRowValueType> = z.object({
  id: z.string().exactOptional(),
  value: z
    .record(
      z.string(),
      z.lazy(() => RecordObjectSchema),
    )
    .exactOptional(),
})

export type SimpleRowValueSchema = z.infer<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = z.object({
  field: z
    .string()
    .meta({
      description: 'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
  value: z
    .string()
    .max(64)
    .meta({
      description: 'The value of the unique key.\nRequired, if _updateKey_ will be specified.',
    }),
})

export type RecordPutUpdateKeySchema = z.infer<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = z.object({
  viewable: z.boolean().exactOptional(),
  editable: z.boolean().exactOptional(),
})

export type RecordsAclEvaluateGetFieldSchema = z.infer<typeof RecordsAclEvaluateGetFieldSchema>

export const RecordsAclEvaluateGetRightSchema = z.object({
  record: z
    .object({
      viewable: z.boolean().exactOptional(),
      editable: z.boolean().exactOptional(),
      deletable: z.boolean().exactOptional(),
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  fields: z.record(z.string(), RecordsAclEvaluateGetFieldSchema).exactOptional(),
})

export type RecordsAclEvaluateGetRightSchema = z.infer<typeof RecordsAclEvaluateGetRightSchema>

export const RecordsPutRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsPutRecordBeanSchema = z.infer<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'The field code of the unique key. Required, if `updateKey` will be specified.',
      }),
    value: z
      .string()
      .max(64)
      .meta({
        description: 'The value of the unique key. Required, if `updateKey` will be specified.',
      }),
  })
  .meta({
    description:
      'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
  })

export type RecordsPutUpdateKeySchema = z.infer<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = z.object({
  updateKey: RecordsPutUpdateKeySchema.exactOptional(),
  record: z
    .record(z.string(), RecordWritableObjectSchema)
    .meta({
      description:
        'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    })
    .exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
    })
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
    })
    .exactOptional(),
})

export type RecordsPutRecordFormSchema = z.infer<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  operation: z.enum(['INSERT', 'UPDATE']).exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsPutUpsertRecordBeanSchema = z.infer<typeof RecordsPutUpsertRecordBeanSchema>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = z.object({
  action: z
    .string()
    .meta({
      description:
        'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
    }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The Record ID.' }),
  assignee: z
    .string()
    .meta({ description: "The next Assignee. Specify the Assignee's log in name." })
    .exactOptional(),
  revision: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    })
    .exactOptional(),
})

export type RecordsStatusPutRecordsStatusPutFormRecordSchema = z.infer<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  revision: z.string().exactOptional(),
})

export type RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = z.infer<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = z.object({
  code: z.string().exactOptional(),
  label: z.string().exactOptional(),
})

export type SearchPostFieldSchema = z.infer<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = z.object({
  messageComment: z
    .object({
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      recipient: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  attachment: z
    .object({
      createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .nullable()
        .exactOptional(),
      name: z.string().exactOptional(),
      fileKey: z.string().exactOptional(),
      attachedTo: z
        .enum(['RECORD', 'SPACE', 'THREAD', 'THREAD_COMMENT', 'PEOPLE_COMMENT', 'MESSAGE_COMMENT'])
        .exactOptional(),
    })
    .exactOptional(),
  snippets: z.array(z.string()).exactOptional(),
  record: z
    .object({
      recordId: z.string().exactOptional(),
      spaceName: z.string().nullable().exactOptional(),
      recordTitle: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      spaceId: z.string().nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .nullable()
        .exactOptional(),
      matchedFields: z.array(SearchPostFieldSchema).exactOptional(),
      appName: z.string().exactOptional(),
      appId: z.string().exactOptional(),
    })
    .exactOptional(),
  threadComment: z
    .object({
      spaceName: z.string().exactOptional(),
      threadId: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      replyId: z.string().nullable().exactOptional(),
      commentId: z.string().exactOptional(),
      threadName: z.string().exactOptional(),
    })
    .exactOptional(),
  peopleComment: z
    .object({
      owner: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      replyId: z.string().nullable().exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  recordComment: z
    .object({
      recordId: z.string().exactOptional(),
      spaceName: z.string().nullable().exactOptional(),
      recordTitle: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      spaceId: z.string().nullable().exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      appName: z.string().exactOptional(),
      appId: z.string().exactOptional(),
      commentId: z.string().exactOptional(),
    })
    .exactOptional(),
  thread: z
    .object({
      spaceName: z.string().exactOptional(),
      threadId: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
      threadName: z.string().exactOptional(),
    })
    .exactOptional(),
  type: z
    .enum([
      'RECORD',
      'RECORD_COMMENT',
      'SPACE',
      'THREAD',
      'THREAD_COMMENT',
      'PEOPLE_COMMENT',
      'MESSAGE_COMMENT',
      'ATTACHMENT',
    ])
    .exactOptional(),
  url: z.string().exactOptional(),
  space: z
    .object({
      spaceName: z.string().exactOptional(),
      spaceId: z.string().exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).exactOptional(),
      creator: z
        .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
})

export type SearchPostHitSchema = z.infer<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = z.object({
  keywords: z
    .array(z.string())
    .meta({
      description:
        'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
    }),
  operator: z
    .enum(['AND', 'OR', 'NOT'])
    .meta({
      description:
        'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
    }),
})

export type SearchPostQueryFormSchema = z.infer<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = z.object({
  codes: z
    .array(z.string())
    .meta({
      description:
        'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
    })
    .exactOptional(),
  scope: z
    .enum(['SPACE', 'APP', 'PEOPLE', 'MESSAGE'])
    .meta({
      description:
        'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
    }),
  ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({
      description:
        'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
    })
    .exactOptional(),
})

export type SearchPostScopeFormSchema = z.infer<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = z.object({
  threadId: z.string().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  code: z.string().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  appId: z.string().exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().exactOptional(),
})

export type SpaceGetAttachedAppSchema = z.infer<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = z.object({
  isAdmin: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetGroupBeanSchema = z.infer<typeof SpaceMembersGetGroupBeanSchema>

export const SpaceMembersGetOrganizationBeanSchema = z.object({
  isAdmin: z.boolean().exactOptional(),
  includeSubs: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetOrganizationBeanSchema = z.infer<
  typeof SpaceMembersGetOrganizationBeanSchema
>

export const SpaceMembersGetUserBeanSchema = z.object({
  isImplicit: z.boolean().exactOptional(),
  isAdmin: z.boolean().exactOptional(),
  entity: z
    .object({ code: z.string().exactOptional(), type: z.string().exactOptional() })
    .exactOptional(),
})

export type SpaceMembersGetUserBeanSchema = z.infer<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = z.object({
  isAdmin: z
    .boolean()
    .meta({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z.string().meta({ description: 'The code of the entity.' }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION'])
        .meta({
          description:
            'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        }),
    })
    .meta({
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    }),
})

export type SpaceMembersPutMemberFormSchema = z.infer<typeof SpaceMembersPutMemberFormSchema>

export const SpacesStatisticsGetSpaceFormSchema = z.object({
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  creator: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  isGuest: z.boolean().exactOptional(),
  modifiedAt: z.iso.datetime({ offset: true }).exactOptional(),
  memberCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  modifier: z
    .object({ code: z.string().exactOptional(), name: z.string().exactOptional() })
    .exactOptional(),
  name: z.string().exactOptional(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  isPrivate: z.boolean().exactOptional(),
  administratorCount: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type SpacesStatisticsGetSpaceFormSchema = z.infer<typeof SpacesStatisticsGetSpaceFormSchema>

export const SpaceThreadCommentPostFileFormSchema = z.object({
  width: z
    .string()
    .meta({
      description:
        'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
    })
    .exactOptional(),
  fileKey: z
    .string()
    .meta({
      description:
        'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
    }),
})

export type SpaceThreadCommentPostFileFormSchema = z.infer<
  typeof SpaceThreadCommentPostFileFormSchema
>

export const SpaceThreadCommentPostMentionFormSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
    }),
  type: z
    .enum(['USER', 'ORGANIZATION', 'GROUP'])
    .meta({
      description:
        'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
    }),
})

export type SpaceThreadCommentPostMentionFormSchema = z.infer<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = z.object({
  isAdmin: z
    .boolean()
    .meta({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
    })
    .exactOptional(),
  includeSubs: z
    .boolean()
    .meta({
      description:
        'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
    })
    .exactOptional(),
  entity: z
    .object({
      code: z.string().meta({ description: 'The code of the entity.' }),
      type: z
        .enum(['USER', 'GROUP', 'ORGANIZATION'])
        .meta({
          description:
            'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
        }),
    })
    .meta({
      description: 'The entity information of the Space member.\nGuest users cannot be specified.',
    }),
})

export type TemplateSpacePostMemberFormSchema = z.infer<typeof TemplateSpacePostMemberFormSchema>
