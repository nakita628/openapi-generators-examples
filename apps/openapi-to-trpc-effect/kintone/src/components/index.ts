import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const AppAclGetRightSchema = Schema.Struct({
  recordImportable: Schema.optionalKey(Schema.Boolean),
  appEditable: Schema.optionalKey(Schema.Boolean),
  recordExportable: Schema.optionalKey(Schema.Boolean),
  recordAddable: Schema.optionalKey(Schema.Boolean),
  recordViewable: Schema.optionalKey(Schema.Boolean),
  recordEditable: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  recordDeletable: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.NullOr(Schema.String)),
      type: Schema.optionalKey(Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])),
    }),
  ),
})

export type AppAclGetRightSchema = Schema.Schema.Type<typeof AppAclGetRightSchema>

export const AppAclPutRightSchema = Schema.Struct({
  recordImportable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    }),
  ),
  appEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    }),
  ),
  recordExportable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    }),
  ),
  recordAddable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    }),
  ),
  recordViewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    }),
  ),
  recordEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    }),
  ),
  recordDeletable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
      }),
    ),
    type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).annotate({
      description:
        'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permission is granted to.',
  }),
})

export type AppAclPutRightSchema = Schema.Schema.Type<typeof AppAclPutRightSchema>

export const AppActionsGetUrlMappingSchema = Schema.Struct({
  destField: Schema.optionalKey(Schema.String),
  srcType: Schema.optionalKey(Schema.Literal('RECORD_URL')),
})

export type AppActionsGetUrlMappingSchema = Schema.Schema.Type<typeof AppActionsGetUrlMappingSchema>

export const AppActionsGetFieldMappingSchema = Schema.Struct({
  destField: Schema.optionalKey(Schema.String),
  srcType: Schema.optionalKey(Schema.Literal('FIELD')),
  srcField: Schema.optionalKey(Schema.String),
})

export type AppActionsGetFieldMappingSchema = Schema.Schema.Type<
  typeof AppActionsGetFieldMappingSchema
>

export const AppActionsGetEntitySchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION'])),
})

export type AppActionsGetEntitySchema = Schema.Schema.Type<typeof AppActionsGetEntitySchema>

export const AppActionsGetActionSchema = Schema.Struct({
  mappings: Schema.optionalKey(
    Schema.Array(Schema.Union([AppActionsGetUrlMappingSchema, AppActionsGetFieldMappingSchema])),
  ),
  entities: Schema.optionalKey(Schema.Array(AppActionsGetEntitySchema)),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  destApp: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      code: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type AppActionsGetActionSchema = Schema.Schema.Type<typeof AppActionsGetActionSchema>

export const AppCustomizeGetFileContentFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String,
    contentType: Schema.optionalKey(Schema.String),
  }),
  type: Schema.Literals(['URL', 'FILE']),
})

export type AppCustomizeGetFileContentFormSchema = Schema.Schema.Type<
  typeof AppCustomizeGetFileContentFormSchema
>

export const AppCustomizeGetUrlContentFormSchema = Schema.Struct({
  type: Schema.Literals(['URL', 'FILE']),
  url: Schema.String,
})

export type AppCustomizeGetUrlContentFormSchema = Schema.Schema.Type<
  typeof AppCustomizeGetUrlContentFormSchema
>

export const AppFormFieldsGetCalcFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: Schema.optionalKey(Schema.Literals(['BEFORE', 'AFTER'])),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetCalcFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetCalcFieldFormSchema
>

export const AppFormFieldsGetCategoryFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetCategoryFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetCategoryFieldFormSchema
>

export const AppFormFieldsGetDateFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  unique: Schema.optionalKey(Schema.Boolean),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetDateFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetDateFieldFormSchema
>

export const AppFormFieldsGetDatetimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  unique: Schema.optionalKey(Schema.Boolean),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetDatetimeFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetDatetimeFieldFormSchema
>

export const AppFormFieldsGetDecimalFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  maxValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  unitPosition: Schema.optionalKey(Schema.Literals(['BEFORE', 'AFTER'])),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
  minValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  digit: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetDecimalFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetDecimalFieldFormSchema
>

export const AppFormFieldsGetEditorFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetEditorFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetEditorFieldFormSchema
>

export const AppFormFieldsGetEntityFormSchema = Schema.Struct({
  code: Schema.String,
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type AppFormFieldsGetEntityFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetEntityFormSchema
>

export const AppFormFieldsGetFieldMappingFormSchema = Schema.Struct({
  relatedField: Schema.optionalKey(Schema.String),
  field: Schema.optionalKey(Schema.String),
})

export type AppFormFieldsGetFieldMappingFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetFieldMappingFormSchema
>

export const AppFormFieldsGetFileFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  thumbnailSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetFileFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetFileFieldFormSchema
>

export const AppFormFieldsGetGroupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  openGroup: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetGroupFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetGroupFieldFormSchema
>

export const AppFormFieldsGetGroupSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetGroupSelectFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetGroupSelectFieldFormSchema
>

export const AppFormFieldsGetLinkFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.Literals(['WEB', 'CALL', 'MAIL'])),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetLinkFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetLinkFieldFormSchema
>

export const AppFormFieldsGetLookupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  lookup: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        lookupPickerFields: Schema.optionalKey(Schema.Array(Schema.String)),
        relatedKeyField: Schema.optionalKey(Schema.String),
        relatedApp: Schema.optionalKey(
          Schema.Struct({
            app: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            code: Schema.optionalKey(Schema.String),
          }),
        ),
        fieldMappings: Schema.optionalKey(Schema.Array(AppFormFieldsGetFieldMappingFormSchema)),
        sort: Schema.optionalKey(Schema.String),
        filterCond: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetLookupFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetLookupFieldFormSchema
>

export const AppFormFieldsGetModifiedAtFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type AppFormFieldsGetModifiedAtFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetModifiedAtFieldFormSchema
>

export const AppFormFieldsGetModifierFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type AppFormFieldsGetModifierFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetModifierFieldFormSchema
>

export const AppFormFieldsGetOptionFormSchema = Schema.Struct({
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
})

export type AppFormFieldsGetOptionFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetOptionFormSchema
>

export const AppFormFieldsGetMultipleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.Array(Schema.String)),
  options: Schema.optionalKey(Schema.Record(Schema.String, AppFormFieldsGetOptionFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  align: Schema.optionalKey(Schema.Literals(['HORIZONTAL', 'VERTICAL'])),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetMultipleCheckFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetMultipleCheckFieldFormSchema
>

export const AppFormFieldsGetMultipleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetMultipleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const AppFormFieldsGetMultipleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.Array(Schema.String)),
  options: Schema.optionalKey(Schema.Record(Schema.String, AppFormFieldsGetOptionFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetMultipleSelectFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetMultipleSelectFieldFormSchema
>

export const AppFormFieldsGetOrganizationSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetOrganizationSelectFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const AppFormFieldsGetRecordIdFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type AppFormFieldsGetRecordIdFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetRecordIdFieldFormSchema
>

export const AppFormFieldsGetReferenceTableFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  referenceTable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        condition: Schema.optionalKey(
          Schema.Struct({
            relatedField: Schema.optionalKey(Schema.String),
            field: Schema.optionalKey(Schema.String),
          }),
        ),
        size: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
        relatedApp: Schema.optionalKey(
          Schema.Struct({
            app: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            code: Schema.optionalKey(Schema.String),
          }),
        ),
        sort: Schema.optionalKey(Schema.String),
        filterCond: Schema.optionalKey(Schema.String),
        displayFields: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
})

export type AppFormFieldsGetReferenceTableFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetReferenceTableFieldFormSchema
>

export const AppFormFieldsGetSingleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  options: Schema.optionalKey(Schema.Record(Schema.String, AppFormFieldsGetOptionFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  align: Schema.optionalKey(Schema.Literals(['HORIZONTAL', 'VERTICAL'])),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetSingleCheckFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetSingleCheckFieldFormSchema
>

export const AppFormFieldsGetSingleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetSingleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetSingleLineTextFieldFormSchema
>

export const AppFormFieldsGetSingleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  options: Schema.optionalKey(Schema.Record(Schema.String, AppFormFieldsGetOptionFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetSingleSelectFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetSingleSelectFieldFormSchema
>

export const AppFormFieldsGetStatusAssigneeFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetStatusAssigneeFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const AppFormFieldsGetStatusFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetStatusFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetStatusFieldFormSchema
>

export const AppFormFieldsGetTimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetTimeFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetTimeFieldFormSchema
>

export const AppFormFieldsGetUserSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(AppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type AppFormFieldsGetUserSelectFieldFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetUserSelectFieldFormSchema
>

type AppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | Schema.Schema.Type<typeof AppFormFieldsGetCalcFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetCategoryFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetDateFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetDatetimeFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetDecimalFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetEditorFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetFileFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetGroupFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetGroupSelectFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetLinkFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetLookupFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetModifiedAtFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetModifierFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetMultipleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetMultipleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetMultipleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetOrganizationSelectFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetRecordIdFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetReferenceTableFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetSingleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetSingleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetSingleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetStatusAssigneeFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetStatusFieldFormSchema>
      | AppFormFieldsGetTableFormType
      | Schema.Schema.Type<typeof AppFormFieldsGetTimeFieldFormSchema>
      | Schema.Schema.Type<typeof AppFormFieldsGetUserSelectFieldFormSchema>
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

export const AppFormFieldsGetTableFormSchema: Schema.Codec<AppFormFieldsGetTableFormType, unknown> =
  Schema.Struct({
    noLabel: Schema.optionalKey(Schema.Boolean),
    code: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
    label: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 128, {
          expected: 'a string of at most 128 characters',
        }),
      ),
    ),
    fields: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.Union([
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
          Schema.suspend(() => AppFormFieldsGetTableFormSchema),
          AppFormFieldsGetTimeFieldFormSchema,
          AppFormFieldsGetUserSelectFieldFormSchema,
        ]),
      ),
    ),
    type: Schema.Literals([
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

export type AppFormFieldsGetTableFormSchema = Schema.Schema.Type<
  typeof AppFormFieldsGetTableFormSchema
>

export const AppFormLayoutGetCalcFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetCalcFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetCalcFieldSchema
>

export const AppFormLayoutGetCreatedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetCreatedAtFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetCreatedAtFieldSchema
>

export const AppFormLayoutGetCreatorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetCreatorFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetCreatorFieldSchema
>

export const AppFormLayoutGetDateFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetDateFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetDateFieldSchema
>

export const AppFormLayoutGetDatetimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetDatetimeFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetDatetimeFieldSchema
>

export const AppFormLayoutGetDecimalFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetDecimalFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetDecimalFieldSchema
>

export const AppFormLayoutGetEditorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetEditorFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetEditorFieldSchema
>

export const AppFormLayoutGetFileFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetFileFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetFileFieldSchema
>

export const AppFormLayoutGetLabelFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.Literals([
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

export type AppFormLayoutGetLabelFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetLabelFieldSchema
>

export const AppFormLayoutGetSingleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetSingleLineTextFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetSingleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetMultipleLineTextFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetMultipleLineTextFieldSchema
>

export const AppFormLayoutGetMultipleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetMultipleCheckFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetMultipleCheckFieldSchema
>

export const AppFormLayoutGetSingleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetSingleCheckFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetSingleCheckFieldSchema
>

export const AppFormLayoutGetSingleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetSingleSelectFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetSingleSelectFieldSchema
>

export const AppFormLayoutGetMultipleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetMultipleSelectFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetMultipleSelectFieldSchema
>

export const AppFormLayoutGetTimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetTimeFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetTimeFieldSchema
>

export const AppFormLayoutGetUserSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetUserSelectFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetUserSelectFieldSchema
>

export const AppFormLayoutGetLinkFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetLinkFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetLinkFieldSchema
>

export const AppFormLayoutGetLookupFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetLookupFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetLookupFieldSchema
>

export const AppFormLayoutGetReferenceTableFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetReferenceTableFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetReferenceTableFieldSchema
>

export const AppFormLayoutGetSpacerFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      height: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetSpacerFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetSpacerFieldSchema
>

export const AppFormLayoutGetHrFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetHrFieldSchema = Schema.Schema.Type<typeof AppFormLayoutGetHrFieldSchema>

export const AppFormLayoutGetRecordIdFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetRecordIdFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetRecordIdFieldSchema
>

export const AppFormLayoutGetModifierFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetModifierFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetModifierFieldSchema
>

export const AppFormLayoutGetModifiedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type AppFormLayoutGetModifiedAtFieldSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetModifiedAtFieldSchema
>

export const AppFormLayoutGetRowSchema = Schema.Struct({
  fields: Schema.Array(
    Schema.Union([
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
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetRowSchema = Schema.Schema.Type<typeof AppFormLayoutGetRowSchema>

export const AppFormLayoutGetGroupRowSchema = Schema.Struct({
  layout: Schema.optionalKey(Schema.Array(AppFormLayoutGetRowSchema)),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetGroupRowSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetGroupRowSchema
>

export const AppFormLayoutGetSubtableRowSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  fields: Schema.Array(
    Schema.Union([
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
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type AppFormLayoutGetSubtableRowSchema = Schema.Schema.Type<
  typeof AppFormLayoutGetSubtableRowSchema
>

export const AppNotificationsGeneralGetNotificationSchema = Schema.Struct({
  recordEdited: Schema.optionalKey(Schema.Boolean),
  recordAdded: Schema.optionalKey(Schema.Boolean),
  statusChanged: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
  fileImported: Schema.optionalKey(Schema.Boolean),
  commentAdded: Schema.optionalKey(Schema.Boolean),
})

export type AppNotificationsGeneralGetNotificationSchema = Schema.Schema.Type<
  typeof AppNotificationsGeneralGetNotificationSchema
>

export const AppNotificationsPerRecordGetTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type AppNotificationsPerRecordGetTargetSchema = Schema.Schema.Type<
  typeof AppNotificationsPerRecordGetTargetSchema
>

export const AppNotificationsPerRecordGetNotificationSchema = Schema.Struct({
  filterCond: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  targets: Schema.optionalKey(Schema.Array(AppNotificationsPerRecordGetTargetSchema)),
})

export type AppNotificationsPerRecordGetNotificationSchema = Schema.Schema.Type<
  typeof AppNotificationsPerRecordGetNotificationSchema
>

export const AppNotificationsReminderGetTimingRelativeSchema = Schema.Struct({
  hoursLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  code: Schema.optionalKey(Schema.String),
  daysLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AppNotificationsReminderGetTimingRelativeSchema = Schema.Schema.Type<
  typeof AppNotificationsReminderGetTimingRelativeSchema
>

export const AppNotificationsReminderGetTimingAbsoluteSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.String),
  daysLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AppNotificationsReminderGetTimingAbsoluteSchema = Schema.Schema.Type<
  typeof AppNotificationsReminderGetTimingAbsoluteSchema
>

export const AppNotificationsReminderGetTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type AppNotificationsReminderGetTargetSchema = Schema.Schema.Type<
  typeof AppNotificationsReminderGetTargetSchema
>

export const AppNotificationsReminderGetNotificationSchema = Schema.Struct({
  timing: Schema.optionalKey(
    Schema.Union([
      AppNotificationsReminderGetTimingRelativeSchema,
      AppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  targets: Schema.optionalKey(Schema.Array(AppNotificationsReminderGetTargetSchema)),
})

export type AppNotificationsReminderGetNotificationSchema = Schema.Schema.Type<
  typeof AppNotificationsReminderGetNotificationSchema
>

export const AppPluginsGetPluginFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type AppPluginsGetPluginFormSchema = Schema.Schema.Type<typeof AppPluginsGetPluginFormSchema>

export const AppReportsGetFieldAggregationSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['SUM', 'AVERAGE', 'MAX', 'MIN'])),
})

export type AppReportsGetFieldAggregationSchema = Schema.Schema.Type<
  typeof AppReportsGetFieldAggregationSchema
>

export const AppReportsGetGroupSchema = Schema.Struct({ code: Schema.optionalKey(Schema.String) })

export type AppReportsGetGroupSchema = Schema.Schema.Type<typeof AppReportsGetGroupSchema>

export const AppReportsGetGroupDateSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY'])),
})

export type AppReportsGetGroupDateSchema = Schema.Schema.Type<typeof AppReportsGetGroupDateSchema>

export const AppReportsGetGroupDateTimeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(
    Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
  ),
})

export type AppReportsGetGroupDateTimeSchema = Schema.Schema.Type<
  typeof AppReportsGetGroupDateTimeSchema
>

export const AppReportsGetGroupTimeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(Schema.Literals(['HOUR', 'MINUTE'])),
})

export type AppReportsGetGroupTimeSchema = Schema.Schema.Type<typeof AppReportsGetGroupTimeSchema>

export const AppReportsGetPeriodDaySchema = Schema.Struct({
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('DAY')),
})

export type AppReportsGetPeriodDaySchema = Schema.Schema.Type<typeof AppReportsGetPeriodDaySchema>

export const AppReportsGetPeriodHourSchema = Schema.Struct({
  every: Schema.optionalKey(Schema.Literal('HOUR')),
  minute: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type AppReportsGetPeriodHourSchema = Schema.Schema.Type<typeof AppReportsGetPeriodHourSchema>

export const AppReportsGetPeriodMonthSchema = Schema.Struct({
  dayOfMonth: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('MONTH')),
})

export type AppReportsGetPeriodMonthSchema = Schema.Schema.Type<
  typeof AppReportsGetPeriodMonthSchema
>

export const AppReportsGetPeriodQuarterSchema = Schema.Struct({
  dayOfMonth: Schema.optionalKey(Schema.String),
  pattern: Schema.optionalKey(
    Schema.Literals(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('QUARTER')),
})

export type AppReportsGetPeriodQuarterSchema = Schema.Schema.Type<
  typeof AppReportsGetPeriodQuarterSchema
>

export const AppReportsGetPeriodWeekSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('WEEK')),
})

export type AppReportsGetPeriodWeekSchema = Schema.Schema.Type<typeof AppReportsGetPeriodWeekSchema>

export const AppReportsGetPeriodYearSchema = Schema.Struct({
  month: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dayOfMonth: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('YEAR')),
})

export type AppReportsGetPeriodYearSchema = Schema.Schema.Type<typeof AppReportsGetPeriodYearSchema>

export const AppReportsGetRecordAggregationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('COUNT')),
})

export type AppReportsGetRecordAggregationSchema = Schema.Schema.Type<
  typeof AppReportsGetRecordAggregationSchema
>

export const AppReportsGetSortSchema = Schema.Struct({
  by: Schema.optionalKey(Schema.Literals(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'])),
  order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
})

export type AppReportsGetSortSchema = Schema.Schema.Type<typeof AppReportsGetSortSchema>

export const AppReportsGetReportSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        period: Schema.optionalKey(
          Schema.Union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
        ),
        active: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  chartType: Schema.optionalKey(
    Schema.Literals([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
    ),
  ),
  sorts: Schema.optionalKey(Schema.Array(AppReportsGetSortSchema)),
})

export type AppReportsGetReportSchema = Schema.Schema.Type<typeof AppReportsGetReportSchema>

export const AppReportsGetReportWithChartModeSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        period: Schema.optionalKey(
          Schema.Union([
            AppReportsGetPeriodYearSchema,
            AppReportsGetPeriodQuarterSchema,
            AppReportsGetPeriodMonthSchema,
            AppReportsGetPeriodWeekSchema,
            AppReportsGetPeriodDaySchema,
            AppReportsGetPeriodHourSchema,
          ]),
        ),
        active: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  chartType: Schema.optionalKey(
    Schema.Literals([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        AppReportsGetGroupSchema,
        AppReportsGetGroupDateTimeSchema,
        AppReportsGetGroupDateSchema,
        AppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  chartMode: Schema.optionalKey(Schema.Literals(['NORMAL', 'STACKED', 'PERCENTAGE'])),
  filterCond: Schema.optionalKey(Schema.String),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([AppReportsGetRecordAggregationSchema, AppReportsGetFieldAggregationSchema]),
    ),
  ),
  sorts: Schema.optionalKey(Schema.Array(AppReportsGetSortSchema)),
})

export type AppReportsGetReportWithChartModeSchema = Schema.Schema.Type<
  typeof AppReportsGetReportWithChartModeSchema
>

export const AppSettingsGetIconFileFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String,
    contentType: Schema.optionalKey(Schema.String),
  }),
  type: Schema.Literals(['FILE', 'PRESET']),
})

export type AppSettingsGetIconFileFormSchema = Schema.Schema.Type<
  typeof AppSettingsGetIconFileFormSchema
>

export const AppSettingsGetIconPresetFormSchema = Schema.Struct({
  type: Schema.Literals(['FILE', 'PRESET']),
  key: Schema.Literals([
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

export type AppSettingsGetIconPresetFormSchema = Schema.Schema.Type<
  typeof AppSettingsGetIconPresetFormSchema
>

export const AppSettingsGetNumberPrecisionSchema = Schema.Struct({
  roundingMode: Schema.optionalKey(Schema.Literals(['HALF_EVEN', 'UP', 'DOWN'])),
  decimalPlaces: Schema.optionalKey(Schema.String),
  digits: Schema.optionalKey(Schema.String),
})

export type AppSettingsGetNumberPrecisionSchema = Schema.Schema.Type<
  typeof AppSettingsGetNumberPrecisionSchema
>

export const AppSettingsGetTitleFieldSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  selectionMode: Schema.Literals(['AUTO', 'MANUAL']),
})

export type AppSettingsGetTitleFieldSchema = Schema.Schema.Type<
  typeof AppSettingsGetTitleFieldSchema
>

export const AppsGetAppWithSpaceIdFormSchema = Schema.Struct({
  threadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  spaceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  code: Schema.optionalKey(Schema.String),
  modifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  appId: Schema.optionalKey(Schema.String),
  modifier: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
})

export type AppsGetAppWithSpaceIdFormSchema = Schema.Schema.Type<
  typeof AppsGetAppWithSpaceIdFormSchema
>

export const AppsStatisticsGetAppFormSchema = Schema.Struct({
  fieldCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  customized: Schema.optionalKey(Schema.Boolean),
  modifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  recordCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  modifier: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  apiTokenCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  space: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  recordUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  webhookCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dailyRequestCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  appGroup: Schema.optionalKey(Schema.String),
  storageUsage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.Literals(['NOT_ACTIVATED', 'ACTIVATED', 'CHANGED'])),
})

export type AppsStatisticsGetAppFormSchema = Schema.Schema.Type<
  typeof AppsStatisticsGetAppFormSchema
>

export const AppStatusGetExecutableUserEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type AppStatusGetExecutableUserEntityFormSchema = Schema.Schema.Type<
  typeof AppStatusGetExecutableUserEntityFormSchema
>

export const AppStatusGetActionFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  executableUser: Schema.optionalKey(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.Array(AppStatusGetExecutableUserEntityFormSchema)),
    }),
  ),
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  filterCond: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type AppStatusGetActionFormSchema = Schema.Schema.Type<typeof AppStatusGetActionFormSchema>

export const AppStatusGetAssigneeEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.NullOr(Schema.String)),
      type: Schema.optionalKey(
        Schema.Literals([
          'USER',
          'GROUP',
          'ORGANIZATION',
          'FIELD_ENTITY',
          'CREATOR',
          'CUSTOM_FIELD',
        ]),
      ),
    }),
  ),
})

export type AppStatusGetAssigneeEntityFormSchema = Schema.Schema.Type<
  typeof AppStatusGetAssigneeEntityFormSchema
>

export const AppStatusGetStateFormSchema = Schema.Struct({
  instructions: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  assignee: Schema.optionalKey(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.Array(AppStatusGetAssigneeEntityFormSchema)),
      type: Schema.optionalKey(Schema.Literals(['ONE', 'ALL', 'ANY'])),
    }),
  ),
})

export type AppStatusGetStateFormSchema = Schema.Schema.Type<typeof AppStatusGetStateFormSchema>

export const AppViewsGetBuiltinCalendarViewOutputFormSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type AppViewsGetBuiltinCalendarViewOutputFormSchema = Schema.Schema.Type<
  typeof AppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const AppViewsGetBuiltinListViewOutputFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type AppViewsGetBuiltinListViewOutputFormSchema = Schema.Schema.Type<
  typeof AppViewsGetBuiltinListViewOutputFormSchema
>

export const AppViewsGetCalendarViewOutputFormSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
})

export type AppViewsGetCalendarViewOutputFormSchema = Schema.Schema.Type<
  typeof AppViewsGetCalendarViewOutputFormSchema
>

export const AppViewsGetCustomViewOutputFormSchema = Schema.Struct({
  pager: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  html: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  device: Schema.optionalKey(Schema.Literals(['DESKTOP', 'ANY'])),
})

export type AppViewsGetCustomViewOutputFormSchema = Schema.Schema.Type<
  typeof AppViewsGetCustomViewOutputFormSchema
>

export const AppViewsGetListViewOutputFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
})

export type AppViewsGetListViewOutputFormSchema = Schema.Schema.Type<
  typeof AppViewsGetListViewOutputFormSchema
>

export const BulkRequestPostRecordAssigneesPutFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  assignees: Schema.Array(Schema.String),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BulkRequestPostRecordAssigneesPutFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordAssigneesPutFormSchema
>

export const BulkRequestPostRecordAssigneesPutOutputFormSchema = Schema.Struct({
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordAssigneesPutOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordAssigneesPutOutputFormSchema
>

export const BulkRequestPostRecordBeanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordBeanSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordBeanSchema
>

export const BulkRequestPostUpdateKeySchema = Schema.Struct({
  field: Schema.String,
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ),
})

export type BulkRequestPostUpdateKeySchema = Schema.Schema.Type<
  typeof BulkRequestPostUpdateKeySchema
>

export const SingleFileSimpleValueSchema = Schema.Struct({
  size: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  fileKey: Schema.String,
  contentType: Schema.optionalKey(Schema.String),
})

export type SingleFileSimpleValueSchema = Schema.Schema.Type<typeof SingleFileSimpleValueSchema>

export const GroupEntitySimpleValueSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.optionalKey(Schema.String),
})

export type GroupEntitySimpleValueSchema = Schema.Schema.Type<typeof GroupEntitySimpleValueSchema>

export const OrganizationEntitySimpleValueSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.optionalKey(Schema.String),
})

export type OrganizationEntitySimpleValueSchema = Schema.Schema.Type<
  typeof OrganizationEntitySimpleValueSchema
>

export const UserEntitySimpleValueSchema = Schema.Struct({
  code: Schema.String,
  name: Schema.optionalKey(Schema.String),
})

export type UserEntitySimpleValueSchema = Schema.Schema.Type<typeof UserEntitySimpleValueSchema>

type RecordWritableObjectType =
  | { type?: 'CHECK_BOX'; value: readonly string[] }
  | { type?: 'DATE'; value?: string | null }
  | { type?: 'DATETIME'; value?: string | null }
  | { type?: 'NUMBER'; value?: string }
  | { type?: 'RICH_TEXT'; value?: string }
  | { type?: 'FILE'; value: readonly Schema.Schema.Type<typeof SingleFileSimpleValueSchema>[] }
  | {
      type?: 'GROUP_SELECT'
      value: readonly Schema.Schema.Type<typeof GroupEntitySimpleValueSchema>[]
    }
  | { type?: 'LINK'; value?: string }
  | { type?: 'MULTI_LINE_TEXT'; value?: string }
  | { type?: 'MULTI_SELECT'; value: readonly string[] }
  | {
      type?: 'ORGANIZATION_SELECT'
      value: readonly Schema.Schema.Type<typeof OrganizationEntitySimpleValueSchema>[]
    }
  | { type?: 'RADIO_BUTTON'; value?: string }
  | {
      type?: 'SUBTABLE'
      value?: readonly Schema.Schema.Type<typeof SimpleRowWritableValueSchema>[]
    }
  | { type?: 'SINGLE_LINE_TEXT'; value?: string }
  | { type?: 'DROP_DOWN'; value?: string | null }
  | { type?: 'TIME'; value?: string | null }
  | {
      type?: 'USER_SELECT'
      value: readonly Schema.Schema.Type<typeof UserEntitySimpleValueSchema>[]
    }

export const RecordWritableObjectSchema: Schema.Codec<RecordWritableObjectType, unknown> =
  Schema.Union([
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('CHECK_BOX')),
      value: Schema.Array(Schema.String),
    }).annotate({ description: 'Check box' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('DATE')),
      value: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
    }).annotate({ description: 'Date' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('DATETIME')),
      value: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    }).annotate({ description: 'Date and time' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('NUMBER')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Number' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('RICH_TEXT')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Rich text' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('FILE')),
      value: Schema.Array(SingleFileSimpleValueSchema),
    }).annotate({ description: 'Attachment' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('GROUP_SELECT')),
      value: Schema.Array(GroupEntitySimpleValueSchema),
    }).annotate({ description: 'Group Selection' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('LINK')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Link' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('MULTI_LINE_TEXT')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Text area' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('MULTI_SELECT')),
      value: Schema.Array(Schema.String),
    }).annotate({ description: 'Multi-choice' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('ORGANIZATION_SELECT')),
      value: Schema.Array(OrganizationEntitySimpleValueSchema),
    }).annotate({ description: 'Department Selection' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('RADIO_BUTTON')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Radio button' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('SUBTABLE')),
      value: Schema.optionalKey(Schema.Array(Schema.suspend(() => SimpleRowWritableValueSchema))),
    }).annotate({ description: 'Table' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('SINGLE_LINE_TEXT')),
      value: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Text' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('DROP_DOWN')),
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }).annotate({ description: 'Drop-down' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('TIME')),
      value: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }).annotate({ description: 'Time' }),
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('USER_SELECT')),
      value: Schema.Array(UserEntitySimpleValueSchema),
    }).annotate({ description: 'User selection' }),
  ]).annotate({
    description:
      'The value of a single field when writing a record.\n\n**Always an object with a `value` property, never a bare value.**\n\n```\ncorrect: { "fieldCode": { "value": "ABC" } }\nwrong:   { "fieldCode": "ABC" }\n```\n\nSending a bare value returns HTTP 400. `type` is optional; when omitted, the App\'s field settings are used.\n\nThe shape of `value` depends on the field type, which `GET /k/v1/app/form/fields.json` reports:\n\n| Field type | shape of `value` |\n|---|---|\n| Single-line text, Multi-line text, Rich text, Link, Number, Date, Time, Date and time, Drop-down, Radio button | string — numbers and dates are strings too, e.g. `"1200000"`, `"2026-08-31"` |\n| Check box, Multi-choice | array of strings, each matching one of the App\'s choices exactly |\n| User selection, Department selection, Group selection | array of `{ "code": "..." }` |\n| Attachment | array of `{ "fileKey": "..." }` — upload the file first to obtain a key |\n| Table | array of `{ "id": "...", "value": { "<fieldCode>": { "value": ... } } }` |\n\nTo clear a field, send an empty string for the text-like types, or an empty array for the array types.\n\n**A field code that does not exist in the App is silently ignored.** The request still returns HTTP 200 and a new revision, so a typo looks like success even though nothing changed. Copy the codes from `GET /k/v1/app/form/fields.json` exactly.\n\n**Table and Attachment fields are replaced, not merged.** When updating an existing record, every table row and every `fileKey` the request does not list is deleted. To change one cell of a table, send the whole table including the `id` of each row to keep. Fields left out of the request entirely are untouched.',
  })

export type RecordWritableObjectSchema = Schema.Schema.Type<typeof RecordWritableObjectSchema>

type SimpleRowWritableValueType = {
  id?: string
  value?: { [key: string]: Schema.Schema.Type<typeof RecordWritableObjectSchema> }
}

export const SimpleRowWritableValueSchema: Schema.Codec<SimpleRowWritableValueType, unknown> =
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    value: Schema.optionalKey(
      Schema.Record(
        Schema.String,
        Schema.suspend(() => RecordWritableObjectSchema),
      ),
    ),
  }).annotate({
    description:
      'One row of a table when writing a record.\n\nInclude the `id` of an existing row to keep that row; omit `id` to add a new row. Rows the request does not list are deleted.\n\n`value` is keyed by the field codes inside the table, and each cell follows the same `{"value": ...}` rule as a top-level field.',
  })

export type SimpleRowWritableValueSchema = Schema.Schema.Type<typeof SimpleRowWritableValueSchema>

export const BulkRequestPostRecordFormSchema = Schema.Struct({
  updateKey: Schema.optionalKey(BulkRequestPostUpdateKeySchema),
  record: Schema.optionalKey(Schema.Record(Schema.String, RecordWritableObjectSchema)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BulkRequestPostRecordFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordFormSchema
>

export const BulkRequestPostRecordPostFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  record: Schema.Record(Schema.String, RecordWritableObjectSchema),
})

export type BulkRequestPostRecordPostFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordPostFormSchema
>

export const BulkRequestPostRecordPostOutputFormSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordPostOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordPostOutputFormSchema
>

export const BulkRequestPostRecordPutFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  updateKey: Schema.optionalKey(BulkRequestPostUpdateKeySchema),
  record: Schema.optionalKey(Schema.Record(Schema.String, RecordWritableObjectSchema)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BulkRequestPostRecordPutFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordPutFormSchema
>

export const BulkRequestPostRecordPutOutputFormSchema = Schema.Struct({
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordPutOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordPutOutputFormSchema
>

export const BulkRequestPostRecordsDeleteFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ids: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type BulkRequestPostRecordsDeleteFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsDeleteFormSchema
>

export const BulkRequestPostRecordsDeleteOutputFormSchema = Schema.Unknown

export type BulkRequestPostRecordsDeleteOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsDeleteOutputFormSchema
>

export const BulkRequestPostRecordsPostFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  records: Schema.Array(Schema.Record(Schema.String, RecordWritableObjectSchema)),
})

export type BulkRequestPostRecordsPostFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsPostFormSchema
>

export const BulkRequestPostRecordsPostOutputFormSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  revisions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
})

export type BulkRequestPostRecordsPostOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsPostOutputFormSchema
>

export const BulkRequestPostRecordsPutFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  records: Schema.Array(BulkRequestPostRecordFormSchema),
  upsert: Schema.optionalKey(Schema.Boolean),
})

export type BulkRequestPostRecordsPutFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsPutFormSchema
>

export const BulkRequestPostUpsertRecordBeanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  operation: Schema.optionalKey(Schema.Literals(['INSERT', 'UPDATE'])),
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostUpsertRecordBeanSchema = Schema.Schema.Type<
  typeof BulkRequestPostUpsertRecordBeanSchema
>

export const BulkRequestPostRecordsPutOutputFormSchema = Schema.Struct({
  records: Schema.optionalKey(
    Schema.Union([
      Schema.Array(BulkRequestPostRecordBeanSchema),
      Schema.Array(BulkRequestPostUpsertRecordBeanSchema),
    ]),
  ),
})

export type BulkRequestPostRecordsPutOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsPutOutputFormSchema
>

export const BulkRequestPostRecordsStatusPutFormRecordSchema = Schema.Struct({
  action: Schema.String,
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  assignee: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BulkRequestPostRecordsStatusPutFormRecordSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsStatusPutFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  records: Schema.Array(BulkRequestPostRecordsStatusPutFormRecordSchema),
})

export type BulkRequestPostRecordsStatusPutFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsStatusPutFormSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormRecordSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordsStatusPutOutputFormRecordSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsStatusPutOutputFormRecordSchema
>

export const BulkRequestPostRecordsStatusPutOutputFormSchema = Schema.Struct({
  records: Schema.optionalKey(Schema.Array(BulkRequestPostRecordsStatusPutOutputFormRecordSchema)),
})

export type BulkRequestPostRecordsStatusPutOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordsStatusPutOutputFormSchema
>

export const BulkRequestPostRecordStatusPutFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  action: Schema.String,
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  assignee: Schema.optionalKey(Schema.String),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type BulkRequestPostRecordStatusPutFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordStatusPutFormSchema
>

export const BulkRequestPostRecordStatusPutOutputFormSchema = Schema.Struct({
  revision: Schema.optionalKey(Schema.String),
})

export type BulkRequestPostRecordStatusPutOutputFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRecordStatusPutOutputFormSchema
>

export const BulkRequestPostRequestFormSchema = Schema.Struct({
  method: Schema.String.annotate({ description: 'The API method for the request.' }),
  payload: Schema.Union([
    BulkRequestPostRecordPostFormSchema,
    BulkRequestPostRecordPutFormSchema,
    BulkRequestPostRecordStatusPutFormSchema,
    BulkRequestPostRecordAssigneesPutFormSchema,
    BulkRequestPostRecordsDeleteFormSchema,
    BulkRequestPostRecordsPostFormSchema,
    BulkRequestPostRecordsPutFormSchema,
    BulkRequestPostRecordsStatusPutFormSchema,
  ]).annotate({
    description:
      'The parameters to be passed onto the API of the request.\nContents and formats will change depending on the API.',
  }),
  api: Schema.String.annotate({ description: 'The path of the API for the request.' }),
})

export type BulkRequestPostRequestFormSchema = Schema.Schema.Type<
  typeof BulkRequestPostRequestFormSchema
>

export const CalcSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('CALC'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Calculated',
  jsonSchemaExamples: [{ type: 'CALC', value: '777888999' }],
})

export type CalcSimpleValueSchema = Schema.Schema.Type<typeof CalcSimpleValueSchema>

export const CategorySimpleValueSchema = Schema.Struct({
  type: Schema.Literal('CATEGORY'),
  value: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({
  description: 'Categories',
  jsonSchemaExamples: [{ type: 'CATEGORY', value: ['category1', 'category2'] }],
})

export type CategorySimpleValueSchema = Schema.Schema.Type<typeof CategorySimpleValueSchema>

export const CheckBoxSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('CHECK_BOX'),
  value: Schema.Array(Schema.String),
}).annotate({
  description: 'Check box',
  jsonSchemaExamples: [{ type: 'CHECK_BOX', value: ['Choice 1', 'Choice 2'] }],
})

export type CheckBoxSimpleValueSchema = Schema.Schema.Type<typeof CheckBoxSimpleValueSchema>

export const CreatedTimeSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('CREATED_TIME'),
  value: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
}).annotate({
  description: 'Created datetime',
  jsonSchemaExamples: [{ type: 'CREATED_TIME', value: '2015-01-22T15:07:00Z' }],
})

export type CreatedTimeSimpleValueSchema = Schema.Schema.Type<typeof CreatedTimeSimpleValueSchema>

export const CreatorSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('CREATOR'),
  value: UserEntitySimpleValueSchema,
}).annotate({
  description: 'Created by',
  jsonSchemaExamples: [{ type: 'CREATOR', value: { code: 'john-d', name: 'John Doe' } }],
})

export type CreatorSimpleValueSchema = Schema.Schema.Type<typeof CreatorSimpleValueSchema>

export const DateSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('DATE'),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
}).annotate({ description: 'Date', jsonSchemaExamples: [{ type: 'DATE', value: '2015-04-15' }] })

export type DateSimpleValueSchema = Schema.Schema.Type<typeof DateSimpleValueSchema>

export const DatetimeSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('DATETIME'),
  value: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({
  description: 'Date and time',
  jsonSchemaExamples: [{ type: 'DATETIME', value: '2015-03-17T10:20:00Z' }],
})

export type DatetimeSimpleValueSchema = Schema.Schema.Type<typeof DatetimeSimpleValueSchema>

export const DecimalSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('NUMBER'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Number', jsonSchemaExamples: [{ type: 'NUMBER', value: '777' }] })

export type DecimalSimpleValueSchema = Schema.Schema.Type<typeof DecimalSimpleValueSchema>

export const EditorSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('RICH_TEXT'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Rich text' })

export type EditorSimpleValueSchema = Schema.Schema.Type<typeof EditorSimpleValueSchema>

export const FieldAclGetEntityRightSchema = Schema.Struct({
  accessibility: Schema.optionalKey(Schema.Literals(['WRITE', 'READ', 'NONE'])),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type FieldAclGetEntityRightSchema = Schema.Schema.Type<typeof FieldAclGetEntityRightSchema>

export const FieldAclGetRightSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  entities: Schema.optionalKey(Schema.Array(FieldAclGetEntityRightSchema)),
})

export type FieldAclGetRightSchema = Schema.Schema.Type<typeof FieldAclGetRightSchema>

export const FieldAclPutFieldRightEntitySchema = Schema.Struct({
  accessibility: Schema.Literals(['WRITE', 'READ', 'NONE']).annotate({
    description:
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
  }),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
      }),
    ),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permission is granted to.',
  }),
})

export type FieldAclPutFieldRightEntitySchema = Schema.Schema.Type<
  typeof FieldAclPutFieldRightEntitySchema
>

export const FieldAclPutRightSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'The field code of the field to set permissions around.',
  }),
  entities: Schema.Array(FieldAclPutFieldRightEntitySchema).annotate({
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
})

export type FieldAclPutRightSchema = Schema.Schema.Type<typeof FieldAclPutRightSchema>

export const FileSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('FILE'),
  value: Schema.Array(SingleFileSimpleValueSchema),
}).annotate({
  description: 'Attachment',
  jsonSchemaExamples: [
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

export type FileSimpleValueSchema = Schema.Schema.Type<typeof FileSimpleValueSchema>

export const FormGetBultinPropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetBultinPropertiesSchema = Schema.Schema.Type<typeof FormGetBultinPropertiesSchema>

export const FormGetCalcSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  displayScale: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetCalcSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetCalcSimplePropertiesSchema
>

export const FormGetDateSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetDateSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetDateSimplePropertiesSchema
>

export const FormGetDatetimeSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetDatetimeSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetDatetimeSimplePropertiesSchema
>

export const FormGetDecimalSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  maxValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unitPosition: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
  minValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  displayScale: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  digit: Schema.optionalKey(Schema.Boolean),
})

export type FormGetDecimalSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetDecimalSimplePropertiesSchema
>

export const FormGetEditorSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetEditorSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetEditorSimplePropertiesSchema
>

export const FormGetFileSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetFileSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetFileSimplePropertiesSchema
>

export const FormGetGroupSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetGroupSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetGroupSelectSimplePropertiesSchema
>

export const FormGetLabelPropertiesSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetLabelPropertiesSchema = Schema.Schema.Type<typeof FormGetLabelPropertiesSchema>

export const FormGetLayoutPropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetLayoutPropertiesSchema = Schema.Schema.Type<typeof FormGetLayoutPropertiesSchema>

export const FormGetLinkSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.Literals(['WEB', 'CALL', 'MAIL'])),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  maxLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetLinkSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetLinkSimplePropertiesSchema
>

export const FormGetLookupSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  relatedApp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetLookupSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetLookupSimplePropertiesSchema
>

export const FormGetMultipleLineTextSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetMultipleLineTextSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetMultipleLineTextSimplePropertiesSchema
>

export const FormGetMultipleSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetMultipleSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetMultipleSelectSimplePropertiesSchema
>

export const FormGetOrganizationSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetOrganizationSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetOrganizationSelectSimplePropertiesSchema
>

export const FormGetReferenceTableLayoutPropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  relatedApp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetReferenceTableLayoutPropertiesSchema = Schema.Schema.Type<
  typeof FormGetReferenceTableLayoutPropertiesSchema
>

export const FormGetSingleLineTextSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  maxLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetSingleLineTextSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetSingleLineTextSimplePropertiesSchema
>

export const FormGetSingleSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetSingleSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetSingleSelectSimplePropertiesSchema
>

export const FormGetSpacerPropertiesSchema = Schema.Struct({
  elementId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetSpacerPropertiesSchema = Schema.Schema.Type<typeof FormGetSpacerPropertiesSchema>

export const FormGetTimeSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetTimeSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetTimeSimplePropertiesSchema
>

export const FormGetUserSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type FormGetUserSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof FormGetUserSelectSimplePropertiesSchema
>

type FormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: readonly (
    | Schema.Schema.Type<typeof FormGetLayoutPropertiesSchema>
    | Schema.Schema.Type<typeof FormGetLabelPropertiesSchema>
    | Schema.Schema.Type<typeof FormGetBultinPropertiesSchema>
    | Schema.Schema.Type<typeof FormGetCalcSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetDateSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetDatetimeSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetDecimalSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetEditorSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetFileSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetLinkSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetMultipleLineTextSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetMultipleSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetSingleLineTextSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetSingleSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetTimeSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetUserSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetOrganizationSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetGroupSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetLookupSimplePropertiesSchema>
    | Schema.Schema.Type<typeof FormGetReferenceTableLayoutPropertiesSchema>
    | FormGetSubTableLayoutPropertiesType
    | Schema.Schema.Type<typeof FormGetSpacerPropertiesSchema>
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

export const FormGetSubTableLayoutPropertiesSchema: Schema.Codec<
  FormGetSubTableLayoutPropertiesType,
  unknown
> = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        Schema.suspend(() => FormGetSubTableLayoutPropertiesSchema),
        FormGetSpacerPropertiesSchema,
      ]),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type FormGetSubTableLayoutPropertiesSchema = Schema.Schema.Type<
  typeof FormGetSubTableLayoutPropertiesSchema
>

export const GroupSelectSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('GROUP_SELECT'),
  value: Schema.Array(GroupEntitySimpleValueSchema),
}).annotate({
  description: 'Group Selection',
  jsonSchemaExamples: [
    {
      type: 'GROUP_SELECT',
      value: [
        { code: 'project_manager', name: 'Project Manager' },
        { code: 'team_leader', name: 'Team Leader' },
      ],
    },
  ],
})

export type GroupSelectSimpleValueSchema = Schema.Schema.Type<typeof GroupSelectSimpleValueSchema>

export const GuestsPostGuestUserFormSchema = Schema.Struct({
  division: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        "The Department name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  callto: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'The Skype Name of the Guest user.\nThe maximum limit is 256 characters.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The profile image of the Guest user.\nSpecify a fileKey of an uploaded file. fileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.\nIf ignored, a default image will be set.',
    }),
  ),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'The log in password of the Guest user.' }),
  code: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email address (log in name) of the Guest user.' }),
  phone: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        "The Phone number to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  timezone: Schema.String.annotate({ description: 'The timezone of the Guest user.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({ description: 'The display name of the user.\nMust be between 1 - 128 characters.' }),
  surNameReading: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The Phonetic Surname settings of the Guest User. The maximum limit is 64 characters.',
    }),
  ),
  company: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        "The Company name to display on the Guest User's profile.\nThe maximum limit is 100 characters.",
    }),
  ),
  locale: Schema.optionalKey(Schema.String),
  givenNameReading: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The Phonetic Given Name settings of the Guest User. The maximum limit is 64 characters.',
    }),
  ),
})

export type GuestsPostGuestUserFormSchema = Schema.Schema.Type<typeof GuestsPostGuestUserFormSchema>

export const KintoneErrorSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'Error ID. Provide this when contacting support.' }),
  code: Schema.String.annotate({
    description: 'A code that represents the type of error (e.g. CB_IJ01, GAIA_IL26).',
  }),
  message: Schema.String.annotate({
    description:
      'Error message. The output language depends on the display-language setting of the user who executed the API.',
  }),
}).annotate({
  description: 'Common error response of the Kintone REST API (shared body across all APIs).',
})

export type KintoneErrorSchema = Schema.Schema.Type<typeof KintoneErrorSchema>

export const LinkSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('LINK'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Link',
  jsonSchemaExamples: [{ type: 'LINK', value: 'https://www.kintone.com/' }],
})

export type LinkSimpleValueSchema = Schema.Schema.Type<typeof LinkSimpleValueSchema>

export const ModifiedAtSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('UPDATED_TIME'),
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({
  description: 'Updated datetime',
  jsonSchemaExamples: [{ type: 'UPDATED_TIME', value: '2015-01-22T15:07:00Z' }],
})

export type ModifiedAtSimpleValueSchema = Schema.Schema.Type<typeof ModifiedAtSimpleValueSchema>

export const ModifierSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('MODIFIER'),
  value: Schema.Struct({ code: Schema.String, name: Schema.optionalKey(Schema.String) }),
}).annotate({
  description: 'Updated by',
  jsonSchemaExamples: [{ type: 'MODIFIER', value: { code: 'john-d', name: 'John Doe' } }],
})

export type ModifierSimpleValueSchema = Schema.Schema.Type<typeof ModifierSimpleValueSchema>

export const MultipleLineTextSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('MULTI_LINE_TEXT'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Text area',
  jsonSchemaExamples: [{ type: 'MULTI_LINE_TEXT', value: 'Hello\\nKintone' }],
})

export type MultipleLineTextSimpleValueSchema = Schema.Schema.Type<
  typeof MultipleLineTextSimpleValueSchema
>

export const MultipleSelectSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('MULTI_SELECT'),
  value: Schema.Array(Schema.String),
}).annotate({
  description: 'Multi-choice',
  jsonSchemaExamples: [{ type: 'MULTI_SELECT', value: ['Choice 1', 'Choice 2'] }],
})

export type MultipleSelectSimpleValueSchema = Schema.Schema.Type<
  typeof MultipleSelectSimpleValueSchema
>

export const OrganizationSelectSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('ORGANIZATION_SELECT'),
  value: Schema.Array(OrganizationEntitySimpleValueSchema),
}).annotate({
  description: 'Department Selection',
  jsonSchemaExamples: [
    {
      type: 'ORGANIZATION_SELECT',
      value: [
        { code: 'human_resources', name: 'Human Resources' },
        { code: 'sales', name: 'Sales' },
      ],
    },
  ],
})

export type OrganizationSelectSimpleValueSchema = Schema.Schema.Type<
  typeof OrganizationSelectSimpleValueSchema
>

export const PluginAppsGetAppDtoSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type PluginAppsGetAppDtoSchema = Schema.Schema.Type<typeof PluginAppsGetAppDtoSchema>

export const PluginsGetPluginDtoSchema = Schema.Struct({
  isMarketPlugin: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type PluginsGetPluginDtoSchema = Schema.Schema.Type<typeof PluginsGetPluginDtoSchema>

export const PluginsRequiredGetPluginDtoSchema = Schema.Struct({
  isMarketPlugin: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
})

export type PluginsRequiredGetPluginDtoSchema = Schema.Schema.Type<
  typeof PluginsRequiredGetPluginDtoSchema
>

export const PreviewAppAclGetRightSchema = Schema.Struct({
  recordImportable: Schema.optionalKey(Schema.Boolean),
  appEditable: Schema.optionalKey(Schema.Boolean),
  recordExportable: Schema.optionalKey(Schema.Boolean),
  recordAddable: Schema.optionalKey(Schema.Boolean),
  recordViewable: Schema.optionalKey(Schema.Boolean),
  recordEditable: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  recordDeletable: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.NullOr(Schema.String)),
      type: Schema.optionalKey(Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR'])),
    }),
  ),
})

export type PreviewAppAclGetRightSchema = Schema.Schema.Type<typeof PreviewAppAclGetRightSchema>

export const PreviewAppAclPutRightSchema = Schema.Struct({
  recordImportable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The file import permission of the entity.\nThe record add permissions must also be enabled to set this value as `true`.\n- `true`: Files will be importable\n- `false`: Files will not be importable\nIf ignored, this value is false.',
    }),
  ),
  appEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The App management permission of the entity.\n- The App's settings will be accessible.\n- The App's settings will not be accessible.\nIf ignored, this value is false.",
    }),
  ),
  recordExportable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The file export permission of the entity.\n- `true`: Files will be exportable\n- `false`: Files will not be exportable\nIf ignored, this value is false.',
    }),
  ),
  recordAddable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record add permission of the entity\n- `true`: Records can be added.\n- `false`: Records cannot be added.\nIf ignored, this value is false.',
    }),
  ),
  recordViewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record view permission of the entity.\n- `true`: Records will be viewable.\n- `false`: Records will not be viewable.\nIf ignored, this value is false.',
    }),
  ),
  recordEditable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record edit permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be editable.\n- `false`: Records will not be editable.\nIf ignored, this value is false.',
    }),
  ),
  recordDeletable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The record delete permission of the entity.\nThe record view permissions must also be enabled to set this value as `true`.\n- `true`: Records will be deletable.\n- `false`: Records will not be deletable.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permission is granted to. This parameter is available if "ORGANIZATION" is specified for the **rights[].entity.type** parameter.\n- `true`: Permissions will be inherited.\n- `false`: Permissions will not be inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the entity the permission is granted to.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nIf "CREATOR" is specified for the **rights[].entity.type** parameter, ignore this parameter. Otherwise, this parameter is required.',
      }),
    ),
    type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'CREATOR']).annotate({
      description:
        'The type of the entity the permission will be granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **CREATOR**: The creator of the App',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permission is granted to.',
  }),
})

export type PreviewAppAclPutRightSchema = Schema.Schema.Type<typeof PreviewAppAclPutRightSchema>

export const PreviewAppActionsGetUrlMappingSchema = Schema.Struct({
  destField: Schema.optionalKey(Schema.String),
  srcType: Schema.optionalKey(Schema.Literal('RECORD_URL')),
})

export type PreviewAppActionsGetUrlMappingSchema = Schema.Schema.Type<
  typeof PreviewAppActionsGetUrlMappingSchema
>

export const PreviewAppActionsGetFieldMappingSchema = Schema.Struct({
  destField: Schema.optionalKey(Schema.String),
  srcType: Schema.optionalKey(Schema.Literal('FIELD')),
  srcField: Schema.optionalKey(Schema.String),
})

export type PreviewAppActionsGetFieldMappingSchema = Schema.Schema.Type<
  typeof PreviewAppActionsGetFieldMappingSchema
>

export const PreviewAppActionsGetEntitySchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION'])),
})

export type PreviewAppActionsGetEntitySchema = Schema.Schema.Type<
  typeof PreviewAppActionsGetEntitySchema
>

export const PreviewAppActionsGetActionSchema = Schema.Struct({
  mappings: Schema.optionalKey(
    Schema.Array(
      Schema.Union([PreviewAppActionsGetUrlMappingSchema, PreviewAppActionsGetFieldMappingSchema]),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(PreviewAppActionsGetEntitySchema)),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  destApp: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      code: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type PreviewAppActionsGetActionSchema = Schema.Schema.Type<
  typeof PreviewAppActionsGetActionSchema
>

export const PreviewAppActionsPutFieldMappingSchema = Schema.Struct({
  destField: Schema.String.annotate({
    description:
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  }),
  srcType: Schema.Literal('FIELD').annotate({
    description:
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  }),
  srcField: Schema.String.annotate({
    description:
      'The field code of the field specified in the **Field Mappings** options as the source.\nRequired when the `actions.{actionname}.mappings[].srcType` is set to `FIELD`.',
  }),
})

export type PreviewAppActionsPutFieldMappingSchema = Schema.Schema.Type<
  typeof PreviewAppActionsPutFieldMappingSchema
>

export const PreviewAppActionsPutUrlMappingSchema = Schema.Struct({
  destField: Schema.String.annotate({
    description:
      'The field code of the field specified in the **Field Mappings** options as the destination.\nRequired when specifying the `actions.{actionname}.mappings` parameter.',
  }),
  srcType: Schema.Literal('RECORD_URL').annotate({
    description:
      "The type of source data that is to be copied.\n- `FIELD`: Data stored in the source App's field\n- `RECORD_URL`: The Record's permalink\nRequired when specifying the `actions.{actionname}.mappings` parameter.",
  }),
})

export type PreviewAppActionsPutUrlMappingSchema = Schema.Schema.Type<
  typeof PreviewAppActionsPutUrlMappingSchema
>

export const PreviewAppActionsPutEntitySchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code of the entity the `Action` is granted to.\nFor guest users, add `guest/` before the login name.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
  }),
  type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION']).annotate({
    description:
      'The type of the entity the `Action` is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the `actions.{actionname}.entities` parameter.',
  }),
})

export type PreviewAppActionsPutEntitySchema = Schema.Schema.Type<
  typeof PreviewAppActionsPutEntitySchema
>

export const PreviewAppActionsPutActionSchema = Schema.Struct({
  mappings: Schema.optionalKey(
    Schema.Array(
      Schema.Union([PreviewAppActionsPutFieldMappingSchema, PreviewAppActionsPutUrlMappingSchema]),
    ).annotate({
      description:
        'An array of objects containing the **Field Mappings** options.\nIf the array is empty, the `Action` will not have **Field Mappings** options set.\nRequired when specifying the `actions.{actionname}.destApp` parameter, or creating a new `Action`.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppActionsPutEntitySchema).annotate({
      description:
        'An array of objects containing the entities the `Action` is granted to.\nThis reflects the **Available To** options.\nIf the array is empty, the `Action` will not be available to any users/departments/groups.\nRequired when creating a new `Action`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ).annotate({
      description:
        "The name of the `Action`.\n1 to 32 characters can be specified.\nWhen creating a new `Action`, the request will fail if this parameter's value is not the same as `actions.{actionname}`.\nRequired when updating an existing `Action`, or creating a new `Action`.",
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The order of the `Actions`.\nThe `Action` is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing `Action`, or creating a new `Action`.',
    }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The query string that App Action can be used.\nIf ignored, the condition will not be changed.\nIf an empty string is specified when creating or updating the `Action`, the condition will be set as `All records`.\nFor more information on query string, refer to the [Query string](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  destApp: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The App ID of the copy destination App.\nRequired if the `actions.{actionname}.destApp.code` is not specified.',
          }),
      ),
      code: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The App Code of the copy destination App.\nRequired if the `actions.{actionname}.destApp.app` is not specified.\nIf both `actions.{actionname}.destApp.app` and `actions.{actionname}.destApp.code` are specified, code takes precedence.',
        }),
      ),
    }).annotate({
      description:
        'An object containing the Target option that specifies the destination App where data is to be copied.\nRequired when creating a new `Action`.',
    }),
  ),
}).annotate({
  description:
    'An object listing `Action` information of 1 `Action`.\nIf _actionname_ is equal to the name of an existing `Action`, the `Action` will be updated with the values in the object.\nIf _actionname_ is not equal to a name of an existing `Action`, a new `Action` will be created with the values in the object.\nAny existing `Action` that is not set for this parameter will be deleted.',
})

export type PreviewAppActionsPutActionSchema = Schema.Schema.Type<
  typeof PreviewAppActionsPutActionSchema
>

export const PreviewAppActionsPutActionResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppActionsPutActionResultSchema = Schema.Schema.Type<
  typeof PreviewAppActionsPutActionResultSchema
>

export const PreviewAppCustomizeGetFileContentFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String,
    contentType: Schema.optionalKey(Schema.String),
  }),
  type: Schema.Literals(['URL', 'FILE']),
})

export type PreviewAppCustomizeGetFileContentFormSchema = Schema.Schema.Type<
  typeof PreviewAppCustomizeGetFileContentFormSchema
>

export const PreviewAppCustomizeGetUrlContentFormSchema = Schema.Struct({
  type: Schema.Literals(['URL', 'FILE']),
  url: Schema.String,
})

export type PreviewAppCustomizeGetUrlContentFormSchema = Schema.Schema.Type<
  typeof PreviewAppCustomizeGetUrlContentFormSchema
>

export const PreviewAppCustomizePutFileContentFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String.annotate({
      description:
        'The fileKey of the CSS file.\nTo attach a file, specify the fileKey that is responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nTo keep the current CSS files that are attached to the App, specify the fileKeys that are responded when using the following API:\n[Get Customization](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-customization/)',
    }),
    contentType: Schema.optionalKey(Schema.String),
  }).annotate({
    description:
      'An Object containing data of CSS file uploads.\nSpecify, if `FILE` is selected for `desktop.css[].type` . Along with `desktop.css[].url`, up to 30 may be specified.',
  }),
  type: Schema.Literals(['URL', 'FILE']).annotate({
    description:
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
  }),
})

export type PreviewAppCustomizePutFileContentFormSchema = Schema.Schema.Type<
  typeof PreviewAppCustomizePutFileContentFormSchema
>

export const PreviewAppCustomizePutUrlContentFormSchema = Schema.Struct({
  type: Schema.Literals(['URL', 'FILE']).annotate({
    description:
      'The endpoint type of the CSS file:\n- `URL`: the CSS file is specified with a URL.\n- `FILE`: the CSS file is uploaded to the App.',
  }),
  url: Schema.String.annotate({
    description:
      'The URL of the CSS file.\nSpecify, if `URL` is selected for `desktop.css[].type` . Along with `desktop.css[].file`, up to 30 may be specified.',
  }),
})

export type PreviewAppCustomizePutUrlContentFormSchema = Schema.Schema.Type<
  typeof PreviewAppCustomizePutUrlContentFormSchema
>

export const PreviewAppDeployGetAppFormSchema = Schema.Struct({
  app: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: Schema.optionalKey(Schema.Literals(['PROCESSING', 'SUCCESS', 'FAIL', 'CANCEL'])),
})

export type PreviewAppDeployGetAppFormSchema = Schema.Schema.Type<
  typeof PreviewAppDeployGetAppFormSchema
>

export const PreviewAppDeployPostAppFormSchema = Schema.Struct({
  app: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The App ID.' }),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Specify the revision number of the settings that will be deployed.\nThe request will fail if the revision number is not the latest revision.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
  ),
})

export type PreviewAppDeployPostAppFormSchema = Schema.Schema.Type<
  typeof PreviewAppDeployPostAppFormSchema
>

export const PreviewAppFormFieldsGetCalcFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: Schema.optionalKey(Schema.Literals(['BEFORE', 'AFTER'])),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetCalcFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetCalcFieldFormSchema
>

export const PreviewAppFormFieldsGetCategoryFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetCategoryFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetCategoryFieldFormSchema
>

export const PreviewAppFormFieldsGetDateFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  unique: Schema.optionalKey(Schema.Boolean),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetDateFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetDateFieldFormSchema
>

export const PreviewAppFormFieldsGetDatetimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  unique: Schema.optionalKey(Schema.Boolean),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetDatetimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsGetDecimalFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  maxValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  unitPosition: Schema.optionalKey(Schema.Literals(['BEFORE', 'AFTER'])),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
  minValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  digit: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetDecimalFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetDecimalFieldFormSchema
>

export const PreviewAppFormFieldsGetEditorFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetEditorFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetEditorFieldFormSchema
>

export const PreviewAppFormFieldsGetEntityFormSchema = Schema.Struct({
  code: Schema.String,
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']),
})

export type PreviewAppFormFieldsGetEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetEntityFormSchema
>

export const PreviewAppFormFieldsGetFieldMappingFormSchema = Schema.Struct({
  relatedField: Schema.optionalKey(Schema.String),
  field: Schema.optionalKey(Schema.String),
})

export type PreviewAppFormFieldsGetFieldMappingFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetFieldMappingFormSchema
>

export const PreviewAppFormFieldsGetFileFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  thumbnailSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetFileFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetFileFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  openGroup: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetGroupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetGroupFieldFormSchema
>

export const PreviewAppFormFieldsGetGroupSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetGroupSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetLinkFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.Literals(['WEB', 'CALL', 'MAIL'])),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetLinkFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetLinkFieldFormSchema
>

export const PreviewAppFormFieldsGetLookupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  lookup: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        lookupPickerFields: Schema.optionalKey(Schema.Array(Schema.String)),
        relatedKeyField: Schema.optionalKey(Schema.String),
        relatedApp: Schema.optionalKey(
          Schema.Struct({
            app: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            code: Schema.optionalKey(Schema.String),
          }),
        ),
        fieldMappings: Schema.optionalKey(
          Schema.Array(PreviewAppFormFieldsGetFieldMappingFormSchema),
        ),
        sort: Schema.optionalKey(Schema.String),
        filterCond: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetLookupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetLookupFieldFormSchema
>

export const PreviewAppFormFieldsGetModifiedAtFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormFieldsGetModifiedAtFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsGetModifierFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormFieldsGetModifierFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetModifierFieldFormSchema
>

export const PreviewAppFormFieldsGetOptionFormSchema = Schema.Struct({
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
})

export type PreviewAppFormFieldsGetOptionFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetOptionFormSchema
>

export const PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.Array(Schema.String)),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsGetOptionFormSchema),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  align: Schema.optionalKey(Schema.Literals(['HORIZONTAL', 'VERTICAL'])),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetMultipleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.Array(Schema.String)),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsGetOptionFormSchema),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetMultipleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetRecordIdFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormFieldsGetRecordIdFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsGetReferenceTableFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  referenceTable: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        condition: Schema.optionalKey(
          Schema.Struct({
            relatedField: Schema.optionalKey(Schema.String),
            field: Schema.optionalKey(Schema.String),
          }),
        ),
        size: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
        relatedApp: Schema.optionalKey(
          Schema.Struct({
            app: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
            code: Schema.optionalKey(Schema.String),
          }),
        ),
        sort: Schema.optionalKey(Schema.String),
        filterCond: Schema.optionalKey(Schema.String),
        displayFields: Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    ),
  ),
})

export type PreviewAppFormFieldsGetReferenceTableFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsGetOptionFormSchema),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  align: Schema.optionalKey(Schema.Literals(['HORIZONTAL', 'VERTICAL'])),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetSingleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetSingleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsGetSingleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsGetOptionFormSchema),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetSingleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsGetStatusFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetStatusFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetStatusFieldFormSchema
>

export const PreviewAppFormFieldsGetTimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.String),
  defaultNowValue: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetTimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetTimeFieldFormSchema
>

export const PreviewAppFormFieldsGetUserSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  entities: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  defaultValue: Schema.optionalKey(Schema.Array(PreviewAppFormFieldsGetEntityFormSchema)),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  type: Schema.Literals([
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
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsGetUserSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema
>

type PreviewAppFormFieldsGetTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetCalcFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetCategoryFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetDateFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetDatetimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetDecimalFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetEditorFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetFileFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetGroupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetGroupSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetLinkFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetLookupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetModifiedAtFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetModifierFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetMultipleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetMultipleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetMultipleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetOrganizationSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetRecordIdFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetReferenceTableFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetSingleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetSingleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetSingleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetStatusAssigneeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetStatusFieldFormSchema>
      | PreviewAppFormFieldsGetTableFormType
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetTimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsGetUserSelectFieldFormSchema>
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

export const PreviewAppFormFieldsGetTableFormSchema: Schema.Codec<
  PreviewAppFormFieldsGetTableFormType,
  unknown
> = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
  fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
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
        Schema.suspend(() => PreviewAppFormFieldsGetTableFormSchema),
        PreviewAppFormFieldsGetTimeFieldFormSchema,
        PreviewAppFormFieldsGetUserSelectFieldFormSchema,
      ]),
    ),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormFieldsGetTableFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsGetTableFormSchema
>

export const PreviewAppFormFieldsPostCalcFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The Currency settings of the field.' }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]).annotate({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (e.g.: 1000)\n- `NUMBER_DIGIT`: Number with thousands separator (e.g.: 1,000)\n- `DATETIME`: Date & time (e.g.: Aug 06, 2012 2:03 PM)\n- `DATE`: Date (e.g.: Aug 06, 2012)\n- `TIME`: Time (e.g.: 2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (e.g.: 29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (e.g.: 1 day 5 hours 47 minutes)\nIf ignored, `NUMBER` will be set.',
    }),
  ),
  unitPosition: Schema.optionalKey(
    Schema.Literals(['BEFORE', 'AFTER']).annotate({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of decimal places to display for the field.' }),
  ),
  hideExpression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostCalcFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostCalcFieldFormSchema
>

export const PreviewAppFormFieldsPostCategoryFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPostCategoryFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPostDateFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostDateFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostDateFieldFormSchema
>

export const PreviewAppFormFieldsPostDatetimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostDatetimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPostDecimalFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of characters for the field.' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  unitPosition: Schema.optionalKey(
    Schema.Literals(['BEFORE', 'AFTER']).annotate({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.\nIf ignored, `BEFORE` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of characters for the field.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The Currency settings of the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of decimal places to display for the field.' }),
  ),
  digit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostDecimalFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPostEditorFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostEditorFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostEditorFieldFormSchema
>

export const PreviewAppFormFieldsPostEntityFormSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code for the default value of User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- For User selection field, one of the following values can be specified:\n- User code (log-in name)\n- Group code\n- Department code\n- Function name `LOGINUSER()`\nDepartments cannot be specified for Apps in Guest spaces.\n- For Group selection field, a Group code can be specified.\n- For Department selection field, one of the following values can be specified:\n- Department code\n- Function name `PRIMARY_ORGANIZATION()`\nDeleted or inactive User/Group/Department cannot be specified.',
  }),
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']).annotate({
    description:
      'The type of the default value of the User selection, Group selection, or Department selection field.\nRequired if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
  }),
})

export type PreviewAppFormFieldsPostEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostEntityFormSchema
>

export const PreviewAppFormFieldsPostFieldMappingFormSchema = Schema.Struct({
  relatedField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field code of the field set for the mapping source.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field code of the field set for the mapping endpoint.\nRequired if setting the `lookup.fieldMappings[]` parameter.',
    }),
  ),
})

export type PreviewAppFormFieldsPostFieldMappingFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostFieldMappingFormSchema
>

export const PreviewAppFormFieldsPostFileFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  thumbnailSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The size of the image thumbnail in pixels.\nSpecify one of the following:\n- `50`\n- `150`\n- `250`\n- `500`',
      }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostFileFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostFileFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  openGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostGroupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostGroupFieldFormSchema
>

export const PreviewAppFormFieldsPostGroupSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostGroupSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostLinkFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['WEB', 'CALL', 'MAIL']).annotate({
      description:
        'The Link type settings for the field.\nRequired in the Link field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of digits for the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of digits for the field.' }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostLinkFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostLinkFieldFormSchema
>

export const PreviewAppFormFieldsPostLookupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  lookup: Schema.optionalKey(
    Schema.Struct({
      lookupPickerFields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        }),
      ),
      relatedKeyField: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The field code of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        }),
      ),
      relatedApp: Schema.optionalKey(
        Schema.Struct({
          app: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The App ID of the related App of the **Lookup** field.\nEither this parameter or the `lookup.relatedApp.code` parameter is required if setting the `lookup` parameter. If both parameters are set, the `lookup.relatedApp.code` parameter takes priority.',
              }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The App Code of the related App of the **Lookup** field. Either this parameter or the `lookup.relatedApp.app` parameter is required if setting the `lookup` parameter. If both parameters are set, this parameter takes priority.',
            }),
          ),
        }).annotate({
          description:
            'An object containing the settings of the related App of the **Lookup** field.\nRequired if setting the `lookup` parameter.',
        }),
      ),
      fieldMappings: Schema.optionalKey(
        Schema.Array(PreviewAppFormFieldsPostFieldMappingFormSchema).annotate({
          description: 'A list of data set for the **Field Mappings** setting.',
        }),
      ),
      sort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default sort order for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        }),
      ),
      filterCond: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default filter query for the **Filter** setting.\nSpecify in query format. For more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        }),
      ),
    }).annotate({
      description:
        'An object containing the settings of the **Lookup** field.\nRequired if adding a Lookup field.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostLookupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostLookupFieldFormSchema
>

export const PreviewAppFormFieldsPostModifiedAtFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPostModifiedAtFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPostModifierFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPostModifierFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostModifierFieldFormSchema
>

export const PreviewAppFormFieldsPostOptionFormSchema = Schema.Struct({
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    }),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The display name of the option.\nSpecify the same value as `{optionname}`.\nRequired if setting the `properties.{fieldcode}.options` parameter.',
    }),
  ),
}).annotate({
  description:
    'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nRequired if setting the `properties.{fieldcode}.options` parameter.\nIf a new option is specified for this parameter, it will be treated as a new option.',
})

export type PreviewAppFormFieldsPostOptionFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostOptionFormSchema
>

export const PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPostOptionFormSchema).annotate({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  align: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL', 'VERTICAL']).annotate({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostMultipleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPostOptionFormSchema).annotate({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostMultipleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostRecordIdFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPostRecordIdFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPostReferenceTableFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  referenceTable: Schema.optionalKey(
    Schema.Struct({
      condition: Schema.optionalKey(
        Schema.Struct({
          relatedField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field code of the field selected for **Field in datasource app**.\nRequired if setting the `referenceTable` parameter.',
            }),
          ),
          field: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The field code of the field selected for **Field in this app**.\nRequired if setting the `referenceTable` parameter.',
            }),
          ),
        }).annotate({
          description:
            'An object containing data of the **Fetch Criteria** setting.\nRequired if setting the `referenceTable` parameter.',
        }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following:\n- `1`\n- `3`\n- `5`\n- `10`\n- `20`\n- `30`\n- `40`\n- `50`\nIf ignored, `5` will be set.',
          }),
      ),
      relatedApp: Schema.optionalKey(
        Schema.Struct({
          app: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The App ID of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
              }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The App Code of the **Datasource App**.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            }),
          ),
        }).annotate({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.\nRequired if setting the `referenceTable` parameter.',
        }),
      ),
      sort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        }),
      ),
      filterCond: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        }),
      ),
      displayFields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.\nRequired if setting the `referenceTable` parameter.',
        }),
      ),
    }).annotate({
      description:
        'An object containing the settings of the Related Records field.\nRequired when adding a Related Records field.',
    }),
  ),
})

export type PreviewAppFormFieldsPostReferenceTableFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPostOptionFormSchema).annotate({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  align: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL', 'VERTICAL']).annotate({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.\nIf ignored, `HORIZONTAL` will be set.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostSingleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The formula expression used in the field.\nRequired in the Calculated field.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of digits for the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.\nIf ignored, `false` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of digits for the field.' }),
  ),
  hideExpression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.\nIf ignored, `false` will be set.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostSingleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPostSingleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPostOptionFormSchema).annotate({
      description:
        "An object including data of the field's options.\nRequired for fields that allow selections, such as Radio button.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostSingleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPostStatusFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPostStatusFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostStatusFieldFormSchema
>

export const PreviewAppFormFieldsPostTimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.\nIf ignored, `false` will be set.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostTimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostTimeFieldFormSchema
>

export const PreviewAppFormFieldsPostUserSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'An array listing the preset users for the User selection, Group selection, and Department selection field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPostEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it is also specified.\nFor the User selection, Group selection, and Department selection fields, an array of objects that include `code` and `type` is required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.\nIf ignored, `false` will be set.',
    }),
  ),
})

export type PreviewAppFormFieldsPostUserSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPostTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostCalcFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostCategoryFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostDateFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostDatetimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostDecimalFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostEditorFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostFileFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostGroupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostGroupSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostLinkFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostLookupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostModifiedAtFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostModifierFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostMultipleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostMultipleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostMultipleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostOrganizationSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostRecordIdFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostReferenceTableFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostSingleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostSingleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostSingleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostStatusAssigneeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostStatusFieldFormSchema>
      | PreviewAppFormFieldsPostTableFormType
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostTimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPostUserSelectFieldFormSchema>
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

export const PreviewAppFormFieldsPostTableFormSchema: Schema.Codec<
  PreviewAppFormFieldsPostTableFormType,
  unknown
> = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.\nIf ignored, `false` will be set.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128\n- Duplicate field codes cannot exist\n- _ is the only symbol that can be used\n- Numbers cannot be used to start a field code',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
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
        Schema.suspend(() => PreviewAppFormFieldsPostTableFormSchema),
        PreviewAppFormFieldsPostTimeFieldFormSchema,
        PreviewAppFormFieldsPostUserSelectFieldFormSchema,
      ]),
    ).annotate({
      description:
        'An object containing data of fields in a table.\nThe parameters of this object are the same as the `properties` parameter.\nRequired when adding a table.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPostTableFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPostTableFormSchema
>

export const PreviewAppFormFieldsPutCalcFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The Currency settings of the field.' }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formula expression used in the field.' }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]).annotate({
      description:
        'The display format for fields with calculations:\n- `NUMBER`: Number (1000)\n- `NUMBER_DIGIT`: Number with thousands separator (1,000)\n- `DATETIME`: Date & time (Aug 06, 2012 2:03 PM)\n- `DATE`: Date (Aug 06, 2012)\n- `TIME`: Time (2:03 PM)\n- `HOUR_MINUTE`: Hours & minutes (29 hours 47 minutes)\n- `DAY_HOUR_MINUTE`: Days & hours & minutes (1 day 5 hours 47 minutes)',
    }),
  ),
  unitPosition: Schema.optionalKey(
    Schema.Literals(['BEFORE', 'AFTER']).annotate({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of decimal places to display for the field.' }),
  ),
  hideExpression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutCalcFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutCalcFieldFormSchema
>

export const PreviewAppFormFieldsPutCategoryFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPutCategoryFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutCategoryFieldFormSchema
>

export const PreviewAppFormFieldsPutDateFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutDateFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutDateFieldFormSchema
>

export const PreviewAppFormFieldsPutDatetimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutDatetimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema
>

export const PreviewAppFormFieldsPutDecimalFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  maxValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of characters for the field.' }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  unitPosition: Schema.optionalKey(
    Schema.Literals(['BEFORE', 'AFTER']).annotate({
      description:
        'The display position of the Currency.\n- `BEFORE`: The currency will be displayed before the field value.\n- `AFTER`: The currency will be displayed after the field value.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
  minValue: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of characters for the field.' }),
  ),
  unit: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The Currency settings of the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  displayScale: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of decimal places to display for the field.' }),
  ),
  digit: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Use thousands separators** option.\n- `true`: Thousands separators will be displayed for the number.\n- `false`: Thousands separators will not be displayed for the number.',
    }),
  ),
})

export type PreviewAppFormFieldsPutDecimalFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutDecimalFieldFormSchema
>

export const PreviewAppFormFieldsPutEditorFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutEditorFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutEditorFieldFormSchema
>

export const PreviewAppFormFieldsPutEntityFormSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- For User selection fields, specify one of:\n- User login name\n- Group code\n- Department code\n- Function name (`LOGINUSER()` only)\nFor Apps in Guest Spaces, only User, Group, and Function can be specified.\n- For Group selection fields, specify the Group code.\n- For Department selection fields, specify one of:\n- Department code\n- Function name (`PRIMARY_ORGANIZATION()` only)\nDeleted or disabled Users/Groups/Departments cannot be specified.',
  }),
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP', 'FUNCTION']).annotate({
    description:
      'The type of the default value for User/Group/Department selection fields.\nRequired, if setting the `defaultValue` parameter.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FUNCTION`: Function',
  }),
})

export type PreviewAppFormFieldsPutEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutEntityFormSchema
>

export const PreviewAppFormFieldsPutFieldMappingFormSchema = Schema.Struct({
  relatedField: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field code of the field set for the mapping source.\nRequired, if setting the `lookup` parameter.',
    }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field code of the field set for the mapping endpoint. Required, if setting the `lookup` parameter.',
    }),
  ),
})

export type PreviewAppFormFieldsPutFieldMappingFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutFieldMappingFormSchema
>

export const PreviewAppFormFieldsPutFileFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  thumbnailSize: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The size of the image thumbnail in pixels.\nSpecify one of the following: 50, 150, 250, 500',
      }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutFileFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutFileFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  openGroup: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Show fields in this group** option.\n- `true`: The Group field will be displayed open by default.\n- `false`: The Group field will be displayed closed by default.',
    }),
  ),
})

export type PreviewAppFormFieldsPutGroupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutGroupFieldFormSchema
>

export const PreviewAppFormFieldsPutGroupSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutGroupSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutLinkFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['WEB', 'CALL', 'MAIL']).annotate({
      description:
        'The Link type settings for the field.\n- `WEB`: URL\n- `CALL`: Telephone number\n- `MAIL`: E-mail address',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of digits for the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of digits for the field.' }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutLinkFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutLinkFieldFormSchema
>

export const PreviewAppFormFieldsPutLookupFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  lookup: Schema.optionalKey(
    Schema.Struct({
      lookupPickerFields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of field codes of fields set for the **Fields Shown in Lookup Picker** setting.',
        }),
      ),
      relatedKeyField: Schema.optionalKey(Schema.String),
      relatedApp: Schema.optionalKey(
        Schema.Struct({
          app: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          code: Schema.optionalKey(Schema.String),
        }),
      ),
      fieldMappings: Schema.optionalKey(
        Schema.Array(PreviewAppFormFieldsPutFieldMappingFormSchema).annotate({
          description: 'A list of data set for the **Field Mappings** setting.',
        }),
      ),
      sort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default sort order for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        }),
      ),
      filterCond: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The default filter query for the **Filter** setting.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        }),
      ),
    }).annotate({ description: 'An object containing the settings of the Lookup field.' }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutLookupFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutLookupFieldFormSchema
>

export const PreviewAppFormFieldsPutModifiedAtFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPutModifiedAtFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema
>

export const PreviewAppFormFieldsPutModifierFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPutModifierFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutModifierFieldFormSchema
>

export const PreviewAppFormFieldsPutOptionFormSchema = Schema.Struct({
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order (ascending) of the option, when listed with the other options.\nRequired, if setting the `properties.{fieldcode}.options` parameter.',
    }),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The display name of the option.\nIf a new option is specified for `properties.{fieldcode}.options.{optionname}`, specify the same value for this parameter.',
    }),
  ),
}).annotate({
  description:
    'An object with data of the settings of the options.\nSpecify the current option names for this parameter. Options that are not specified will be deleted.\nIf a new option is specified for this parameter, it will be treated as a new option.',
})

export type PreviewAppFormFieldsPutOptionFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutOptionFormSchema
>

