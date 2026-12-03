import { type, scope } from 'arktype'

export const AppAclGetRightSchema = type({
  'recordImportable?': 'boolean',
  'appEditable?': 'boolean',
  'recordExportable?': 'boolean',
  'recordAddable?': 'boolean',
  'recordViewable?': 'boolean',
  'recordEditable?': 'boolean',
  'includeSubs?': 'boolean',
  'recordDeletable?': 'boolean',
  'entity?': type({
    'code?': 'string | null',
    'type?': "'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR'",
  }),
})

export type AppAclGetRightSchema = typeof AppAclGetRightSchema.infer

export const AppAclPutRightSchema = type({
  'recordImportable?': type('boolean').describe(
    'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
  ),
  'appEditable?': type('boolean').describe(
    "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
  ),
  'recordExportable?': type('boolean').describe(
    'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
  ),
  'recordAddable?': type('boolean').describe(
    'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
  ),
  'recordViewable?': type('boolean').describe(
    'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
  ),
  'recordEditable?': type('boolean').describe(
    'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
  ),
  'recordDeletable?': type('boolean').describe(
    'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
    ),
    type: type("'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR'").describe(
      'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
    ),
  }).describe('An object containing data of the entity the permission is granted to.'),
})

export type AppAclPutRightSchema = typeof AppAclPutRightSchema.infer

export const AppActionsGetUrlMappingSchema = type({
  'destField?': 'string',
  'srcType?': "'RECORD_URL'",
})

export type AppActionsGetUrlMappingSchema = typeof AppActionsGetUrlMappingSchema.infer

export const AppActionsGetFieldMappingSchema = type({
  'destField?': 'string',
  'srcType?': "'FIELD'",
  'srcField?': 'string',
})

export type AppActionsGetFieldMappingSchema = typeof AppActionsGetFieldMappingSchema.infer

export const AppActionsGetEntitySchema = type({
  'code?': 'string',
  'type?': "'USER' | 'GROUP' | 'ORGANIZATION'",
})

export type AppActionsGetEntitySchema = typeof AppActionsGetEntitySchema.infer

export const AppActionsGetActionSchema = type({
  'mappings?': type(
    type(AppActionsGetUrlMappingSchema).or(AppActionsGetFieldMappingSchema),
  ).array(),
  'entities?': type(AppActionsGetEntitySchema).array(),
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'filterCond?': 'string',
  'destApp?': type({
    'app?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'code?': 'string',
  }),
})

export type AppActionsGetActionSchema = typeof AppActionsGetActionSchema.infer

export const AppCustomizeGetFileContentFormSchema = type({
  file: type({ 'size?': 'string', 'name?': 'string', fileKey: 'string', 'contentType?': 'string' }),
  type: "'URL' | 'FILE'",
})

export type AppCustomizeGetFileContentFormSchema = typeof AppCustomizeGetFileContentFormSchema.infer

export const AppCustomizeGetUrlContentFormSchema = type({ type: "'URL' | 'FILE'", url: 'string' })

export type AppCustomizeGetUrlContentFormSchema = typeof AppCustomizeGetUrlContentFormSchema.infer

export const AppFormFieldsGetCalcFieldFormSchema = type({
  'noLabel?': 'boolean',
  'unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'expression?': 'string',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'format?':
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  'unitPosition?': "'BEFORE' | 'AFTER'",
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type AppFormFieldsGetCalcFieldFormSchema = typeof AppFormFieldsGetCalcFieldFormSchema.infer

export const AppFormFieldsGetCategoryFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type AppFormFieldsGetCategoryFieldFormSchema =
  typeof AppFormFieldsGetCategoryFieldFormSchema.infer

export const AppFormFieldsGetDateFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'unique?': 'boolean',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetDateFieldFormSchema = typeof AppFormFieldsGetDateFieldFormSchema.infer

export const AppFormFieldsGetDatetimeFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'unique?': 'boolean',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetDatetimeFieldFormSchema =
  typeof AppFormFieldsGetDatetimeFieldFormSchema.infer

export const AppFormFieldsGetDecimalFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'maxValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'defaultValue?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'unitPosition?': "'BEFORE' | 'AFTER'",
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
  'minValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'unique?': 'boolean',
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'digit?': 'boolean',
})

export type AppFormFieldsGetDecimalFieldFormSchema =
  typeof AppFormFieldsGetDecimalFieldFormSchema.infer

export const AppFormFieldsGetEditorFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetEditorFieldFormSchema =
  typeof AppFormFieldsGetEditorFieldFormSchema.infer

export const AppFormFieldsGetEntityFormSchema = type({
  code: 'string',
  type: "'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION'",
})

export type AppFormFieldsGetEntityFormSchema = typeof AppFormFieldsGetEntityFormSchema.infer

export const AppFormFieldsGetFieldMappingFormSchema = type({
  'relatedField?': 'string',
  'field?': 'string',
})

export type AppFormFieldsGetFieldMappingFormSchema =
  typeof AppFormFieldsGetFieldMappingFormSchema.infer

export const AppFormFieldsGetFileFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'thumbnailSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetFileFieldFormSchema = typeof AppFormFieldsGetFileFieldFormSchema.infer

export const AppFormFieldsGetGroupFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'openGroup?': 'boolean',
})

export type AppFormFieldsGetGroupFieldFormSchema = typeof AppFormFieldsGetGroupFieldFormSchema.infer

export const AppFormFieldsGetGroupSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(AppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(AppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetGroupSelectFieldFormSchema =
  typeof AppFormFieldsGetGroupSelectFieldFormSchema.infer

export const AppFormFieldsGetLinkFieldFormSchema = type({
  'noLabel?': 'boolean',
  'protocol?': "'WEB' | 'CALL' | 'MAIL'",
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unique?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'required?': 'boolean',
})

export type AppFormFieldsGetLinkFieldFormSchema = typeof AppFormFieldsGetLinkFieldFormSchema.infer

export const AppFormFieldsGetLookupFieldFormSchema = type({
  'noLabel?': 'boolean',
  'lookup?': type(
    type({
      'lookupPickerFields?': 'string[]',
      'relatedKeyField?': 'string',
      'relatedApp?': type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': 'string',
      }),
      'fieldMappings?': type(AppFormFieldsGetFieldMappingFormSchema).array(),
      'sort?': 'string',
      'filterCond?': 'string',
    }),
  ).or('null'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetLookupFieldFormSchema =
  typeof AppFormFieldsGetLookupFieldFormSchema.infer

export const AppFormFieldsGetModifiedAtFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type AppFormFieldsGetModifiedAtFieldFormSchema =
  typeof AppFormFieldsGetModifiedAtFieldFormSchema.infer

export const AppFormFieldsGetModifierFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type AppFormFieldsGetModifierFieldFormSchema =
  typeof AppFormFieldsGetModifierFieldFormSchema.infer

export const AppFormFieldsGetOptionFormSchema = type({
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
})

export type AppFormFieldsGetOptionFormSchema = typeof AppFormFieldsGetOptionFormSchema.infer

export const AppFormFieldsGetMultipleCheckFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string[]',
  'options?': type({ '[string]': AppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'align?': "'HORIZONTAL' | 'VERTICAL'",
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetMultipleCheckFieldFormSchema =
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema.infer

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetMultipleLineTextFieldFormSchema =
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema.infer

export const AppFormFieldsGetMultipleSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string[]',
  'options?': type({ '[string]': AppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetMultipleSelectFieldFormSchema =
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema.infer

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(AppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(AppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetOrganizationSelectFieldFormSchema =
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema.infer

export const AppFormFieldsGetRecordIdFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type AppFormFieldsGetRecordIdFieldFormSchema =
  typeof AppFormFieldsGetRecordIdFieldFormSchema.infer

export const AppFormFieldsGetReferenceTableFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'referenceTable?': type(
    type({
      'condition?': type({ 'relatedField?': 'string', 'field?': 'string' }),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'relatedApp?': type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': 'string',
      }),
      'sort?': 'string',
      'filterCond?': 'string',
      'displayFields?': 'string[]',
    }),
  ).or('null'),
})

export type AppFormFieldsGetReferenceTableFieldFormSchema =
  typeof AppFormFieldsGetReferenceTableFieldFormSchema.infer

export const AppFormFieldsGetSingleCheckFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'options?': type({ '[string]': AppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'align?': "'HORIZONTAL' | 'VERTICAL'",
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetSingleCheckFieldFormSchema =
  typeof AppFormFieldsGetSingleCheckFieldFormSchema.infer

export const AppFormFieldsGetSingleLineTextFieldFormSchema = type({
  'noLabel?': 'boolean',
  'expression?': 'string',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unique?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type AppFormFieldsGetSingleLineTextFieldFormSchema =
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema.infer

export const AppFormFieldsGetSingleSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'options?': type({ '[string]': AppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetSingleSelectFieldFormSchema =
  typeof AppFormFieldsGetSingleSelectFieldFormSchema.infer

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type AppFormFieldsGetStatusAssigneeFieldFormSchema =
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema.infer

export const AppFormFieldsGetStatusFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type AppFormFieldsGetStatusFieldFormSchema =
  typeof AppFormFieldsGetStatusFieldFormSchema.infer

export const AppFormFieldsGetTimeFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetTimeFieldFormSchema = typeof AppFormFieldsGetTimeFieldFormSchema.infer

export const AppFormFieldsGetUserSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(AppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(AppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type AppFormFieldsGetUserSelectFieldFormSchema =
  typeof AppFormFieldsGetUserSelectFieldFormSchema.infer

export const AppFormFieldsGetTableFormSchema = scope({
  AppFormFieldsGetCalcFieldFormSchema: AppFormFieldsGetCalcFieldFormSchema,
  AppFormFieldsGetCategoryFieldFormSchema: AppFormFieldsGetCategoryFieldFormSchema,
  AppFormFieldsGetDateFieldFormSchema: AppFormFieldsGetDateFieldFormSchema,
  AppFormFieldsGetDatetimeFieldFormSchema: AppFormFieldsGetDatetimeFieldFormSchema,
  AppFormFieldsGetDecimalFieldFormSchema: AppFormFieldsGetDecimalFieldFormSchema,
  AppFormFieldsGetEditorFieldFormSchema: AppFormFieldsGetEditorFieldFormSchema,
  AppFormFieldsGetFileFieldFormSchema: AppFormFieldsGetFileFieldFormSchema,
  AppFormFieldsGetGroupFieldFormSchema: AppFormFieldsGetGroupFieldFormSchema,
  AppFormFieldsGetGroupSelectFieldFormSchema: AppFormFieldsGetGroupSelectFieldFormSchema,
  AppFormFieldsGetLinkFieldFormSchema: AppFormFieldsGetLinkFieldFormSchema,
  AppFormFieldsGetLookupFieldFormSchema: AppFormFieldsGetLookupFieldFormSchema,
  AppFormFieldsGetModifiedAtFieldFormSchema: AppFormFieldsGetModifiedAtFieldFormSchema,
  AppFormFieldsGetModifierFieldFormSchema: AppFormFieldsGetModifierFieldFormSchema,
  AppFormFieldsGetMultipleCheckFieldFormSchema: AppFormFieldsGetMultipleCheckFieldFormSchema,
  AppFormFieldsGetMultipleLineTextFieldFormSchema: AppFormFieldsGetMultipleLineTextFieldFormSchema,
  AppFormFieldsGetMultipleSelectFieldFormSchema: AppFormFieldsGetMultipleSelectFieldFormSchema,
  AppFormFieldsGetOrganizationSelectFieldFormSchema:
    AppFormFieldsGetOrganizationSelectFieldFormSchema,
  AppFormFieldsGetRecordIdFieldFormSchema: AppFormFieldsGetRecordIdFieldFormSchema,
  AppFormFieldsGetReferenceTableFieldFormSchema: AppFormFieldsGetReferenceTableFieldFormSchema,
  AppFormFieldsGetSingleCheckFieldFormSchema: AppFormFieldsGetSingleCheckFieldFormSchema,
  AppFormFieldsGetSingleLineTextFieldFormSchema: AppFormFieldsGetSingleLineTextFieldFormSchema,
  AppFormFieldsGetSingleSelectFieldFormSchema: AppFormFieldsGetSingleSelectFieldFormSchema,
  AppFormFieldsGetStatusAssigneeFieldFormSchema: AppFormFieldsGetStatusAssigneeFieldFormSchema,
  AppFormFieldsGetStatusFieldFormSchema: AppFormFieldsGetStatusFieldFormSchema,
  AppFormFieldsGetTimeFieldFormSchema: AppFormFieldsGetTimeFieldFormSchema,
  AppFormFieldsGetUserSelectFieldFormSchema: AppFormFieldsGetUserSelectFieldFormSchema,
  AppFormFieldsGetTableFormSchema: {
    'noLabel?': 'boolean',
    'code?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'label?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'fields?': {
      '[string]': [
        [
          'AppFormFieldsGetCalcFieldFormSchema | AppFormFieldsGetCategoryFieldFormSchema | AppFormFieldsGetDateFieldFormSchema | AppFormFieldsGetDatetimeFieldFormSchema | AppFormFieldsGetDecimalFieldFormSchema | AppFormFieldsGetEditorFieldFormSchema | AppFormFieldsGetFileFieldFormSchema | AppFormFieldsGetGroupFieldFormSchema | AppFormFieldsGetGroupSelectFieldFormSchema | AppFormFieldsGetLinkFieldFormSchema | AppFormFieldsGetLookupFieldFormSchema | AppFormFieldsGetModifiedAtFieldFormSchema',
          '|',
          'AppFormFieldsGetModifierFieldFormSchema | AppFormFieldsGetMultipleCheckFieldFormSchema | AppFormFieldsGetMultipleLineTextFieldFormSchema | AppFormFieldsGetMultipleSelectFieldFormSchema | AppFormFieldsGetOrganizationSelectFieldFormSchema | AppFormFieldsGetRecordIdFieldFormSchema | AppFormFieldsGetReferenceTableFieldFormSchema | AppFormFieldsGetSingleCheckFieldFormSchema | AppFormFieldsGetSingleLineTextFieldFormSchema | AppFormFieldsGetSingleSelectFieldFormSchema | AppFormFieldsGetStatusAssigneeFieldFormSchema | AppFormFieldsGetStatusFieldFormSchema',
        ],
        '|',
        'AppFormFieldsGetTableFormSchema | AppFormFieldsGetTimeFieldFormSchema | AppFormFieldsGetUserSelectFieldFormSchema',
      ],
    },
    type: type.enumerated(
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
    ),
  },
}).export().AppFormFieldsGetTableFormSchema

export type AppFormFieldsGetTableFormSchema = typeof AppFormFieldsGetTableFormSchema.infer

export const AppFormLayoutGetCalcFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetCalcFieldSchema = typeof AppFormLayoutGetCalcFieldSchema.infer

export const AppFormLayoutGetCreatedAtFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetCreatedAtFieldSchema = typeof AppFormLayoutGetCreatedAtFieldSchema.infer

export const AppFormLayoutGetCreatorFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetCreatorFieldSchema = typeof AppFormLayoutGetCreatorFieldSchema.infer

export const AppFormLayoutGetDateFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetDateFieldSchema = typeof AppFormLayoutGetDateFieldSchema.infer

export const AppFormLayoutGetDatetimeFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetDatetimeFieldSchema = typeof AppFormLayoutGetDatetimeFieldSchema.infer

export const AppFormLayoutGetDecimalFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetDecimalFieldSchema = typeof AppFormLayoutGetDecimalFieldSchema.infer

export const AppFormLayoutGetEditorFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetEditorFieldSchema = typeof AppFormLayoutGetEditorFieldSchema.infer

export const AppFormLayoutGetFileFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetFileFieldSchema = typeof AppFormLayoutGetFileFieldSchema.infer

export const AppFormLayoutGetLabelFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'label?': 'string',
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetLabelFieldSchema = typeof AppFormLayoutGetLabelFieldSchema.infer

export const AppFormLayoutGetSingleLineTextFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetSingleLineTextFieldSchema =
  typeof AppFormLayoutGetSingleLineTextFieldSchema.infer

export const AppFormLayoutGetMultipleLineTextFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetMultipleLineTextFieldSchema =
  typeof AppFormLayoutGetMultipleLineTextFieldSchema.infer

export const AppFormLayoutGetMultipleCheckFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetMultipleCheckFieldSchema =
  typeof AppFormLayoutGetMultipleCheckFieldSchema.infer

export const AppFormLayoutGetSingleCheckFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetSingleCheckFieldSchema =
  typeof AppFormLayoutGetSingleCheckFieldSchema.infer

export const AppFormLayoutGetSingleSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetSingleSelectFieldSchema =
  typeof AppFormLayoutGetSingleSelectFieldSchema.infer

export const AppFormLayoutGetMultipleSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetMultipleSelectFieldSchema =
  typeof AppFormLayoutGetMultipleSelectFieldSchema.infer

export const AppFormLayoutGetTimeFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetTimeFieldSchema = typeof AppFormLayoutGetTimeFieldSchema.infer

export const AppFormLayoutGetUserSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetUserSelectFieldSchema =
  typeof AppFormLayoutGetUserSelectFieldSchema.infer

export const AppFormLayoutGetLinkFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetLinkFieldSchema = typeof AppFormLayoutGetLinkFieldSchema.infer

export const AppFormLayoutGetLookupFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetLookupFieldSchema = typeof AppFormLayoutGetLookupFieldSchema.infer

export const AppFormLayoutGetReferenceTableFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetReferenceTableFieldSchema =
  typeof AppFormLayoutGetReferenceTableFieldSchema.infer

export const AppFormLayoutGetSpacerFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'height?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetSpacerFieldSchema = typeof AppFormLayoutGetSpacerFieldSchema.infer

export const AppFormLayoutGetHrFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetHrFieldSchema = typeof AppFormLayoutGetHrFieldSchema.infer

export const AppFormLayoutGetRecordIdFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetRecordIdFieldSchema = typeof AppFormLayoutGetRecordIdFieldSchema.infer

export const AppFormLayoutGetModifierFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetModifierFieldSchema = typeof AppFormLayoutGetModifierFieldSchema.infer

export const AppFormLayoutGetModifiedAtFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type AppFormLayoutGetModifiedAtFieldSchema =
  typeof AppFormLayoutGetModifiedAtFieldSchema.infer

export const AppFormLayoutGetRowSchema = type({
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(AppFormLayoutGetLabelFieldSchema).or(
                                                    AppFormLayoutGetSingleLineTextFieldSchema,
                                                  ),
                                                ).or(AppFormLayoutGetMultipleLineTextFieldSchema),
                                              ).or(AppFormLayoutGetEditorFieldSchema),
                                            ).or(AppFormLayoutGetDecimalFieldSchema),
                                          ).or(AppFormLayoutGetCalcFieldSchema),
                                        ).or(AppFormLayoutGetMultipleCheckFieldSchema),
                                      ).or(AppFormLayoutGetSingleCheckFieldSchema),
                                    ).or(AppFormLayoutGetSingleSelectFieldSchema),
                                  ).or(AppFormLayoutGetMultipleSelectFieldSchema),
                                ).or(AppFormLayoutGetFileFieldSchema),
                              ).or(AppFormLayoutGetDateFieldSchema),
                            ).or(AppFormLayoutGetDatetimeFieldSchema),
                          ).or(AppFormLayoutGetTimeFieldSchema),
                        ).or(AppFormLayoutGetUserSelectFieldSchema),
                      ).or(AppFormLayoutGetLinkFieldSchema),
                    ).or(AppFormLayoutGetLookupFieldSchema),
                  ).or(AppFormLayoutGetReferenceTableFieldSchema),
                ).or(AppFormLayoutGetSpacerFieldSchema),
              ).or(AppFormLayoutGetHrFieldSchema),
            ).or(AppFormLayoutGetRecordIdFieldSchema),
          ).or(AppFormLayoutGetCreatorFieldSchema),
        ).or(AppFormLayoutGetCreatedAtFieldSchema),
      ).or(AppFormLayoutGetModifierFieldSchema),
    ).or(AppFormLayoutGetModifiedAtFieldSchema),
  ).array(),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type AppFormLayoutGetRowSchema = typeof AppFormLayoutGetRowSchema.infer

export const AppFormLayoutGetGroupRowSchema = type({
  'layout?': type(AppFormLayoutGetRowSchema).array(),
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type AppFormLayoutGetGroupRowSchema = typeof AppFormLayoutGetGroupRowSchema.infer

export const AppFormLayoutGetSubtableRowSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(AppFormLayoutGetLabelFieldSchema).or(
                                                    AppFormLayoutGetSingleLineTextFieldSchema,
                                                  ),
                                                ).or(AppFormLayoutGetMultipleLineTextFieldSchema),
                                              ).or(AppFormLayoutGetEditorFieldSchema),
                                            ).or(AppFormLayoutGetDecimalFieldSchema),
                                          ).or(AppFormLayoutGetCalcFieldSchema),
                                        ).or(AppFormLayoutGetMultipleCheckFieldSchema),
                                      ).or(AppFormLayoutGetSingleCheckFieldSchema),
                                    ).or(AppFormLayoutGetSingleSelectFieldSchema),
                                  ).or(AppFormLayoutGetMultipleSelectFieldSchema),
                                ).or(AppFormLayoutGetFileFieldSchema),
                              ).or(AppFormLayoutGetDateFieldSchema),
                            ).or(AppFormLayoutGetDatetimeFieldSchema),
                          ).or(AppFormLayoutGetTimeFieldSchema),
                        ).or(AppFormLayoutGetUserSelectFieldSchema),
                      ).or(AppFormLayoutGetLinkFieldSchema),
                    ).or(AppFormLayoutGetLookupFieldSchema),
                  ).or(AppFormLayoutGetReferenceTableFieldSchema),
                ).or(AppFormLayoutGetSpacerFieldSchema),
              ).or(AppFormLayoutGetHrFieldSchema),
            ).or(AppFormLayoutGetRecordIdFieldSchema),
          ).or(AppFormLayoutGetCreatorFieldSchema),
        ).or(AppFormLayoutGetCreatedAtFieldSchema),
      ).or(AppFormLayoutGetModifierFieldSchema),
    ).or(AppFormLayoutGetModifiedAtFieldSchema),
  ).array(),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type AppFormLayoutGetSubtableRowSchema = typeof AppFormLayoutGetSubtableRowSchema.infer

export const AppNotificationsGeneralGetNotificationSchema = type({
  'recordEdited?': 'boolean',
  'recordAdded?': 'boolean',
  'statusChanged?': 'boolean',
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
  'fileImported?': 'boolean',
  'commentAdded?': 'boolean',
})

export type AppNotificationsGeneralGetNotificationSchema =
  typeof AppNotificationsGeneralGetNotificationSchema.infer

export const AppNotificationsPerRecordGetTargetSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type AppNotificationsPerRecordGetTargetSchema =
  typeof AppNotificationsPerRecordGetTargetSchema.infer

export const AppNotificationsPerRecordGetNotificationSchema = type({
  'filterCond?': 'string',
  'title?': 'string',
  'targets?': type(AppNotificationsPerRecordGetTargetSchema).array(),
})

export type AppNotificationsPerRecordGetNotificationSchema =
  typeof AppNotificationsPerRecordGetNotificationSchema.infer

export const AppNotificationsReminderGetTimingRelativeSchema = type({
  'hoursLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'code?': 'string',
  'daysLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AppNotificationsReminderGetTimingRelativeSchema =
  typeof AppNotificationsReminderGetTimingRelativeSchema.infer

export const AppNotificationsReminderGetTimingAbsoluteSchema = type({
  'code?': 'string',
  'time?': 'string',
  'daysLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AppNotificationsReminderGetTimingAbsoluteSchema =
  typeof AppNotificationsReminderGetTimingAbsoluteSchema.infer

export const AppNotificationsReminderGetTargetSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type AppNotificationsReminderGetTargetSchema =
  typeof AppNotificationsReminderGetTargetSchema.infer

export const AppNotificationsReminderGetNotificationSchema = type({
  'timing?': type(AppNotificationsReminderGetTimingRelativeSchema).or(
    AppNotificationsReminderGetTimingAbsoluteSchema,
  ),
  'filterCond?': 'string',
  'title?': 'string',
  'targets?': type(AppNotificationsReminderGetTargetSchema).array(),
})

export type AppNotificationsReminderGetNotificationSchema =
  typeof AppNotificationsReminderGetNotificationSchema.infer

export const AppPluginsGetPluginFormSchema = type({
  'name?': 'string',
  'id?': 'string',
  'enabled?': 'boolean',
})

export type AppPluginsGetPluginFormSchema = typeof AppPluginsGetPluginFormSchema.infer

export const AppReportsGetFieldAggregationSchema = type({
  'code?': 'string',
  'type?': "'SUM' | 'AVERAGE' | 'MAX' | 'MIN'",
})

export type AppReportsGetFieldAggregationSchema = typeof AppReportsGetFieldAggregationSchema.infer

export const AppReportsGetGroupSchema = type({ 'code?': 'string' })

export type AppReportsGetGroupSchema = typeof AppReportsGetGroupSchema.infer

export const AppReportsGetGroupDateSchema = type({
  'code?': 'string',
  'per?': "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY'",
})

export type AppReportsGetGroupDateSchema = typeof AppReportsGetGroupDateSchema.infer

export const AppReportsGetGroupDateTimeSchema = type({
  'code?': 'string',
  'per?': "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE'",
})

export type AppReportsGetGroupDateTimeSchema = typeof AppReportsGetGroupDateTimeSchema.infer

export const AppReportsGetGroupTimeSchema = type({ 'code?': 'string', 'per?': "'HOUR' | 'MINUTE'" })

export type AppReportsGetGroupTimeSchema = typeof AppReportsGetGroupTimeSchema.infer

export const AppReportsGetPeriodDaySchema = type({ 'time?': 'string', 'every?': "'DAY'" })

export type AppReportsGetPeriodDaySchema = typeof AppReportsGetPeriodDaySchema.infer

export const AppReportsGetPeriodHourSchema = type({
  'every?': "'HOUR'",
  'minute?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AppReportsGetPeriodHourSchema = typeof AppReportsGetPeriodHourSchema.infer

export const AppReportsGetPeriodMonthSchema = type({
  'dayOfMonth?': 'string',
  'time?': 'string',
  'every?': "'MONTH'",
})

export type AppReportsGetPeriodMonthSchema = typeof AppReportsGetPeriodMonthSchema.infer

export const AppReportsGetPeriodQuarterSchema = type({
  'dayOfMonth?': 'string',
  'pattern?': "'JAN_APR_JUL_OCT' | 'FEB_MAY_AUG_NOV' | 'MAR_JUN_SEP_DEC'",
  'time?': 'string',
  'every?': "'QUARTER'",
})

export type AppReportsGetPeriodQuarterSchema = typeof AppReportsGetPeriodQuarterSchema.infer

export const AppReportsGetPeriodWeekSchema = type({
  'dayOfWeek?':
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  'time?': 'string',
  'every?': "'WEEK'",
})

export type AppReportsGetPeriodWeekSchema = typeof AppReportsGetPeriodWeekSchema.infer

export const AppReportsGetPeriodYearSchema = type({
  'month?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dayOfMonth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': 'string',
  'every?': "'YEAR'",
})

export type AppReportsGetPeriodYearSchema = typeof AppReportsGetPeriodYearSchema.infer

export const AppReportsGetRecordAggregationSchema = type({ 'type?': "'COUNT'" })

export type AppReportsGetRecordAggregationSchema = typeof AppReportsGetRecordAggregationSchema.infer

export const AppReportsGetSortSchema = type({
  'by?': "'TOTAL' | 'GROUP1' | 'GROUP2' | 'GROUP3'",
  'order?': "'ASC' | 'DESC'",
})

export type AppReportsGetSortSchema = typeof AppReportsGetSortSchema.infer

export const AppReportsGetReportSchema = type({
  'periodicReport?': type(
    type({
      'period?': type(
        type(
          type(
            type(type(AppReportsGetPeriodYearSchema).or(AppReportsGetPeriodQuarterSchema)).or(
              AppReportsGetPeriodMonthSchema,
            ),
          ).or(AppReportsGetPeriodWeekSchema),
        ).or(AppReportsGetPeriodDaySchema),
      ).or(AppReportsGetPeriodHourSchema),
      'active?': 'boolean',
    }),
  ).or('null'),
  'chartType?':
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groups?': type(
    type(
      type(type(AppReportsGetGroupSchema).or(AppReportsGetGroupDateTimeSchema)).or(
        AppReportsGetGroupDateSchema,
      ),
    ).or(AppReportsGetGroupTimeSchema),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'filterCond?': 'string',
  'aggregations?': type(
    type(AppReportsGetRecordAggregationSchema).or(AppReportsGetFieldAggregationSchema),
  ).array(),
  'sorts?': type(AppReportsGetSortSchema).array(),
})

export type AppReportsGetReportSchema = typeof AppReportsGetReportSchema.infer

export const AppReportsGetReportWithChartModeSchema = type({
  'periodicReport?': type(
    type({
      'period?': type(
        type(
          type(
            type(type(AppReportsGetPeriodYearSchema).or(AppReportsGetPeriodQuarterSchema)).or(
              AppReportsGetPeriodMonthSchema,
            ),
          ).or(AppReportsGetPeriodWeekSchema),
        ).or(AppReportsGetPeriodDaySchema),
      ).or(AppReportsGetPeriodHourSchema),
      'active?': 'boolean',
    }),
  ).or('null'),
  'chartType?':
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groups?': type(
    type(
      type(type(AppReportsGetGroupSchema).or(AppReportsGetGroupDateTimeSchema)).or(
        AppReportsGetGroupDateSchema,
      ),
    ).or(AppReportsGetGroupTimeSchema),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'chartMode?': "'NORMAL' | 'STACKED' | 'PERCENTAGE'",
  'filterCond?': 'string',
  'aggregations?': type(
    type(AppReportsGetRecordAggregationSchema).or(AppReportsGetFieldAggregationSchema),
  ).array(),
  'sorts?': type(AppReportsGetSortSchema).array(),
})

export type AppReportsGetReportWithChartModeSchema =
  typeof AppReportsGetReportWithChartModeSchema.infer

export const AppSettingsGetIconFileFormSchema = type({
  file: type({ 'size?': 'string', 'name?': 'string', fileKey: 'string', 'contentType?': 'string' }),
  type: "'FILE' | 'PRESET'",
})

export type AppSettingsGetIconFileFormSchema = typeof AppSettingsGetIconFileFormSchema.infer

export const AppSettingsGetIconPresetFormSchema = type({
  type: "'FILE' | 'PRESET'",
  key: type.enumerated(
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
  ),
})

export type AppSettingsGetIconPresetFormSchema = typeof AppSettingsGetIconPresetFormSchema.infer

export const AppSettingsGetNumberPrecisionSchema = type({
  'roundingMode?': "'HALF_EVEN' | 'UP' | 'DOWN'",
  'decimalPlaces?': 'string',
  'digits?': 'string',
})

export type AppSettingsGetNumberPrecisionSchema = typeof AppSettingsGetNumberPrecisionSchema.infer

export const AppSettingsGetTitleFieldSchema = type({
  'code?': 'string',
  selectionMode: "'AUTO' | 'MANUAL'",
})

export type AppSettingsGetTitleFieldSchema = typeof AppSettingsGetTitleFieldSchema.infer

export const AppsGetAppWithSpaceIdFormSchema = type({
  'threadId?': 'string | null',
  'spaceId?': 'string | null',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  'code?': 'string',
  'modifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'appId?': 'string',
  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
  'name?': 'string',
  'description?': 'string',
})

export type AppsGetAppWithSpaceIdFormSchema = typeof AppsGetAppWithSpaceIdFormSchema.infer

export const AppsStatisticsGetAppFormSchema = type({
  'fieldCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  'customized?': 'boolean',
  'modifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'recordCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
  'apiTokenCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'space?': type({
    'name?': 'string',
    'id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'recordUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'webhookCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dailyRequestCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'appGroup?': 'string',
  'storageUsage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': "'NOT_ACTIVATED' | 'ACTIVATED' | 'CHANGED'",
})

export type AppsStatisticsGetAppFormSchema = typeof AppsStatisticsGetAppFormSchema.infer

export const AppStatusGetExecutableUserEntityFormSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type AppStatusGetExecutableUserEntityFormSchema =
  typeof AppStatusGetExecutableUserEntityFormSchema.infer

export const AppStatusGetActionFormSchema = type({
  'name?': 'string',
  'executableUser?': type({
    'entities?': type(AppStatusGetExecutableUserEntityFormSchema).array(),
  }),
  'from?': 'string',
  'to?': 'string',
  'filterCond?': 'string',
  'type?': 'string',
})

export type AppStatusGetActionFormSchema = typeof AppStatusGetActionFormSchema.infer

export const AppStatusGetAssigneeEntityFormSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string | null',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY' | 'CREATOR' | 'CUSTOM_FIELD'",
  }),
})

export type AppStatusGetAssigneeEntityFormSchema = typeof AppStatusGetAssigneeEntityFormSchema.infer

export const AppStatusGetStateFormSchema = type({
  'instructions?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'assignee?': type({
    'entities?': type(AppStatusGetAssigneeEntityFormSchema).array(),
    'type?': "'ONE' | 'ALL' | 'ANY'",
  }),
})

export type AppStatusGetStateFormSchema = typeof AppStatusGetStateFormSchema.infer

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = type({
  'date?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'title?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'builtinType?': "'ASSIGNEE'",
})

export type AppViewsGetBuiltinCalendarViewOutputFormSchema =
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema.infer

export const AppViewsGetBuiltinListViewOutputFormSchema = type({
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'fields?': 'string[]',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'builtinType?': "'ASSIGNEE'",
})

export type AppViewsGetBuiltinListViewOutputFormSchema =
  typeof AppViewsGetBuiltinListViewOutputFormSchema.infer

export const AppViewsGetCalendarViewOutputFormSchema = type({
  'date?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'title?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
})

export type AppViewsGetCalendarViewOutputFormSchema =
  typeof AppViewsGetCalendarViewOutputFormSchema.infer

export const AppViewsGetCustomViewOutputFormSchema = type({
  'pager?': 'boolean',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'html?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'device?': "'DESKTOP' | 'ANY'",
})

export type AppViewsGetCustomViewOutputFormSchema =
  typeof AppViewsGetCustomViewOutputFormSchema.infer

export const AppViewsGetListViewOutputFormSchema = type({
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'fields?': 'string[]',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
})

export type AppViewsGetListViewOutputFormSchema = typeof AppViewsGetListViewOutputFormSchema.infer

export const BulkRequestPostRecordAssigneesPutFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  assignees: 'string[]',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BulkRequestPostRecordAssigneesPutFormSchema =
  typeof BulkRequestPostRecordAssigneesPutFormSchema.infer

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = type({ 'revision?': 'string' })

export type BulkRequestPostRecordAssigneesPutOutputFormSchema =
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema.infer

export const BulkRequestPostRecordBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': 'string',
})

export type BulkRequestPostRecordBeanSchema = typeof BulkRequestPostRecordBeanSchema.infer

export const BulkRequestPostUpdateKeySchema = type({
  field: 'string',
  value: type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
})

export type BulkRequestPostUpdateKeySchema = typeof BulkRequestPostUpdateKeySchema.infer

export const SingleFileSimpleValueSchema = type({
  'size?': 'string',
  'name?': 'string',
  fileKey: 'string',
  'contentType?': 'string',
})

export type SingleFileSimpleValueSchema = typeof SingleFileSimpleValueSchema.infer

export const GroupEntitySimpleValueSchema = type({ code: 'string', 'name?': 'string' })

export type GroupEntitySimpleValueSchema = typeof GroupEntitySimpleValueSchema.infer

export const OrganizationEntitySimpleValueSchema = type({ code: 'string', 'name?': 'string' })

export type OrganizationEntitySimpleValueSchema = typeof OrganizationEntitySimpleValueSchema.infer

export const UserEntitySimpleValueSchema = type({ code: 'string', 'name?': 'string' })

export type UserEntitySimpleValueSchema = typeof UserEntitySimpleValueSchema.infer

export const RecordWritableObjectSchema = scope({
  SingleFileSimpleValueSchema: SingleFileSimpleValueSchema,
  GroupEntitySimpleValueSchema: GroupEntitySimpleValueSchema,
  OrganizationEntitySimpleValueSchema: OrganizationEntitySimpleValueSchema,
  UserEntitySimpleValueSchema: UserEntitySimpleValueSchema,
  SimpleRowWritableValueSchema: [
    { 'id?': 'string', 'value?': { '[string]': 'RecordWritableObjectSchema' } },
    '@',
    'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  ],
  RecordWritableObjectSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      { 'type?': "'CHECK_BOX'", value: 'string[]' },
                                      '@',
                                      'Check box',
                                    ],
                                    '|',
                                    [
                                      {
                                        'type?': "'DATE'",
                                        'value?': type(
                                          type(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                          ),
                                        ).or('null'),
                                      },
                                      '@',
                                      'Date',
                                    ],
                                  ],
                                  '|',
                                  [
                                    {
                                      'type?': "'DATETIME'",
                                      'value?': type(
                                        type(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ).or('null'),
                                    },
                                    '@',
                                    'Date and time',
                                  ],
                                ],
                                '|',
                                [{ 'type?': "'NUMBER'", 'value?': 'string' }, '@', 'Number'],
                              ],
                              '|',
                              [{ 'type?': "'RICH_TEXT'", 'value?': 'string' }, '@', 'Rich text'],
                            ],
                            '|',
                            [
                              { 'type?': "'FILE'", value: 'SingleFileSimpleValueSchema[]' },
                              '@',
                              'Attachment',
                            ],
                          ],
                          '|',
                          [
                            { 'type?': "'GROUP_SELECT'", value: 'GroupEntitySimpleValueSchema[]' },
                            '@',
                            'Group Selection',
                          ],
                        ],
                        '|',
                        [{ 'type?': "'LINK'", 'value?': 'string' }, '@', 'Link'],
                      ],
                      '|',
                      [{ 'type?': "'MULTI_LINE_TEXT'", 'value?': 'string' }, '@', 'Text area'],
                    ],
                    '|',
                    [{ 'type?': "'MULTI_SELECT'", value: 'string[]' }, '@', 'Multi-choice'],
                  ],
                  '|',
                  [
                    {
                      'type?': "'ORGANIZATION_SELECT'",
                      value: 'OrganizationEntitySimpleValueSchema[]',
                    },
                    '@',
                    'Department Selection',
                  ],
                ],
                '|',
                [{ 'type?': "'RADIO_BUTTON'", 'value?': 'string' }, '@', 'Radio button'],
              ],
              '|',
              [{ 'type?': "'SUBTABLE'", 'value?': 'SimpleRowWritableValueSchema[]' }, '@', 'Table'],
            ],
            '|',
            [{ 'type?': "'SINGLE_LINE_TEXT'", 'value?': 'string' }, '@', 'Text'],
          ],
          '|',
          [{ 'type?': "'DROP_DOWN'", 'value?': 'string | null' }, '@', 'Drop-down'],
        ],
        '|',
        [{ 'type?': "'TIME'", 'value?': 'string | null' }, '@', 'Time'],
      ],
      '|',
      [{ 'type?': "'USER_SELECT'", value: 'UserEntitySimpleValueSchema[]' }, '@', 'User selection'],
    ],
    '@',
    'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  ],
}).export().RecordWritableObjectSchema

export type RecordWritableObjectSchema = typeof RecordWritableObjectSchema.infer

export const SimpleRowWritableValueSchema = scope({
  SingleFileSimpleValueSchema: SingleFileSimpleValueSchema,
  GroupEntitySimpleValueSchema: GroupEntitySimpleValueSchema,
  OrganizationEntitySimpleValueSchema: OrganizationEntitySimpleValueSchema,
  UserEntitySimpleValueSchema: UserEntitySimpleValueSchema,
  SimpleRowWritableValueSchema: [
    { 'id?': 'string', 'value?': { '[string]': 'RecordWritableObjectSchema' } },
    '@',
    'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  ],
  RecordWritableObjectSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      { 'type?': "'CHECK_BOX'", value: 'string[]' },
                                      '@',
                                      'Check box',
                                    ],
                                    '|',
                                    [
                                      {
                                        'type?': "'DATE'",
                                        'value?': type(
                                          type(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                          ),
                                        ).or('null'),
                                      },
                                      '@',
                                      'Date',
                                    ],
                                  ],
                                  '|',
                                  [
                                    {
                                      'type?': "'DATETIME'",
                                      'value?': type(
                                        type(
                                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                        ),
                                      ).or('null'),
                                    },
                                    '@',
                                    'Date and time',
                                  ],
                                ],
                                '|',
                                [{ 'type?': "'NUMBER'", 'value?': 'string' }, '@', 'Number'],
                              ],
                              '|',
                              [{ 'type?': "'RICH_TEXT'", 'value?': 'string' }, '@', 'Rich text'],
                            ],
                            '|',
                            [
                              { 'type?': "'FILE'", value: 'SingleFileSimpleValueSchema[]' },
                              '@',
                              'Attachment',
                            ],
                          ],
                          '|',
                          [
                            { 'type?': "'GROUP_SELECT'", value: 'GroupEntitySimpleValueSchema[]' },
                            '@',
                            'Group Selection',
                          ],
                        ],
                        '|',
                        [{ 'type?': "'LINK'", 'value?': 'string' }, '@', 'Link'],
                      ],
                      '|',
                      [{ 'type?': "'MULTI_LINE_TEXT'", 'value?': 'string' }, '@', 'Text area'],
                    ],
                    '|',
                    [{ 'type?': "'MULTI_SELECT'", value: 'string[]' }, '@', 'Multi-choice'],
                  ],
                  '|',
                  [
                    {
                      'type?': "'ORGANIZATION_SELECT'",
                      value: 'OrganizationEntitySimpleValueSchema[]',
                    },
                    '@',
                    'Department Selection',
                  ],
                ],
                '|',
                [{ 'type?': "'RADIO_BUTTON'", 'value?': 'string' }, '@', 'Radio button'],
              ],
              '|',
              [{ 'type?': "'SUBTABLE'", 'value?': 'SimpleRowWritableValueSchema[]' }, '@', 'Table'],
            ],
            '|',
            [{ 'type?': "'SINGLE_LINE_TEXT'", 'value?': 'string' }, '@', 'Text'],
          ],
          '|',
          [{ 'type?': "'DROP_DOWN'", 'value?': 'string | null' }, '@', 'Drop-down'],
        ],
        '|',
        [{ 'type?': "'TIME'", 'value?': 'string | null' }, '@', 'Time'],
      ],
      '|',
      [{ 'type?': "'USER_SELECT'", value: 'UserEntitySimpleValueSchema[]' }, '@', 'User selection'],
    ],
    '@',
    'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  ],
}).export().SimpleRowWritableValueSchema

export type SimpleRowWritableValueSchema = typeof SimpleRowWritableValueSchema.infer

export const BulkRequestPostRecordFormSchema = type({
  'updateKey?': BulkRequestPostUpdateKeySchema,
  'record?': type({ '[string]': RecordWritableObjectSchema }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BulkRequestPostRecordFormSchema = typeof BulkRequestPostRecordFormSchema.infer

export const BulkRequestPostRecordPostFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  record: type({ '[string]': RecordWritableObjectSchema }),
})

export type BulkRequestPostRecordPostFormSchema = typeof BulkRequestPostRecordPostFormSchema.infer

export const BulkRequestPostRecordPostOutputFormSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': 'string',
})

export type BulkRequestPostRecordPostOutputFormSchema =
  typeof BulkRequestPostRecordPostOutputFormSchema.infer

export const BulkRequestPostRecordPutFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'updateKey?': BulkRequestPostUpdateKeySchema,
  'record?': type({ '[string]': RecordWritableObjectSchema }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BulkRequestPostRecordPutFormSchema = typeof BulkRequestPostRecordPutFormSchema.infer

export const BulkRequestPostRecordPutOutputFormSchema = type({ 'revision?': 'string' })

export type BulkRequestPostRecordPutOutputFormSchema =
  typeof BulkRequestPostRecordPutOutputFormSchema.infer

export const BulkRequestPostRecordsDeleteFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'revisions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type BulkRequestPostRecordsDeleteFormSchema =
  typeof BulkRequestPostRecordsDeleteFormSchema.infer

export const BulkRequestPostRecordsDeleteOutputFormSchema = type('unknown')

export type BulkRequestPostRecordsDeleteOutputFormSchema =
  typeof BulkRequestPostRecordsDeleteOutputFormSchema.infer

export const BulkRequestPostRecordsPostFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  records: type(type({ '[string]': RecordWritableObjectSchema })).array(),
})

export type BulkRequestPostRecordsPostFormSchema = typeof BulkRequestPostRecordsPostFormSchema.infer

export const BulkRequestPostRecordsPostOutputFormSchema = type({
  'ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'revisions?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type BulkRequestPostRecordsPostOutputFormSchema =
  typeof BulkRequestPostRecordsPostOutputFormSchema.infer

export const BulkRequestPostRecordsPutFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  records: type(BulkRequestPostRecordFormSchema).array(),
  'upsert?': 'boolean',
})

export type BulkRequestPostRecordsPutFormSchema = typeof BulkRequestPostRecordsPutFormSchema.infer

export const BulkRequestPostUpsertRecordBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'operation?': "'INSERT' | 'UPDATE'",
  'revision?': 'string',
})

export type BulkRequestPostUpsertRecordBeanSchema =
  typeof BulkRequestPostUpsertRecordBeanSchema.infer

export const BulkRequestPostRecordsPutOutputFormSchema = type({
  'records?': type(type(BulkRequestPostRecordBeanSchema).array()).or(
    type(BulkRequestPostUpsertRecordBeanSchema).array(),
  ),
})

export type BulkRequestPostRecordsPutOutputFormSchema =
  typeof BulkRequestPostRecordsPutOutputFormSchema.infer

export const BulkRequestPostRecordsStatusPutFormRecordSchema = type({
  action: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'assignee?': 'string',
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BulkRequestPostRecordsStatusPutFormRecordSchema =
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema.infer

export const BulkRequestPostRecordsStatusPutFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  records: type(BulkRequestPostRecordsStatusPutFormRecordSchema).array(),
})

export type BulkRequestPostRecordsStatusPutFormSchema =
  typeof BulkRequestPostRecordsStatusPutFormSchema.infer

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': 'string',
})

export type BulkRequestPostRecordsStatusPutOutputFormRecordSchema =
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema.infer

export const BulkRequestPostRecordsStatusPutOutputFormSchema = type({
  'records?': type(BulkRequestPostRecordsStatusPutOutputFormRecordSchema).array(),
})

export type BulkRequestPostRecordsStatusPutOutputFormSchema =
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema.infer

export const BulkRequestPostRecordStatusPutFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  action: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'assignee?': 'string',
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type BulkRequestPostRecordStatusPutFormSchema =
  typeof BulkRequestPostRecordStatusPutFormSchema.infer

export const BulkRequestPostRecordStatusPutOutputFormSchema = type({ 'revision?': 'string' })