export const PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPutOptionFormSchema).annotate({
      description: "An object including data of the field's options.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  align: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL', 'VERTICAL']).annotate({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutMultipleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPutOptionFormSchema).annotate({
      description: "An object including data of the field's options.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutMultipleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutRecordIdFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPutRecordIdFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema
>

export const PreviewAppFormFieldsPutReferenceTableFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  referenceTable: Schema.optionalKey(
    Schema.Struct({
      condition: Schema.optionalKey(
        Schema.Struct({
          relatedField: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field code of the field selected for **Field in datasource app**.',
            }),
          ),
          field: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The field code of the field selected for **Field in this app**.',
            }),
          ),
        }).annotate({
          description: 'An object containing data of the **Fetch Criteria** setting.',
        }),
      ),
      size: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The **Max Records to Display at a Time** setting.\nSpecify one of the following: 1, 3, 5, 10, 20, 30, 40, 50',
          }),
      ),
      relatedApp: Schema.optionalKey(
        Schema.Struct({
          app: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The App ID of the Datasource App. If the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.code` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
              }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The App Code of the Datasource App.\nIf the `relatedApp` parameter is specified, either this parameter or `properties.{fieldcode}.referenceTable.relatedApp.app` will be required.\nIf both parameters are set, `properties.{fieldcode}.referenceTable.relatedApp.code` will take priority.',
            }),
          ),
        }).annotate({
          description:
            'An object containing data of the **Datasource App** setting.\nIf this parameter is specified, all settings for this Related Records field except for the **Datasource App** setting will return to the default settings.',
        }),
      ),
      sort: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The **Display Order** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
        }),
      ),
      filterCond: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The **Filter** setting, in a query format.\nFor more data on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
        }),
      ),
      displayFields: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'A list of field codes of fields specified in the **Datasource App Fields to Display** setting.',
        }),
      ),
    }).annotate({ description: 'An object containing the settings of the Related Records field.' }),
  ),
})

export type PreviewAppFormFieldsPutReferenceTableFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleCheckFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPutOptionFormSchema).annotate({
      description: "An object including data of the field's options.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  align: Schema.optionalKey(
    Schema.Literals(['HORIZONTAL', 'VERTICAL']).annotate({
      description:
        'The layout of the options.\n- `HORIZONTAL`: The options will be listed horizontally.\n- `VERTICAL`: The options will be listed vertically.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutSingleCheckFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({ description: 'The formula expression used in the field.' }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  minLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The minimum number of digits for the field.' }),
  ),
  unique: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Prohibit duplicate values** option.\n- `true`: Duplicate values will be prohibited.\n- `false`: Duplicate values will not be prohibited.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  maxLength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The maximum number of digits for the field.' }),
  ),
  hideExpression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Hide formula** settings for the field.\n- `true`: The formula will be hidden.\n- `false`: The formula will be displayed.',
    }),
  ),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutSingleLineTextFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema
>

export const PreviewAppFormFieldsPutSingleSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Record(Schema.String, PreviewAppFormFieldsPutOptionFormSchema).annotate({
      description: "An object including data of the field's options.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutSingleSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema
>

export const PreviewAppFormFieldsPutStatusFieldFormSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppFormFieldsPutStatusFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutStatusFieldFormSchema
>

export const PreviewAppFormFieldsPutTimeFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  defaultNowValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Default to the record creation date** option.\n- `true`: The record creation date will be used as the default value.\n- `false`: The record creation date will not be used as the default value.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutTimeFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutTimeFieldFormSchema
>

export const PreviewAppFormFieldsPutUserSelectFieldFormSchema = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  entities: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description: 'An array listing the preset users for the field.',
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Array(PreviewAppFormFieldsPutEntityFormSchema).annotate({
      description:
        'The default value.\nFor fields that can set multiple default values, specify the value as an array.\nThe `defaultNowValue` will take priority if it also specified.\nFor User/Group/Department fields, an array of objects that include `code` and `type` are required.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Required field** option.\n- `true`: The field will be a required field.\n- `false`: The field will not be a required field.',
    }),
  ),
})

export type PreviewAppFormFieldsPutUserSelectFieldFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema
>

type PreviewAppFormFieldsPutTableFormType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: {
    [key: string]:
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutCalcFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutCategoryFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutDateFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutDatetimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutDecimalFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutEditorFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutFileFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutGroupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutGroupSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutLinkFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutLookupFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutModifiedAtFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutModifierFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutMultipleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutMultipleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutMultipleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutOrganizationSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutRecordIdFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutReferenceTableFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutSingleCheckFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutSingleLineTextFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutSingleSelectFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutStatusAssigneeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutStatusFieldFormSchema>
      | PreviewAppFormFieldsPutTableFormType
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutTimeFieldFormSchema>
      | Schema.Schema.Type<typeof PreviewAppFormFieldsPutUserSelectFieldFormSchema>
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

export const PreviewAppFormFieldsPutTableFormSchema: Schema.Codec<
  PreviewAppFormFieldsPutTableFormType,
  unknown
> = Schema.Struct({
  noLabel: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The **Hide field name** option.\n- `true`: The field's name will be hidden.\n- `false`: The field's name will be displayed.",
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'The field code of the field.\nField codes have the following limitations:\n- The maximum character limit is 128.\n- Duplicate field codes cannot exist.\n- `_` is the only symbol that can be used.\n- Numbers cannot be used to start a field code.',
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({ description: 'The field name.' }),
  ),
  fields: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Union([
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
        Schema.suspend(() => PreviewAppFormFieldsPutTableFormSchema),
        PreviewAppFormFieldsPutTimeFieldFormSchema,
        PreviewAppFormFieldsPutUserSelectFieldFormSchema,
      ]),
    ).annotate({
      description:
        'An object containing data of fields in a table.\nThe parameters of this object are the same as the properties parameter.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The field type.\n- `GROUP`: Group\n- `GROUP_SELECT`: Group selection\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SUBTABLE`: Table\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormFieldsPutTableFormSchema = Schema.Schema.Type<
  typeof PreviewAppFormFieldsPutTableFormSchema
>

export const PreviewAppFormLayoutGetCalcFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetCalcFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetCalcFieldSchema
>

export const PreviewAppFormLayoutGetCreatedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetCreatedAtFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetCreatedAtFieldSchema
>

export const PreviewAppFormLayoutGetCreatorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetCreatorFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetCreatorFieldSchema
>

export const PreviewAppFormLayoutGetDateFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetDateFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetDateFieldSchema
>

export const PreviewAppFormLayoutGetDatetimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetDatetimeFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetDatetimeFieldSchema
>

export const PreviewAppFormLayoutGetDecimalFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetDecimalFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetDecimalFieldSchema
>

export const PreviewAppFormLayoutGetEditorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetEditorFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetEditorFieldSchema
>

export const PreviewAppFormLayoutGetFileFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetFileFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetFileFieldSchema
>

export const PreviewAppFormLayoutGetLabelFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetLabelFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetLabelFieldSchema
>

export const PreviewAppFormLayoutGetSingleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetSingleLineTextFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetMultipleLineTextFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutGetMultipleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetMultipleCheckFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetSingleCheckFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetSingleCheckFieldSchema
>

export const PreviewAppFormLayoutGetSingleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetSingleSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetSingleSelectFieldSchema
>

export const PreviewAppFormLayoutGetMultipleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetMultipleSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutGetTimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetTimeFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetTimeFieldSchema
>

export const PreviewAppFormLayoutGetUserSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetUserSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetUserSelectFieldSchema
>

export const PreviewAppFormLayoutGetLinkFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetLinkFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetLinkFieldSchema
>

export const PreviewAppFormLayoutGetLookupFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetLookupFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetLookupFieldSchema
>

export const PreviewAppFormLayoutGetReferenceTableFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetReferenceTableFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetReferenceTableFieldSchema
>

export const PreviewAppFormLayoutGetSpacerFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      height: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetSpacerFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetSpacerFieldSchema
>

export const PreviewAppFormLayoutGetHrFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetHrFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetHrFieldSchema
>

export const PreviewAppFormLayoutGetRecordIdFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetRecordIdFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetRecordIdFieldSchema
>

export const PreviewAppFormLayoutGetModifierFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetModifierFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetModifierFieldSchema
>

export const PreviewAppFormLayoutGetModifiedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }),
  ),
  type: Schema.Literals([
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

export type PreviewAppFormLayoutGetModifiedAtFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetModifiedAtFieldSchema
>

export const PreviewAppFormLayoutGetRowSchema = Schema.Struct({
  fields: Schema.Array(
    Schema.Union([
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
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetRowSchema
>

export const PreviewAppFormLayoutGetGroupRowSchema = Schema.Struct({
  layout: Schema.optionalKey(Schema.Array(PreviewAppFormLayoutGetRowSchema)),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetGroupRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetGroupRowSchema
>

export const PreviewAppFormLayoutGetSubtableRowSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
  fields: Schema.Array(
    Schema.Union([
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
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']),
})

export type PreviewAppFormLayoutGetSubtableRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutGetSubtableRowSchema
>

export const PreviewAppFormLayoutPutCalcFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutCalcFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutCalcFieldSchema
>

export const PreviewAppFormLayoutPutCreatedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutCreatedAtFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutCreatedAtFieldSchema
>

export const PreviewAppFormLayoutPutCreatorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutCreatorFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutCreatorFieldSchema
>

export const PreviewAppFormLayoutPutDateFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutDateFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutDateFieldSchema
>

export const PreviewAppFormLayoutPutDatetimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutDatetimeFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutDatetimeFieldSchema
>

export const PreviewAppFormLayoutPutDecimalFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutDecimalFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutDecimalFieldSchema
>

export const PreviewAppFormLayoutPutEditorFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
          }),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutEditorFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutEditorFieldSchema
>

export const PreviewAppFormLayoutPutFileFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutFileFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutFileFieldSchema
>

export const PreviewAppFormLayoutPutLabelFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text to set into the Label field.\nOnly specify for Label fields. If ignored, an empty string is set.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutLabelFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutLabelFieldSchema
>

export const PreviewAppFormLayoutPutSingleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutSingleLineTextFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutSingleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleLineTextFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      innerHeight: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The height of the field in pixels, excluding the height of the field name.\nOnly the following fields can use this parameter:\n- Text Area\n- Rich text',
          }),
      ),
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutMultipleLineTextFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutMultipleLineTextFieldSchema
>

export const PreviewAppFormLayoutPutMultipleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutMultipleCheckFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutMultipleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleCheckFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutSingleCheckFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutSingleCheckFieldSchema
>

export const PreviewAppFormLayoutPutSingleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutSingleSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutSingleSelectFieldSchema
>

export const PreviewAppFormLayoutPutMultipleSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutMultipleSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutMultipleSelectFieldSchema
>

export const PreviewAppFormLayoutPutTimeFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutTimeFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutTimeFieldSchema
>

export const PreviewAppFormLayoutPutUserSelectFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutUserSelectFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutUserSelectFieldSchema
>

export const PreviewAppFormLayoutPutLinkFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutLinkFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutLinkFieldSchema
>

export const PreviewAppFormLayoutPutLookupFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutLookupFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutLookupFieldSchema
>

export const PreviewAppFormLayoutPutReferenceTableFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutReferenceTableFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutReferenceTableFieldSchema
>

export const PreviewAppFormLayoutPutSpacerFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
      height: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The height of the field in pixels, including the height of the field name.\nOnly Blank space fields can use this parameter.',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutSpacerFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutSpacerFieldSchema
>

export const PreviewAppFormLayoutPutHrFieldSchema = Schema.Struct({
  elementId: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The element ID to set to the following field:\n- Label\n- Blank space\n- Border\nSpecify this when `layout[].fields[].type` is `LABEL`, `SPACER`, or `HR`.\nIf ignored, an empty string is set.',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutHrFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutHrFieldSchema
>

export const PreviewAppFormLayoutPutRecordIdFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutRecordIdFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutRecordIdFieldSchema
>

export const PreviewAppFormLayoutPutModifierFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutModifierFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutModifierFieldSchema
>

export const PreviewAppFormLayoutPutModifiedAtFieldSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the field. Ignore, if the field is a Label, Blank space or a Border.',
  }),
  size: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({
            description:
              'The width of the field in pixels.\nThe width can be set for the following fields:\n- Attachment\n- Blank space\n- Border\n- Calculated\n- Check box\n- Created by\n- Created datetime\n- Date and time\n- Date\n- Drop-down\n- Label\n- Link\n- Lookup\n- Multi-choice\n- Number\n- Radio button\n- Record number\n- Rich text\n- Text Area\n- Text\n- Time\n- Updated by\n- Updated datetime\n- User selection',
          }),
      ),
    }).annotate({
      description:
        "An object with data of the field's size.\nDepending on how the field is placed, the field may not become the size that you specified.",
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The type of field.\n- `CALC`: Calculated\n- `CHECK_BOX`: Check box\n- `CREATED_TIME`: Created datetime\n- `CREATOR`: Created by\n- `DATE`: Date\n- `DATETIME`: Date and time\n- `DROP_DOWN`: Drop-down\n- `FILE`: Attachment\n- `HR`: Border\n- `LABEL`: Label\n- `LINK`: Link\n- `MODIFIER`: Updated by\n- `MULTI_LINE_TEXT`: Text Area\n- `MULTI_SELECT`: Multi-choice\n- `NUMBER`: Number\n- `ORGANIZATION_SELECT`: Department selection\n- `RADIO_BUTTON`: Radio button\n- `RECORD_NUMBER`: Record number\n- `REFERENCE_TABLE`: Related Records\n- `RICH_TEXT`: Rich text\n- `SINGLE_LINE_TEXT`: Text\n- `SPACER`: Blank space\n- `TIME`: Time\n- `UPDATED_TIME`: Updated datetime\n- `USER_SELECT`: User selection\nFor Lookup fields, specify depending on the Key field type it's looking up.",
  }),
})

export type PreviewAppFormLayoutPutModifiedAtFieldSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutModifiedAtFieldSchema
>

export const PreviewAppFormLayoutPutRowSchema = Schema.Struct({
  fields: Schema.Array(
    Schema.Union([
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
  ).annotate({ description: 'The list of fields in the row.' }),
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']).annotate({
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  }),
})

export type PreviewAppFormLayoutPutRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutRowSchema
>

export const PreviewAppFormLayoutPutGroupRowSchema = Schema.Struct({
  layout: Schema.optionalKey(
    Schema.Array(PreviewAppFormLayoutPutRowSchema).annotate({
      description:
        'A list of field layouts for each row inside a Group field.\nThe parameters for this are the same for the `layout` property.',
    }),
  ),
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
  }),
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']).annotate({
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  }),
})

export type PreviewAppFormLayoutPutGroupRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutGroupRowSchema
>

export const PreviewAppFormLayoutPutSubtableRowSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description:
      'The field code of the Table or Group field. Ignore, if the row type is not a Table or a Group.',
  }),
  fields: Schema.Array(
    Schema.Union([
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
  ).annotate({ description: 'The list of fields in the row.' }),
  type: Schema.Literals(['ROW', 'SUBTABLE', 'GROUP']).annotate({
    description:
      'The type of row.\n- `ROW`: A normal row of fields.\n- `SUBTABLE`: A Table.\n- `GROUP`: A Group field.',
  }),
})

export type PreviewAppFormLayoutPutSubtableRowSchema = Schema.Schema.Type<
  typeof PreviewAppFormLayoutPutSubtableRowSchema
>

export const PreviewAppNotificationsGeneralGetNotificationSchema = Schema.Struct({
  recordEdited: Schema.optionalKey(Schema.Boolean),
  recordAdded: Schema.optionalKey(Schema.Boolean),
  statusChanged: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
  fileImported: Schema.optionalKey(Schema.Boolean),
  commentAdded: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppNotificationsGeneralGetNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsGeneralGetNotificationSchema
>

export const PreviewAppNotificationsGeneralPutNotificationSchema = Schema.Struct({
  recordEdited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to notify the entity when a record is edited.\n- `true`: Notify when a record is edited\n- `false`: Do not notify when a record is edited\nIf ignored, this value is false.',
    }),
  ),
  recordAdded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to notify the entity when a record is added.\n- `true`: Notify when a record is added\n- `false`: Do not notify when a record is added\nIf ignored, this value is false.',
    }),
  ),
  statusChanged: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to notify the entity when a status is changed.\n- `true`: Notify when a status is changed\n- `false`: Do not notify when a status is changed\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the General Notification settings\n- `false`: Affiliated departments do not inherit the General Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.String.annotate({
      description:
        'The code of the entity the General Notification settings are configured to.\nSpecify the field code if the **notifications[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
    }),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the General Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
    }),
  }).annotate({
    description:
      'An object containing data of the entity the General Notification settings are configured to.\nRequired when specifying the **notifications** parameter.',
  }),
  fileImported: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to notify the entity when a file is imported.\n- `true`: Notify when a file is imported\n- `false`: Do not notify when a file is imported\nIf ignored, this value is false.',
    }),
  ),
  commentAdded: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Option to notify the entity when a comment is posted.\n- `true`: Notify when a comment is posted\n- `false`: Do not notify when a comment is posted\nIf ignored, this value is false.',
    }),
  ),
})

export type PreviewAppNotificationsGeneralPutNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsGeneralPutNotificationSchema
>

export const PreviewAppNotificationsPerRecordGetTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type PreviewAppNotificationsPerRecordGetTargetSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsPerRecordGetTargetSchema
>

export const PreviewAppNotificationsPerRecordGetNotificationSchema = Schema.Struct({
  filterCond: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  targets: Schema.optionalKey(Schema.Array(PreviewAppNotificationsPerRecordGetTargetSchema)),
})

export type PreviewAppNotificationsPerRecordGetNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsPerRecordGetNotificationSchema
>

export const PreviewAppNotificationsPerRecordPutTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Per Record Notification settings\n- `false`: Affiliated departments do not inherit the Per Record Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.String.annotate({
      description:
        'The code of the entity the Per Record Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, add **guest/** before the login name.\nRequired when specifying the **entity** parameter.',
    }),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the Per Record Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nRequired when specifying the **entity** parameter.',
    }),
  }).annotate({
    description:
      'An object containing entity details per recipient of the Per Record Notification.\nRequired when specifying the **notifications** parameter.',
  }),
})

export type PreviewAppNotificationsPerRecordPutTargetSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsPerRecordPutTargetSchema
>

export const PreviewAppNotificationsPerRecordPutNotificationSchema = Schema.Struct({
  filterCond: Schema.String.annotate({
    description:
      "The record's filter condition in query string format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nRequired when specifying the **notifications** parameter.",
  }),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The notification subject saved under "Summary".\nIf ignored, the notification subject will be an empty string.',
    }),
  ),
  targets: Schema.Array(PreviewAppNotificationsPerRecordPutTargetSchema).annotate({
    description:
      'An array of objects containing the recipients of the Per Record Notification.\nIf the array is empty, the Per Record Notification will not have a recipient.\nRequired when specifying the **notifications** parameter.',
  }),
})

export type PreviewAppNotificationsPerRecordPutNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsPerRecordPutNotificationSchema
>

export const PreviewAppNotificationsReminderGetTimingRelativeSchema = Schema.Struct({
  hoursLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  code: Schema.optionalKey(Schema.String),
  daysLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppNotificationsReminderGetTimingRelativeSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderGetTimingRelativeSchema
>

export const PreviewAppNotificationsReminderGetTimingAbsoluteSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.String),
  daysLater: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppNotificationsReminderGetTimingAbsoluteSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderGetTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderGetTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type PreviewAppNotificationsReminderGetTargetSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderGetTargetSchema
>

export const PreviewAppNotificationsReminderGetNotificationSchema = Schema.Struct({
  timing: Schema.optionalKey(
    Schema.Union([
      PreviewAppNotificationsReminderGetTimingRelativeSchema,
      PreviewAppNotificationsReminderGetTimingAbsoluteSchema,
    ]),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  targets: Schema.optionalKey(Schema.Array(PreviewAppNotificationsReminderGetTargetSchema)),
})

export type PreviewAppNotificationsReminderGetNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderGetNotificationSchema
>

export const PreviewAppNotificationsReminderPutTimingRelativeSchema = Schema.Struct({
  hoursLater: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of hours after the **notifications[].timing.code** datetime shifted by **daysLater** when the Reminder notification is sent.\nInput a negative value for the number of hours before the **notifications[].timing.code** datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.time** parameter.',
    }),
  code: Schema.String.annotate({
    description:
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  }),
  daysLater: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingRelativeSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderPutTimingRelativeSchema
>

export const PreviewAppNotificationsReminderPutTimingAbsoluteSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      "The field code of the field used to determine the Reminder notification's timing.\nThe field code of the following fields can be used:\n- Created datetime\n- Updated datetime\n- Date\n- Date and time\nRequired when specifying the **notifications[].timing** parameter.",
  }),
  time: Schema.String.annotate({
    description:
      'The time when the Reminder notification is sent.\nInput the time in **HH:MM** format.\nMM must be "00", "10", "20", "30", "40" or "50".\nExamples: "09:00", "14:30", or "23:50"\nRequired when specifying the **notifications[].timing** parameter and not specifying the **notifications[].timing.hoursLater** parameter.',
  }),
  daysLater: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The number of days after the **notifications[].timing.code** date/datetime when the Reminder notification is sent.\nInput a negative value for the number of days before the **notifications[].timing.code** date/datetime.\nThe value must be between -10000 and 10000.\nRequired when specifying the **notifications[].timing** parameter.',
    }),
})

export type PreviewAppNotificationsReminderPutTimingAbsoluteSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderPutTimingAbsoluteSchema
>

export const PreviewAppNotificationsReminderPutTargetSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "Include affiliated departments" setting of the Department. This parameter is available if **notifications[].targets[].entity.type** parameter is specified to **ORGANIZATION** or **FIELD_ENTITY**.\n- `true`: Affiliated departments do inherit the Reminder Notification settings\n- `false`: Affiliated departments do not inherit the Reminder Notification settings\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.String.annotate({
      description:
        'The code of the entity the Reminder Notification settings are configured to.\nSpecify the field code if the **notifications[].targets[].entity.type** parameter is specified as **FIELD_ENTITY**.\nFor guest users, the login name is preceded by **guest/**.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
    }),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the Reminder Notification settings are configured to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: Created By, Updated By, User Selection, Group Selection, and Department Selection Fields\nFor Apps in a guest space, specifying a Department will result in an error.\nRequired when specifying the **notifications[].targets[].entity** parameter.',
    }),
  }).annotate({
    description:
      'An object containing entity details per recipient of the Reminder Notification.\nRequired when specifying the **notifications[].targets** parameter.',
  }),
})

export type PreviewAppNotificationsReminderPutTargetSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderPutTargetSchema
>

export const PreviewAppNotificationsReminderPutNotificationSchema = Schema.Struct({
  timing: Schema.Union([
    PreviewAppNotificationsReminderPutTimingRelativeSchema,
    PreviewAppNotificationsReminderPutTimingAbsoluteSchema,
  ]).annotate({
    description:
      "An object containing the Reminder notification's timing.\nRequired when specifying the **notifications** parameter.",
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The record\'s filter condition in query string format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)\nThe following cases will have the same result:\n- "All records" is specified.\n- "null" is specified.\n- An empty string is specified.\n- The parameter is ignored.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'The notification subject that is saved under "Summary".\nThe maximum limit is 100 characters.\nIf ignored, the notification subject will be an empty string.',
    }),
  ),
  targets: Schema.Array(PreviewAppNotificationsReminderPutTargetSchema).annotate({
    description:
      'An array of objects containing the recipients of the Reminder Notification.\nRequired when specifying the **notifications** parameter.',
  }),
})

export type PreviewAppNotificationsReminderPutNotificationSchema = Schema.Schema.Type<
  typeof PreviewAppNotificationsReminderPutNotificationSchema
>

export const PreviewAppPluginsGetPluginFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
})

export type PreviewAppPluginsGetPluginFormSchema = Schema.Schema.Type<
  typeof PreviewAppPluginsGetPluginFormSchema
>

export const PreviewAppReportsGetFieldAggregationSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['SUM', 'AVERAGE', 'MAX', 'MIN'])),
})

export type PreviewAppReportsGetFieldAggregationSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetFieldAggregationSchema
>

export const PreviewAppReportsGetGroupSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
})

export type PreviewAppReportsGetGroupSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetGroupSchema
>

export const PreviewAppReportsGetGroupDateSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY'])),
})

export type PreviewAppReportsGetGroupDateSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetGroupDateSchema
>

export const PreviewAppReportsGetGroupDateTimeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(
    Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']),
  ),
})

export type PreviewAppReportsGetGroupDateTimeSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetGroupDateTimeSchema
>

export const PreviewAppReportsGetGroupTimeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  per: Schema.optionalKey(Schema.Literals(['HOUR', 'MINUTE'])),
})

export type PreviewAppReportsGetGroupTimeSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetGroupTimeSchema
>

export const PreviewAppReportsGetPeriodDaySchema = Schema.Struct({
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('DAY')),
})

export type PreviewAppReportsGetPeriodDaySchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodDaySchema
>