export type BulkRequestPostRecordStatusPutOutputFormSchema =
  typeof BulkRequestPostRecordStatusPutOutputFormSchema.infer

export const BulkRequestPostRequestFormSchema = type({
  method: type('string').describe('The API method for the request.'),
  payload: type(
    type(
      type(
        type(
          type(
            type(
              type(BulkRequestPostRecordPostFormSchema).or(BulkRequestPostRecordPutFormSchema),
            ).or(BulkRequestPostRecordStatusPutFormSchema),
          ).or(BulkRequestPostRecordAssigneesPutFormSchema),
        ).or(BulkRequestPostRecordsDeleteFormSchema),
      ).or(BulkRequestPostRecordsPostFormSchema),
    ).or(BulkRequestPostRecordsPutFormSchema),
  )
    .or(BulkRequestPostRecordsStatusPutFormSchema)
    .describe(
      'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
    ),
  api: type('string').describe('The path of the API for the request.'),
})

export type BulkRequestPostRequestFormSchema = typeof BulkRequestPostRequestFormSchema.infer

export const CalcSimpleValueSchema = type({ type: "'CALC'", 'value?': 'string' }).describe(
  'Calculated',
)

export type CalcSimpleValueSchema = typeof CalcSimpleValueSchema.infer

export const CategorySimpleValueSchema = type({
  type: "'CATEGORY'",
  'value?': 'string[]',
}).describe('Categories')

export type CategorySimpleValueSchema = typeof CategorySimpleValueSchema.infer

export const CheckBoxSimpleValueSchema = type({ type: "'CHECK_BOX'", value: 'string[]' }).describe(
  'Check box',
)

export type CheckBoxSimpleValueSchema = typeof CheckBoxSimpleValueSchema.infer

export const CreatedTimeSimpleValueSchema = type({
  type: "'CREATED_TIME'",
  value: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Created datetime')

export type CreatedTimeSimpleValueSchema = typeof CreatedTimeSimpleValueSchema.infer

export const CreatorSimpleValueSchema = type({
  type: "'CREATOR'",
  value: UserEntitySimpleValueSchema,
}).describe('Created by')

export type CreatorSimpleValueSchema = typeof CreatorSimpleValueSchema.infer

export const DateSimpleValueSchema = type({
  type: "'DATE'",
  'value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
}).describe('Date')

export type DateSimpleValueSchema = typeof DateSimpleValueSchema.infer

export const DatetimeSimpleValueSchema = type({
  type: "'DATETIME'",
  'value?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Date and time')

export type DatetimeSimpleValueSchema = typeof DatetimeSimpleValueSchema.infer

export const DecimalSimpleValueSchema = type({ type: "'NUMBER'", 'value?': 'string' }).describe(
  'Number',
)

export type DecimalSimpleValueSchema = typeof DecimalSimpleValueSchema.infer

export const EditorSimpleValueSchema = type({ type: "'RICH_TEXT'", 'value?': 'string' }).describe(
  'Rich text',
)

export type EditorSimpleValueSchema = typeof EditorSimpleValueSchema.infer

export const FieldAclGetEntityRightSchema = type({
  'accessibility?': "'WRITE' | 'READ' | 'NONE'",
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type FieldAclGetEntityRightSchema = typeof FieldAclGetEntityRightSchema.infer

export const FieldAclGetRightSchema = type({
  'code?': 'string',
  'entities?': type(FieldAclGetEntityRightSchema).array(),
})

export type FieldAclGetRightSchema = typeof FieldAclGetRightSchema.infer

export const FieldAclPutFieldRightEntitySchema = type({
  accessibility: type("'WRITE' | 'READ' | 'NONE'").describe(
    'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
    ),
  }).describe('An object containing data of the entity the permission is granted to.'),
})

export type FieldAclPutFieldRightEntitySchema = typeof FieldAclPutFieldRightEntitySchema.infer

export const FieldAclPutRightSchema = type({
  code: type('string').describe('The field code of the field to set permissions around.'),
  entities: type(FieldAclPutFieldRightEntitySchema)
    .array()
    .describe(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
})

export type FieldAclPutRightSchema = typeof FieldAclPutRightSchema.infer

export const FileSimpleValueSchema = type({
  type: "'FILE'",
  value: type(SingleFileSimpleValueSchema).array(),
}).describe('Attachment')

export type FileSimpleValueSchema = typeof FileSimpleValueSchema.infer

export const FormGetBultinPropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type FormGetBultinPropertiesSchema = typeof FormGetBultinPropertiesSchema.infer

export const FormGetCalcSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'unit?': 'string | null',
  'expression?': 'string',
  'code?': 'string',
  'format?':
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  'unitPosition?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'displayScale?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type FormGetCalcSimplePropertiesSchema = typeof FormGetCalcSimplePropertiesSchema.infer

export const FormGetDateSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetDateSimplePropertiesSchema = typeof FormGetDateSimplePropertiesSchema.infer

export const FormGetDatetimeSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetDatetimeSimplePropertiesSchema =
  typeof FormGetDatetimeSimplePropertiesSchema.infer

export const FormGetDecimalSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'maxValue?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'defaultValue?': 'string | null',
  'unitPosition?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
  'minValue?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unit?': 'string | null',
  'unique?': 'boolean',
  'displayScale?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'digit?': 'boolean',
})

export type FormGetDecimalSimplePropertiesSchema = typeof FormGetDecimalSimplePropertiesSchema.infer

export const FormGetEditorSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetEditorSimplePropertiesSchema = typeof FormGetEditorSimplePropertiesSchema.infer

export const FormGetFileSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetFileSimplePropertiesSchema = typeof FormGetFileSimplePropertiesSchema.infer

export const FormGetGroupSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetGroupSelectSimplePropertiesSchema =
  typeof FormGetGroupSelectSimplePropertiesSchema.infer

export const FormGetLabelPropertiesSchema = type({
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type FormGetLabelPropertiesSchema = typeof FormGetLabelPropertiesSchema.infer

export const FormGetLayoutPropertiesSchema = type({
  'type?': type.enumerated(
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
  ),
})

export type FormGetLayoutPropertiesSchema = typeof FormGetLayoutPropertiesSchema.infer

export const FormGetLinkSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'protocol?': "'WEB' | 'CALL' | 'MAIL'",
  'code?': 'string',
  'defaultValue?': 'string | null',
  'minLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'maxLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'required?': 'boolean',
})

export type FormGetLinkSimplePropertiesSchema = typeof FormGetLinkSimplePropertiesSchema.infer

export const FormGetLookupSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'relatedApp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetLookupSimplePropertiesSchema = typeof FormGetLookupSimplePropertiesSchema.infer

export const FormGetMultipleLineTextSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetMultipleLineTextSimplePropertiesSchema =
  typeof FormGetMultipleLineTextSimplePropertiesSchema.infer

export const FormGetMultipleSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string[] | null',
  'options?': 'string[]',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetMultipleSelectSimplePropertiesSchema =
  typeof FormGetMultipleSelectSimplePropertiesSchema.infer

export const FormGetOrganizationSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetOrganizationSelectSimplePropertiesSchema =
  typeof FormGetOrganizationSelectSimplePropertiesSchema.infer

export const FormGetReferenceTableLayoutPropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'relatedApp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type FormGetReferenceTableLayoutPropertiesSchema =
  typeof FormGetReferenceTableLayoutPropertiesSchema.infer

export const FormGetSingleLineTextSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'expression?': 'string',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'minLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'maxLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type FormGetSingleLineTextSimplePropertiesSchema =
  typeof FormGetSingleLineTextSimplePropertiesSchema.infer

export const FormGetSingleSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'options?': 'string[]',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetSingleSelectSimplePropertiesSchema =
  typeof FormGetSingleSelectSimplePropertiesSchema.infer

export const FormGetSpacerPropertiesSchema = type({
  'elementId?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type FormGetSpacerPropertiesSchema = typeof FormGetSpacerPropertiesSchema.infer

export const FormGetTimeSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetTimeSimplePropertiesSchema = typeof FormGetTimeSimplePropertiesSchema.infer

export const FormGetUserSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type FormGetUserSelectSimplePropertiesSchema =
  typeof FormGetUserSelectSimplePropertiesSchema.infer

export const FormGetSubTableLayoutPropertiesSchema = scope({
  FormGetLayoutPropertiesSchema: FormGetLayoutPropertiesSchema,
  FormGetLabelPropertiesSchema: FormGetLabelPropertiesSchema,
  FormGetBultinPropertiesSchema: FormGetBultinPropertiesSchema,
  FormGetCalcSimplePropertiesSchema: FormGetCalcSimplePropertiesSchema,
  FormGetDateSimplePropertiesSchema: FormGetDateSimplePropertiesSchema,
  FormGetDatetimeSimplePropertiesSchema: FormGetDatetimeSimplePropertiesSchema,
  FormGetDecimalSimplePropertiesSchema: FormGetDecimalSimplePropertiesSchema,
  FormGetEditorSimplePropertiesSchema: FormGetEditorSimplePropertiesSchema,
  FormGetFileSimplePropertiesSchema: FormGetFileSimplePropertiesSchema,
  FormGetLinkSimplePropertiesSchema: FormGetLinkSimplePropertiesSchema,
  FormGetMultipleLineTextSimplePropertiesSchema: FormGetMultipleLineTextSimplePropertiesSchema,
  FormGetMultipleSelectSimplePropertiesSchema: FormGetMultipleSelectSimplePropertiesSchema,
  FormGetSingleLineTextSimplePropertiesSchema: FormGetSingleLineTextSimplePropertiesSchema,
  FormGetSingleSelectSimplePropertiesSchema: FormGetSingleSelectSimplePropertiesSchema,
  FormGetTimeSimplePropertiesSchema: FormGetTimeSimplePropertiesSchema,
  FormGetUserSelectSimplePropertiesSchema: FormGetUserSelectSimplePropertiesSchema,
  FormGetOrganizationSelectSimplePropertiesSchema: FormGetOrganizationSelectSimplePropertiesSchema,
  FormGetGroupSelectSimplePropertiesSchema: FormGetGroupSelectSimplePropertiesSchema,
  FormGetLookupSimplePropertiesSchema: FormGetLookupSimplePropertiesSchema,
  FormGetReferenceTableLayoutPropertiesSchema: FormGetReferenceTableLayoutPropertiesSchema,
  FormGetSpacerPropertiesSchema: FormGetSpacerPropertiesSchema,
  FormGetSubTableLayoutPropertiesSchema: {
    'noLabel?': 'boolean',
    'code?': 'string',
    'label?': 'string',
    'fields?': [
      [
        'FormGetLayoutPropertiesSchema | FormGetLabelPropertiesSchema | FormGetBultinPropertiesSchema | FormGetCalcSimplePropertiesSchema | FormGetDateSimplePropertiesSchema | FormGetDatetimeSimplePropertiesSchema | FormGetDecimalSimplePropertiesSchema | FormGetEditorSimplePropertiesSchema | FormGetFileSimplePropertiesSchema | FormGetLinkSimplePropertiesSchema | FormGetMultipleLineTextSimplePropertiesSchema | FormGetMultipleSelectSimplePropertiesSchema',
        '|',
        'FormGetSingleLineTextSimplePropertiesSchema | FormGetSingleSelectSimplePropertiesSchema | FormGetTimeSimplePropertiesSchema | FormGetUserSelectSimplePropertiesSchema | FormGetOrganizationSelectSimplePropertiesSchema | FormGetGroupSelectSimplePropertiesSchema | FormGetLookupSimplePropertiesSchema | FormGetReferenceTableLayoutPropertiesSchema | FormGetSubTableLayoutPropertiesSchema | FormGetSpacerPropertiesSchema',
      ],
      '[]',
    ],
    'type?': type.enumerated(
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
    ),
  },
}).export().FormGetSubTableLayoutPropertiesSchema

export type FormGetSubTableLayoutPropertiesSchema =
  typeof FormGetSubTableLayoutPropertiesSchema.infer

export const GroupSelectSimpleValueSchema = type({
  type: "'GROUP_SELECT'",
  value: type(GroupEntitySimpleValueSchema).array(),
}).describe('Group Selection')

export type GroupSelectSimpleValueSchema = typeof GroupSelectSimpleValueSchema.infer

export const GuestsPostGuestUserFormSchema = type({
  'division?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    ),
  'callto?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The Skype Name of the Guest user.\nThe maximum limit is 256 characters.'),
  'image?': type('string').describe(
    'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
  ),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The log in password of the Guest user.'),
  code: type('string.email').describe('The email address (log in name) of the Guest user.'),
  'phone?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    ),
  timezone: type('string').describe('The timezone of the Guest user.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The display name of the user.\nMust be between 1 - 128 characters.'),
  'surNameReading?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
    ),
  'company?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    ),
  'locale?': 'string',
  'givenNameReading?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
    ),
})

export type GuestsPostGuestUserFormSchema = typeof GuestsPostGuestUserFormSchema.infer

export const KintoneErrorSchema = type({
  id: type('string').describe('Error ID. Provide this when contacting support.'),
  code: type('string').describe(
    'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).',
  ),
  message: type('string').describe(
    'Error message. The output language depends on the display-language setting of the user who executed the API.',
  ),
}).describe('Common error response of the Kintone REST API (shared body across all APIs).')

export type KintoneErrorSchema = typeof KintoneErrorSchema.infer

export const LinkSimpleValueSchema = type({ type: "'LINK'", 'value?': 'string' }).describe('Link')

export type LinkSimpleValueSchema = typeof LinkSimpleValueSchema.infer

export const ModifiedAtSimpleValueSchema = type({
  type: "'UPDATED_TIME'",
  'value?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Updated datetime')

export type ModifiedAtSimpleValueSchema = typeof ModifiedAtSimpleValueSchema.infer

export const ModifierSimpleValueSchema = type({
  type: "'MODIFIER'",
  value: type({ code: 'string', 'name?': 'string' }),
}).describe('Updated by')

export type ModifierSimpleValueSchema = typeof ModifierSimpleValueSchema.infer

export const MultipleLineTextSimpleValueSchema = type({
  type: "'MULTI_LINE_TEXT'",
  'value?': 'string',
}).describe('Text area')

export type MultipleLineTextSimpleValueSchema = typeof MultipleLineTextSimpleValueSchema.infer

export const MultipleSelectSimpleValueSchema = type({
  type: "'MULTI_SELECT'",
  value: 'string[]',
}).describe('Multi-choice')

export type MultipleSelectSimpleValueSchema = typeof MultipleSelectSimpleValueSchema.infer

export const OrganizationSelectSimpleValueSchema = type({
  type: "'ORGANIZATION_SELECT'",
  value: type(OrganizationEntitySimpleValueSchema).array(),
}).describe('Department Selection')

export type OrganizationSelectSimpleValueSchema = typeof OrganizationSelectSimpleValueSchema.infer

export const PluginAppsGetAppDtoSchema = type({ 'name?': 'string', 'id?': 'string' })

export type PluginAppsGetAppDtoSchema = typeof PluginAppsGetAppDtoSchema.infer

export const PluginsGetPluginDtoSchema = type({
  'isMarketPlugin?': 'boolean',
  'name?': 'string',
  'description?': 'string',
  'id?': 'string',
  'version?': 'string',
})

export type PluginsGetPluginDtoSchema = typeof PluginsGetPluginDtoSchema.infer

export const PluginsRequiredGetPluginDtoSchema = type({
  'isMarketPlugin?': 'boolean',
  'name?': 'string',
  'id?': 'string',
})

export type PluginsRequiredGetPluginDtoSchema = typeof PluginsRequiredGetPluginDtoSchema.infer

export const PreviewAppAclGetRightSchema = type({
  'recordImportable?': 'boolean',
  'appEditable?': 'boolean',
  'recordExportable?': 'boolean',
  'recordAddable?': 'boolean',
  'recordViewable?': 'boolean',
  'recordEditable?': 'boolean',
  'includeSubs?': 'boolean',
  'recordDeletable?': 'boolean',
  'entity?': type({
    'code?': 'string | null',
    'type?': "'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR'",
  }),
})

export type PreviewAppAclGetRightSchema = typeof PreviewAppAclGetRightSchema.infer

export const PreviewAppAclPutRightSchema = type({
  'recordImportable?': type('boolean').describe(
    'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
  ),
  'appEditable?': type('boolean').describe(
    "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
  ),
  'recordExportable?': type('boolean').describe(
    'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
  ),
  'recordAddable?': type('boolean').describe(
    'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
  ),
  'recordViewable?': type('boolean').describe(
    'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
  ),
  'recordEditable?': type('boolean').describe(
    'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
  ),
  'recordDeletable?': type('boolean').describe(
    'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
    ),
    type: type("'USER' | 'ORGANIZATION' | 'GROUP' | 'CREATOR'").describe(
      'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
    ),
  }).describe('An object containing data of the entity the permission is granted to.'),
})

export type PreviewAppAclPutRightSchema = typeof PreviewAppAclPutRightSchema.infer

export const PreviewAppActionsGetUrlMappingSchema = type({
  'destField?': 'string',
  'srcType?': "'RECORD_URL'",
})

export type PreviewAppActionsGetUrlMappingSchema = typeof PreviewAppActionsGetUrlMappingSchema.infer

export const PreviewAppActionsGetFieldMappingSchema = type({
  'destField?': 'string',
  'srcType?': "'FIELD'",
  'srcField?': 'string',
})

export type PreviewAppActionsGetFieldMappingSchema =
  typeof PreviewAppActionsGetFieldMappingSchema.infer

export const PreviewAppActionsGetEntitySchema = type({
  'code?': 'string',
  'type?': "'USER' | 'GROUP' | 'ORGANIZATION'",
})

export type PreviewAppActionsGetEntitySchema = typeof PreviewAppActionsGetEntitySchema.infer

export const PreviewAppActionsGetActionSchema = type({
  'mappings?': type(
    type(PreviewAppActionsGetUrlMappingSchema).or(PreviewAppActionsGetFieldMappingSchema),
  ).array(),
  'entities?': type(PreviewAppActionsGetEntitySchema).array(),
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'filterCond?': 'string',
  'destApp?': type({
    'app?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'code?': 'string',
  }),
})

export type PreviewAppActionsGetActionSchema = typeof PreviewAppActionsGetActionSchema.infer