export const PreviewAppReportsGetPeriodHourSchema = Schema.Struct({
  every: Schema.optionalKey(Schema.Literal('HOUR')),
  minute: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppReportsGetPeriodHourSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodHourSchema
>

export const PreviewAppReportsGetPeriodMonthSchema = Schema.Struct({
  dayOfMonth: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('MONTH')),
})

export type PreviewAppReportsGetPeriodMonthSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodMonthSchema
>

export const PreviewAppReportsGetPeriodQuarterSchema = Schema.Struct({
  dayOfMonth: Schema.optionalKey(Schema.String),
  pattern: Schema.optionalKey(
    Schema.Literals(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('QUARTER')),
})

export type PreviewAppReportsGetPeriodQuarterSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodQuarterSchema
>

export const PreviewAppReportsGetPeriodWeekSchema = Schema.Struct({
  dayOfWeek: Schema.optionalKey(
    Schema.Literals(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('WEEK')),
})

export type PreviewAppReportsGetPeriodWeekSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodWeekSchema
>

export const PreviewAppReportsGetPeriodYearSchema = Schema.Struct({
  month: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  dayOfMonth: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  time: Schema.optionalKey(Schema.String),
  every: Schema.optionalKey(Schema.Literal('YEAR')),
})

export type PreviewAppReportsGetPeriodYearSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetPeriodYearSchema
>

export const PreviewAppReportsGetRecordAggregationSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.Literal('COUNT')),
})

export type PreviewAppReportsGetRecordAggregationSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetRecordAggregationSchema
>

export const PreviewAppReportsGetSortSchema = Schema.Struct({
  by: Schema.optionalKey(Schema.Literals(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3'])),
  order: Schema.optionalKey(Schema.Literals(['ASC', 'DESC'])),
})

export type PreviewAppReportsGetSortSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetSortSchema
>

export const PreviewAppReportsGetReportSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        period: Schema.optionalKey(
          Schema.Union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
        ),
        active: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  chartType: Schema.optionalKey(
    Schema.Literals([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  filterCond: Schema.optionalKey(Schema.String),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
  ),
  sorts: Schema.optionalKey(Schema.Array(PreviewAppReportsGetSortSchema)),
})

export type PreviewAppReportsGetReportSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetReportSchema
>

export const PreviewAppReportsGetReportWithChartModeSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        period: Schema.optionalKey(
          Schema.Union([
            PreviewAppReportsGetPeriodYearSchema,
            PreviewAppReportsGetPeriodQuarterSchema,
            PreviewAppReportsGetPeriodMonthSchema,
            PreviewAppReportsGetPeriodWeekSchema,
            PreviewAppReportsGetPeriodDaySchema,
            PreviewAppReportsGetPeriodHourSchema,
          ]),
        ),
        active: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  ),
  chartType: Schema.optionalKey(
    Schema.Literals([
      'PIE',
      'LINE',
      'SPLINE',
      'TABLE',
      'PIVOT_TABLE',
      'BAR',
      'COLUMN',
      'AREA',
      'SPLINE_AREA',
    ]),
  ),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  groups: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsGetGroupSchema,
        PreviewAppReportsGetGroupDateTimeSchema,
        PreviewAppReportsGetGroupDateSchema,
        PreviewAppReportsGetGroupTimeSchema,
      ]),
    ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  chartMode: Schema.optionalKey(Schema.Literals(['NORMAL', 'STACKED', 'PERCENTAGE'])),
  filterCond: Schema.optionalKey(Schema.String),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsGetRecordAggregationSchema,
        PreviewAppReportsGetFieldAggregationSchema,
      ]),
    ),
  ),
  sorts: Schema.optionalKey(Schema.Array(PreviewAppReportsGetSortSchema)),
})

export type PreviewAppReportsGetReportWithChartModeSchema = Schema.Schema.Type<
  typeof PreviewAppReportsGetReportWithChartModeSchema
>

export const PreviewAppReportsPutFieldAggregationSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The field code of the field to be used in the "Function" option.\nElements with **type** set to **SUM** or **AVERAGE** can specify the following fields:\n- **Number** fields\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nElements with **type** set to **MAX** or **MIN** can specify the following fields:\n- **Number** field\n- **Calculated** fields (Number)\n- **Calculated** fields (Number with thousands separator)\n- **Calculated** fields (Date & time) within tables\n- **Calculated** fields (Date) within tables\n- **Calculated** fields (Time) within tables\n- **Calculated** fields (Hours & minutes) within tables\n- **Calculated** fields (Days & hours & minutes) within tables\n- **Date** fields within tables\n- **Date and time** fields within tables\n- **Time** fields within tables\n- **Created datetime** fields within tables\n- **Updated datetime** fields within tables\n- **Lookup** fields with the Key Field set as a **Number** field\nRequired for each element of the **reports.{graphname}.aggregations** parameter, except for elements with **type** set to **COUNT**.',
  }),
  type: Schema.Literals(['SUM', 'AVERAGE', 'MAX', 'MIN']).annotate({
    description:
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
  }),
})

export type PreviewAppReportsPutFieldAggregationSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutFieldAggregationSchema
>

export const PreviewAppReportsPutGroupSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The field code of the field used to determine the "Group by" option.\nRequired when specifying the **reports.{graphname}.groups** parameter.',
  }),
  per: Schema.optionalKey(
    Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR', 'MINUTE']).annotate({
      description:
        'The time unit used for the "Group by" option.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\n- **MINUTE**: by the minute\nThe following time units ​​can be specified for each field type set to **reports.{graphname}.groups[].code**:\n- Created datetime: All values\n- Updated datetime: All values\n- Date and time: All values\n- Date: **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**\n- Time: **HOUR** or **MINUTE**\nRequired if one of the fields above is specified in **reports.{graphname}.groups[].code**.',
    }),
  ),
})

export type PreviewAppReportsPutGroupSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutGroupSchema
>

export const PreviewAppReportsPutPeriodDaySchema = Schema.Struct({
  time: Schema.String.annotate({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
})

export type PreviewAppReportsPutPeriodDaySchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodDaySchema
>

export const PreviewAppReportsPutPeriodHourSchema = Schema.Struct({
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
  minute: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The minute when the hourly Periodic Report will be generated.\nSet as "0", "10", "20", "30", "40" or "50".\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **HOUR**.',
    }),
})

export type PreviewAppReportsPutPeriodHourSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodHourSchema
>

export const PreviewAppReportsPutPeriodYearSchema = Schema.Struct({
  month: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The month when the Periodic Report will be generated.\nSpecify the month as an integer, ranging from 1 (January) to 12 (December).\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**.',
    }),
  dayOfMonth: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
    }),
  time: Schema.String.annotate({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
})

export type PreviewAppReportsPutPeriodYearSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodYearSchema
>

export const PreviewAppReportsPutPeriodQuarterSchema = Schema.Struct({
  dayOfMonth: Schema.String.annotate({
    description:
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  }),
  pattern: Schema.Literals(['JAN_APR_JUL_OCT', 'FEB_MAY_AUG_NOV', 'MAR_JUN_SEP_DEC']).annotate({
    description:
      'The months when the quarterly Periodic Report will be generated.\n- **JAN_APR_JUL_OCT**: January, April, July, October\n- **FEB_MAY_AUG_NOV**: February, May, August, November\n- **MAR_JUN_SEP_DEC**: March, June, September, December\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER**.',
  }),
  time: Schema.String.annotate({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
})

export type PreviewAppReportsPutPeriodQuarterSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodQuarterSchema
>

export const PreviewAppReportsPutPeriodMonthSchema = Schema.Struct({
  dayOfMonth: Schema.String.annotate({
    description:
      'The day when the Periodic Report will be generated.\n- Integers from 1 to 31: The specific day of the month\n- **END_OF_MONTH**: The last day of the month*\n*Only if **reports.{graphname}.periodicReport.period.every** parameter is set to **QUARTER** or **MONTH**.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, or **MONTH**.',
  }),
  time: Schema.String.annotate({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
})

export type PreviewAppReportsPutPeriodMonthSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodMonthSchema
>

export const PreviewAppReportsPutPeriodWeekSchema = Schema.Struct({
  dayOfWeek: Schema.Literals([
    'MONDAY',
    'TUESDAY',
    'WEDNESDAY',
    'THURSDAY',
    'FRIDAY',
    'SATURDAY',
    'SUNDAY',
  ]).annotate({
    description:
      'The day of the week when the Periodic Report will be generated.\n- **SUNDAY**\n- **MONDAY**\n- **TUESDAY**\n- **WEDNESDAY**\n- **THURSDAY**\n- **FRIDAY**\n- **SATURDAY**\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **WEEK**.',
  }),
  time: Schema.String.annotate({
    description:
      'The time when the Periodic Report will be generated.\nInput the time in **HH:MM** format.\nRequired when the **reports.{graphname}.periodicReport.period.every** parameter is set to **YEAR**, **QUARTER**, **MONTH**, **WEEK**, or **DAY**.',
  }),
  every: Schema.Literals(['YEAR', 'QUARTER', 'MONTH', 'WEEK', 'DAY', 'HOUR']).annotate({
    description:
      'The time interval type used to determine when to generate the Periodic Reports.\n- **YEAR**: by the year\n- **QUARTER**: by the quarter\n- **MONTH**: by the month\n- **WEEK**: by the week\n- **DAY**: by the day\n- **HOUR**: by the hour\nRequired when specifying the **reports.{graphname}.periodicReport.period** parameter.',
  }),
})

export type PreviewAppReportsPutPeriodWeekSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodWeekSchema
>

export const PreviewAppReportsPutPeriodicReportSchema = Schema.Struct({
  period: Schema.optionalKey(
    Schema.Union([
      PreviewAppReportsPutPeriodYearSchema,
      PreviewAppReportsPutPeriodQuarterSchema,
      PreviewAppReportsPutPeriodMonthSchema,
      PreviewAppReportsPutPeriodWeekSchema,
      PreviewAppReportsPutPeriodDaySchema,
      PreviewAppReportsPutPeriodHourSchema,
    ]).annotate({
      description:
        'An object containing the "Period" options.\nWhen updating the Periodic Report, either ignore this parameter or keep the parameters the same. Otherwise, an error will be returned.\nRequired when adding a new graph.',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The activation status of the "Periodic Reports" option.\n- `true`: Active\n- `false`: Inactive\nIf this parameter is ignored when creating a new Periodic Report, this value is set to true.\nIf this parameter is ignored when updating an existing Periodic Report, this value is not updated.',
    }),
  ),
}).annotate({
  description:
    'An object containing the "Periodic Reports" options.\nIf the "Periodic Reports" option is active, no graph settings can be updated except for the following:\n- **reports.{graphname}.name**\n- **reports.{graphname}.index**\n- **reports.{graphname}.periodicReport.active**\nIf this parameter is ignored, no changes will be made to the "Periodic Reports" options.',
})

export type PreviewAppReportsPutPeriodicReportSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutPeriodicReportSchema
>

export const PreviewAppReportsPutRecordAggregationSchema = Schema.Struct({
  type: Schema.Literal('COUNT').annotate({
    description:
      'The type of the "Function" option.\n- **COUNT**: number of records\n- **SUM**: Total\n- **AVERAGE**: Average\n- **MAX**: Maximum\n- **MIN**: Minimum\nRequired when specifying the **reports.{graphname}.aggregations** parameter.',
  }),
})

export type PreviewAppReportsPutRecordAggregationSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutRecordAggregationSchema
>

export const PreviewAppReportsPutSortSchema = Schema.Struct({
  by: Schema.Literals(['TOTAL', 'GROUP1', 'GROUP2', 'GROUP3']).annotate({
    description:
      'How the graph is sorted.\n- **TOTAL**: Total\n- **GROUP1**: Level 1\n- **GROUP2**: Level 2\n- **GROUP3**: Level 3\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
  }),
  order: Schema.Literals(['ASC', 'DESC']).annotate({
    description:
      'The order of sorting.\n- **ASC**: Ascending order\n- **DESC**: Descending order\nRequired when specifying the **reports.{graphname}.sorts** parameter.',
  }),
})

export type PreviewAppReportsPutSortSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutSortSchema
>

export const PreviewAppReportsPutReportSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(PreviewAppReportsPutPeriodicReportSchema),
  chartType: Schema.Literals([
    'PIE',
    'LINE',
    'SPLINE',
    'TABLE',
    'PIVOT_TABLE',
    'BAR',
    'COLUMN',
    'AREA',
    'SPLINE_AREA',
  ]).annotate({
    description:
      'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: Schema.optionalKey(
    Schema.Array(PreviewAppReportsPutGroupSchema).annotate({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    }),
  ),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    ).annotate({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    }),
  ),
  sorts: Schema.optionalKey(
    Schema.Array(PreviewAppReportsPutSortSchema).annotate({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    }),
  ),
})

export type PreviewAppReportsPutReportSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutReportSchema
>

export const PreviewAppReportsPutReportResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppReportsPutReportResultSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutReportResultSchema
>

export const PreviewAppReportsPutReportWithChartModeSchema = Schema.Struct({
  periodicReport: Schema.optionalKey(PreviewAppReportsPutPeriodicReportSchema),
  chartType: Schema.Literals([
    'PIE',
    'LINE',
    'SPLINE',
    'TABLE',
    'PIVOT_TABLE',
    'BAR',
    'COLUMN',
    'AREA',
    'SPLINE_AREA',
  ]).annotate({
    description:
      'The chart type of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **BAR**: Bar chart\n- **COLUMN**: Column chart\n- **PIE**: Pie chart\n- **LINE**: Line chart\n- **PIVOT_TABLE**: Pivot Table\n- **TABLE**: Table\n- **AREA**: Area chart\n- **SPLINE**: Spline chart\n- **SPLINE_AREA**: Spline area chart\nRequired when updating an existing graph, or creating a new graph.',
  }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The name of the graph.\n1 to 64 characters can be specified.\nWhen adding a new graph, the request will fail if the value of this parameter is not the same as **reports.{graphname}**.\nRequired when adding a new graph.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The order of the graphs.\nThe graph is sorted in ascending order, starting from 0.\nThe request will fail if there are duplicate values.\nRequired when updating an existing graph, or creating a new graph.',
    }),
  groups: Schema.optionalKey(
    Schema.Array(PreviewAppReportsPutGroupSchema).annotate({
      description:
        'An array of objects containing the "Group by" options.\nThe order of the objects are in the order of "Level 1", "Level 2", and "Level 3".\nThe request will fail if the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE** and **reports.{graphname}.groups** has less than one object.\nRequired when adding a new graph.',
    }),
  ),
  chartMode: Schema.Literals(['NORMAL', 'STACKED', 'PERCENTAGE']).annotate({
    description:
      'The display mode of the graph. For more information, refer to the [Chart Types and Their Usage](https://us.kintone.help/k/en/id/040581) article.\n- **NORMAL**: Clustered graph or Non-stacked graph\n- **STACKED**: Stacked graph\n- **PERCENTAGE**: 100% stacked graph\nIf the **reports.{graphname}.chartType** parameter is set to **BAR** or **COLUMN**, **NORMAL** refers to "Clustered graph" display mode.\nIf the **reports.{graphname}.chartType** parameter is set to **AREA** or **SPLINE_AREA**, **NORMAL** refers to "Non-stacked graph" display mode.\nRequired when the **reports.{graphname}.chartType** parameter is set to **BAR**, **COLUMN**, **AREA**, or **SPLINE_AREA**.',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The record\'s filter condition in query string format that reflects the "Filter" option.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\nIf this parameter is ignored for a new graph, it is the same as when "All records" is specified.\nIf this parameter is ignored for an existing graph, the filter setting will not be changed.\nThe request will fail if a deleted User, Group, or Organization is specified in the filter condition.',
    }),
  ),
  aggregations: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        PreviewAppReportsPutRecordAggregationSchema,
        PreviewAppReportsPutFieldAggregationSchema,
      ]),
    ).annotate({
      description:
        'An array of objects containing the "Function" options.\nThe maximum limit is 10 elements in the array.\nIf the **reports.{graphname}.chartType** parameter is set to **PIVOT_TABLE**, only 1 element can be set in the array.\nRequired when adding a new graph.',
    }),
  ),
  sorts: Schema.optionalKey(
    Schema.Array(PreviewAppReportsPutSortSchema).annotate({
      description:
        'An array of objects containing the "Sort by" options.\nThe maximum limit is 3 elements in the array.\nRequired when adding a new graph.',
    }),
  ),
})

export type PreviewAppReportsPutReportWithChartModeSchema = Schema.Schema.Type<
  typeof PreviewAppReportsPutReportWithChartModeSchema
>

export const PreviewAppSettingsGetIconFileFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String,
    contentType: Schema.optionalKey(Schema.String),
  }),
  type: Schema.Literals(['FILE', 'PRESET']),
})

export type PreviewAppSettingsGetIconFileFormSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsGetIconFileFormSchema
>

export const PreviewAppSettingsGetIconPresetFormSchema = Schema.Struct({
  type: Schema.Literals(['FILE', 'PRESET']),
  key: Schema.Literals([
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

export type PreviewAppSettingsGetIconPresetFormSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsGetIconPresetFormSchema
>

export const PreviewAppSettingsGetNumberPrecisionSchema = Schema.Struct({
  roundingMode: Schema.optionalKey(Schema.Literals(['HALF_EVEN', 'UP', 'DOWN'])),
  decimalPlaces: Schema.optionalKey(Schema.String),
  digits: Schema.optionalKey(Schema.String),
})

export type PreviewAppSettingsGetNumberPrecisionSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsGetNumberPrecisionSchema
>

export const PreviewAppSettingsGetTitleFieldSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  selectionMode: Schema.Literals(['AUTO', 'MANUAL']),
})

export type PreviewAppSettingsGetTitleFieldSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsGetTitleFieldSchema
>

export const PreviewAppSettingsPutIconFileFormSchema = Schema.Struct({
  file: Schema.Struct({
    size: Schema.optionalKey(Schema.String),
    name: Schema.optionalKey(Schema.String),
    fileKey: Schema.String.annotate({
      description:
        'The fileKey of the icon.\nTo attach a file, specify the fileKey responded when using the following API:\n[Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/)\nThe maximum file size limit is 800KB.\nRequired, if the `icon.type` parameter is set as `FILE`.',
    }),
    contentType: Schema.optionalKey(Schema.String),
  }).annotate({
    description:
      'An object containing information of uploaded icon files.\nRequired, if the `icon.type` parameter is set as `FILE`.',
  }),
  type: Schema.Literals(['FILE', 'PRESET']).annotate({
    description:
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
  }),
})

export type PreviewAppSettingsPutIconFileFormSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsPutIconFileFormSchema
>

export const PreviewAppSettingsPutIconPresetFormSchema = Schema.Struct({
  type: Schema.Literals(['FILE', 'PRESET']).annotate({
    description:
      'The icon type. Specify one of the following:\n- `FILE`: An uploaded image.\n- `PRESET`: A preset icon within Kintone.\nRequired, if the `icon` parameter will be set.',
  }),
  key: Schema.Literals([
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
  ]).annotate({
    description:
      'The key identifier of the icon.\nRequired, if the `icon.type` parameter is set as `PRESET`.\nPreset icons have key identifiers that can be obtained using the following API:\n[Get General Settings](https://kintone.dev/en/docs/kintone/rest-api/apps/settings/get-general-settings/)',
  }),
})

export type PreviewAppSettingsPutIconPresetFormSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsPutIconPresetFormSchema
>

export const PreviewAppSettingsPutNumberPrecisionSchema = Schema.Struct({
  roundingMode: Schema.optionalKey(
    Schema.Literals(['HALF_EVEN', 'UP', 'DOWN']).annotate({
      description:
        'The **Rounding** setting\n- `HALF_EVEN`: Round to nearest even number\n- `UP`: Round up\n- `DOWN`: Round down',
    }),
  ),
  decimalPlaces: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The **Number of Decimal Places to Round** setting.\nSpecify an integer from 0 to 10.',
    }),
  ),
  digits: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The **Total Number of Digits** setting.\nSpecify an integer from 1 to 30.',
    }),
  ),
})

export type PreviewAppSettingsPutNumberPrecisionSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsPutNumberPrecisionSchema
>

export const PreviewAppSettingsPutTitleFieldSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field code of the field used as the title of the record. Required, if `MANUAL` is set for the `titleField.selectionMode` parameter.',
    }),
  ),
  selectionMode: Schema.Literals(['AUTO', 'MANUAL']).annotate({
    description:
      'The option of **The field to be used as the record title** settings.\n- `AUTO`: The **Set automatically** option.\n- `MANUAL`: The **Set manually** option.\nRequired if `titleField` is specified.',
  }),
})

export type PreviewAppSettingsPutTitleFieldSchema = Schema.Schema.Type<
  typeof PreviewAppSettingsPutTitleFieldSchema
>

export const PreviewAppStatusGetExecutableUserEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type PreviewAppStatusGetExecutableUserEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusGetExecutableUserEntityFormSchema
>

export const PreviewAppStatusGetActionFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  executableUser: Schema.optionalKey(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.Array(PreviewAppStatusGetExecutableUserEntityFormSchema)),
    }),
  ),
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
  filterCond: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type PreviewAppStatusGetActionFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusGetActionFormSchema
>

export const PreviewAppStatusGetAssigneeEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.NullOr(Schema.String)),
      type: Schema.optionalKey(
        Schema.Literals([
          'USER',
          'GROUP',
          'ORGANIZATION',
          'FIELD_ENTITY',
          'CREATOR',
          'CUSTOM_FIELD',
        ]),
      ),
    }),
  ),
})

export type PreviewAppStatusGetAssigneeEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusGetAssigneeEntityFormSchema
>

export const PreviewAppStatusGetStateFormSchema = Schema.Struct({
  instructions: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  assignee: Schema.optionalKey(
    Schema.Struct({
      entities: Schema.optionalKey(Schema.Array(PreviewAppStatusGetAssigneeEntityFormSchema)),
      type: Schema.optionalKey(Schema.Literals(['ONE', 'ALL', 'ANY'])),
    }),
  ),
})

export type PreviewAppStatusGetStateFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusGetStateFormSchema
>

export const PreviewAppStatusPutExecutableUserEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.Struct({
    code: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']),
  }),
})

export type PreviewAppStatusPutExecutableUserEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusPutExecutableUserEntityFormSchema
>

export const PreviewAppStatusPutActionFormSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The Action name.\nThe maximum length is 64 characters.\nRequired, if setting the `actions` parameter.',
  }),
  executableUser: Schema.optionalKey(
    Schema.Struct({ entities: Schema.Array(PreviewAppStatusPutExecutableUserEntityFormSchema) }),
  ),
  from: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The Status name before taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
  }),
  to: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description:
      'The Status name after taking action.\nIf you are renaming the status, specify the new name.\nRequired, if setting the `actions` parameter.',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The branch criteria of the action, specified as a query.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)\n[Additional Restrictions for Each API](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#additional-restrictions-for-each-api)',
    }),
  ),
  type: Schema.optionalKey(Schema.Literals(['PRIMARY', 'SECONDARY'])),
})

export type PreviewAppStatusPutActionFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusPutActionFormSchema
>

export const PreviewAppStatusPutAssigneeEntityFormSchema = Schema.Struct({
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The **Include affiliated departments** settings of the department.\n- `true`: Affiliated departments are included as Assignees\n- `false`: Affiliated departments are not included as Assignees\nIf omitted, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code of the Assignee.\nTo specify guest space users, add the string `guest/` before the guest's log in name.\nIf `FIELD_ENTITY` is specified for the `entity.type`, state the field code of the following fields:\n- Created by\n- Updated by\n- User selection\n- Department selection\n- Group selection\nIf `CUSTOM_FIELD` is specified for `entity.type`, state the field code of the Custom Field.\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nIf `CREATOR` is specified for `entity.type`, ignore this parameter.",
      }),
    ),
    type: Schema.Literals([
      'USER',
      'GROUP',
      'ORGANIZATION',
      'FIELD_ENTITY',
      'CREATOR',
      'CUSTOM_FIELD',
    ]).annotate({
      description:
        'The entity type of the Assignee.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User/Group/Department selection field\n- `CREATOR`: Created by field\n- `CUSTOM_FIELD`: A Custom Field\nFor more information, refer to the [Adding Fields in User Information (Custom Fields)](https://us.kintone.help/general/en/id/020219) article.\nRequired, for each entity stated.\nDepartments cannot be specified in guest space Apps.',
    }),
  }).annotate({
    description:
      'An object containing user data of the Assignees.\nRequired, if setting the `entities` parameter.',
  }),
})

export type PreviewAppStatusPutAssigneeEntityFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusPutAssigneeEntityFormSchema
>

export const PreviewAppStatusPutStateFormSchema = Schema.Struct({
  instructions: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({
      description:
        'The assignee instructions of the status.\nThe maximum limit is 10,000 characters.\nIf ignored, the following applies:\n- Updating an existing status: The current instructions are not changed.\n- Adding a new status: An empty string is set.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 64, {
        expected: 'a string of at most 64 characters',
      }),
    ).annotate({
      description:
        'The status name.\nThe maximum length is 64 characters.\nRequired, if stating a new status for `{status_name}`. In this case, state the same value used for `{status_name}`.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order (ascending from 0) of the Status, when listed with the other statuses. Required, if setting the `{status_name}` parameter.',
    }),
  assignee: Schema.optionalKey(
    Schema.Struct({
      entities: Schema.Array(PreviewAppStatusPutAssigneeEntityFormSchema).annotate({
        description:
          'An array listing data of the Assignees.\nRequired, if setting the `{status_name}.assignee` parameter.',
      }),
      type: Schema.Literals(['ONE', 'ALL', 'ANY']).annotate({
        description:
          'The Assignee List type of the Status.\n- `ONE` : User chooses one assignee from the list to take action\n- `ALL` : All Assignees in the list must take action\n- `ANY` : One assignee in the list must take action\nRequired, if setting the `{status_name}.assignee` parameter.',
      }),
    }).annotate({ description: 'An object containing data of the Assignee settings.' }),
  ),
}).annotate({
  description:
    'An object containing the settings of each status.\n- To add a new status, specify a status name that does not exist.\n- To update a status, specify the name of the status to be updated.\n- To delete a status, omit it from `states`.\nA new status cannot be added as the first status. To change the first status, rename the existing one.',
})

export type PreviewAppStatusPutStateFormSchema = Schema.Schema.Type<
  typeof PreviewAppStatusPutStateFormSchema
>

export const PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsGetBuiltinCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetBuiltinListViewOutputFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type PreviewAppViewsGetBuiltinListViewOutputFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsGetBuiltinListViewOutputFormSchema
>

export const PreviewAppViewsGetCalendarViewOutputFormSchema = Schema.Struct({
  date: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
})

export type PreviewAppViewsGetCalendarViewOutputFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsGetCalendarViewOutputFormSchema
>

export const PreviewAppViewsGetCustomViewOutputFormSchema = Schema.Struct({
  pager: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  html: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
  device: Schema.optionalKey(Schema.Literals(['DESKTOP', 'ANY'])),
})

export type PreviewAppViewsGetCustomViewOutputFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsGetCustomViewOutputFormSchema
>

export const PreviewAppViewsGetListViewOutputFormSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  index: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  sort: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.Array(Schema.String)),
  type: Schema.optionalKey(Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM'])),
  filterCond: Schema.optionalKey(Schema.String),
})

export type PreviewAppViewsGetListViewOutputFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsGetListViewOutputFormSchema
>

export const PreviewAppViewsPutCalendarViewFormSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used for Calendar Views.\nThe field to be used as the **Date Field** of the Calendar View.\nSpecify a date type field by their field code.\nIf ignored, the Updated datetime field will be set.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Used for Calendar views.\nThe field to be used as the **Title Field** of the Calendar View.\nSpecify a text type field by their field code.\nIf ignored, the Record number field will be set.',
    }),
  ),
  type: Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM']).annotate({
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type PreviewAppViewsPutCalendarViewFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsPutCalendarViewFormSchema
>

export const PreviewAppViewsPutCustomViewFormSchema = Schema.Struct({
  pager: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Used for Custom Views.\nThe pagination settings.\nSpecify one of the following:\n- `true`: Enable (default)\n- `false`: Disable',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  html: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Used for Custom Views.\nThe HTML code to set for the Custom View.',
    }),
  ),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  type: Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM']).annotate({
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  device: Schema.optionalKey(
    Schema.Literals(['DESKTOP', 'ANY']).annotate({
      description:
        'Used for Custom Views.\nThe scope of where the view is displayed.\nIf this parameter is not specified, the default is `DESKTOP`. If view settings are updated without specifying this parameter, this parameter does not change.\n- `DESKTOP`: Display only on desktop\n- `ANY`: Display on both desktop and mobile',
    }),
  ),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type PreviewAppViewsPutCustomViewFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsPutCustomViewFormSchema
>

export const PreviewAppViewsPutListViewFormSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the View.\nThe maximum character limit is 64.\nRequired, if `views.{viewname}` is a new View. In this case, specify the same new View name for this parameter.',
    }),
  ),
  index: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The display order of the View.\nIn the list of views, specified with a number.\nThe list of views will be displayed in ascending order.',
    }),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The sort order in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Used for List Views.\nThe list of fields to be displayed in the list. Specify fields by their field codes.\nThis parameter is required, if adding a new List View.',
    }),
  ),
  type: Schema.Literals(['LIST', 'CALENDAR', 'CUSTOM']).annotate({
    description:
      'The type of View.\n- `LIST`: List View\n- `CALENDAR`: Calendar View\n- `CUSTOM`: Custom View',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the following document:\n[Query String](https://kintone.dev/en/docs/kintone/overview/query-string/)\nThere are restrictions on the conditions that can be specified:\n[Available Operators and Functions for Each Field](https://kintone.dev/en/id/0d9792ee2b6e4b0e3829c9ee/#available-operators-and-functions-for-each-field)',
    }),
  ),
  builtinType: Schema.optionalKey(Schema.Literal('ASSIGNEE')),
})

export type PreviewAppViewsPutListViewFormSchema = Schema.Schema.Type<
  typeof PreviewAppViewsPutListViewFormSchema
>

export const PreviewAppViewsPutResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type PreviewAppViewsPutResultSchema = Schema.Schema.Type<
  typeof PreviewAppViewsPutResultSchema
>

export const PreviewFieldAclGetEntityRightSchema = Schema.Struct({
  accessibility: Schema.optionalKey(Schema.Literals(['WRITE', 'READ', 'NONE'])),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type PreviewFieldAclGetEntityRightSchema = Schema.Schema.Type<
  typeof PreviewFieldAclGetEntityRightSchema
>

export const PreviewFieldAclGetRightSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  entities: Schema.optionalKey(Schema.Array(PreviewFieldAclGetEntityRightSchema)),
})

export type PreviewFieldAclGetRightSchema = Schema.Schema.Type<typeof PreviewFieldAclGetRightSchema>

export const PreviewFieldAclPutFieldRightEntitySchema = Schema.Struct({
  accessibility: Schema.Literals(['WRITE', 'READ', 'NONE']).annotate({
    description:
      'The permission to grant to the entity.\n- `READ`: Permissions to view only.\n- `WRITE`: Permissions to view and edit.\n- `NONE`: No permissions to view and edit',
  }),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The code of the entity the permission is granted to.\nIf the `Everyone` group is not specified, the `Everyone` group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string `guest/` before the guest's log in name.",
      }),
    ),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the permission is granted to.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department\n- `FIELD_ENTITY`: User field',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permission is granted to.',
  }),
})

export type PreviewFieldAclPutFieldRightEntitySchema = Schema.Schema.Type<
  typeof PreviewFieldAclPutFieldRightEntitySchema
>

export const PreviewFieldAclPutRightSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'The field code of the field to set permissions around.',
  }),
  entities: Schema.Array(PreviewFieldAclPutFieldRightEntitySchema).annotate({
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe `Everyone` group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
})

export type PreviewFieldAclPutRightSchema = Schema.Schema.Type<typeof PreviewFieldAclPutRightSchema>

export const PreviewFormGetBultinPropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetBultinPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetBultinPropertiesSchema
>

export const PreviewFormGetCalcSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(
    Schema.Literals([
      'NUMBER',
      'NUMBER_DIGIT',
      'DATETIME',
      'DATE',
      'TIME',
      'HOUR_MINUTE',
      'DAY_HOUR_MINUTE',
    ]),
  ),
  unitPosition: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  displayScale: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetCalcSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetCalcSimplePropertiesSchema
>

export const PreviewFormGetDateSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetDateSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetDateSimplePropertiesSchema
>

export const PreviewFormGetDatetimeSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetDatetimeSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetDatetimeSimplePropertiesSchema
>

export const PreviewFormGetDecimalSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  maxValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unitPosition: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
  minValue: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
  unique: Schema.optionalKey(Schema.Boolean),
  displayScale: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  digit: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetDecimalSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetDecimalSimplePropertiesSchema
>

export const PreviewFormGetEditorSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetEditorSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetEditorSimplePropertiesSchema
>

export const PreviewFormGetFileSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetFileSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetFileSimplePropertiesSchema
>

export const PreviewFormGetGroupSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetGroupSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetGroupSelectSimplePropertiesSchema
>

export const PreviewFormGetLabelPropertiesSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetLabelPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetLabelPropertiesSchema
>

export const PreviewFormGetLayoutPropertiesSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetLayoutPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetLayoutPropertiesSchema
>

export const PreviewFormGetLinkSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  protocol: Schema.optionalKey(Schema.Literals(['WEB', 'CALL', 'MAIL'])),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  maxLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetLinkSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetLinkSimplePropertiesSchema
>

export const PreviewFormGetLookupSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  relatedApp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetLookupSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetLookupSimplePropertiesSchema
>

export const PreviewFormGetMultipleLineTextSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetMultipleLineTextSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema
>

export const PreviewFormGetMultipleSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetMultipleSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetMultipleSelectSimplePropertiesSchema
>

export const PreviewFormGetOrganizationSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetOrganizationSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema
>

export const PreviewFormGetReferenceTableLayoutPropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  relatedApp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetReferenceTableLayoutPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetReferenceTableLayoutPropertiesSchema
>

export const PreviewFormGetSingleLineTextSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  expression: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  unique: Schema.optionalKey(Schema.Boolean),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  maxLength: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  hideExpression: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetSingleLineTextSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetSingleLineTextSimplePropertiesSchema
>

export const PreviewFormGetSingleSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  options: Schema.optionalKey(Schema.Array(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetSingleSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetSingleSelectSimplePropertiesSchema
>

export const PreviewFormGetSpacerPropertiesSchema = Schema.Struct({
  elementId: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetSpacerPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetSpacerPropertiesSchema
>

export const PreviewFormGetTimeSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  defaultValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  defaultExpression: Schema.optionalKey(Schema.NullOr(Schema.String)),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetTimeSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetTimeSimplePropertiesSchema
>

export const PreviewFormGetUserSelectSimplePropertiesSchema = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  required: Schema.optionalKey(Schema.Boolean),
})

export type PreviewFormGetUserSelectSimplePropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetUserSelectSimplePropertiesSchema
>

type PreviewFormGetSubTableLayoutPropertiesType = {
  noLabel?: boolean
  code?: string
  label?: string
  fields?: readonly (
    | Schema.Schema.Type<typeof PreviewFormGetLayoutPropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetLabelPropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetBultinPropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetCalcSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetDateSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetDatetimeSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetDecimalSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetEditorSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetFileSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetLinkSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetMultipleLineTextSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetMultipleSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetSingleLineTextSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetSingleSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetTimeSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetUserSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetOrganizationSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetGroupSelectSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetLookupSimplePropertiesSchema>
    | Schema.Schema.Type<typeof PreviewFormGetReferenceTableLayoutPropertiesSchema>
    | PreviewFormGetSubTableLayoutPropertiesType
    | Schema.Schema.Type<typeof PreviewFormGetSpacerPropertiesSchema>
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

export const PreviewFormGetSubTableLayoutPropertiesSchema: Schema.Codec<
  PreviewFormGetSubTableLayoutPropertiesType,
  unknown
> = Schema.Struct({
  noLabel: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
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
        Schema.suspend(() => PreviewFormGetSubTableLayoutPropertiesSchema),
        PreviewFormGetSpacerPropertiesSchema,
      ]),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
})

export type PreviewFormGetSubTableLayoutPropertiesSchema = Schema.Schema.Type<
  typeof PreviewFormGetSubTableLayoutPropertiesSchema
>

export const PreviewRecordAclGetEntityRightSchema = Schema.Struct({
  viewable: Schema.optionalKey(Schema.Boolean),
  editable: Schema.optionalKey(Schema.Boolean),
  deletable: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type PreviewRecordAclGetEntityRightSchema = Schema.Schema.Type<
  typeof PreviewRecordAclGetEntityRightSchema
>

export const PreviewRecordAclGetRightSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(PreviewRecordAclGetEntityRightSchema)),
  filterCond: Schema.optionalKey(Schema.String),
})

export type PreviewRecordAclGetRightSchema = Schema.Schema.Type<
  typeof PreviewRecordAclGetRightSchema
>

export const PreviewRecordAclPutEntityRightFormSchema = Schema.Struct({
  viewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    }),
  ),
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  deletable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
      }),
    ),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permissions are granted to.',
  }),
})

export type PreviewRecordAclPutEntityRightFormSchema = Schema.Schema.Type<
  typeof PreviewRecordAclPutEntityRightFormSchema
>

export const PreviewRecordAclPutRightFormSchema = Schema.Struct({
  entities: Schema.Array(PreviewRecordAclPutEntityRightFormSchema).annotate({
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    }),
  ),
})

export type PreviewRecordAclPutRightFormSchema = Schema.Schema.Type<
  typeof PreviewRecordAclPutRightFormSchema
>

export const RadioButtonSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('RADIO_BUTTON'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Radio button',
  jsonSchemaExamples: [{ type: 'RADIO_BUTTON', value: 'Choice 3' }],
})

export type RadioButtonSimpleValueSchema = Schema.Schema.Type<typeof RadioButtonSimpleValueSchema>

export const RawRecordIdSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('__ID__'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Record ID', jsonSchemaExamples: [{ type: '__ID__', value: '3' }] })

export type RawRecordIdSimpleValueSchema = Schema.Schema.Type<typeof RawRecordIdSimpleValueSchema>

export const RecordAclGetEntityRightSchema = Schema.Struct({
  viewable: Schema.optionalKey(Schema.Boolean),
  editable: Schema.optionalKey(Schema.Boolean),
  deletable: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY'])),
    }),
  ),
})

export type RecordAclGetEntityRightSchema = Schema.Schema.Type<typeof RecordAclGetEntityRightSchema>

export const RecordAclGetRightSchema = Schema.Struct({
  entities: Schema.optionalKey(Schema.Array(RecordAclGetEntityRightSchema)),
  filterCond: Schema.optionalKey(Schema.String),
})

export type RecordAclGetRightSchema = Schema.Schema.Type<typeof RecordAclGetRightSchema>

export const RecordAclPutEntityRightFormSchema = Schema.Struct({
  viewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The view permission of the entity.\n- `true`: Grant view permission\n- `false`: Deny view permission\nIf ignored, the value is false.',
    }),
  ),
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The edit permission of the entity.\n- `true`: Grant edit permission\n- `false`: Deny edit permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  deletable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The delete permission of the entity.\n- `true`: Grant delete permission\n- `false`: Deny delete permission\nIf ignored, this value is false.\nIf the entity has no permission to view the record, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The permission inheritance settings of the department the permissions are granted to.\n- `true`: Permissions are inherited.\n- `false`: Permissions are not inherited.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The code of the entity the permissions are granted to.\nIf the "Everyone" group is not specified, the "Everyone" group will have no permissions to view/edit/delete.\nTo specify guest space users, add the string "guest/" before the guest\'s log in name.',
      }),
    ),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION', 'FIELD_ENTITY']).annotate({
      description:
        'The type of the entity the permissions are granted to.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department\n- **FIELD_ENTITY**: User field',
    }),
  }).annotate({
    description: 'An object containing data of the entity the permissions are granted to.',
  }),
})

export type RecordAclPutEntityRightFormSchema = Schema.Schema.Type<
  typeof RecordAclPutEntityRightFormSchema
>

export const RecordAclPutRightFormSchema = Schema.Struct({
  entities: Schema.Array(RecordAclPutEntityRightFormSchema).annotate({
    description:
      'An array listing the entities the permissions are granted to. List in order of priority.\nThe "Everyone" group will be treated with the lowest priority, wherever it is placed in the list.',
  }),
  filterCond: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The filter condition in a query format.\nFor more information on query formats refer to the [Query String](https://kintone.dev/en/docs/kintone/overview/query-string/) article.\nFor more information on the limitations regarding filter conditions, refer to the following section:\nLimitations\nIf this parameter is ignored, the filter condition will be "All records".',
    }),
  ),
})

export type RecordAclPutRightFormSchema = Schema.Schema.Type<typeof RecordAclPutRightFormSchema>

export const RecordCommentPostMentionFormSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code of the user, group or organization that will be mentioned.\nThe maximum number of mentions is 10.\nMentioned users will be displayed at the start of the comment text when the API succeeds.\nWhen specifying a guest user as the recipient, the `code` parameter must include the prefix `guest/` followed by the login email address.',
  }),
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP']).annotate({
    description:
      'The type of the mentioned target.\n- `USER`: User\n- `GROUP`: Group\n- `ORGANIZATION`: Department',
  }),
})

export type RecordCommentPostMentionFormSchema = Schema.Schema.Type<
  typeof RecordCommentPostMentionFormSchema
>

export const RecordCommentsGetMentionOutputFormSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['USER', 'ORGANIZATION', 'GROUP'])),
})

export type RecordCommentsGetMentionOutputFormSchema = Schema.Schema.Type<
  typeof RecordCommentsGetMentionOutputFormSchema
>

export const RecordCommentsGetCommentOutputFormSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  mentions: Schema.optionalKey(Schema.Array(RecordCommentsGetMentionOutputFormSchema)),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  text: Schema.optionalKey(Schema.String),
})

export type RecordCommentsGetCommentOutputFormSchema = Schema.Schema.Type<
  typeof RecordCommentsGetCommentOutputFormSchema
>

export const RecordIdSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('RECORD_NUMBER'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Record number',
  jsonSchemaExamples: [{ type: 'RECORD_NUMBER', value: '7' }],
})

export type RecordIdSimpleValueSchema = Schema.Schema.Type<typeof RecordIdSimpleValueSchema>

export const RevisionSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('__REVISION__'),
  value: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Revision', jsonSchemaExamples: [{ type: '__REVISION__', value: '9' }] })