export const PreviewAppActionsPutFieldMappingSchema = type({
  destField: type('string').describe(
    'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  ),
  srcType: type("'FIELD'").describe(
    "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  ),
  srcField: type('string').describe(
    'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
  ),
})

export type PreviewAppActionsPutFieldMappingSchema =
  typeof PreviewAppActionsPutFieldMappingSchema.infer

export const PreviewAppActionsPutUrlMappingSchema = type({
  destField: type('string').describe(
    'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  ),
  srcType: type("'RECORD_URL'").describe(
    "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  ),
})

export type PreviewAppActionsPutUrlMappingSchema = typeof PreviewAppActionsPutUrlMappingSchema.infer

export const PreviewAppActionsPutEntitySchema = type({
  code: type('string').describe(
    'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
  ),
  type: type("'USER' | 'GROUP' | 'ORGANIZATION'").describe(
    'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
  ),
})

export type PreviewAppActionsPutEntitySchema = typeof PreviewAppActionsPutEntitySchema.infer

export const PreviewAppActionsPutActionSchema = type({
  'mappings?': type(
    type(PreviewAppActionsPutFieldMappingSchema).or(PreviewAppActionsPutUrlMappingSchema),
  )
    .array()
    .describe(
      'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
    ),
  'entities?': type(PreviewAppActionsPutEntitySchema)
    .array()
    .describe(
      'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
    ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe(
      "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
    ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
    ),
  'filterCond?': type('string').describe(
    'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
  ),
  'destApp?': type({
    'app?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
      ),
    'code?': type('string').describe(
      'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
    ),
  }).describe(
    'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
  ),
}).describe(
  'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
)

export type PreviewAppActionsPutActionSchema = typeof PreviewAppActionsPutActionSchema.infer

export const PreviewAppActionsPutActionResultSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppActionsPutActionResultSchema =
  typeof PreviewAppActionsPutActionResultSchema.infer

export const PreviewAppCustomizeGetFileContentFormSchema = type({
  file: type({ 'size?': 'string', 'name?': 'string', fileKey: 'string', 'contentType?': 'string' }),
  type: "'URL' | 'FILE'",
})

export type PreviewAppCustomizeGetFileContentFormSchema =
  typeof PreviewAppCustomizeGetFileContentFormSchema.infer

export const PreviewAppCustomizeGetUrlContentFormSchema = type({
  type: "'URL' | 'FILE'",
  url: 'string',
})

export type PreviewAppCustomizeGetUrlContentFormSchema =
  typeof PreviewAppCustomizeGetUrlContentFormSchema.infer

export const PreviewAppCustomizePutFileContentFormSchema = type({
  file: type({
    'size?': 'string',
    'name?': 'string',
    fileKey: type('string').describe(
      'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
    ),
    'contentType?': 'string',
  }).describe(
    'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
  ),
  type: type("'URL' | 'FILE'").describe(
    'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
  ),
})

export type PreviewAppCustomizePutFileContentFormSchema =
  typeof PreviewAppCustomizePutFileContentFormSchema.infer

export const PreviewAppCustomizePutUrlContentFormSchema = type({
  type: type("'URL' | 'FILE'").describe(
    'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
  ),
  url: type('string').describe(
    'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
  ),
})

export type PreviewAppCustomizePutUrlContentFormSchema =
  typeof PreviewAppCustomizePutUrlContentFormSchema.infer

export const PreviewAppDeployGetAppFormSchema = type({
  'app?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': "'PROCESSING' | 'SUCCESS' | 'FAIL' | 'CANCEL'",
})

export type PreviewAppDeployGetAppFormSchema = typeof PreviewAppDeployGetAppFormSchema.infer

export const PreviewAppDeployPostAppFormSchema = type({
  app: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The App ID.'),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    ),
})

export type PreviewAppDeployPostAppFormSchema = typeof PreviewAppDeployPostAppFormSchema.infer

export const PreviewAppFormFieldsGetCalcFieldFormSchema = type({
  'noLabel?': 'boolean',
  'unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'expression?': 'string',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'format?':
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  'unitPosition?': "'BEFORE' | 'AFTER'",
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetCalcFieldFormSchema =
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema.infer

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsGetCategoryFieldFormSchema =
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema.infer

export const PreviewAppFormFieldsGetDateFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'unique?': 'boolean',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetDateFieldFormSchema =
  typeof PreviewAppFormFieldsGetDateFieldFormSchema.infer

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'unique?': 'boolean',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetDatetimeFieldFormSchema =
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema.infer

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'maxValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'defaultValue?': type('string').narrow(
    (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
  ),
  'unitPosition?': "'BEFORE' | 'AFTER'",
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
  'minValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unit?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'unique?': 'boolean',
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'digit?': 'boolean',
})

export type PreviewAppFormFieldsGetDecimalFieldFormSchema =
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema.infer

export const PreviewAppFormFieldsGetEditorFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetEditorFieldFormSchema =
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema.infer

export const PreviewAppFormFieldsGetEntityFormSchema = type({
  code: 'string',
  type: "'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION'",
})

export type PreviewAppFormFieldsGetEntityFormSchema =
  typeof PreviewAppFormFieldsGetEntityFormSchema.infer

export const PreviewAppFormFieldsGetFieldMappingFormSchema = type({
  'relatedField?': 'string',
  'field?': 'string',
})

export type PreviewAppFormFieldsGetFieldMappingFormSchema =
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema.infer

export const PreviewAppFormFieldsGetFileFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'thumbnailSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetFileFieldFormSchema =
  typeof PreviewAppFormFieldsGetFileFieldFormSchema.infer

export const PreviewAppFormFieldsGetGroupFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'openGroup?': 'boolean',
})

export type PreviewAppFormFieldsGetGroupFieldFormSchema =
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema.infer

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetGroupSelectFieldFormSchema =
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema.infer

export const PreviewAppFormFieldsGetLinkFieldFormSchema = type({
  'noLabel?': 'boolean',
  'protocol?': "'WEB' | 'CALL' | 'MAIL'",
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unique?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetLinkFieldFormSchema =
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema.infer

export const PreviewAppFormFieldsGetLookupFieldFormSchema = type({
  'noLabel?': 'boolean',
  'lookup?': type(
    type({
      'lookupPickerFields?': 'string[]',
      'relatedKeyField?': 'string',
      'relatedApp?': type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': 'string',
      }),
      'fieldMappings?': type(PreviewAppFormFieldsGetFieldMappingFormSchema).array(),
      'sort?': 'string',
      'filterCond?': 'string',
    }),
  ).or('null'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetLookupFieldFormSchema =
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema.infer

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormFieldsGetModifiedAtFieldFormSchema =
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema.infer

export const PreviewAppFormFieldsGetModifierFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormFieldsGetModifierFieldFormSchema =
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema.infer

export const PreviewAppFormFieldsGetOptionFormSchema = type({
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
})

export type PreviewAppFormFieldsGetOptionFormSchema =
  typeof PreviewAppFormFieldsGetOptionFormSchema.infer

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string[]',
  'options?': type({ '[string]': PreviewAppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'align?': "'HORIZONTAL' | 'VERTICAL'",
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetMultipleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string[]',
  'options?': type({ '[string]': PreviewAppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetMultipleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema =
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema.infer

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormFieldsGetRecordIdFieldFormSchema =
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema.infer

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'referenceTable?': type(
    type({
      'condition?': type({ 'relatedField?': 'string', 'field?': 'string' }),
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'relatedApp?': type({
        'app?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'code?': 'string',
      }),
      'sort?': 'string',
      'filterCond?': 'string',
      'displayFields?': 'string[]',
    }),
  ).or('null'),
})

export type PreviewAppFormFieldsGetReferenceTableFieldFormSchema =
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema.infer

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'options?': type({ '[string]': PreviewAppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'align?': "'HORIZONTAL' | 'VERTICAL'",
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetSingleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = type({
  'noLabel?': 'boolean',
  'expression?': 'string',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'unique?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetSingleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'options?': type({ '[string]': PreviewAppFormFieldsGetOptionFormSchema }),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetSingleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema =
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema.infer

export const PreviewAppFormFieldsGetStatusFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsGetStatusFieldFormSchema =
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema.infer

export const PreviewAppFormFieldsGetTimeFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'defaultValue?': 'string',
  'defaultNowValue?': 'boolean',
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetTimeFieldFormSchema =
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema.infer

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = type({
  'noLabel?': 'boolean',
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  'entities?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'defaultValue?': type(PreviewAppFormFieldsGetEntityFormSchema).array(),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
  type: type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewAppFormFieldsGetUserSelectFieldFormSchema =
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema.infer

export const PreviewAppFormFieldsGetTableFormSchema = scope({
  PreviewAppFormFieldsGetCalcFieldFormSchema: PreviewAppFormFieldsGetCalcFieldFormSchema,
  PreviewAppFormFieldsGetCategoryFieldFormSchema: PreviewAppFormFieldsGetCategoryFieldFormSchema,
  PreviewAppFormFieldsGetDateFieldFormSchema: PreviewAppFormFieldsGetDateFieldFormSchema,
  PreviewAppFormFieldsGetDatetimeFieldFormSchema: PreviewAppFormFieldsGetDatetimeFieldFormSchema,
  PreviewAppFormFieldsGetDecimalFieldFormSchema: PreviewAppFormFieldsGetDecimalFieldFormSchema,
  PreviewAppFormFieldsGetEditorFieldFormSchema: PreviewAppFormFieldsGetEditorFieldFormSchema,
  PreviewAppFormFieldsGetFileFieldFormSchema: PreviewAppFormFieldsGetFileFieldFormSchema,
  PreviewAppFormFieldsGetGroupFieldFormSchema: PreviewAppFormFieldsGetGroupFieldFormSchema,
  PreviewAppFormFieldsGetGroupSelectFieldFormSchema:
    PreviewAppFormFieldsGetGroupSelectFieldFormSchema,
  PreviewAppFormFieldsGetLinkFieldFormSchema: PreviewAppFormFieldsGetLinkFieldFormSchema,
  PreviewAppFormFieldsGetLookupFieldFormSchema: PreviewAppFormFieldsGetLookupFieldFormSchema,
  PreviewAppFormFieldsGetModifiedAtFieldFormSchema:
    PreviewAppFormFieldsGetModifiedAtFieldFormSchema,
  PreviewAppFormFieldsGetModifierFieldFormSchema: PreviewAppFormFieldsGetModifierFieldFormSchema,
  PreviewAppFormFieldsGetMultipleCheckFieldFormSchema:
    PreviewAppFormFieldsGetMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema:
    PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetMultipleSelectFieldFormSchema:
    PreviewAppFormFieldsGetMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema:
    PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsGetRecordIdFieldFormSchema: PreviewAppFormFieldsGetRecordIdFieldFormSchema,
  PreviewAppFormFieldsGetReferenceTableFieldFormSchema:
    PreviewAppFormFieldsGetReferenceTableFieldFormSchema,
  PreviewAppFormFieldsGetSingleCheckFieldFormSchema:
    PreviewAppFormFieldsGetSingleCheckFieldFormSchema,
  PreviewAppFormFieldsGetSingleLineTextFieldFormSchema:
    PreviewAppFormFieldsGetSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsGetSingleSelectFieldFormSchema:
    PreviewAppFormFieldsGetSingleSelectFieldFormSchema,
  PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema:
    PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsGetStatusFieldFormSchema: PreviewAppFormFieldsGetStatusFieldFormSchema,
  PreviewAppFormFieldsGetTimeFieldFormSchema: PreviewAppFormFieldsGetTimeFieldFormSchema,
  PreviewAppFormFieldsGetUserSelectFieldFormSchema:
    PreviewAppFormFieldsGetUserSelectFieldFormSchema,
  PreviewAppFormFieldsGetTableFormSchema: {
    'noLabel?': 'boolean',
    'code?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'label?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    'fields?': {
      '[string]': [
        [
          'PreviewAppFormFieldsGetCalcFieldFormSchema | PreviewAppFormFieldsGetCategoryFieldFormSchema | PreviewAppFormFieldsGetDateFieldFormSchema | PreviewAppFormFieldsGetDatetimeFieldFormSchema | PreviewAppFormFieldsGetDecimalFieldFormSchema | PreviewAppFormFieldsGetEditorFieldFormSchema | PreviewAppFormFieldsGetFileFieldFormSchema | PreviewAppFormFieldsGetGroupFieldFormSchema | PreviewAppFormFieldsGetGroupSelectFieldFormSchema | PreviewAppFormFieldsGetLinkFieldFormSchema | PreviewAppFormFieldsGetLookupFieldFormSchema | PreviewAppFormFieldsGetModifiedAtFieldFormSchema',
          '|',
          'PreviewAppFormFieldsGetModifierFieldFormSchema | PreviewAppFormFieldsGetMultipleCheckFieldFormSchema | PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema | PreviewAppFormFieldsGetMultipleSelectFieldFormSchema | PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema | PreviewAppFormFieldsGetRecordIdFieldFormSchema | PreviewAppFormFieldsGetReferenceTableFieldFormSchema | PreviewAppFormFieldsGetSingleCheckFieldFormSchema | PreviewAppFormFieldsGetSingleLineTextFieldFormSchema | PreviewAppFormFieldsGetSingleSelectFieldFormSchema | PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema | PreviewAppFormFieldsGetStatusFieldFormSchema',
        ],
        '|',
        'PreviewAppFormFieldsGetTableFormSchema | PreviewAppFormFieldsGetTimeFieldFormSchema | PreviewAppFormFieldsGetUserSelectFieldFormSchema',
      ],
    },
    type: type.enumerated(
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
    ),
  },
}).export().PreviewAppFormFieldsGetTableFormSchema

export type PreviewAppFormFieldsGetTableFormSchema =
  typeof PreviewAppFormFieldsGetTableFormSchema.infer

export const PreviewAppFormFieldsPostCalcFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The Currency settings of the field.'),
  'expression?': type('string').describe(
    'The formula expression used in the field.\nRequired in the Calculated field.',
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'format?': type(
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  ).describe(
    'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
  ),
  'unitPosition?': type("'BEFORE' | 'AFTER'").describe(
    'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of decimal places to display for the field.'),
  'hideExpression?': type('boolean').describe(
    'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
  ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostCalcFieldFormSchema =
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema.infer

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPostCategoryFieldFormSchema =
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema.infer

export const PreviewAppFormFieldsPostDateFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostDateFieldFormSchema =
  typeof PreviewAppFormFieldsPostDateFieldFormSchema.infer

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostDatetimeFieldFormSchema =
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema.infer

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'maxValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of characters for the field.'),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'unitPosition?': type("'BEFORE' | 'AFTER'").describe(
    'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
  'minValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of characters for the field.'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The Currency settings of the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
  ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of decimal places to display for the field.'),
  'digit?': type('boolean').describe(
    'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostDecimalFieldFormSchema =
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema.infer

export const PreviewAppFormFieldsPostEditorFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostEditorFieldFormSchema =
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema.infer

export const PreviewAppFormFieldsPostEntityFormSchema = type({
  code: type('string').describe(
    'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
  ),
  type: type("'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION'").describe(
    'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
  ),
})

export type PreviewAppFormFieldsPostEntityFormSchema =
  typeof PreviewAppFormFieldsPostEntityFormSchema.infer

export const PreviewAppFormFieldsPostFieldMappingFormSchema = type({
  'relatedField?': type('string').describe(
    'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
  ),
  'field?': type('string').describe(
    'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
  ),
})

export type PreviewAppFormFieldsPostFieldMappingFormSchema =
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema.infer

export const PreviewAppFormFieldsPostFileFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'thumbnailSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostFileFieldFormSchema =
  typeof PreviewAppFormFieldsPostFileFieldFormSchema.infer

export const PreviewAppFormFieldsPostGroupFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'openGroup?': type('boolean').describe(
    'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostGroupFieldFormSchema =
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema.infer

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'entities?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    ),
  'defaultValue?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostGroupSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPostLinkFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'protocol?': type("'WEB' | 'CALL' | 'MAIL'").describe(
    'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of digits for the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of digits for the field.'),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostLinkFieldFormSchema =
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema.infer

export const PreviewAppFormFieldsPostLookupFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'lookup?': type({
    'lookupPickerFields?': type('string[]').describe(
      'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
    ),
    'relatedKeyField?': type('string').describe(
      'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
    ),
    'relatedApp?': type({
      'app?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
        ),
      'code?': type('string').describe(
        'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
      ),
    }).describe(
      'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
    ),
    'fieldMappings?': type(PreviewAppFormFieldsPostFieldMappingFormSchema)
      .array()
      .describe('A list of data set for the **Field Mappings** setting.'),
    'sort?': type('string').describe(
      'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    ),
    'filterCond?': type('string').describe(
      'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    ),
  }).describe(
    'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostLookupFieldFormSchema =
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema.infer

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPostModifiedAtFieldFormSchema =
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema.infer

export const PreviewAppFormFieldsPostModifierFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPostModifierFieldFormSchema =
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema.infer

export const PreviewAppFormFieldsPostOptionFormSchema = type({
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    ),
}).describe(
  'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
)

export type PreviewAppFormFieldsPostOptionFormSchema =
  typeof PreviewAppFormFieldsPostOptionFormSchema.infer

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string[]').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'options?': type({ '[string]': PreviewAppFormFieldsPostOptionFormSchema }).describe(
    "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  'align?': type("'HORIZONTAL' | 'VERTICAL'").describe(
    'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostMultipleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string[]').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'options?': type({ '[string]': PreviewAppFormFieldsPostOptionFormSchema }).describe(
    "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostMultipleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'entities?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    ),
  'defaultValue?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPostRecordIdFieldFormSchema =
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema.infer

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'referenceTable?': type({
    'condition?': type({
      'relatedField?': type('string').describe(
        'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
      ),
      'field?': type('string').describe(
        'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
      ),
    }).describe(
      'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
    ),
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
      ),
    'relatedApp?': type({
      'app?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
        ),
      'code?': type('string').describe(
        'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
      ),
    }).describe(
      'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
    ),
    'sort?': type('string').describe(
      'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    ),
    'filterCond?': type('string').describe(
      'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    ),
    'displayFields?': type('string[]').describe(
      'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
    ),
  }).describe(
    'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
  ),
})

export type PreviewAppFormFieldsPostReferenceTableFieldFormSchema =
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema.infer

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'options?': type({ '[string]': PreviewAppFormFieldsPostOptionFormSchema }).describe(
    "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  'align?': type("'HORIZONTAL' | 'VERTICAL'").describe(
    'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostSingleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'expression?': type('string').describe(
    'The formula expression used in the field.\nRequired in the Calculated field.',
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of digits for the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of digits for the field.'),
  'hideExpression?': type('boolean').describe(
    'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
  ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostSingleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'options?': type({ '[string]': PreviewAppFormFieldsPostOptionFormSchema }).describe(
    "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostSingleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema =
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema.infer

export const PreviewAppFormFieldsPostStatusFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPostStatusFieldFormSchema =
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema.infer

export const PreviewAppFormFieldsPostTimeFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostTimeFieldFormSchema =
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema.infer

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    ),
  'entities?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    ),
  'defaultValue?': type(PreviewAppFormFieldsPostEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
  ),
})

export type PreviewAppFormFieldsPostUserSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPostTableFormSchema = scope({
  PreviewAppFormFieldsPostCalcFieldFormSchema: PreviewAppFormFieldsPostCalcFieldFormSchema,
  PreviewAppFormFieldsPostCategoryFieldFormSchema: PreviewAppFormFieldsPostCategoryFieldFormSchema,
  PreviewAppFormFieldsPostDateFieldFormSchema: PreviewAppFormFieldsPostDateFieldFormSchema,
  PreviewAppFormFieldsPostDatetimeFieldFormSchema: PreviewAppFormFieldsPostDatetimeFieldFormSchema,
  PreviewAppFormFieldsPostDecimalFieldFormSchema: PreviewAppFormFieldsPostDecimalFieldFormSchema,
  PreviewAppFormFieldsPostEditorFieldFormSchema: PreviewAppFormFieldsPostEditorFieldFormSchema,
  PreviewAppFormFieldsPostFileFieldFormSchema: PreviewAppFormFieldsPostFileFieldFormSchema,
  PreviewAppFormFieldsPostGroupFieldFormSchema: PreviewAppFormFieldsPostGroupFieldFormSchema,
  PreviewAppFormFieldsPostGroupSelectFieldFormSchema:
    PreviewAppFormFieldsPostGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPostLinkFieldFormSchema: PreviewAppFormFieldsPostLinkFieldFormSchema,
  PreviewAppFormFieldsPostLookupFieldFormSchema: PreviewAppFormFieldsPostLookupFieldFormSchema,
  PreviewAppFormFieldsPostModifiedAtFieldFormSchema:
    PreviewAppFormFieldsPostModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPostModifierFieldFormSchema: PreviewAppFormFieldsPostModifierFieldFormSchema,
  PreviewAppFormFieldsPostMultipleCheckFieldFormSchema:
    PreviewAppFormFieldsPostMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema:
    PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostMultipleSelectFieldFormSchema:
    PreviewAppFormFieldsPostMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema:
    PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPostRecordIdFieldFormSchema: PreviewAppFormFieldsPostRecordIdFieldFormSchema,
  PreviewAppFormFieldsPostReferenceTableFieldFormSchema:
    PreviewAppFormFieldsPostReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPostSingleCheckFieldFormSchema:
    PreviewAppFormFieldsPostSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPostSingleLineTextFieldFormSchema:
    PreviewAppFormFieldsPostSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPostSingleSelectFieldFormSchema:
    PreviewAppFormFieldsPostSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema:
    PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPostStatusFieldFormSchema: PreviewAppFormFieldsPostStatusFieldFormSchema,
  PreviewAppFormFieldsPostTimeFieldFormSchema: PreviewAppFormFieldsPostTimeFieldFormSchema,
  PreviewAppFormFieldsPostUserSelectFieldFormSchema:
    PreviewAppFormFieldsPostUserSelectFieldFormSchema,
  PreviewAppFormFieldsPostTableFormSchema: {
    'noLabel?': [
      'boolean',
      '@',
      "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    ],
    'code?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
      ),
    'label?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe('The field name.'),
    'fields?': [
      {
        '[string]': [
          [
            'PreviewAppFormFieldsPostCalcFieldFormSchema | PreviewAppFormFieldsPostCategoryFieldFormSchema | PreviewAppFormFieldsPostDateFieldFormSchema | PreviewAppFormFieldsPostDatetimeFieldFormSchema | PreviewAppFormFieldsPostDecimalFieldFormSchema | PreviewAppFormFieldsPostEditorFieldFormSchema | PreviewAppFormFieldsPostFileFieldFormSchema | PreviewAppFormFieldsPostGroupFieldFormSchema | PreviewAppFormFieldsPostGroupSelectFieldFormSchema | PreviewAppFormFieldsPostLinkFieldFormSchema | PreviewAppFormFieldsPostLookupFieldFormSchema | PreviewAppFormFieldsPostModifiedAtFieldFormSchema',
            '|',
            'PreviewAppFormFieldsPostModifierFieldFormSchema | PreviewAppFormFieldsPostMultipleCheckFieldFormSchema | PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema | PreviewAppFormFieldsPostMultipleSelectFieldFormSchema | PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema | PreviewAppFormFieldsPostRecordIdFieldFormSchema | PreviewAppFormFieldsPostReferenceTableFieldFormSchema | PreviewAppFormFieldsPostSingleCheckFieldFormSchema | PreviewAppFormFieldsPostSingleLineTextFieldFormSchema | PreviewAppFormFieldsPostSingleSelectFieldFormSchema | PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema | PreviewAppFormFieldsPostStatusFieldFormSchema',
          ],
          '|',
          'PreviewAppFormFieldsPostTableFormSchema | PreviewAppFormFieldsPostTimeFieldFormSchema | PreviewAppFormFieldsPostUserSelectFieldFormSchema',
        ],
      },
      '@',
      'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
    ],
    type: type
      .enumerated(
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
      )
      .describe(
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      ),
  },
}).export().PreviewAppFormFieldsPostTableFormSchema

export type PreviewAppFormFieldsPostTableFormSchema =
  typeof PreviewAppFormFieldsPostTableFormSchema.infer

export const PreviewAppFormFieldsPutCalcFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The Currency settings of the field.'),
  'expression?': type('string').describe('The formula expression used in the field.'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'format?': type(
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  ).describe(
    'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
  ),
  'unitPosition?': type("'BEFORE' | 'AFTER'").describe(
    'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of decimal places to display for the field.'),
  'hideExpression?': type('boolean').describe(
    'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
  ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutCalcFieldFormSchema =
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema.infer

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPutCategoryFieldFormSchema =
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema.infer

export const PreviewAppFormFieldsPutDateFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutDateFieldFormSchema =
  typeof PreviewAppFormFieldsPutDateFieldFormSchema.infer

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutDatetimeFieldFormSchema =
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema.infer

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'maxValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of characters for the field.'),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'unitPosition?': type("'BEFORE' | 'AFTER'").describe(
    'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
  'minValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of characters for the field.'),
  'unit?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The Currency settings of the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
  ),
  'displayScale?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of decimal places to display for the field.'),
  'digit?': type('boolean').describe(
    'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
  ),
})

export type PreviewAppFormFieldsPutDecimalFieldFormSchema =
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema.infer

export const PreviewAppFormFieldsPutEditorFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutEditorFieldFormSchema =
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema.infer

export const PreviewAppFormFieldsPutEntityFormSchema = type({
  code: type('string').describe(
    'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
  ),
  type: type("'USER' | 'ORGANIZATION' | 'GROUP' | 'FUNCTION'").describe(
    'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
  ),
})

export type PreviewAppFormFieldsPutEntityFormSchema =
  typeof PreviewAppFormFieldsPutEntityFormSchema.infer

export const PreviewAppFormFieldsPutFieldMappingFormSchema = type({
  'relatedField?': type('string').describe(
    'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
  ),
  'field?': type('string').describe(
    'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
  ),
})

export type PreviewAppFormFieldsPutFieldMappingFormSchema =
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema.infer

export const PreviewAppFormFieldsPutFileFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'thumbnailSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutFileFieldFormSchema =
  typeof PreviewAppFormFieldsPutFileFieldFormSchema.infer

export const PreviewAppFormFieldsPutGroupFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'openGroup?': type('boolean').describe(
    'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
  ),
})

export type PreviewAppFormFieldsPutGroupFieldFormSchema =
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema.infer

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'entities?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe('An array listing the preset users for the field.'),
  'defaultValue?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutGroupSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPutLinkFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'protocol?': type("'WEB' | 'CALL' | 'MAIL'").describe(
    'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of digits for the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of digits for the field.'),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutLinkFieldFormSchema =
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema.infer

export const PreviewAppFormFieldsPutLookupFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'lookup?': type({
    'lookupPickerFields?': type('string[]').describe(
      'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
    ),
    'relatedKeyField?': 'string',
    'relatedApp?': type({
      'app?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'code?': 'string',
    }),
    'fieldMappings?': type(PreviewAppFormFieldsPutFieldMappingFormSchema)
      .array()
      .describe('A list of data set for the **Field Mappings** setting.'),
    'sort?': type('string').describe(
      'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    ),
    'filterCond?': type('string').describe(
      'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    ),
  }).describe('An object containing the settings of the Lookup field.'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutLookupFieldFormSchema =
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema.infer

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPutModifiedAtFieldFormSchema =
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema.infer

export const PreviewAppFormFieldsPutModifierFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPutModifierFieldFormSchema =
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema.infer

export const PreviewAppFormFieldsPutOptionFormSchema = type({
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
    ),
}).describe(
  'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
)

export type PreviewAppFormFieldsPutOptionFormSchema =
  typeof PreviewAppFormFieldsPutOptionFormSchema.infer

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string[]').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'options?': type({ '[string]': PreviewAppFormFieldsPutOptionFormSchema }).describe(
    "An object including data of the field's options.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  'align?': type("'HORIZONTAL' | 'VERTICAL'").describe(
    'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutMultipleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string[]').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'options?': type({ '[string]': PreviewAppFormFieldsPutOptionFormSchema }).describe(
    "An object including data of the field's options.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutMultipleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'entities?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe('An array listing the preset users for the field.'),
  'defaultValue?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormFieldsPutRecordIdFieldFormSchema =
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema.infer

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'referenceTable?': type({
    'condition?': type({
      'relatedField?': type('string').describe(
        'The field code of the field selected for **Field in datasource app**.',
      ),
      'field?': type('string').describe(
        'The field code of the field selected for **Field in this app**.',
      ),
    }).describe('An object containing data of the **Fetch Criteria** setting.'),
    'size?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
      ),
    'relatedApp?': type({
      'app?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
        ),
      'code?': type('string').describe(
        'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
      ),
    }).describe(
      'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
    ),
    'sort?': type('string').describe(
      'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    ),
    'filterCond?': type('string').describe(
      'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    ),
    'displayFields?': type('string[]').describe(
      'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
    ),
  }).describe('An object containing the settings of the Related Records field.'),
})

export type PreviewAppFormFieldsPutReferenceTableFieldFormSchema =
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema.infer

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'options?': type({ '[string]': PreviewAppFormFieldsPutOptionFormSchema }).describe(
    "An object including data of the field's options.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  'align?': type("'HORIZONTAL' | 'VERTICAL'").describe(
    'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutSingleCheckFieldFormSchema =
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema.infer

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'expression?': type('string').describe('The formula expression used in the field.'),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'minLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The minimum number of digits for the field.'),
  'unique?': type('boolean').describe(
    'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'maxLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The maximum number of digits for the field.'),
  'hideExpression?': type('boolean').describe(
    'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
  ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutSingleLineTextFieldFormSchema =
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema.infer

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'options?': type({ '[string]': PreviewAppFormFieldsPutOptionFormSchema }).describe(
    "An object including data of the field's options.",
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutSingleSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema =
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema.infer

export const PreviewAppFormFieldsPutStatusFieldFormSchema = type({
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'enabled?': 'boolean',
})

export type PreviewAppFormFieldsPutStatusFieldFormSchema =
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema.infer

export const PreviewAppFormFieldsPutTimeFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'defaultValue?': type('string').describe(
    'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
  ),
  'defaultNowValue?': type('boolean').describe(
    'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
  ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutTimeFieldFormSchema =
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema.infer

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = type({
  'noLabel?': type('boolean').describe(
    "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
  ),
  'code?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    ),
  'entities?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe('An array listing the preset users for the field.'),
  'defaultValue?': type(PreviewAppFormFieldsPutEntityFormSchema)
    .array()
    .describe(
      'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    ),
  'label?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The field name.'),
  type: type
    .enumerated(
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
    )
    .describe(
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
  'required?': type('boolean').describe(
    'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
  ),
})

export type PreviewAppFormFieldsPutUserSelectFieldFormSchema =
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema.infer

export const PreviewAppFormFieldsPutTableFormSchema = scope({
  PreviewAppFormFieldsPutCalcFieldFormSchema: PreviewAppFormFieldsPutCalcFieldFormSchema,
  PreviewAppFormFieldsPutCategoryFieldFormSchema: PreviewAppFormFieldsPutCategoryFieldFormSchema,
  PreviewAppFormFieldsPutDateFieldFormSchema: PreviewAppFormFieldsPutDateFieldFormSchema,
  PreviewAppFormFieldsPutDatetimeFieldFormSchema: PreviewAppFormFieldsPutDatetimeFieldFormSchema,
  PreviewAppFormFieldsPutDecimalFieldFormSchema: PreviewAppFormFieldsPutDecimalFieldFormSchema,
  PreviewAppFormFieldsPutEditorFieldFormSchema: PreviewAppFormFieldsPutEditorFieldFormSchema,
  PreviewAppFormFieldsPutFileFieldFormSchema: PreviewAppFormFieldsPutFileFieldFormSchema,
  PreviewAppFormFieldsPutGroupFieldFormSchema: PreviewAppFormFieldsPutGroupFieldFormSchema,
  PreviewAppFormFieldsPutGroupSelectFieldFormSchema:
    PreviewAppFormFieldsPutGroupSelectFieldFormSchema,
  PreviewAppFormFieldsPutLinkFieldFormSchema: PreviewAppFormFieldsPutLinkFieldFormSchema,
  PreviewAppFormFieldsPutLookupFieldFormSchema: PreviewAppFormFieldsPutLookupFieldFormSchema,
  PreviewAppFormFieldsPutModifiedAtFieldFormSchema:
    PreviewAppFormFieldsPutModifiedAtFieldFormSchema,
  PreviewAppFormFieldsPutModifierFieldFormSchema: PreviewAppFormFieldsPutModifierFieldFormSchema,
  PreviewAppFormFieldsPutMultipleCheckFieldFormSchema:
    PreviewAppFormFieldsPutMultipleCheckFieldFormSchema,
  PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema:
    PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutMultipleSelectFieldFormSchema:
    PreviewAppFormFieldsPutMultipleSelectFieldFormSchema,
  PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema:
    PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema,
  PreviewAppFormFieldsPutRecordIdFieldFormSchema: PreviewAppFormFieldsPutRecordIdFieldFormSchema,
  PreviewAppFormFieldsPutReferenceTableFieldFormSchema:
    PreviewAppFormFieldsPutReferenceTableFieldFormSchema,
  PreviewAppFormFieldsPutSingleCheckFieldFormSchema:
    PreviewAppFormFieldsPutSingleCheckFieldFormSchema,
  PreviewAppFormFieldsPutSingleLineTextFieldFormSchema:
    PreviewAppFormFieldsPutSingleLineTextFieldFormSchema,
  PreviewAppFormFieldsPutSingleSelectFieldFormSchema:
    PreviewAppFormFieldsPutSingleSelectFieldFormSchema,
  PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema:
    PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema,
  PreviewAppFormFieldsPutStatusFieldFormSchema: PreviewAppFormFieldsPutStatusFieldFormSchema,
  PreviewAppFormFieldsPutTimeFieldFormSchema: PreviewAppFormFieldsPutTimeFieldFormSchema,
  PreviewAppFormFieldsPutUserSelectFieldFormSchema:
    PreviewAppFormFieldsPutUserSelectFieldFormSchema,
  PreviewAppFormFieldsPutTableFormSchema: {
    'noLabel?': [
      'boolean',
      '@',
      "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    ],
    'code?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
      ),
    'label?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe('The field name.'),
    'fields?': [
      {
        '[string]': [
          [
            'PreviewAppFormFieldsPutCalcFieldFormSchema | PreviewAppFormFieldsPutCategoryFieldFormSchema | PreviewAppFormFieldsPutDateFieldFormSchema | PreviewAppFormFieldsPutDatetimeFieldFormSchema | PreviewAppFormFieldsPutDecimalFieldFormSchema | PreviewAppFormFieldsPutEditorFieldFormSchema | PreviewAppFormFieldsPutFileFieldFormSchema | PreviewAppFormFieldsPutGroupFieldFormSchema | PreviewAppFormFieldsPutGroupSelectFieldFormSchema | PreviewAppFormFieldsPutLinkFieldFormSchema | PreviewAppFormFieldsPutLookupFieldFormSchema | PreviewAppFormFieldsPutModifiedAtFieldFormSchema',
            '|',
            'PreviewAppFormFieldsPutModifierFieldFormSchema | PreviewAppFormFieldsPutMultipleCheckFieldFormSchema | PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema | PreviewAppFormFieldsPutMultipleSelectFieldFormSchema | PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema | PreviewAppFormFieldsPutRecordIdFieldFormSchema | PreviewAppFormFieldsPutReferenceTableFieldFormSchema | PreviewAppFormFieldsPutSingleCheckFieldFormSchema | PreviewAppFormFieldsPutSingleLineTextFieldFormSchema | PreviewAppFormFieldsPutSingleSelectFieldFormSchema | PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema | PreviewAppFormFieldsPutStatusFieldFormSchema',
          ],
          '|',
          'PreviewAppFormFieldsPutTableFormSchema | PreviewAppFormFieldsPutTimeFieldFormSchema | PreviewAppFormFieldsPutUserSelectFieldFormSchema',
        ],
      },
      '@',
      'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
    ],
    type: type
      .enumerated(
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
      )
      .describe(
        "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
      ),
  },
}).export().PreviewAppFormFieldsPutTableFormSchema

export type PreviewAppFormFieldsPutTableFormSchema =
  typeof PreviewAppFormFieldsPutTableFormSchema.infer

export const PreviewAppFormLayoutGetCalcFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetCalcFieldSchema =
  typeof PreviewAppFormLayoutGetCalcFieldSchema.infer

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetCreatedAtFieldSchema =
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema.infer

export const PreviewAppFormLayoutGetCreatorFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetCreatorFieldSchema =
  typeof PreviewAppFormLayoutGetCreatorFieldSchema.infer

export const PreviewAppFormLayoutGetDateFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetDateFieldSchema =
  typeof PreviewAppFormLayoutGetDateFieldSchema.infer

export const PreviewAppFormLayoutGetDatetimeFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetDatetimeFieldSchema =
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema.infer

export const PreviewAppFormLayoutGetDecimalFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetDecimalFieldSchema =
  typeof PreviewAppFormLayoutGetDecimalFieldSchema.infer

export const PreviewAppFormLayoutGetEditorFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetEditorFieldSchema =
  typeof PreviewAppFormLayoutGetEditorFieldSchema.infer

export const PreviewAppFormLayoutGetFileFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetFileFieldSchema =
  typeof PreviewAppFormLayoutGetFileFieldSchema.infer

export const PreviewAppFormLayoutGetLabelFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  'label?': 'string',
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetLabelFieldSchema =
  typeof PreviewAppFormLayoutGetLabelFieldSchema.infer

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetSingleLineTextFieldSchema =
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema.infer

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetMultipleLineTextFieldSchema =
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema.infer

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetMultipleCheckFieldSchema =
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema.infer

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetSingleCheckFieldSchema =
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema.infer

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetSingleSelectFieldSchema =
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema.infer

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetMultipleSelectFieldSchema =
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema.infer

export const PreviewAppFormLayoutGetTimeFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetTimeFieldSchema =
  typeof PreviewAppFormLayoutGetTimeFieldSchema.infer

export const PreviewAppFormLayoutGetUserSelectFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetUserSelectFieldSchema =
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema.infer

export const PreviewAppFormLayoutGetLinkFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetLinkFieldSchema =
  typeof PreviewAppFormLayoutGetLinkFieldSchema.infer

export const PreviewAppFormLayoutGetLookupFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetLookupFieldSchema =
  typeof PreviewAppFormLayoutGetLookupFieldSchema.infer

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetReferenceTableFieldSchema =
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema.infer

export const PreviewAppFormLayoutGetSpacerFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'height?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetSpacerFieldSchema =
  typeof PreviewAppFormLayoutGetSpacerFieldSchema.infer

export const PreviewAppFormLayoutGetHrFieldSchema = type({
  'elementId?': type('string').narrow(
    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetHrFieldSchema = typeof PreviewAppFormLayoutGetHrFieldSchema.infer

export const PreviewAppFormLayoutGetRecordIdFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetRecordIdFieldSchema =
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema.infer

export const PreviewAppFormLayoutGetModifierFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetModifierFieldSchema =
  typeof PreviewAppFormLayoutGetModifierFieldSchema.infer

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
  type: type.enumerated(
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
  ),
})

export type PreviewAppFormLayoutGetModifiedAtFieldSchema =
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema.infer

export const PreviewAppFormLayoutGetRowSchema = type({
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewAppFormLayoutGetLabelFieldSchema).or(
                                                    PreviewAppFormLayoutGetSingleLineTextFieldSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
                                                ),
                                              ).or(PreviewAppFormLayoutGetEditorFieldSchema),
                                            ).or(PreviewAppFormLayoutGetDecimalFieldSchema),
                                          ).or(PreviewAppFormLayoutGetCalcFieldSchema),
                                        ).or(PreviewAppFormLayoutGetMultipleCheckFieldSchema),
                                      ).or(PreviewAppFormLayoutGetSingleCheckFieldSchema),
                                    ).or(PreviewAppFormLayoutGetSingleSelectFieldSchema),
                                  ).or(PreviewAppFormLayoutGetMultipleSelectFieldSchema),
                                ).or(PreviewAppFormLayoutGetFileFieldSchema),
                              ).or(PreviewAppFormLayoutGetDateFieldSchema),
                            ).or(PreviewAppFormLayoutGetDatetimeFieldSchema),
                          ).or(PreviewAppFormLayoutGetTimeFieldSchema),
                        ).or(PreviewAppFormLayoutGetUserSelectFieldSchema),
                      ).or(PreviewAppFormLayoutGetLinkFieldSchema),
                    ).or(PreviewAppFormLayoutGetLookupFieldSchema),
                  ).or(PreviewAppFormLayoutGetReferenceTableFieldSchema),
                ).or(PreviewAppFormLayoutGetSpacerFieldSchema),
              ).or(PreviewAppFormLayoutGetHrFieldSchema),
            ).or(PreviewAppFormLayoutGetRecordIdFieldSchema),
          ).or(PreviewAppFormLayoutGetCreatorFieldSchema),
        ).or(PreviewAppFormLayoutGetCreatedAtFieldSchema),
      ).or(PreviewAppFormLayoutGetModifierFieldSchema),
    ).or(PreviewAppFormLayoutGetModifiedAtFieldSchema),
  ).array(),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type PreviewAppFormLayoutGetRowSchema = typeof PreviewAppFormLayoutGetRowSchema.infer

export const PreviewAppFormLayoutGetGroupRowSchema = type({
  'layout?': type(PreviewAppFormLayoutGetRowSchema).array(),
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type PreviewAppFormLayoutGetGroupRowSchema =
  typeof PreviewAppFormLayoutGetGroupRowSchema.infer

export const PreviewAppFormLayoutGetSubtableRowSchema = type({
  code: type('string').narrow(
    (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
  ),
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewAppFormLayoutGetLabelFieldSchema).or(
                                                    PreviewAppFormLayoutGetSingleLineTextFieldSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormLayoutGetMultipleLineTextFieldSchema,
                                                ),
                                              ).or(PreviewAppFormLayoutGetEditorFieldSchema),
                                            ).or(PreviewAppFormLayoutGetDecimalFieldSchema),
                                          ).or(PreviewAppFormLayoutGetCalcFieldSchema),
                                        ).or(PreviewAppFormLayoutGetMultipleCheckFieldSchema),
                                      ).or(PreviewAppFormLayoutGetSingleCheckFieldSchema),
                                    ).or(PreviewAppFormLayoutGetSingleSelectFieldSchema),
                                  ).or(PreviewAppFormLayoutGetMultipleSelectFieldSchema),
                                ).or(PreviewAppFormLayoutGetFileFieldSchema),
                              ).or(PreviewAppFormLayoutGetDateFieldSchema),
                            ).or(PreviewAppFormLayoutGetDatetimeFieldSchema),
                          ).or(PreviewAppFormLayoutGetTimeFieldSchema),
                        ).or(PreviewAppFormLayoutGetUserSelectFieldSchema),
                      ).or(PreviewAppFormLayoutGetLinkFieldSchema),
                    ).or(PreviewAppFormLayoutGetLookupFieldSchema),
                  ).or(PreviewAppFormLayoutGetReferenceTableFieldSchema),
                ).or(PreviewAppFormLayoutGetSpacerFieldSchema),
              ).or(PreviewAppFormLayoutGetHrFieldSchema),
            ).or(PreviewAppFormLayoutGetRecordIdFieldSchema),
          ).or(PreviewAppFormLayoutGetCreatorFieldSchema),
        ).or(PreviewAppFormLayoutGetCreatedAtFieldSchema),
      ).or(PreviewAppFormLayoutGetModifierFieldSchema),
    ).or(PreviewAppFormLayoutGetModifiedAtFieldSchema),
  ).array(),
  type: "'ROW' | 'SUBTABLE' | 'GROUP'",
})

export type PreviewAppFormLayoutGetSubtableRowSchema =
  typeof PreviewAppFormLayoutGetSubtableRowSchema.infer

export const PreviewAppFormLayoutPutCalcFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutCalcFieldSchema =
  typeof PreviewAppFormLayoutPutCalcFieldSchema.infer

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutCreatedAtFieldSchema =
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema.infer

export const PreviewAppFormLayoutPutCreatorFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutCreatorFieldSchema =
  typeof PreviewAppFormLayoutPutCreatorFieldSchema.infer

export const PreviewAppFormLayoutPutDateFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutDateFieldSchema =
  typeof PreviewAppFormLayoutPutDateFieldSchema.infer

export const PreviewAppFormLayoutPutDatetimeFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutDatetimeFieldSchema =
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema.infer

export const PreviewAppFormLayoutPutDecimalFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutDecimalFieldSchema =
  typeof PreviewAppFormLayoutPutDecimalFieldSchema.infer

export const PreviewAppFormLayoutPutEditorFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutEditorFieldSchema =
  typeof PreviewAppFormLayoutPutEditorFieldSchema.infer

export const PreviewAppFormLayoutPutFileFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutFileFieldSchema =
  typeof PreviewAppFormLayoutPutFileFieldSchema.infer

export const PreviewAppFormLayoutPutLabelFieldSchema = type({
  'elementId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  'label?': type('string').describe(
    'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutLabelFieldSchema =
  typeof PreviewAppFormLayoutPutLabelFieldSchema.infer

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutSingleLineTextFieldSchema =
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema.infer

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'innerHeight?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
      ),
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutMultipleLineTextFieldSchema =
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema.infer

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutMultipleCheckFieldSchema =
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema.infer

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutSingleCheckFieldSchema =
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema.infer

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutSingleSelectFieldSchema =
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema.infer

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutMultipleSelectFieldSchema =
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema.infer

export const PreviewAppFormLayoutPutTimeFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutTimeFieldSchema =
  typeof PreviewAppFormLayoutPutTimeFieldSchema.infer

export const PreviewAppFormLayoutPutUserSelectFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutUserSelectFieldSchema =
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema.infer

export const PreviewAppFormLayoutPutLinkFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutLinkFieldSchema =
  typeof PreviewAppFormLayoutPutLinkFieldSchema.infer

export const PreviewAppFormLayoutPutLookupFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutLookupFieldSchema =
  typeof PreviewAppFormLayoutPutLookupFieldSchema.infer

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutReferenceTableFieldSchema =
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema.infer

export const PreviewAppFormLayoutPutSpacerFieldSchema = type({
  'elementId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
    'height?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutSpacerFieldSchema =
  typeof PreviewAppFormLayoutPutSpacerFieldSchema.infer

export const PreviewAppFormLayoutPutHrFieldSchema = type({
  'elementId?': type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutHrFieldSchema = typeof PreviewAppFormLayoutPutHrFieldSchema.infer

export const PreviewAppFormLayoutPutRecordIdFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutRecordIdFieldSchema =
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema.infer

export const PreviewAppFormLayoutPutModifierFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutModifierFieldSchema =
  typeof PreviewAppFormLayoutPutModifierFieldSchema.infer

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
    ),
  'size?': type({
    'width?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
      ),
  }).describe(
    "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
  ),
  type: type
    .enumerated(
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
    )
    .describe(
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
    ),
})

export type PreviewAppFormLayoutPutModifiedAtFieldSchema =
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema.infer

export const PreviewAppFormLayoutPutRowSchema = type({
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewAppFormLayoutPutLabelFieldSchema).or(
                                                    PreviewAppFormLayoutPutSingleLineTextFieldSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
                                                ),
                                              ).or(PreviewAppFormLayoutPutEditorFieldSchema),
                                            ).or(PreviewAppFormLayoutPutDecimalFieldSchema),
                                          ).or(PreviewAppFormLayoutPutCalcFieldSchema),
                                        ).or(PreviewAppFormLayoutPutMultipleCheckFieldSchema),
                                      ).or(PreviewAppFormLayoutPutSingleCheckFieldSchema),
                                    ).or(PreviewAppFormLayoutPutSingleSelectFieldSchema),
                                  ).or(PreviewAppFormLayoutPutMultipleSelectFieldSchema),
                                ).or(PreviewAppFormLayoutPutFileFieldSchema),
                              ).or(PreviewAppFormLayoutPutDateFieldSchema),
                            ).or(PreviewAppFormLayoutPutDatetimeFieldSchema),
                          ).or(PreviewAppFormLayoutPutTimeFieldSchema),
                        ).or(PreviewAppFormLayoutPutUserSelectFieldSchema),
                      ).or(PreviewAppFormLayoutPutLinkFieldSchema),
                    ).or(PreviewAppFormLayoutPutLookupFieldSchema),
                  ).or(PreviewAppFormLayoutPutReferenceTableFieldSchema),
                ).or(PreviewAppFormLayoutPutSpacerFieldSchema),
              ).or(PreviewAppFormLayoutPutHrFieldSchema),
            ).or(PreviewAppFormLayoutPutRecordIdFieldSchema),
          ).or(PreviewAppFormLayoutPutCreatorFieldSchema),
        ).or(PreviewAppFormLayoutPutCreatedAtFieldSchema),
      ).or(PreviewAppFormLayoutPutModifierFieldSchema),
    ).or(PreviewAppFormLayoutPutModifiedAtFieldSchema),
  )
    .array()
    .describe('The list of fields in the row.'),
  type: type("'ROW' | 'SUBTABLE' | 'GROUP'").describe(
    'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  ),
})

export type PreviewAppFormLayoutPutRowSchema = typeof PreviewAppFormLayoutPutRowSchema.infer

export const PreviewAppFormLayoutPutGroupRowSchema = type({
  'layout?': type(PreviewAppFormLayoutPutRowSchema)
    .array()
    .describe(
      'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
    ),
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    ),
  type: type("'ROW' | 'SUBTABLE' | 'GROUP'").describe(
    'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  ),
})

export type PreviewAppFormLayoutPutGroupRowSchema =
  typeof PreviewAppFormLayoutPutGroupRowSchema.infer

export const PreviewAppFormLayoutPutSubtableRowSchema = type({
  code: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
    ),
  fields: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(PreviewAppFormLayoutPutLabelFieldSchema).or(
                                                    PreviewAppFormLayoutPutSingleLineTextFieldSchema,
                                                  ),
                                                ).or(
                                                  PreviewAppFormLayoutPutMultipleLineTextFieldSchema,
                                                ),
                                              ).or(PreviewAppFormLayoutPutEditorFieldSchema),
                                            ).or(PreviewAppFormLayoutPutDecimalFieldSchema),
                                          ).or(PreviewAppFormLayoutPutCalcFieldSchema),
                                        ).or(PreviewAppFormLayoutPutMultipleCheckFieldSchema),
                                      ).or(PreviewAppFormLayoutPutSingleCheckFieldSchema),
                                    ).or(PreviewAppFormLayoutPutSingleSelectFieldSchema),
                                  ).or(PreviewAppFormLayoutPutMultipleSelectFieldSchema),
                                ).or(PreviewAppFormLayoutPutFileFieldSchema),
                              ).or(PreviewAppFormLayoutPutDateFieldSchema),
                            ).or(PreviewAppFormLayoutPutDatetimeFieldSchema),
                          ).or(PreviewAppFormLayoutPutTimeFieldSchema),
                        ).or(PreviewAppFormLayoutPutUserSelectFieldSchema),
                      ).or(PreviewAppFormLayoutPutLinkFieldSchema),
                    ).or(PreviewAppFormLayoutPutLookupFieldSchema),
                  ).or(PreviewAppFormLayoutPutReferenceTableFieldSchema),
                ).or(PreviewAppFormLayoutPutSpacerFieldSchema),
              ).or(PreviewAppFormLayoutPutHrFieldSchema),
            ).or(PreviewAppFormLayoutPutRecordIdFieldSchema),
          ).or(PreviewAppFormLayoutPutCreatorFieldSchema),
        ).or(PreviewAppFormLayoutPutCreatedAtFieldSchema),
      ).or(PreviewAppFormLayoutPutModifierFieldSchema),
    ).or(PreviewAppFormLayoutPutModifiedAtFieldSchema),
  )
    .array()
    .describe('The list of fields in the row.'),
  type: type("'ROW' | 'SUBTABLE' | 'GROUP'").describe(
    'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  ),
})

export type PreviewAppFormLayoutPutSubtableRowSchema =
  typeof PreviewAppFormLayoutPutSubtableRowSchema.infer