export type RevisionSimpleValueSchema = Schema.Schema.Type<typeof RevisionSimpleValueSchema>

export const SingleLineTextSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('SINGLE_LINE_TEXT'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Text',
  jsonSchemaExamples: [{ type: 'SINGLE_LINE_TEXT', value: 'Hello Kintone' }],
})

export type SingleLineTextSimpleValueSchema = Schema.Schema.Type<
  typeof SingleLineTextSimpleValueSchema
>

export const SingleSelectSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('DROP_DOWN'),
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description: 'Drop-down',
  jsonSchemaExamples: [{ type: 'DROP_DOWN', value: 'Choice 1' }],
})

export type SingleSelectSimpleValueSchema = Schema.Schema.Type<typeof SingleSelectSimpleValueSchema>

export const StatusAssigneeSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('STATUS_ASSIGNEE'),
  value: Schema.Array(UserEntitySimpleValueSchema),
}).annotate({
  description: 'Assignee (Assignee of the process management status)',
  jsonSchemaExamples: [{ type: 'STATUS_ASSIGNEE', value: [{ code: 'john-d', name: 'John Doe' }] }],
})

export type StatusAssigneeSimpleValueSchema = Schema.Schema.Type<
  typeof StatusAssigneeSimpleValueSchema
>

export const StatusSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('STATUS'),
  value: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Status (Process management status)',
  jsonSchemaExamples: [{ type: 'STATUS', value: 'Not started' }],
})

export type StatusSimpleValueSchema = Schema.Schema.Type<typeof StatusSimpleValueSchema>

export const TimeSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('TIME'),
  value: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ description: 'Time', jsonSchemaExamples: [{ type: 'TIME', value: '09:00' }] })

export type TimeSimpleValueSchema = Schema.Schema.Type<typeof TimeSimpleValueSchema>

export const UserSelectSimpleValueSchema = Schema.Struct({
  type: Schema.Literal('USER_SELECT'),
  value: Schema.Array(UserEntitySimpleValueSchema),
}).annotate({
  description: 'User selection',
  jsonSchemaExamples: [
    {
      type: 'USER_SELECT',
      value: [
        { code: 'john-d', name: 'John Doe' },
        { code: 'jane-r', name: 'Jane Roe' },
      ],
    },
  ],
})

export type UserSelectSimpleValueSchema = Schema.Schema.Type<typeof UserSelectSimpleValueSchema>

type RecordObjectType =
  | Schema.Schema.Type<typeof CalcSimpleValueSchema>
  | Schema.Schema.Type<typeof CategorySimpleValueSchema>
  | Schema.Schema.Type<typeof CheckBoxSimpleValueSchema>
  | Schema.Schema.Type<typeof CreatedTimeSimpleValueSchema>
  | Schema.Schema.Type<typeof CreatorSimpleValueSchema>
  | Schema.Schema.Type<typeof DateSimpleValueSchema>
  | Schema.Schema.Type<typeof DatetimeSimpleValueSchema>
  | Schema.Schema.Type<typeof DecimalSimpleValueSchema>
  | Schema.Schema.Type<typeof EditorSimpleValueSchema>
  | Schema.Schema.Type<typeof FileSimpleValueSchema>
  | Schema.Schema.Type<typeof GroupSelectSimpleValueSchema>
  | Schema.Schema.Type<typeof LinkSimpleValueSchema>
  | Schema.Schema.Type<typeof ModifiedAtSimpleValueSchema>
  | Schema.Schema.Type<typeof ModifierSimpleValueSchema>
  | Schema.Schema.Type<typeof MultipleLineTextSimpleValueSchema>
  | Schema.Schema.Type<typeof MultipleSelectSimpleValueSchema>
  | Schema.Schema.Type<typeof OrganizationSelectSimpleValueSchema>
  | Schema.Schema.Type<typeof RadioButtonSimpleValueSchema>
  | Schema.Schema.Type<typeof RawRecordIdSimpleValueSchema>
  | Schema.Schema.Type<typeof RecordIdSimpleValueSchema>
  | Schema.Schema.Type<typeof RevisionSimpleValueSchema>
  | Schema.Schema.Type<typeof SimpleTableValueSchema>
  | Schema.Schema.Type<typeof SingleLineTextSimpleValueSchema>
  | Schema.Schema.Type<typeof SingleSelectSimpleValueSchema>
  | Schema.Schema.Type<typeof StatusAssigneeSimpleValueSchema>
  | Schema.Schema.Type<typeof StatusSimpleValueSchema>
  | Schema.Schema.Type<typeof TimeSimpleValueSchema>
  | Schema.Schema.Type<typeof UserSelectSimpleValueSchema>

export const RecordObjectSchema: Schema.Codec<RecordObjectType, unknown> = Schema.Union([
  (() => {
    const M0 = CalcSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CALC') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CategorySimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CATEGORY') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CheckBoxSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CHECK_BOX') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreatedTimeSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CREATED_TIME') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = CreatorSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('CREATOR') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DateSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('DATE') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DatetimeSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('DATETIME') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DecimalSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('NUMBER') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = EditorSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('RICH_TEXT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = FileSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('FILE') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = GroupSelectSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('GROUP_SELECT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LinkSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('LINK') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ModifiedAtSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('UPDATED_TIME') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ModifierSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('MODIFIER') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MultipleLineTextSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('MULTI_LINE_TEXT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = MultipleSelectSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('MULTI_SELECT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = OrganizationSelectSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('ORGANIZATION_SELECT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RadioButtonSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('RADIO_BUTTON') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RawRecordIdSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('__ID__') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RecordIdSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('RECORD_NUMBER') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = RevisionSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('__REVISION__') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = Schema.suspend(() => SimpleTableValueSchema)
    const M1 = Schema.Struct({ type: Schema.Literal('SUBTABLE') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SingleLineTextSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('SINGLE_LINE_TEXT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = SingleSelectSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('DROP_DOWN') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = StatusAssigneeSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STATUS_ASSIGNEE') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = StatusSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('STATUS') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TimeSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('TIME') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UserSelectSimpleValueSchema
    const M1 = Schema.Struct({ type: Schema.Literal('USER_SELECT') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type RecordObjectSchema = Schema.Schema.Type<typeof RecordObjectSchema>

type SimpleTableValueType = {
  type: 'SUBTABLE'
  value?: readonly Schema.Schema.Type<typeof SimpleRowValueSchema>[]
}

export const SimpleTableValueSchema: Schema.Codec<SimpleTableValueType, unknown> = Schema.Struct({
  type: Schema.Literal('SUBTABLE'),
  value: Schema.optionalKey(Schema.Array(Schema.suspend(() => SimpleRowValueSchema))),
}).annotate({
  description: 'Table',
  jsonSchemaExamples: [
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

export type SimpleTableValueSchema = Schema.Schema.Type<typeof SimpleTableValueSchema>

type SimpleRowValueType = {
  id?: string
  value?: { [key: string]: Schema.Schema.Type<typeof RecordObjectSchema> }
}

export const SimpleRowValueSchema: Schema.Codec<SimpleRowValueType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.suspend(() => RecordObjectSchema),
    ),
  ),
})

export type SimpleRowValueSchema = Schema.Schema.Type<typeof SimpleRowValueSchema>

export const RecordPutUpdateKeySchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'The field code of the unique key.\nRequired, if _updateKey_ will be specified.',
  }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The value of the unique key.\nRequired, if _updateKey_ will be specified.',
  }),
})

export type RecordPutUpdateKeySchema = Schema.Schema.Type<typeof RecordPutUpdateKeySchema>

export const RecordsAclEvaluateGetFieldSchema = Schema.Struct({
  viewable: Schema.optionalKey(Schema.Boolean),
  editable: Schema.optionalKey(Schema.Boolean),
})

export type RecordsAclEvaluateGetFieldSchema = Schema.Schema.Type<
  typeof RecordsAclEvaluateGetFieldSchema
>

export const RecordsAclEvaluateGetRightSchema = Schema.Struct({
  record: Schema.optionalKey(
    Schema.Struct({
      viewable: Schema.optionalKey(Schema.Boolean),
      editable: Schema.optionalKey(Schema.Boolean),
      deletable: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  fields: Schema.optionalKey(Schema.Record(Schema.String, RecordsAclEvaluateGetFieldSchema)),
})

export type RecordsAclEvaluateGetRightSchema = Schema.Schema.Type<
  typeof RecordsAclEvaluateGetRightSchema
>

export const RecordsPutRecordBeanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(Schema.String),
})

export type RecordsPutRecordBeanSchema = Schema.Schema.Type<typeof RecordsPutRecordBeanSchema>

export const RecordsPutUpdateKeySchema = Schema.Struct({
  field: Schema.String.annotate({
    description: 'The field code of the unique key. Required, if `updateKey` will be specified.',
  }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'The value of the unique key. Required, if `updateKey` will be specified.',
  }),
}).annotate({
  description:
    'The unique key of the record to be updated. Required, if `id` will not be specified.\nFields that can be specified:\n- Text fields, with the **Prohibit duplicate values** option turned on\n- Number fields, with the **Prohibit duplicate values** option turned on\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record',
})

export type RecordsPutUpdateKeySchema = Schema.Schema.Type<typeof RecordsPutUpdateKeySchema>

export const RecordsPutRecordFormSchema = Schema.Struct({
  updateKey: Schema.optionalKey(RecordsPutUpdateKeySchema),
  record: Schema.optionalKey(
    Schema.Record(Schema.String, RecordWritableObjectSchema).annotate({
      description:
        'Field codes and values are specified in this object. If ignored, the record will not be updated. For more information on field types, refer to the [Field Types](https://kintone.dev/en/docs/kintone/overview/field-types/) article.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The Record ID of the record to be updated. Required, if `updateKey` will not be specified.\nIf `upsert` is set to `true`:\n- If the record exists, the record will be updated\n- If the record does not exist, it will be added as a new record. The specified ID will be ignored, and a new ID will be set to the new record.',
      }),
  ),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The expected revision number. If the value does not match, an error will occur and all records will not be updated. If the value is not specified or is -1, the revision number will not be checked.',
      }),
  ),
})

export type RecordsPutRecordFormSchema = Schema.Schema.Type<typeof RecordsPutRecordFormSchema>

export const RecordsPutUpsertRecordBeanSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  operation: Schema.optionalKey(Schema.Literals(['INSERT', 'UPDATE'])),
  revision: Schema.optionalKey(Schema.String),
})

export type RecordsPutUpsertRecordBeanSchema = Schema.Schema.Type<
  typeof RecordsPutUpsertRecordBeanSchema
>

export const RecordsStatusPutRecordsStatusPutFormRecordSchema = Schema.Struct({
  action: Schema.String.annotate({
    description:
      'The Action name of the action to run.\nIf the localization feature has been used to apply multiple translations of the Action name, specify the name of the Action in the language settings of the user that will run the API. API Tokens follow the language settings set in the User & System Administration settings. For more information, refer to the [Configuring System Language](https://us.kintone.help/general/en/id/020114) article.',
  }),
  id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The Record ID.' }),
  assignee: Schema.optionalKey(
    Schema.String.annotate({
      description: "The next Assignee. Specify the Assignee's log in name.",
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The revision number of the record before updating the status.\nIf the specified revision is not the latest revision, the request will result in an error.\nThe revision will not be checked if this parameter is ignored, or -1 is specified.',
      }),
  ),
})

export type RecordsStatusPutRecordsStatusPutFormRecordSchema = Schema.Schema.Type<
  typeof RecordsStatusPutRecordsStatusPutFormRecordSchema
>

export const RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  revision: Schema.optionalKey(Schema.String),
})

export type RecordsStatusPutRecordsStatusPutOutputFormRecordSchema = Schema.Schema.Type<
  typeof RecordsStatusPutRecordsStatusPutOutputFormRecordSchema
>

export const SearchPostFieldSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String),
  label: Schema.optionalKey(Schema.String),
})

export type SearchPostFieldSchema = Schema.Schema.Type<typeof SearchPostFieldSchema>

export const SearchPostHitSchema = Schema.Struct({
  messageComment: Schema.optionalKey(
    Schema.Struct({
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      recipient: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      commentId: Schema.optionalKey(Schema.String),
    }),
  ),
  attachment: Schema.optionalKey(
    Schema.Struct({
      createdAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      fileKey: Schema.optionalKey(Schema.String),
      attachedTo: Schema.optionalKey(
        Schema.Literals([
          'RECORD',
          'SPACE',
          'THREAD',
          'THREAD_COMMENT',
          'PEOPLE_COMMENT',
          'MESSAGE_COMMENT',
        ]),
      ),
    }),
  ),
  snippets: Schema.optionalKey(Schema.Array(Schema.String)),
  record: Schema.optionalKey(
    Schema.Struct({
      recordId: Schema.optionalKey(Schema.String),
      spaceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      recordTitle: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      spaceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      creator: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            code: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      matchedFields: Schema.optionalKey(Schema.Array(SearchPostFieldSchema)),
      appName: Schema.optionalKey(Schema.String),
      appId: Schema.optionalKey(Schema.String),
    }),
  ),
  threadComment: Schema.optionalKey(
    Schema.Struct({
      spaceName: Schema.optionalKey(Schema.String),
      threadId: Schema.optionalKey(Schema.String),
      spaceId: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      replyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      commentId: Schema.optionalKey(Schema.String),
      threadName: Schema.optionalKey(Schema.String),
    }),
  ),
  peopleComment: Schema.optionalKey(
    Schema.Struct({
      owner: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      replyId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      commentId: Schema.optionalKey(Schema.String),
    }),
  ),
  recordComment: Schema.optionalKey(
    Schema.Struct({
      recordId: Schema.optionalKey(Schema.String),
      spaceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      recordTitle: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      spaceId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      appName: Schema.optionalKey(Schema.String),
      appId: Schema.optionalKey(Schema.String),
      commentId: Schema.optionalKey(Schema.String),
    }),
  ),
  thread: Schema.optionalKey(
    Schema.Struct({
      spaceName: Schema.optionalKey(Schema.String),
      threadId: Schema.optionalKey(Schema.String),
      spaceId: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
      threadName: Schema.optionalKey(Schema.String),
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'RECORD',
      'RECORD_COMMENT',
      'SPACE',
      'THREAD',
      'THREAD_COMMENT',
      'PEOPLE_COMMENT',
      'MESSAGE_COMMENT',
      'ATTACHMENT',
    ]),
  ),
  url: Schema.optionalKey(Schema.String),
  space: Schema.optionalKey(
    Schema.Struct({
      spaceName: Schema.optionalKey(Schema.String),
      spaceId: Schema.optionalKey(Schema.String),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creator: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export type SearchPostHitSchema = Schema.Schema.Type<typeof SearchPostHitSchema>

export const SearchPostQueryFormSchema = Schema.Struct({
  keywords: Schema.Array(Schema.String).annotate({
    description:
      'An array of keywords.\nSpecify between 1 and 20 keywords.\nEach keyword must be between 1 and 50 characters.\nThe maximum limit is 20 keywords across the entire `query`. The request will fail if this limit is exceeded.',
  }),
  operator: Schema.Literals(['AND', 'OR', 'NOT']).annotate({
    description:
      'How the search condition is evaluated.\nSpecify one of the following values:\n- `AND`: Returns data that contains all keywords.\n- `OR`: Returns data that contains any of the keywords.\n- `NOT`: Returns data that does not contain the keywords.\nThe search result will be empty if `query` contains no conditions that use `AND` or `OR`.',
  }),
})

export type SearchPostQueryFormSchema = Schema.Schema.Type<typeof SearchPostQueryFormSchema>

export const SearchPostScopeFormSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The log in names of users.\nThe maximum limit is 20 log in names.\nIf `scopes[].scope` is `PEOPLE` or `MESSAGE`, specify the log in names of People owners or Message partners. This limits the search scope to those People or Messages. If ignored, all People or all Messages are searched.\nThis parameter cannot be specified if `scopes[].scope` is `APP` or `SPACE`.',
    }),
  ),
  scope: Schema.Literals(['SPACE', 'APP', 'PEOPLE', 'MESSAGE']).annotate({
    description:
      'The type of search scope.\nSpecify one of the following values:\n- `APP`: Apps\n- `SPACE`: Spaces\n- `PEOPLE`: People\n- `MESSAGE`: Messages\nRequired if `scopes` is specified.',
  }),
  ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'The App IDs or Space IDs.\nThe maximum limit is 20 IDs.\nIf `scopes[].scope` is `APP` or `SPACE`, specify App IDs or Space IDs to limit the search scope to those Apps or Spaces. If ignored, all Apps or all Spaces are searched.\nThis parameter cannot be specified if `scopes[].scope` is `PEOPLE` or `MESSAGE`.',
    }),
  ),
})

export type SearchPostScopeFormSchema = Schema.Schema.Type<typeof SearchPostScopeFormSchema>

export const SpaceGetAttachedAppSchema = Schema.Struct({
  threadId: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  code: Schema.optionalKey(Schema.String),
  modifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  appId: Schema.optionalKey(Schema.String),
  modifier: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
})

export type SpaceGetAttachedAppSchema = Schema.Schema.Type<typeof SpaceGetAttachedAppSchema>

export const SpaceMembersGetGroupBeanSchema = Schema.Struct({
  isAdmin: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type SpaceMembersGetGroupBeanSchema = Schema.Schema.Type<
  typeof SpaceMembersGetGroupBeanSchema
>

export const SpaceMembersGetOrganizationBeanSchema = Schema.Struct({
  isAdmin: Schema.optionalKey(Schema.Boolean),
  includeSubs: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type SpaceMembersGetOrganizationBeanSchema = Schema.Schema.Type<
  typeof SpaceMembersGetOrganizationBeanSchema
>

export const SpaceMembersGetUserBeanSchema = Schema.Struct({
  isImplicit: Schema.optionalKey(Schema.Boolean),
  isAdmin: Schema.optionalKey(Schema.Boolean),
  entity: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type SpaceMembersGetUserBeanSchema = Schema.Schema.Type<typeof SpaceMembersGetUserBeanSchema>

export const SpaceMembersPutMemberFormSchema = Schema.Struct({
  isAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is false.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "Include Affiliated Departments" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is false.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.String.annotate({ description: 'The code of the entity.' }),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION']).annotate({
      description:
        'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
    }),
  }).annotate({
    description: 'The entity information of the Space member.\nGuest users cannot be specified.',
  }),
})

export type SpaceMembersPutMemberFormSchema = Schema.Schema.Type<
  typeof SpaceMembersPutMemberFormSchema
>

export const SpacesStatisticsGetSpaceFormSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  creator: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  isGuest: Schema.optionalKey(Schema.Boolean),
  modifiedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  memberCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  modifier: Schema.optionalKey(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  isPrivate: Schema.optionalKey(Schema.Boolean),
  administratorCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type SpacesStatisticsGetSpaceFormSchema = Schema.Schema.Type<
  typeof SpacesStatisticsGetSpaceFormSchema
>

export const SpaceThreadCommentPostFileFormSchema = Schema.Struct({
  width: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A width can be specified if the attachment file is an image.\nThe minimum is 100, and the maximum is 750.\nIf this parameter is ignored, the original width will be set (this width is the same size as the size when "Original" is chosen when adding an image to a thread via GUI). This parameter is ignored if the file is not an image.',
    }),
  ),
  fileKey: Schema.String.annotate({
    description:
      'The fileKey of the attachment file.\nfileKeys can be found from the response of the Upload File API. For more information, refer to the [Upload File](https://kintone.dev/en/docs/kintone/rest-api/files/upload-file/) article.',
  }),
})

export type SpaceThreadCommentPostFileFormSchema = Schema.Schema.Type<
  typeof SpaceThreadCommentPostFileFormSchema
>

export const SpaceThreadCommentPostMentionFormSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'The code of the user, group or department that will be mentioned.\nThe maximum number of mentions is 10.\nThe mentioned users will be placed in front of the comment text in the output.',
  }),
  type: Schema.Literals(['USER', 'ORGANIZATION', 'GROUP']).annotate({
    description:
      'The entity type of the mentioned target.\n- **USER**: User\n- **GROUP**: Group\n- **ORGANIZATION**: Department',
  }),
})

export type SpaceThreadCommentPostMentionFormSchema = Schema.Schema.Type<
  typeof SpaceThreadCommentPostMentionFormSchema
>

export const TemplateSpacePostMemberFormSchema = Schema.Struct({
  isAdmin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The Space Administration settings of the user.\n- `true`: The member will be the Administrator of the Space.\n- `false`: The member will not be the Administrator of the Space.\nAt least 1 Space Administrator is required to be set in the API call.\nIf ignored, this value is `false`.',
    }),
  ),
  includeSubs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'The "**Include Affiliated Departments**" settings of the department.\n- `true`: Affiliated departments will be included.\n- `false`: Affiliated departments will not be included.\nIf ignored, this value is `false`.',
    }),
  ),
  entity: Schema.Struct({
    code: Schema.String.annotate({ description: 'The code of the entity.' }),
    type: Schema.Literals(['USER', 'GROUP', 'ORGANIZATION']).annotate({
      description:
        'The entity type of the Space member.\n- **USER**: User\n- **Group**: Group\n- **ORGANIZATION**: Department',
    }),
  }).annotate({
    description: 'The entity information of the Space member.\nGuest users cannot be specified.',
  }),
})

export type TemplateSpacePostMemberFormSchema = Schema.Schema.Type<
  typeof TemplateSpacePostMemberFormSchema
>