export const PreviewAppNotificationsGeneralGetNotificationSchema = type({
  'recordEdited?': 'boolean',
  'recordAdded?': 'boolean',
  'statusChanged?': 'boolean',
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
  'fileImported?': 'boolean',
  'commentAdded?': 'boolean',
})

export type PreviewAppNotificationsGeneralGetNotificationSchema =
  typeof PreviewAppNotificationsGeneralGetNotificationSchema.infer

export const PreviewAppNotificationsGeneralPutNotificationSchema = type({
  'recordEdited?': type('boolean').describe(
    'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
  ),
  'recordAdded?': type('boolean').describe(
    'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
  ),
  'statusChanged?': type('boolean').describe(
    'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
  ),
  entity: type({
    code: type('string').describe(
      'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
    ),
  }).describe(
    'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
  ),
  'fileImported?': type('boolean').describe(
    'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
  ),
  'commentAdded?': type('boolean').describe(
    'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
  ),
})

export type PreviewAppNotificationsGeneralPutNotificationSchema =
  typeof PreviewAppNotificationsGeneralPutNotificationSchema.infer

export const PreviewAppNotificationsPerRecordGetTargetSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type PreviewAppNotificationsPerRecordGetTargetSchema =
  typeof PreviewAppNotificationsPerRecordGetTargetSchema.infer

export const PreviewAppNotificationsPerRecordGetNotificationSchema = type({
  'filterCond?': 'string',
  'title?': 'string',
  'targets?': type(PreviewAppNotificationsPerRecordGetTargetSchema).array(),
})

export type PreviewAppNotificationsPerRecordGetNotificationSchema =
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema.infer

export const PreviewAppNotificationsPerRecordPutTargetSchema = type({
  'includeSubs?': type('boolean').describe(
    'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
  ),
  entity: type({
    code: type('string').describe(
      'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
    ),
  }).describe(
    'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
  ),
})

export type PreviewAppNotificationsPerRecordPutTargetSchema =
  typeof PreviewAppNotificationsPerRecordPutTargetSchema.infer

export const PreviewAppNotificationsPerRecordPutNotificationSchema = type({
  filterCond: type('string').describe(
    "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
    ),
  targets: type(PreviewAppNotificationsPerRecordPutTargetSchema)
    .array()
    .describe(
      'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
    ),
})

export type PreviewAppNotificationsPerRecordPutNotificationSchema =
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema.infer

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = type({
  'hoursLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'code?': 'string',
  'daysLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppNotificationsReminderGetTimingRelativeSchema =
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema.infer

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = type({
  'code?': 'string',
  'time?': 'string',
  'daysLater?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppNotificationsReminderGetTimingAbsoluteSchema =
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema.infer

export const PreviewAppNotificationsReminderGetTargetSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type PreviewAppNotificationsReminderGetTargetSchema =
  typeof PreviewAppNotificationsReminderGetTargetSchema.infer

export const PreviewAppNotificationsReminderGetNotificationSchema = type({
  'timing?': type(PreviewAppNotificationsReminderGetTimingRelativeSchema).or(
    PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
  ),
  'filterCond?': 'string',
  'title?': 'string',
  'targets?': type(PreviewAppNotificationsReminderGetTargetSchema).array(),
})

export type PreviewAppNotificationsReminderGetNotificationSchema =
  typeof PreviewAppNotificationsReminderGetNotificationSchema.infer

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = type({
  hoursLater: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    ),
  code: type('string').describe(
    "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  ),
  daysLater: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    ),
})

export type PreviewAppNotificationsReminderPutTimingRelativeSchema =
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema.infer

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = type({
  code: type('string').describe(
    "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  ),
  time: type('string').describe(
    'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
  ),
  daysLater: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    ),
})

export type PreviewAppNotificationsReminderPutTimingAbsoluteSchema =
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema.infer

export const PreviewAppNotificationsReminderPutTargetSchema = type({
  'includeSubs?': type('boolean').describe(
    'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
  ),
  entity: type({
    code: type('string').describe(
      'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
    ),
  }).describe(
    'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
  ),
})

export type PreviewAppNotificationsReminderPutTargetSchema =
  typeof PreviewAppNotificationsReminderPutTargetSchema.infer

export const PreviewAppNotificationsReminderPutNotificationSchema = type({
  timing: type(PreviewAppNotificationsReminderPutTimingRelativeSchema)
    .or(PreviewAppNotificationsReminderPutTimingAbsoluteSchema)
    .describe(
      "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
    ),
  'filterCond?': type('string').describe(
    'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
  ),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe(
      'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
    ),
  targets: type(PreviewAppNotificationsReminderPutTargetSchema)
    .array()
    .describe(
      'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
    ),
})

export type PreviewAppNotificationsReminderPutNotificationSchema =
  typeof PreviewAppNotificationsReminderPutNotificationSchema.infer

export const PreviewAppPluginsGetPluginFormSchema = type({
  'name?': 'string',
  'id?': 'string',
  'enabled?': 'boolean',
})

export type PreviewAppPluginsGetPluginFormSchema = typeof PreviewAppPluginsGetPluginFormSchema.infer

export const PreviewAppReportsGetFieldAggregationSchema = type({
  'code?': 'string',
  'type?': "'SUM' | 'AVERAGE' | 'MAX' | 'MIN'",
})

export type PreviewAppReportsGetFieldAggregationSchema =
  typeof PreviewAppReportsGetFieldAggregationSchema.infer

export const PreviewAppReportsGetGroupSchema = type({ 'code?': 'string' })

export type PreviewAppReportsGetGroupSchema = typeof PreviewAppReportsGetGroupSchema.infer

export const PreviewAppReportsGetGroupDateSchema = type({
  'code?': 'string',
  'per?': "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY'",
})

export type PreviewAppReportsGetGroupDateSchema = typeof PreviewAppReportsGetGroupDateSchema.infer

export const PreviewAppReportsGetGroupDateTimeSchema = type({
  'code?': 'string',
  'per?': "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE'",
})

export type PreviewAppReportsGetGroupDateTimeSchema =
  typeof PreviewAppReportsGetGroupDateTimeSchema.infer

export const PreviewAppReportsGetGroupTimeSchema = type({
  'code?': 'string',
  'per?': "'HOUR' | 'MINUTE'",
})

export type PreviewAppReportsGetGroupTimeSchema = typeof PreviewAppReportsGetGroupTimeSchema.infer

export const PreviewAppReportsGetPeriodDaySchema = type({ 'time?': 'string', 'every?': "'DAY'" })

export type PreviewAppReportsGetPeriodDaySchema = typeof PreviewAppReportsGetPeriodDaySchema.infer

export const PreviewAppReportsGetPeriodHourSchema = type({
  'every?': "'HOUR'",
  'minute?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppReportsGetPeriodHourSchema = typeof PreviewAppReportsGetPeriodHourSchema.infer

export const PreviewAppReportsGetPeriodMonthSchema = type({
  'dayOfMonth?': 'string',
  'time?': 'string',
  'every?': "'MONTH'",
})

export type PreviewAppReportsGetPeriodMonthSchema =
  typeof PreviewAppReportsGetPeriodMonthSchema.infer

export const PreviewAppReportsGetPeriodQuarterSchema = type({
  'dayOfMonth?': 'string',
  'pattern?': "'JAN_APR_JUL_OCT' | 'FEB_MAY_AUG_NOV' | 'MAR_JUN_SEP_DEC'",
  'time?': 'string',
  'every?': "'QUARTER'",
})

export type PreviewAppReportsGetPeriodQuarterSchema =
  typeof PreviewAppReportsGetPeriodQuarterSchema.infer

export const PreviewAppReportsGetPeriodWeekSchema = type({
  'dayOfWeek?':
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  'time?': 'string',
  'every?': "'WEEK'",
})

export type PreviewAppReportsGetPeriodWeekSchema = typeof PreviewAppReportsGetPeriodWeekSchema.infer

export const PreviewAppReportsGetPeriodYearSchema = type({
  'month?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dayOfMonth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': 'string',
  'every?': "'YEAR'",
})

export type PreviewAppReportsGetPeriodYearSchema = typeof PreviewAppReportsGetPeriodYearSchema.infer

export const PreviewAppReportsGetRecordAggregationSchema = type({ 'type?': "'COUNT'" })

export type PreviewAppReportsGetRecordAggregationSchema =
  typeof PreviewAppReportsGetRecordAggregationSchema.infer

export const PreviewAppReportsGetSortSchema = type({
  'by?': "'TOTAL' | 'GROUP1' | 'GROUP2' | 'GROUP3'",
  'order?': "'ASC' | 'DESC'",
})

export type PreviewAppReportsGetSortSchema = typeof PreviewAppReportsGetSortSchema.infer

export const PreviewAppReportsGetReportSchema = type({
  'periodicReport?': type(
    type({
      'period?': type(
        type(
          type(
            type(
              type(PreviewAppReportsGetPeriodYearSchema).or(
                PreviewAppReportsGetPeriodQuarterSchema,
              ),
            ).or(PreviewAppReportsGetPeriodMonthSchema),
          ).or(PreviewAppReportsGetPeriodWeekSchema),
        ).or(PreviewAppReportsGetPeriodDaySchema),
      ).or(PreviewAppReportsGetPeriodHourSchema),
      'active?': 'boolean',
    }),
  ).or('null'),
  'chartType?':
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groups?': type(
    type(
      type(type(PreviewAppReportsGetGroupSchema).or(PreviewAppReportsGetGroupDateTimeSchema)).or(
        PreviewAppReportsGetGroupDateSchema,
      ),
    ).or(PreviewAppReportsGetGroupTimeSchema),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'filterCond?': 'string',
  'aggregations?': type(
    type(PreviewAppReportsGetRecordAggregationSchema).or(
      PreviewAppReportsGetFieldAggregationSchema,
    ),
  ).array(),
  'sorts?': type(PreviewAppReportsGetSortSchema).array(),
})

export type PreviewAppReportsGetReportSchema = typeof PreviewAppReportsGetReportSchema.infer

export const PreviewAppReportsGetReportWithChartModeSchema = type({
  'periodicReport?': type(
    type({
      'period?': type(
        type(
          type(
            type(
              type(PreviewAppReportsGetPeriodYearSchema).or(
                PreviewAppReportsGetPeriodQuarterSchema,
              ),
            ).or(PreviewAppReportsGetPeriodMonthSchema),
          ).or(PreviewAppReportsGetPeriodWeekSchema),
        ).or(PreviewAppReportsGetPeriodDaySchema),
      ).or(PreviewAppReportsGetPeriodHourSchema),
      'active?': 'boolean',
    }),
  ).or('null'),
  'chartType?':
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'groups?': type(
    type(
      type(type(PreviewAppReportsGetGroupSchema).or(PreviewAppReportsGetGroupDateTimeSchema)).or(
        PreviewAppReportsGetGroupDateSchema,
      ),
    ).or(PreviewAppReportsGetGroupTimeSchema),
  ).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'chartMode?': "'NORMAL' | 'STACKED' | 'PERCENTAGE'",
  'filterCond?': 'string',
  'aggregations?': type(
    type(PreviewAppReportsGetRecordAggregationSchema).or(
      PreviewAppReportsGetFieldAggregationSchema,
    ),
  ).array(),
  'sorts?': type(PreviewAppReportsGetSortSchema).array(),
})

export type PreviewAppReportsGetReportWithChartModeSchema =
  typeof PreviewAppReportsGetReportWithChartModeSchema.infer

export const PreviewAppReportsPutFieldAggregationSchema = type({
  code: type('string').describe(
    'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
  ),
  type: type("'SUM' | 'AVERAGE' | 'MAX' | 'MIN'").describe(
    'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
  ),
})

export type PreviewAppReportsPutFieldAggregationSchema =
  typeof PreviewAppReportsPutFieldAggregationSchema.infer

export const PreviewAppReportsPutGroupSchema = type({
  code: type('string').describe(
    'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
  ),
  'per?': type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE'").describe(
    'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
  ),
})

export type PreviewAppReportsPutGroupSchema = typeof PreviewAppReportsPutGroupSchema.infer

export const PreviewAppReportsPutPeriodDaySchema = type({
  time: type('string').describe(
    'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  ),
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
})

export type PreviewAppReportsPutPeriodDaySchema = typeof PreviewAppReportsPutPeriodDaySchema.infer

export const PreviewAppReportsPutPeriodHourSchema = type({
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
  minute: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    ),
})

export type PreviewAppReportsPutPeriodHourSchema = typeof PreviewAppReportsPutPeriodHourSchema.infer

export const PreviewAppReportsPutPeriodYearSchema = type({
  month: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    ),
  dayOfMonth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    ),
  time: type('string').describe(
    'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  ),
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
})

export type PreviewAppReportsPutPeriodYearSchema = typeof PreviewAppReportsPutPeriodYearSchema.infer

export const PreviewAppReportsPutPeriodQuarterSchema = type({
  dayOfMonth: type('string').describe(
    'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  ),
  pattern: type("'JAN_APR_JUL_OCT' | 'FEB_MAY_AUG_NOV' | 'MAR_JUN_SEP_DEC'").describe(
    'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
  ),
  time: type('string').describe(
    'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  ),
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
})

export type PreviewAppReportsPutPeriodQuarterSchema =
  typeof PreviewAppReportsPutPeriodQuarterSchema.infer

export const PreviewAppReportsPutPeriodMonthSchema = type({
  dayOfMonth: type('string').describe(
    'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  ),
  time: type('string').describe(
    'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  ),
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
})

export type PreviewAppReportsPutPeriodMonthSchema =
  typeof PreviewAppReportsPutPeriodMonthSchema.infer

export const PreviewAppReportsPutPeriodWeekSchema = type({
  dayOfWeek: type(
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  ).describe(
    'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
  ),
  time: type('string').describe(
    'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  ),
  every: type("'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR'").describe(
    'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  ),
})

export type PreviewAppReportsPutPeriodWeekSchema = typeof PreviewAppReportsPutPeriodWeekSchema.infer

export const PreviewAppReportsPutPeriodicReportSchema = type({
  'period?': type(
    type(
      type(
        type(
          type(PreviewAppReportsPutPeriodYearSchema).or(PreviewAppReportsPutPeriodQuarterSchema),
        ).or(PreviewAppReportsPutPeriodMonthSchema),
      ).or(PreviewAppReportsPutPeriodWeekSchema),
    ).or(PreviewAppReportsPutPeriodDaySchema),
  )
    .or(PreviewAppReportsPutPeriodHourSchema)
    .describe(
      'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
    ),
  'active?': type('boolean').describe(
    'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
  ),
}).describe(
  'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
)

export type PreviewAppReportsPutPeriodicReportSchema =
  typeof PreviewAppReportsPutPeriodicReportSchema.infer

export const PreviewAppReportsPutRecordAggregationSchema = type({
  type: type("'COUNT'").describe(
    'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
  ),
})

export type PreviewAppReportsPutRecordAggregationSchema =
  typeof PreviewAppReportsPutRecordAggregationSchema.infer

export const PreviewAppReportsPutSortSchema = type({
  by: type("'TOTAL' | 'GROUP1' | 'GROUP2' | 'GROUP3'").describe(
    'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
  ),
  order: type("'ASC' | 'DESC'").describe(
    'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
  ),
})

export type PreviewAppReportsPutSortSchema = typeof PreviewAppReportsPutSortSchema.infer

export const PreviewAppReportsPutReportSchema = type({
  'periodicReport?': PreviewAppReportsPutPeriodicReportSchema,
  chartType: type(
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  ).describe(
    'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    ),
  'groups?': type(PreviewAppReportsPutGroupSchema)
    .array()
    .describe(
      'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    ),
  'filterCond?': type('string').describe(
    'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
  ),
  'aggregations?': type(
    type(PreviewAppReportsPutRecordAggregationSchema).or(
      PreviewAppReportsPutFieldAggregationSchema,
    ),
  )
    .array()
    .describe(
      'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    ),
  'sorts?': type(PreviewAppReportsPutSortSchema)
    .array()
    .describe(
      'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    ),
})

export type PreviewAppReportsPutReportSchema = typeof PreviewAppReportsPutReportSchema.infer

export const PreviewAppReportsPutReportResultSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppReportsPutReportResultSchema =
  typeof PreviewAppReportsPutReportResultSchema.infer

export const PreviewAppReportsPutReportWithChartModeSchema = type({
  'periodicReport?': PreviewAppReportsPutPeriodicReportSchema,
  chartType: type(
    "'PIE' | 'LINE' | 'SPLINE' | 'TABLE' | 'PIVOT_TABLE' | 'BAR' | 'COLUMN' | 'AREA' | 'SPLINE_AREA'",
  ).describe(
    'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
  ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    ),
  'groups?': type(PreviewAppReportsPutGroupSchema)
    .array()
    .describe(
      'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    ),
  chartMode: type("'NORMAL' | 'STACKED' | 'PERCENTAGE'").describe(
    'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
  ),
  'filterCond?': type('string').describe(
    'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
  ),
  'aggregations?': type(
    type(PreviewAppReportsPutRecordAggregationSchema).or(
      PreviewAppReportsPutFieldAggregationSchema,
    ),
  )
    .array()
    .describe(
      'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    ),
  'sorts?': type(PreviewAppReportsPutSortSchema)
    .array()
    .describe(
      'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    ),
})

export type PreviewAppReportsPutReportWithChartModeSchema =
  typeof PreviewAppReportsPutReportWithChartModeSchema.infer

export const PreviewAppSettingsGetIconFileFormSchema = type({
  file: type({ 'size?': 'string', 'name?': 'string', fileKey: 'string', 'contentType?': 'string' }),
  type: "'FILE' | 'PRESET'",
})

export type PreviewAppSettingsGetIconFileFormSchema =
  typeof PreviewAppSettingsGetIconFileFormSchema.infer

export const PreviewAppSettingsGetIconPresetFormSchema = type({
  type: "'FILE' | 'PRESET'",
  key: type.enumerated(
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
  ),
})

export type PreviewAppSettingsGetIconPresetFormSchema =
  typeof PreviewAppSettingsGetIconPresetFormSchema.infer

export const PreviewAppSettingsGetNumberPrecisionSchema = type({
  'roundingMode?': "'HALF_EVEN' | 'UP' | 'DOWN'",
  'decimalPlaces?': 'string',
  'digits?': 'string',
})

export type PreviewAppSettingsGetNumberPrecisionSchema =
  typeof PreviewAppSettingsGetNumberPrecisionSchema.infer

export const PreviewAppSettingsGetTitleFieldSchema = type({
  'code?': 'string',
  selectionMode: "'AUTO' | 'MANUAL'",
})

export type PreviewAppSettingsGetTitleFieldSchema =
  typeof PreviewAppSettingsGetTitleFieldSchema.infer

export const PreviewAppSettingsPutIconFileFormSchema = type({
  file: type({
    'size?': 'string',
    'name?': 'string',
    fileKey: type('string').describe(
      'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    ),
    'contentType?': 'string',
  }).describe(
    'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
  ),
  type: type("'FILE' | 'PRESET'").describe(
    'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
  ),
})

export type PreviewAppSettingsPutIconFileFormSchema =
  typeof PreviewAppSettingsPutIconFileFormSchema.infer

export const PreviewAppSettingsPutIconPresetFormSchema = type({
  type: type("'FILE' | 'PRESET'").describe(
    'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
  ),
  key: type
    .enumerated(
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
    )
    .describe(
      'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
    ),
})

export type PreviewAppSettingsPutIconPresetFormSchema =
  typeof PreviewAppSettingsPutIconPresetFormSchema.infer

export const PreviewAppSettingsPutNumberPrecisionSchema = type({
  'roundingMode?': type("'HALF_EVEN' | 'UP' | 'DOWN'").describe(
    'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
  ),
  'decimalPlaces?': type('number').describe(
    'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
  ),
  'digits?': type('number').describe(
    'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
  ),
})

export type PreviewAppSettingsPutNumberPrecisionSchema =
  typeof PreviewAppSettingsPutNumberPrecisionSchema.infer

export const PreviewAppSettingsPutTitleFieldSchema = type({
  'code?': type('string').describe(
    'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
  ),
  selectionMode: type("'AUTO' | 'MANUAL'").describe(
    'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
  ),
})

export type PreviewAppSettingsPutTitleFieldSchema =
  typeof PreviewAppSettingsPutTitleFieldSchema.infer

export const PreviewAppStatusGetExecutableUserEntityFormSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type PreviewAppStatusGetExecutableUserEntityFormSchema =
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema.infer

export const PreviewAppStatusGetActionFormSchema = type({
  'name?': 'string',
  'executableUser?': type({
    'entities?': type(PreviewAppStatusGetExecutableUserEntityFormSchema).array(),
  }),
  'from?': 'string',
  'to?': 'string',
  'filterCond?': 'string',
  'type?': 'string',
})

export type PreviewAppStatusGetActionFormSchema = typeof PreviewAppStatusGetActionFormSchema.infer

export const PreviewAppStatusGetAssigneeEntityFormSchema = type({
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string | null',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY' | 'CREATOR' | 'CUSTOM_FIELD'",
  }),
})

export type PreviewAppStatusGetAssigneeEntityFormSchema =
  typeof PreviewAppStatusGetAssigneeEntityFormSchema.infer

export const PreviewAppStatusGetStateFormSchema = type({
  'instructions?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'assignee?': type({
    'entities?': type(PreviewAppStatusGetAssigneeEntityFormSchema).array(),
    'type?': "'ONE' | 'ALL' | 'ANY'",
  }),
})

export type PreviewAppStatusGetStateFormSchema = typeof PreviewAppStatusGetStateFormSchema.infer

export const PreviewAppStatusPutExecutableUserEntityFormSchema = type({
  'includeSubs?': 'boolean',
  entity: type({ 'code?': 'string', type: "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'" }),
})

export type PreviewAppStatusPutExecutableUserEntityFormSchema =
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema.infer

export const PreviewAppStatusPutActionFormSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
    ),
  'executableUser?': type({
    entities: type(PreviewAppStatusPutExecutableUserEntityFormSchema).array(),
  }),
  from: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    ),
  to: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
    ),
  'filterCond?': type('string').describe(
    'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
  ),
  'type?': "'PRIMARY' | 'SECONDARY'",
})

export type PreviewAppStatusPutActionFormSchema = typeof PreviewAppStatusPutActionFormSchema.infer

export const PreviewAppStatusPutAssigneeEntityFormSchema = type({
  'includeSubs?': type('boolean').describe(
    'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
    ),
    type: type(
      "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY' | 'CREATOR' | 'CUSTOM_FIELD'",
    ).describe(
      'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
    ),
  }).describe(
    'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
  ),
})

export type PreviewAppStatusPutAssigneeEntityFormSchema =
  typeof PreviewAppStatusPutAssigneeEntityFormSchema.infer

export const PreviewAppStatusPutStateFormSchema = type({
  'instructions?': type('string')
    .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
    .describe(
      'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
    ),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
    ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
    ),
  'assignee?': type({
    entities: type(PreviewAppStatusPutAssigneeEntityFormSchema)
      .array()
      .describe(
        'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
      ),
    type: type("'ONE' | 'ALL' | 'ANY'").describe(
      'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
    ),
  }).describe('An object containing data of the Assignee settings.'),
}).describe(
  'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
)

export type PreviewAppStatusPutStateFormSchema = typeof PreviewAppStatusPutStateFormSchema.infer

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = type({
  'date?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'title?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'builtinType?': "'ASSIGNEE'",
})

export type PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema =
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema.infer

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = type({
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'fields?': 'string[]',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'builtinType?': "'ASSIGNEE'",
})

export type PreviewAppViewsGetBuiltinListViewOutputFormSchema =
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema.infer

export const PreviewAppViewsGetCalendarViewOutputFormSchema = type({
  'date?': 'string',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'title?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
})

export type PreviewAppViewsGetCalendarViewOutputFormSchema =
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema.infer

export const PreviewAppViewsGetCustomViewOutputFormSchema = type({
  'pager?': 'boolean',
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'html?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
  'device?': "'DESKTOP' | 'ANY'",
})

export type PreviewAppViewsGetCustomViewOutputFormSchema =
  typeof PreviewAppViewsGetCustomViewOutputFormSchema.infer

export const PreviewAppViewsGetListViewOutputFormSchema = type({
  'name?': 'string',
  'index?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sort?': 'string',
  'fields?': 'string[]',
  'type?': "'LIST' | 'CALENDAR' | 'CUSTOM'",
  'filterCond?': 'string',
})

export type PreviewAppViewsGetListViewOutputFormSchema =
  typeof PreviewAppViewsGetListViewOutputFormSchema.infer

export const PreviewAppViewsPutCalendarViewFormSchema = type({
  'date?': type('string').describe(
    'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
  ),
  'name?': type('string').describe(
    'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
  ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  'sort?': type('string').describe(
    'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
  ),
  'title?': type('string').describe(
    'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
  ),
  type: type("'LIST' | 'CALENDAR' | 'CUSTOM'").describe(
    'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  ),
  'filterCond?': type('string').describe(
    'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
  ),
  'builtinType?': "'ASSIGNEE'",
})

export type PreviewAppViewsPutCalendarViewFormSchema =
  typeof PreviewAppViewsPutCalendarViewFormSchema.infer

export const PreviewAppViewsPutCustomViewFormSchema = type({
  'pager?': type('boolean').describe(
    'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
  ),
  'name?': type('string').describe(
    'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
  ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  'html?': type('string').describe(
    'Used for Custom Views.\nThe HTML code to set for the Custom View.',
  ),
  'sort?': type('string').describe(
    'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
  ),
  type: type("'LIST' | 'CALENDAR' | 'CUSTOM'").describe(
    'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  ),
  'filterCond?': type('string').describe(
    'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
  ),
  'device?': type("'DESKTOP' | 'ANY'").describe(
    'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
  ),
  'builtinType?': "'ASSIGNEE'",
})

export type PreviewAppViewsPutCustomViewFormSchema =
  typeof PreviewAppViewsPutCustomViewFormSchema.infer

export const PreviewAppViewsPutListViewFormSchema = type({
  'name?': type('string').describe(
    'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
  ),
  index: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    ),
  'sort?': type('string').describe(
    'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
  ),
  'fields?': type('string[]').describe(
    'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
  ),
  type: type("'LIST' | 'CALENDAR' | 'CUSTOM'").describe(
    'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  ),
  'filterCond?': type('string').describe(
    'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
  ),
  'builtinType?': "'ASSIGNEE'",
})

export type PreviewAppViewsPutListViewFormSchema = typeof PreviewAppViewsPutListViewFormSchema.infer

export const PreviewAppViewsPutResultSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type PreviewAppViewsPutResultSchema = typeof PreviewAppViewsPutResultSchema.infer

export const PreviewFieldAclGetEntityRightSchema = type({
  'accessibility?': "'WRITE' | 'READ' | 'NONE'",
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type PreviewFieldAclGetEntityRightSchema = typeof PreviewFieldAclGetEntityRightSchema.infer

export const PreviewFieldAclGetRightSchema = type({
  'code?': 'string',
  'entities?': type(PreviewFieldAclGetEntityRightSchema).array(),
})

export type PreviewFieldAclGetRightSchema = typeof PreviewFieldAclGetRightSchema.infer

export const PreviewFieldAclPutFieldRightEntitySchema = type({
  accessibility: type("'WRITE' | 'READ' | 'NONE'").describe(
    'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
    ),
  }).describe('An object containing data of the entity the permission is granted to.'),
})

export type PreviewFieldAclPutFieldRightEntitySchema =
  typeof PreviewFieldAclPutFieldRightEntitySchema.infer

export const PreviewFieldAclPutRightSchema = type({
  code: type('string').describe('The field code of the field to set permissions around.'),
  entities: type(PreviewFieldAclPutFieldRightEntitySchema)
    .array()
    .describe(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
})

export type PreviewFieldAclPutRightSchema = typeof PreviewFieldAclPutRightSchema.infer

export const PreviewFormGetBultinPropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type PreviewFormGetBultinPropertiesSchema = typeof PreviewFormGetBultinPropertiesSchema.infer

export const PreviewFormGetCalcSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'unit?': 'string | null',
  'expression?': 'string',
  'code?': 'string',
  'format?':
    "'NUMBER' | 'NUMBER_DIGIT' | 'DATETIME' | 'DATE' | 'TIME' | 'HOUR_MINUTE' | 'DAY_HOUR_MINUTE'",
  'unitPosition?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'displayScale?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type PreviewFormGetCalcSimplePropertiesSchema =
  typeof PreviewFormGetCalcSimplePropertiesSchema.infer

export const PreviewFormGetDateSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetDateSimplePropertiesSchema =
  typeof PreviewFormGetDateSimplePropertiesSchema.infer

export const PreviewFormGetDatetimeSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetDatetimeSimplePropertiesSchema =
  typeof PreviewFormGetDatetimeSimplePropertiesSchema.infer

export const PreviewFormGetDecimalSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'maxValue?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'defaultValue?': 'string | null',
  'unitPosition?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
  'minValue?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unit?': 'string | null',
  'unique?': 'boolean',
  'displayScale?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'digit?': 'boolean',
})

export type PreviewFormGetDecimalSimplePropertiesSchema =
  typeof PreviewFormGetDecimalSimplePropertiesSchema.infer

export const PreviewFormGetEditorSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetEditorSimplePropertiesSchema =
  typeof PreviewFormGetEditorSimplePropertiesSchema.infer

export const PreviewFormGetFileSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetFileSimplePropertiesSchema =
  typeof PreviewFormGetFileSimplePropertiesSchema.infer

export const PreviewFormGetGroupSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetGroupSelectSimplePropertiesSchema =
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema.infer

export const PreviewFormGetLabelPropertiesSchema = type({
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type PreviewFormGetLabelPropertiesSchema = typeof PreviewFormGetLabelPropertiesSchema.infer

export const PreviewFormGetLayoutPropertiesSchema = type({
  'type?': type.enumerated(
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
  ),
})

export type PreviewFormGetLayoutPropertiesSchema = typeof PreviewFormGetLayoutPropertiesSchema.infer

export const PreviewFormGetLinkSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'protocol?': "'WEB' | 'CALL' | 'MAIL'",
  'code?': 'string',
  'defaultValue?': 'string | null',
  'minLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'maxLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'required?': 'boolean',
})

export type PreviewFormGetLinkSimplePropertiesSchema =
  typeof PreviewFormGetLinkSimplePropertiesSchema.infer

export const PreviewFormGetLookupSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'relatedApp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetLookupSimplePropertiesSchema =
  typeof PreviewFormGetLookupSimplePropertiesSchema.infer

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetMultipleLineTextSimplePropertiesSchema =
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema.infer

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string[] | null',
  'options?': 'string[]',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetMultipleSelectSimplePropertiesSchema =
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema.infer

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetOrganizationSelectSimplePropertiesSchema =
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema.infer

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'relatedApp?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type PreviewFormGetReferenceTableLayoutPropertiesSchema =
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema.infer

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'expression?': 'string',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'minLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'unique?': 'boolean',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'maxLength?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'hideExpression?': 'boolean',
  'required?': 'boolean',
})

export type PreviewFormGetSingleLineTextSimplePropertiesSchema =
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema.infer

export const PreviewFormGetSingleSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'options?': 'string[]',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetSingleSelectSimplePropertiesSchema =
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema.infer

export const PreviewFormGetSpacerPropertiesSchema = type({
  'elementId?': 'string',
  'type?': type.enumerated(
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
  ),
})

export type PreviewFormGetSpacerPropertiesSchema = typeof PreviewFormGetSpacerPropertiesSchema.infer

export const PreviewFormGetTimeSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'defaultValue?': 'string | null',
  'defaultExpression?': 'string | null',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetTimeSimplePropertiesSchema =
  typeof PreviewFormGetTimeSimplePropertiesSchema.infer

export const PreviewFormGetUserSelectSimplePropertiesSchema = type({
  'noLabel?': 'boolean',
  'code?': 'string',
  'label?': 'string',
  'type?': type.enumerated(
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
  ),
  'required?': 'boolean',
})

export type PreviewFormGetUserSelectSimplePropertiesSchema =
  typeof PreviewFormGetUserSelectSimplePropertiesSchema.infer

export const PreviewFormGetSubTableLayoutPropertiesSchema = scope({
  PreviewFormGetLayoutPropertiesSchema: PreviewFormGetLayoutPropertiesSchema,
  PreviewFormGetLabelPropertiesSchema: PreviewFormGetLabelPropertiesSchema,
  PreviewFormGetBultinPropertiesSchema: PreviewFormGetBultinPropertiesSchema,
  PreviewFormGetCalcSimplePropertiesSchema: PreviewFormGetCalcSimplePropertiesSchema,
  PreviewFormGetDateSimplePropertiesSchema: PreviewFormGetDateSimplePropertiesSchema,
  PreviewFormGetDatetimeSimplePropertiesSchema: PreviewFormGetDatetimeSimplePropertiesSchema,
  PreviewFormGetDecimalSimplePropertiesSchema: PreviewFormGetDecimalSimplePropertiesSchema,
  PreviewFormGetEditorSimplePropertiesSchema: PreviewFormGetEditorSimplePropertiesSchema,
  PreviewFormGetFileSimplePropertiesSchema: PreviewFormGetFileSimplePropertiesSchema,
  PreviewFormGetLinkSimplePropertiesSchema: PreviewFormGetLinkSimplePropertiesSchema,
  PreviewFormGetMultipleLineTextSimplePropertiesSchema:
    PreviewFormGetMultipleLineTextSimplePropertiesSchema,
  PreviewFormGetMultipleSelectSimplePropertiesSchema:
    PreviewFormGetMultipleSelectSimplePropertiesSchema,
  PreviewFormGetSingleLineTextSimplePropertiesSchema:
    PreviewFormGetSingleLineTextSimplePropertiesSchema,
  PreviewFormGetSingleSelectSimplePropertiesSchema:
    PreviewFormGetSingleSelectSimplePropertiesSchema,
  PreviewFormGetTimeSimplePropertiesSchema: PreviewFormGetTimeSimplePropertiesSchema,
  PreviewFormGetUserSelectSimplePropertiesSchema: PreviewFormGetUserSelectSimplePropertiesSchema,
  PreviewFormGetOrganizationSelectSimplePropertiesSchema:
    PreviewFormGetOrganizationSelectSimplePropertiesSchema,
  PreviewFormGetGroupSelectSimplePropertiesSchema: PreviewFormGetGroupSelectSimplePropertiesSchema,
  PreviewFormGetLookupSimplePropertiesSchema: PreviewFormGetLookupSimplePropertiesSchema,
  PreviewFormGetReferenceTableLayoutPropertiesSchema:
    PreviewFormGetReferenceTableLayoutPropertiesSchema,
  PreviewFormGetSpacerPropertiesSchema: PreviewFormGetSpacerPropertiesSchema,
  PreviewFormGetSubTableLayoutPropertiesSchema: {
    'noLabel?': 'boolean',
    'code?': 'string',
    'label?': 'string',
    'fields?': [
      [
        'PreviewFormGetLayoutPropertiesSchema | PreviewFormGetLabelPropertiesSchema | PreviewFormGetBultinPropertiesSchema | PreviewFormGetCalcSimplePropertiesSchema | PreviewFormGetDateSimplePropertiesSchema | PreviewFormGetDatetimeSimplePropertiesSchema | PreviewFormGetDecimalSimplePropertiesSchema | PreviewFormGetEditorSimplePropertiesSchema | PreviewFormGetFileSimplePropertiesSchema | PreviewFormGetLinkSimplePropertiesSchema | PreviewFormGetMultipleLineTextSimplePropertiesSchema | PreviewFormGetMultipleSelectSimplePropertiesSchema',
        '|',
        'PreviewFormGetSingleLineTextSimplePropertiesSchema | PreviewFormGetSingleSelectSimplePropertiesSchema | PreviewFormGetTimeSimplePropertiesSchema | PreviewFormGetUserSelectSimplePropertiesSchema | PreviewFormGetOrganizationSelectSimplePropertiesSchema | PreviewFormGetGroupSelectSimplePropertiesSchema | PreviewFormGetLookupSimplePropertiesSchema | PreviewFormGetReferenceTableLayoutPropertiesSchema | PreviewFormGetSubTableLayoutPropertiesSchema | PreviewFormGetSpacerPropertiesSchema',
      ],
      '[]',
    ],
    'type?': type.enumerated(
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
    ),
  },
}).export().PreviewFormGetSubTableLayoutPropertiesSchema

export type PreviewFormGetSubTableLayoutPropertiesSchema =
  typeof PreviewFormGetSubTableLayoutPropertiesSchema.infer

export const PreviewRecordAclGetEntityRightSchema = type({
  'viewable?': 'boolean',
  'editable?': 'boolean',
  'deletable?': 'boolean',
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type PreviewRecordAclGetEntityRightSchema = typeof PreviewRecordAclGetEntityRightSchema.infer

export const PreviewRecordAclGetRightSchema = type({
  'entities?': type(PreviewRecordAclGetEntityRightSchema).array(),
  'filterCond?': 'string',
})

export type PreviewRecordAclGetRightSchema = typeof PreviewRecordAclGetRightSchema.infer

export const PreviewRecordAclPutEntityRightFormSchema = type({
  'viewable?': type('boolean').describe(
    'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
  ),
  'editable?': type('boolean').describe(
    'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
  ),
  'deletable?': type('boolean').describe(
    'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
    ),
  }).describe('An object containing data of the entity the permissions are granted to.'),
})

export type PreviewRecordAclPutEntityRightFormSchema =
  typeof PreviewRecordAclPutEntityRightFormSchema.infer

export const PreviewRecordAclPutRightFormSchema = type({
  entities: type(PreviewRecordAclPutEntityRightFormSchema)
    .array()
    .describe(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  'filterCond?': type('string').describe(
    'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
  ),
})

export type PreviewRecordAclPutRightFormSchema = typeof PreviewRecordAclPutRightFormSchema.infer

export const RadioButtonSimpleValueSchema = type({
  type: "'RADIO_BUTTON'",
  'value?': 'string',
}).describe('Radio button')

export type RadioButtonSimpleValueSchema = typeof RadioButtonSimpleValueSchema.infer

export const RawRecordIdSimpleValueSchema = type({ type: "'__ID__'", 'value?': 'string' }).describe(
  'Record ID',
)

export type RawRecordIdSimpleValueSchema = typeof RawRecordIdSimpleValueSchema.infer

export const RecordAclGetEntityRightSchema = type({
  'viewable?': 'boolean',
  'editable?': 'boolean',
  'deletable?': 'boolean',
  'includeSubs?': 'boolean',
  'entity?': type({
    'code?': 'string',
    'type?': "'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'",
  }),
})

export type RecordAclGetEntityRightSchema = typeof RecordAclGetEntityRightSchema.infer

export const RecordAclGetRightSchema = type({
  'entities?': type(RecordAclGetEntityRightSchema).array(),
  'filterCond?': 'string',
})

export type RecordAclGetRightSchema = typeof RecordAclGetRightSchema.infer

export const RecordAclPutEntityRightFormSchema = type({
  'viewable?': type('boolean').describe(
    'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
  ),
  'editable?': type('boolean').describe(
    'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
  ),
  'deletable?': type('boolean').describe(
    'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
  ),
  entity: type({
    'code?': type('string').describe(
      'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
    ),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION' | 'FIELD_ENTITY'").describe(
      'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
    ),
  }).describe('An object containing data of the entity the permissions are granted to.'),
})

export type RecordAclPutEntityRightFormSchema = typeof RecordAclPutEntityRightFormSchema.infer

export const RecordAclPutRightFormSchema = type({
  entities: type(RecordAclPutEntityRightFormSchema)
    .array()
    .describe(
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
    ),
  'filterCond?': type('string').describe(
    'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
  ),
})

export type RecordAclPutRightFormSchema = typeof RecordAclPutRightFormSchema.infer

export const RecordCommentPostMentionFormSchema = type({
  code: type('string').describe(
    'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
  ),
  type: type("'USER' | 'ORGANIZATION' | 'GROUP'").describe(
    'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
  ),
})

export type RecordCommentPostMentionFormSchema = typeof RecordCommentPostMentionFormSchema.infer

export const RecordCommentsGetMentionOutputFormSchema = type({
  'code?': 'string',
  'type?': "'USER' | 'ORGANIZATION' | 'GROUP'",
})

export type RecordCommentsGetMentionOutputFormSchema =
  typeof RecordCommentsGetMentionOutputFormSchema.infer

export const RecordCommentsGetCommentOutputFormSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  'mentions?': type(RecordCommentsGetMentionOutputFormSchema).array(),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'text?': 'string',
})

export type RecordCommentsGetCommentOutputFormSchema =
  typeof RecordCommentsGetCommentOutputFormSchema.infer

export const RecordIdSimpleValueSchema = type({
  type: "'RECORD_NUMBER'",
  'value?': 'string',
}).describe('Record number')

export type RecordIdSimpleValueSchema = typeof RecordIdSimpleValueSchema.infer

export const RevisionSimpleValueSchema = type({
  type: "'__REVISION__'",
  'value?': 'string',
}).describe('Revision')

export type RevisionSimpleValueSchema = typeof RevisionSimpleValueSchema.infer

export const SingleLineTextSimpleValueSchema = type({
  type: "'SINGLE_LINE_TEXT'",
  'value?': 'string',
}).describe('Text')

export type SingleLineTextSimpleValueSchema = typeof SingleLineTextSimpleValueSchema.infer

export const SingleSelectSimpleValueSchema = type({
  type: "'DROP_DOWN'",
  'value?': 'string | null',
}).describe('Drop-down')

export type SingleSelectSimpleValueSchema = typeof SingleSelectSimpleValueSchema.infer

export const StatusAssigneeSimpleValueSchema = type({
  type: "'STATUS_ASSIGNEE'",
  value: type(UserEntitySimpleValueSchema).array(),
}).describe('Assignee (Assignee of the process management status)')

export type StatusAssigneeSimpleValueSchema = typeof StatusAssigneeSimpleValueSchema.infer

export const StatusSimpleValueSchema = type({ type: "'STATUS'", 'value?': 'string' }).describe(
  'Status (Process management status)',
)

export type StatusSimpleValueSchema = typeof StatusSimpleValueSchema.infer

export const TimeSimpleValueSchema = type({ type: "'TIME'", 'value?': 'string | null' }).describe(
  'Time',
)

export type TimeSimpleValueSchema = typeof TimeSimpleValueSchema.infer

export const UserSelectSimpleValueSchema = type({
  type: "'USER_SELECT'",
  value: type(UserEntitySimpleValueSchema).array(),
}).describe('User selection')

export type UserSelectSimpleValueSchema = typeof UserSelectSimpleValueSchema.infer

export const RecordObjectSchema = scope({
  CalcSimpleValueSchema: CalcSimpleValueSchema,
  CategorySimpleValueSchema: CategorySimpleValueSchema,
  CheckBoxSimpleValueSchema: CheckBoxSimpleValueSchema,
  CreatedTimeSimpleValueSchema: CreatedTimeSimpleValueSchema,
  CreatorSimpleValueSchema: CreatorSimpleValueSchema,
  DateSimpleValueSchema: DateSimpleValueSchema,
  DatetimeSimpleValueSchema: DatetimeSimpleValueSchema,
  DecimalSimpleValueSchema: DecimalSimpleValueSchema,
  EditorSimpleValueSchema: EditorSimpleValueSchema,
  FileSimpleValueSchema: FileSimpleValueSchema,
  GroupSelectSimpleValueSchema: GroupSelectSimpleValueSchema,
  LinkSimpleValueSchema: LinkSimpleValueSchema,
  ModifiedAtSimpleValueSchema: ModifiedAtSimpleValueSchema,
  ModifierSimpleValueSchema: ModifierSimpleValueSchema,
  MultipleLineTextSimpleValueSchema: MultipleLineTextSimpleValueSchema,
  MultipleSelectSimpleValueSchema: MultipleSelectSimpleValueSchema,
  OrganizationSelectSimpleValueSchema: OrganizationSelectSimpleValueSchema,
  RadioButtonSimpleValueSchema: RadioButtonSimpleValueSchema,
  RawRecordIdSimpleValueSchema: RawRecordIdSimpleValueSchema,
  RecordIdSimpleValueSchema: RecordIdSimpleValueSchema,
  RevisionSimpleValueSchema: RevisionSimpleValueSchema,
  SingleLineTextSimpleValueSchema: SingleLineTextSimpleValueSchema,
  SingleSelectSimpleValueSchema: SingleSelectSimpleValueSchema,
  StatusAssigneeSimpleValueSchema: StatusAssigneeSimpleValueSchema,
  StatusSimpleValueSchema: StatusSimpleValueSchema,
  TimeSimpleValueSchema: TimeSimpleValueSchema,
  UserSelectSimpleValueSchema: UserSelectSimpleValueSchema,
  SimpleRowValueSchema: { 'id?': 'string', 'value?': { '[string]': 'RecordObjectSchema' } },
  SimpleTableValueSchema: [
    { type: "'SUBTABLE'", 'value?': 'SimpleRowValueSchema[]' },
    '@',
    'Table',
  ],
  RecordObjectSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      [
                                                        [
                                                          'CalcSimpleValueSchema',
                                                          '&',
                                                          { type: "'CALC'" },
                                                        ],
                                                        '|',
                                                        [
                                                          'CategorySimpleValueSchema',
                                                          '&',
                                                          { type: "'CATEGORY'" },
                                                        ],
                                                      ],
                                                      '|',
                                                      [
                                                        'CheckBoxSimpleValueSchema',
                                                        '&',
                                                        { type: "'CHECK_BOX'" },
                                                      ],
                                                    ],
                                                    '|',
                                                    [
                                                      'CreatedTimeSimpleValueSchema',
                                                      '&',
                                                      { type: "'CREATED_TIME'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'CreatorSimpleValueSchema',
                                                    '&',
                                                    { type: "'CREATOR'" },
                                                  ],
                                                ],
                                                '|',
                                                ['DateSimpleValueSchema', '&', { type: "'DATE'" }],
                                              ],
                                              '|',
                                              [
                                                'DatetimeSimpleValueSchema',
                                                '&',
                                                { type: "'DATETIME'" },
                                              ],
                                            ],
                                            '|',
                                            ['DecimalSimpleValueSchema', '&', { type: "'NUMBER'" }],
                                          ],
                                          '|',
                                          ['EditorSimpleValueSchema', '&', { type: "'RICH_TEXT'" }],
                                        ],
                                        '|',
                                        ['FileSimpleValueSchema', '&', { type: "'FILE'" }],
                                      ],
                                      '|',
                                      [
                                        'GroupSelectSimpleValueSchema',
                                        '&',
                                        { type: "'GROUP_SELECT'" },
                                      ],
                                    ],
                                    '|',
                                    ['LinkSimpleValueSchema', '&', { type: "'LINK'" }],
                                  ],
                                  '|',
                                  ['ModifiedAtSimpleValueSchema', '&', { type: "'UPDATED_TIME'" }],
                                ],
                                '|',
                                ['ModifierSimpleValueSchema', '&', { type: "'MODIFIER'" }],
                              ],
                              '|',
                              [
                                'MultipleLineTextSimpleValueSchema',
                                '&',
                                { type: "'MULTI_LINE_TEXT'" },
                              ],
                            ],
                            '|',
                            ['MultipleSelectSimpleValueSchema', '&', { type: "'MULTI_SELECT'" }],
                          ],
                          '|',
                          [
                            'OrganizationSelectSimpleValueSchema',
                            '&',
                            { type: "'ORGANIZATION_SELECT'" },
                          ],
                        ],
                        '|',
                        ['RadioButtonSimpleValueSchema', '&', { type: "'RADIO_BUTTON'" }],
                      ],
                      '|',
                      ['RawRecordIdSimpleValueSchema', '&', { type: "'__ID__'" }],
                    ],
                    '|',
                    ['RecordIdSimpleValueSchema', '&', { type: "'RECORD_NUMBER'" }],
                  ],
                  '|',
                  ['RevisionSimpleValueSchema', '&', { type: "'__REVISION__'" }],
                ],
                '|',
                ['SimpleTableValueSchema', '&', { type: "'SUBTABLE'" }],
              ],
              '|',
              ['SingleLineTextSimpleValueSchema', '&', { type: "'SINGLE_LINE_TEXT'" }],
            ],
            '|',
            ['SingleSelectSimpleValueSchema', '&', { type: "'DROP_DOWN'" }],
          ],
          '|',
          ['StatusAssigneeSimpleValueSchema', '&', { type: "'STATUS_ASSIGNEE'" }],
        ],
        '|',
        ['StatusSimpleValueSchema', '&', { type: "'STATUS'" }],
      ],
      '|',
      ['TimeSimpleValueSchema', '&', { type: "'TIME'" }],
    ],
    '|',
    ['UserSelectSimpleValueSchema', '&', { type: "'USER_SELECT'" }],
  ],
}).export().RecordObjectSchema

export type RecordObjectSchema = typeof RecordObjectSchema.infer

export const SimpleTableValueSchema = scope({
  CalcSimpleValueSchema: CalcSimpleValueSchema,
  CategorySimpleValueSchema: CategorySimpleValueSchema,
  CheckBoxSimpleValueSchema: CheckBoxSimpleValueSchema,
  CreatedTimeSimpleValueSchema: CreatedTimeSimpleValueSchema,
  CreatorSimpleValueSchema: CreatorSimpleValueSchema,
  DateSimpleValueSchema: DateSimpleValueSchema,
  DatetimeSimpleValueSchema: DatetimeSimpleValueSchema,
  DecimalSimpleValueSchema: DecimalSimpleValueSchema,
  EditorSimpleValueSchema: EditorSimpleValueSchema,
  FileSimpleValueSchema: FileSimpleValueSchema,
  GroupSelectSimpleValueSchema: GroupSelectSimpleValueSchema,
  LinkSimpleValueSchema: LinkSimpleValueSchema,
  ModifiedAtSimpleValueSchema: ModifiedAtSimpleValueSchema,
  ModifierSimpleValueSchema: ModifierSimpleValueSchema,
  MultipleLineTextSimpleValueSchema: MultipleLineTextSimpleValueSchema,
  MultipleSelectSimpleValueSchema: MultipleSelectSimpleValueSchema,
  OrganizationSelectSimpleValueSchema: OrganizationSelectSimpleValueSchema,
  RadioButtonSimpleValueSchema: RadioButtonSimpleValueSchema,
  RawRecordIdSimpleValueSchema: RawRecordIdSimpleValueSchema,
  RecordIdSimpleValueSchema: RecordIdSimpleValueSchema,
  RevisionSimpleValueSchema: RevisionSimpleValueSchema,
  SingleLineTextSimpleValueSchema: SingleLineTextSimpleValueSchema,
  SingleSelectSimpleValueSchema: SingleSelectSimpleValueSchema,
  StatusAssigneeSimpleValueSchema: StatusAssigneeSimpleValueSchema,
  StatusSimpleValueSchema: StatusSimpleValueSchema,
  TimeSimpleValueSchema: TimeSimpleValueSchema,
  UserSelectSimpleValueSchema: UserSelectSimpleValueSchema,
  SimpleRowValueSchema: { 'id?': 'string', 'value?': { '[string]': 'RecordObjectSchema' } },
  SimpleTableValueSchema: [
    { type: "'SUBTABLE'", 'value?': 'SimpleRowValueSchema[]' },
    '@',
    'Table',
  ],
  RecordObjectSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      [
                                                        [
                                                          'CalcSimpleValueSchema',
                                                          '&',
                                                          { type: "'CALC'" },
                                                        ],
                                                        '|',
                                                        [
                                                          'CategorySimpleValueSchema',
                                                          '&',
                                                          { type: "'CATEGORY'" },
                                                        ],
                                                      ],
                                                      '|',
                                                      [
                                                        'CheckBoxSimpleValueSchema',
                                                        '&',
                                                        { type: "'CHECK_BOX'" },
                                                      ],
                                                    ],
                                                    '|',
                                                    [
                                                      'CreatedTimeSimpleValueSchema',
                                                      '&',
                                                      { type: "'CREATED_TIME'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'CreatorSimpleValueSchema',
                                                    '&',
                                                    { type: "'CREATOR'" },
                                                  ],
                                                ],
                                                '|',
                                                ['DateSimpleValueSchema', '&', { type: "'DATE'" }],
                                              ],
                                              '|',
                                              [
                                                'DatetimeSimpleValueSchema',
                                                '&',
                                                { type: "'DATETIME'" },
                                              ],
                                            ],
                                            '|',
                                            ['DecimalSimpleValueSchema', '&', { type: "'NUMBER'" }],
                                          ],
                                          '|',
                                          ['EditorSimpleValueSchema', '&', { type: "'RICH_TEXT'" }],
                                        ],
                                        '|',
                                        ['FileSimpleValueSchema', '&', { type: "'FILE'" }],
                                      ],
                                      '|',
                                      [
                                        'GroupSelectSimpleValueSchema',
                                        '&',
                                        { type: "'GROUP_SELECT'" },
                                      ],
                                    ],
                                    '|',
                                    ['LinkSimpleValueSchema', '&', { type: "'LINK'" }],
                                  ],
                                  '|',
                                  ['ModifiedAtSimpleValueSchema', '&', { type: "'UPDATED_TIME'" }],
                                ],
                                '|',
                                ['ModifierSimpleValueSchema', '&', { type: "'MODIFIER'" }],
                              ],
                              '|',
                              [
                                'MultipleLineTextSimpleValueSchema',
                                '&',
                                { type: "'MULTI_LINE_TEXT'" },
                              ],
                            ],
                            '|',
                            ['MultipleSelectSimpleValueSchema', '&', { type: "'MULTI_SELECT'" }],
                          ],
                          '|',
                          [
                            'OrganizationSelectSimpleValueSchema',
                            '&',
                            { type: "'ORGANIZATION_SELECT'" },
                          ],
                        ],
                        '|',
                        ['RadioButtonSimpleValueSchema', '&', { type: "'RADIO_BUTTON'" }],
                      ],
                      '|',
                      ['RawRecordIdSimpleValueSchema', '&', { type: "'__ID__'" }],
                    ],
                    '|',
                    ['RecordIdSimpleValueSchema', '&', { type: "'RECORD_NUMBER'" }],
                  ],
                  '|',
                  ['RevisionSimpleValueSchema', '&', { type: "'__REVISION__'" }],
                ],
                '|',
                ['SimpleTableValueSchema', '&', { type: "'SUBTABLE'" }],
              ],
              '|',
              ['SingleLineTextSimpleValueSchema', '&', { type: "'SINGLE_LINE_TEXT'" }],
            ],
            '|',
            ['SingleSelectSimpleValueSchema', '&', { type: "'DROP_DOWN'" }],
          ],
          '|',
          ['StatusAssigneeSimpleValueSchema', '&', { type: "'STATUS_ASSIGNEE'" }],
        ],
        '|',
        ['StatusSimpleValueSchema', '&', { type: "'STATUS'" }],
      ],
      '|',
      ['TimeSimpleValueSchema', '&', { type: "'TIME'" }],
    ],
    '|',
    ['UserSelectSimpleValueSchema', '&', { type: "'USER_SELECT'" }],
  ],
}).export().SimpleTableValueSchema

export type SimpleTableValueSchema = typeof SimpleTableValueSchema.infer

export const SimpleRowValueSchema = scope({
  CalcSimpleValueSchema: CalcSimpleValueSchema,
  CategorySimpleValueSchema: CategorySimpleValueSchema,
  CheckBoxSimpleValueSchema: CheckBoxSimpleValueSchema,
  CreatedTimeSimpleValueSchema: CreatedTimeSimpleValueSchema,
  CreatorSimpleValueSchema: CreatorSimpleValueSchema,
  DateSimpleValueSchema: DateSimpleValueSchema,
  DatetimeSimpleValueSchema: DatetimeSimpleValueSchema,
  DecimalSimpleValueSchema: DecimalSimpleValueSchema,
  EditorSimpleValueSchema: EditorSimpleValueSchema,
  FileSimpleValueSchema: FileSimpleValueSchema,
  GroupSelectSimpleValueSchema: GroupSelectSimpleValueSchema,
  LinkSimpleValueSchema: LinkSimpleValueSchema,
  ModifiedAtSimpleValueSchema: ModifiedAtSimpleValueSchema,
  ModifierSimpleValueSchema: ModifierSimpleValueSchema,
  MultipleLineTextSimpleValueSchema: MultipleLineTextSimpleValueSchema,
  MultipleSelectSimpleValueSchema: MultipleSelectSimpleValueSchema,
  OrganizationSelectSimpleValueSchema: OrganizationSelectSimpleValueSchema,
  RadioButtonSimpleValueSchema: RadioButtonSimpleValueSchema,
  RawRecordIdSimpleValueSchema: RawRecordIdSimpleValueSchema,
  RecordIdSimpleValueSchema: RecordIdSimpleValueSchema,
  RevisionSimpleValueSchema: RevisionSimpleValueSchema,
  SingleLineTextSimpleValueSchema: SingleLineTextSimpleValueSchema,
  SingleSelectSimpleValueSchema: SingleSelectSimpleValueSchema,
  StatusAssigneeSimpleValueSchema: StatusAssigneeSimpleValueSchema,
  StatusSimpleValueSchema: StatusSimpleValueSchema,
  TimeSimpleValueSchema: TimeSimpleValueSchema,
  UserSelectSimpleValueSchema: UserSelectSimpleValueSchema,
  SimpleRowValueSchema: { 'id?': 'string', 'value?': { '[string]': 'RecordObjectSchema' } },
  SimpleTableValueSchema: [
    { type: "'SUBTABLE'", 'value?': 'SimpleRowValueSchema[]' },
    '@',
    'Table',
  ],
  RecordObjectSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        [
                          [
                            [
                              [
                                [
                                  [
                                    [
                                      [
                                        [
                                          [
                                            [
                                              [
                                                [
                                                  [
                                                    [
                                                      [
                                                        [
                                                          'CalcSimpleValueSchema',
                                                          '&',
                                                          { type: "'CALC'" },
                                                        ],
                                                        '|',
                                                        [
                                                          'CategorySimpleValueSchema',
                                                          '&',
                                                          { type: "'CATEGORY'" },
                                                        ],
                                                      ],
                                                      '|',
                                                      [
                                                        'CheckBoxSimpleValueSchema',
                                                        '&',
                                                        { type: "'CHECK_BOX'" },
                                                      ],
                                                    ],
                                                    '|',
                                                    [
                                                      'CreatedTimeSimpleValueSchema',
                                                      '&',
                                                      { type: "'CREATED_TIME'" },
                                                    ],
                                                  ],
                                                  '|',
                                                  [
                                                    'CreatorSimpleValueSchema',
                                                    '&',
                                                    { type: "'CREATOR'" },
                                                  ],
                                                ],
                                                '|',
                                                ['DateSimpleValueSchema', '&', { type: "'DATE'" }],
                                              ],
                                              '|',
                                              [
                                                'DatetimeSimpleValueSchema',
                                                '&',
                                                { type: "'DATETIME'" },
                                              ],
                                            ],
                                            '|',
                                            ['DecimalSimpleValueSchema', '&', { type: "'NUMBER'" }],
                                          ],
                                          '|',
                                          ['EditorSimpleValueSchema', '&', { type: "'RICH_TEXT'" }],
                                        ],
                                        '|',
                                        ['FileSimpleValueSchema', '&', { type: "'FILE'" }],
                                      ],
                                      '|',
                                      [
                                        'GroupSelectSimpleValueSchema',
                                        '&',
                                        { type: "'GROUP_SELECT'" },
                                      ],
                                    ],
                                    '|',
                                    ['LinkSimpleValueSchema', '&', { type: "'LINK'" }],
                                  ],
                                  '|',
                                  ['ModifiedAtSimpleValueSchema', '&', { type: "'UPDATED_TIME'" }],
                                ],
                                '|',
                                ['ModifierSimpleValueSchema', '&', { type: "'MODIFIER'" }],
                              ],
                              '|',
                              [
                                'MultipleLineTextSimpleValueSchema',
                                '&',
                                { type: "'MULTI_LINE_TEXT'" },
                              ],
                            ],
                            '|',
                            ['MultipleSelectSimpleValueSchema', '&', { type: "'MULTI_SELECT'" }],
                          ],
                          '|',
                          [
                            'OrganizationSelectSimpleValueSchema',
                            '&',
                            { type: "'ORGANIZATION_SELECT'" },
                          ],
                        ],
                        '|',
                        ['RadioButtonSimpleValueSchema', '&', { type: "'RADIO_BUTTON'" }],
                      ],
                      '|',
                      ['RawRecordIdSimpleValueSchema', '&', { type: "'__ID__'" }],
                    ],
                    '|',
                    ['RecordIdSimpleValueSchema', '&', { type: "'RECORD_NUMBER'" }],
                  ],
                  '|',
                  ['RevisionSimpleValueSchema', '&', { type: "'__REVISION__'" }],
                ],
                '|',
                ['SimpleTableValueSchema', '&', { type: "'SUBTABLE'" }],
              ],
              '|',
              ['SingleLineTextSimpleValueSchema', '&', { type: "'SINGLE_LINE_TEXT'" }],
            ],
            '|',
            ['SingleSelectSimpleValueSchema', '&', { type: "'DROP_DOWN'" }],
          ],
          '|',
          ['StatusAssigneeSimpleValueSchema', '&', { type: "'STATUS_ASSIGNEE'" }],
        ],
        '|',
        ['StatusSimpleValueSchema', '&', { type: "'STATUS'" }],
      ],
      '|',
      ['TimeSimpleValueSchema', '&', { type: "'TIME'" }],
    ],
    '|',
    ['UserSelectSimpleValueSchema', '&', { type: "'USER_SELECT'" }],
  ],
}).export().SimpleRowValueSchema

export type SimpleRowValueSchema = typeof SimpleRowValueSchema.infer

export const RecordPutUpdateKeySchema = type({
  field: type('string').describe(
    'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The value of the unique key.\nRequired, if _updateKey_ will be specified.'),
})

export type RecordPutUpdateKeySchema = typeof RecordPutUpdateKeySchema.infer

export const RecordsAclEvaluateGetFieldSchema = type({
  'viewable?': 'boolean',
  'editable?': 'boolean',
})

export type RecordsAclEvaluateGetFieldSchema = typeof RecordsAclEvaluateGetFieldSchema.infer

export const RecordsAclEvaluateGetRightSchema = type({
  'record?': type({ 'viewable?': 'boolean', 'editable?': 'boolean', 'deletable?': 'boolean' }),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'fields?': type({ '[string]': RecordsAclEvaluateGetFieldSchema }),
})

export type RecordsAclEvaluateGetRightSchema = typeof RecordsAclEvaluateGetRightSchema.infer

export const RecordsPutRecordBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': 'string',
})

export type RecordsPutRecordBeanSchema = typeof RecordsPutRecordBeanSchema.infer

export const RecordsPutUpdateKeySchema = type({
  field: type('string').describe(
    'The field code of the unique key. Required, if `updateKey` will be specified.',
  ),
  value: type('string')
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('The value of the unique key. Required, if `updateKey` will be specified.'),
}).describe(
  'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
)

export type RecordsPutUpdateKeySchema = typeof RecordsPutUpdateKeySchema.infer

export const RecordsPutRecordFormSchema = type({
  'updateKey?': RecordsPutUpdateKeySchema,
  'record?': type({ '[string]': RecordWritableObjectSchema }).describe(
    'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
    ),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
    ),
})

export type RecordsPutRecordFormSchema = typeof RecordsPutRecordFormSchema.infer

export const RecordsPutUpsertRecordBeanSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'operation?': "'INSERT' | 'UPDATE'",
  'revision?': 'string',
})

export type RecordsPutUpsertRecordBeanSchema = typeof RecordsPutUpsertRecordBeanSchema.infer

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = type({
  action: type('string').describe(
    'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
  ),
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The Record ID.'),
  'assignee?': type('string').describe("The next Assignee. Specify the Assignee's log in name."),
  'revision?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
    ),
})

export type RecordsStatusPutRecordsStatusPutFormRecordSchema =
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema.infer

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'revision?': 'string',
})

export type RecordsStatusPutRecordsStatusPutOutputFormRecordSchema =
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema.infer

export const SearchPostFieldSchema = type({ 'code?': 'string', 'label?': 'string' })

export type SearchPostFieldSchema = typeof SearchPostFieldSchema.infer

export const SearchPostHitSchema = type({
  'messageComment?': type({
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
    'recipient?': type({ 'code?': 'string', 'name?': 'string' }),
    'commentId?': 'string',
  }),
  'attachment?': type({
    'createdAt?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'creator?': type(type({ 'code?': 'string', 'name?': 'string' })).or('null'),
    'name?': 'string',
    'fileKey?': 'string',
    'attachedTo?':
      "'RECORD' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT'",
  }),
  'snippets?': 'string[]',
  'record?': type({
    'recordId?': 'string',
    'spaceName?': 'string | null',
    'recordTitle?': 'string',
    'createdAt?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'spaceId?': 'string | null',
    'creator?': type(type({ 'code?': 'string', 'name?': 'string' })).or('null'),
    'matchedFields?': type(SearchPostFieldSchema).array(),
    'appName?': 'string',
    'appId?': 'string',
  }),
  'threadComment?': type({
    'spaceName?': 'string',
    'threadId?': 'string',
    'spaceId?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
    'replyId?': 'string | null',
    'commentId?': 'string',
    'threadName?': 'string',
  }),
  'peopleComment?': type({
    'owner?': type({ 'code?': 'string', 'name?': 'string' }),
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
    'replyId?': 'string | null',
    'commentId?': 'string',
  }),
  'recordComment?': type({
    'recordId?': 'string',
    'spaceName?': 'string | null',
    'recordTitle?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'spaceId?': 'string | null',
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
    'appName?': 'string',
    'appId?': 'string',
    'commentId?': 'string',
  }),
  'thread?': type({
    'spaceName?': 'string',
    'threadId?': 'string',
    'spaceId?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
    'threadName?': 'string',
  }),
  'type?':
    "'RECORD' | 'RECORD_COMMENT' | 'SPACE' | 'THREAD' | 'THREAD_COMMENT' | 'PEOPLE_COMMENT' | 'MESSAGE_COMMENT' | 'ATTACHMENT'",
  'url?': 'string',
  'space?': type({
    'spaceName?': 'string',
    'spaceId?': 'string',
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  }),
})

export type SearchPostHitSchema = typeof SearchPostHitSchema.infer

export const SearchPostQueryFormSchema = type({
  keywords: type('string[]').describe(
    'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
  ),
  operator: type("'AND' | 'OR' | 'NOT'").describe(
    'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
  ),
})

export type SearchPostQueryFormSchema = typeof SearchPostQueryFormSchema.infer

export const SearchPostScopeFormSchema = type({
  'codes?': type('string[]').describe(
    'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
  ),
  scope: type("'SPACE' | 'APP' | 'PEOPLE' | 'MESSAGE'").describe(
    'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
  ),
  'ids?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
    ),
})

export type SearchPostScopeFormSchema = typeof SearchPostScopeFormSchema.infer

export const SpaceGetAttachedAppSchema = type({
  'threadId?': 'string',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  'code?': 'string',
  'modifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'appId?': 'string',
  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
  'name?': 'string',
  'description?': 'string',
})

export type SpaceGetAttachedAppSchema = typeof SpaceGetAttachedAppSchema.infer

export const SpaceMembersGetGroupBeanSchema = type({
  'isAdmin?': 'boolean',
  'entity?': type({ 'code?': 'string', 'type?': 'string' }),
})

export type SpaceMembersGetGroupBeanSchema = typeof SpaceMembersGetGroupBeanSchema.infer

export const SpaceMembersGetOrganizationBeanSchema = type({
  'isAdmin?': 'boolean',
  'includeSubs?': 'boolean',
  'entity?': type({ 'code?': 'string', 'type?': 'string' }),
})

export type SpaceMembersGetOrganizationBeanSchema =
  typeof SpaceMembersGetOrganizationBeanSchema.infer

export const SpaceMembersGetUserBeanSchema = type({
  'isImplicit?': 'boolean',
  'isAdmin?': 'boolean',
  'entity?': type({ 'code?': 'string', 'type?': 'string' }),
})

export type SpaceMembersGetUserBeanSchema = typeof SpaceMembersGetUserBeanSchema.infer

export const SpaceMembersPutMemberFormSchema = type({
  'isAdmin?': type('boolean').describe(
    'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
  ),
  'includeSubs?': type('boolean').describe(
    'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
  ),
  entity: type({
    code: type('string').describe('The code of the entity.'),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION'").describe(
      'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
    ),
  }).describe('The entity information of the Space member.\nGuest users cannot be specified.'),
})

export type SpaceMembersPutMemberFormSchema = typeof SpaceMembersPutMemberFormSchema.infer

export const SpacesStatisticsGetSpaceFormSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'creator?': type({ 'code?': 'string', 'name?': 'string' }),
  'isGuest?': 'boolean',
  'modifiedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'memberCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'modifier?': type({ 'code?': 'string', 'name?': 'string' }),
  'name?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'isPrivate?': 'boolean',
  'administratorCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SpacesStatisticsGetSpaceFormSchema = typeof SpacesStatisticsGetSpaceFormSchema.infer

export const SpaceThreadCommentPostFileFormSchema = type({
  'width?': type('string').describe(
    'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
  ),
  fileKey: type('string').describe(
    'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
  ),
})

export type SpaceThreadCommentPostFileFormSchema = typeof SpaceThreadCommentPostFileFormSchema.infer

export const SpaceThreadCommentPostMentionFormSchema = type({
  code: type('string').describe(
    'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
  ),
  type: type("'USER' | 'ORGANIZATION' | 'GROUP'").describe(
    'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
  ),
})

export type SpaceThreadCommentPostMentionFormSchema =
  typeof SpaceThreadCommentPostMentionFormSchema.infer

export const TemplateSpacePostMemberFormSchema = type({
  'isAdmin?': type('boolean').describe(
    'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
  ),
  'includeSubs?': type('boolean').describe(
    'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
  ),
  entity: type({
    code: type('string').describe('The code of the entity.'),
    type: type("'USER' | 'GROUP' | 'ORGANIZATION'").describe(
      'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
    ),
  }).describe('The entity information of the Space member.\nGuest users cannot be specified.'),
})

export type TemplateSpacePostMemberFormSchema = typeof TemplateSpacePostMemberFormSchema.infer
