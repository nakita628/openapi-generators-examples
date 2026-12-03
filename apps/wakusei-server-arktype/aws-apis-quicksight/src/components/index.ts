import { type } from 'arktype'

export const ArnSchema = type('string')

export type ArnSchema = typeof ArnSchema.infer

export const IngestionIdSchema = type('string')
  .and(/^[a-zA-Z0-9-_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type IngestionIdSchema = typeof IngestionIdSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const StatusCodeSchema = type('number.integer')

export type StatusCodeSchema = typeof StatusCodeSchema.infer

export const CancelIngestionResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data ingestion.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('An ID for the ingestion.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CancelIngestionResponseSchema = typeof CancelIngestionResponseSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueExceptionSchema = typeof InvalidParameterValueExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const ResourceExistsExceptionSchema = type('unknown')

export type ResourceExistsExceptionSchema = typeof ResourceExistsExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown')

export type InternalFailureExceptionSchema = typeof InternalFailureExceptionSchema.infer

export const AwsAccountIdSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AwsAccountIdSchema = typeof AwsAccountIdSchema.infer

export const NamespaceSchema = type('string')
  .and(/^[a-zA-Z0-9._-]*$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type NamespaceSchema = typeof NamespaceSchema.infer

export const AccountCustomizationSchema = type({
  'DefaultTheme?': type(ArnSchema).and(
    type('unknown').describe('The default theme for this Amazon QuickSight subscription.'),
  ),
  'DefaultEmailCustomizationTemplate?': type(ArnSchema).and(
    type('unknown').describe('The default email customization template.'),
  ),
}).describe(
  'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
)

export type AccountCustomizationSchema = typeof AccountCustomizationSchema.infer

export const CreateAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the customization that you created for this Amazon Web Services account.',
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID for the Amazon Web Services account that you want to customize Amazon QuickSight for.',
    ),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe("The namespace associated with the customization you're creating. "),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're adding in the current Amazon Web Services Region. ",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateAccountCustomizationResponseSchema =
  typeof CreateAccountCustomizationResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(type('unknown').describe('Tag key.')),
  Value: type(TagValueSchema).and(type('unknown').describe('Tag value.')),
}).describe(
  'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
)

export type TagSchema = typeof TagSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictExceptionSchema = typeof ConflictExceptionSchema.infer

export const ResourceUnavailableExceptionSchema = type('unknown')

export type ResourceUnavailableExceptionSchema = typeof ResourceUnavailableExceptionSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const SignupResponseSchema = type({
  'IAMUser?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that is <code>TRUE</code> if the Amazon QuickSight uses IAM as an authentication method.',
    ),
  ),
  'userLoginName?': type(StringSchema).and(
    type('unknown').describe('The user login name for your Amazon QuickSight account.'),
  ),
  'accountName?': type(StringSchema).and(
    type('unknown').describe('The name of your Amazon QuickSight account.'),
  ),
  'directoryType?': type(StringSchema).and(
    type('unknown').describe(
      'The type of Active Directory that is being used to authenticate the Amazon QuickSight account. Valid values are <code>SIMPLE_AD</code>, <code>AD_CONNECTOR</code>, and <code>MICROSOFT_AD</code>.',
    ),
  ),
}).describe(
  'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
)

export type SignupResponseSchema = typeof SignupResponseSchema.infer

export const CreateAccountSubscriptionResponseSchema = type({
  'SignupResponse?': type(SignupResponseSchema).and(
    type('unknown').describe(
      'A <code>SignupResponse</code> object that returns information about a newly created Amazon QuickSight account.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateAccountSubscriptionResponseSchema =
  typeof CreateAccountSubscriptionResponseSchema.infer

export const PreconditionNotMetExceptionSchema = type('unknown')

export type PreconditionNotMetExceptionSchema = typeof PreconditionNotMetExceptionSchema.infer

export const ShortRestrictiveResourceIdSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ShortRestrictiveResourceIdSchema = typeof ShortRestrictiveResourceIdSchema.infer

export const ResourceStatusSchema = type(
  "'CREATION_IN_PROGRESS' | 'CREATION_SUCCESSFUL' | 'CREATION_FAILED' | 'UPDATE_IN_PROGRESS' | 'UPDATE_SUCCESSFUL' | 'UPDATE_FAILED' | 'DELETED'",
)

export type ResourceStatusSchema = typeof ResourceStatusSchema.infer

export const CreateAnalysisResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the analysis.')),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the creation of the analysis. '),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateAnalysisResponseSchema = typeof CreateAnalysisResponseSchema.infer

export const NonEmptyStringSchema = type('string').and(/.*\S.*/)

export type NonEmptyStringSchema = typeof NonEmptyStringSchema.infer

export const SensitiveStringSchema = type('string')

export type SensitiveStringSchema = typeof SensitiveStringSchema.infer

export const SensitiveStringListSchema = type(SensitiveStringSchema).array()

export type SensitiveStringListSchema = typeof SensitiveStringListSchema.infer

export const StringParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for a string parameter.'),
  ),
  Values: type(SensitiveStringListSchema).and(
    type('unknown').describe('The values of a string parameter.'),
  ),
}).describe('A string parameter.')

export type StringParameterSchema = typeof StringParameterSchema.infer

export const StringParameterListSchema = type(type(StringParameterSchema).array()).and(
  type('unknown[] <= 100'),
)

export type StringParameterListSchema = typeof StringParameterListSchema.infer

export const SensitiveLongSchema = type('number.integer')

export type SensitiveLongSchema = typeof SensitiveLongSchema.infer

export const SensitiveLongListSchema = type(SensitiveLongSchema).array()

export type SensitiveLongListSchema = typeof SensitiveLongListSchema.infer

export const IntegerParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('The name of the integer parameter.'),
  ),
  Values: type(SensitiveLongListSchema).and(
    type('unknown').describe('The values for the integer parameter.'),
  ),
}).describe('An integer parameter.')

export type IntegerParameterSchema = typeof IntegerParameterSchema.infer

export const IntegerParameterListSchema = type(type(IntegerParameterSchema).array()).and(
  type('unknown[] <= 100'),
)

export type IntegerParameterListSchema = typeof IntegerParameterListSchema.infer

export const SensitiveDoubleSchema = type('number')

export type SensitiveDoubleSchema = typeof SensitiveDoubleSchema.infer

export const SensitiveDoubleListSchema = type(SensitiveDoubleSchema).array()

export type SensitiveDoubleListSchema = typeof SensitiveDoubleListSchema.infer

export const DecimalParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for the decimal parameter.'),
  ),
  Values: type(SensitiveDoubleListSchema).and(
    type('unknown').describe('The values for the decimal parameter.'),
  ),
}).describe('A decimal parameter.')

export type DecimalParameterSchema = typeof DecimalParameterSchema.infer

export const DecimalParameterListSchema = type(type(DecimalParameterSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DecimalParameterListSchema = typeof DecimalParameterListSchema.infer

export const SensitiveTimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type SensitiveTimestampSchema = typeof SensitiveTimestampSchema.infer

export const SensitiveTimestampListSchema = type(SensitiveTimestampSchema).array()

export type SensitiveTimestampListSchema = typeof SensitiveTimestampListSchema.infer

export const DateTimeParameterSchema = type({
  Name: type(NonEmptyStringSchema).and(
    type('unknown').describe('A display name for the date-time parameter.'),
  ),
  Values: type(SensitiveTimestampListSchema).and(
    type('unknown').describe('The values for the date-time parameter.'),
  ),
}).describe('A date-time parameter.')

export type DateTimeParameterSchema = typeof DateTimeParameterSchema.infer

export const DateTimeParameterListSchema = type(type(DateTimeParameterSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DateTimeParameterListSchema = typeof DateTimeParameterListSchema.infer

export const PrincipalSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type PrincipalSchema = typeof PrincipalSchema.infer

export const ActionListSchema = type(type(StringSchema).array()).and(type('1 <= unknown[] <= 16'))

export type ActionListSchema = typeof ActionListSchema.infer

export const ResourcePermissionSchema = type({
  Principal: type(PrincipalSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the principal. This can be one of the following:</p> <ul> <li> <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p> </li> <li> <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p> </li> <li> <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.) </p> </li> </ul>',
    ),
  ),
  Actions: type(ActionListSchema).and(
    type('unknown').describe('The IAM action to grant or revoke permissions on.'),
  ),
}).describe('Permission for the resource.')

export type ResourcePermissionSchema = typeof ResourcePermissionSchema.infer

export const DataSetReferenceSchema = type({
  DataSetPlaceholder: type(NonEmptyStringSchema).and(
    type('unknown').describe('Dataset placeholder.'),
  ),
  DataSetArn: type(ArnSchema).and(type('unknown').describe('Dataset Amazon Resource Name (ARN).')),
}).describe('Dataset reference.')

export type DataSetReferenceSchema = typeof DataSetReferenceSchema.infer

export const DataSetReferenceListSchema = type(type(DataSetReferenceSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DataSetReferenceListSchema = typeof DataSetReferenceListSchema.infer

export const AnalysisSourceTemplateSchema = type({
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe('The dataset references of the source template of an analysis.'),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source template of an analysis.',
    ),
  ),
}).describe('The source template of an analysis.')

export type AnalysisSourceTemplateSchema = typeof AnalysisSourceTemplateSchema.infer

export const DataSetIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DataSetIdentifierSchema = typeof DataSetIdentifierSchema.infer

export const DataSetIdentifierDeclarationSchema = type({
  Identifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe("The identifier of the data set, typically the data set's name."),
  ),
  DataSetArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data set.'),
  ),
}).describe('A data set.')

export type DataSetIdentifierDeclarationSchema = typeof DataSetIdentifierDeclarationSchema.infer

export const DataSetIdentifierDeclarationListSchema = type(
  type(DataSetIdentifierDeclarationSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type DataSetIdentifierDeclarationListSchema =
  typeof DataSetIdentifierDeclarationListSchema.infer

export const SheetTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SheetTitleSchema = typeof SheetTitleSchema.infer

export const SheetDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SheetDescriptionSchema = typeof SheetDescriptionSchema.infer

export const SheetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SheetNameSchema = typeof SheetNameSchema.infer

export const SheetControlTitleSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SheetControlTitleSchema = typeof SheetControlTitleSchema.infer

export const ParameterNameSchema = type('string')
  .and(/^[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ParameterNameSchema = typeof ParameterNameSchema.infer

export const VisibilitySchema = type("'HIDDEN' | 'VISIBLE'")

export type VisibilitySchema = typeof VisibilitySchema.infer

export const RelativeFontSizeSchema = type(
  "'EXTRA_SMALL' | 'SMALL' | 'MEDIUM' | 'LARGE' | 'EXTRA_LARGE'",
)

export type RelativeFontSizeSchema = typeof RelativeFontSizeSchema.infer

export const FontSizeSchema = type({
  'Relative?': type(RelativeFontSizeSchema).and(
    type('unknown').describe(
      'The lexical name for the text size, proportional to its surrounding context.',
    ),
  ),
}).describe('The option that determines the text display size.')

export type FontSizeSchema = typeof FontSizeSchema.infer

export const FontDecorationSchema = type("'UNDERLINE' | 'NONE'")

export type FontDecorationSchema = typeof FontDecorationSchema.infer

export const HexColorSchema = type('string').and(/^#[A-F0-9]{6}$/)

export type HexColorSchema = typeof HexColorSchema.infer

export const FontWeightNameSchema = type("'NORMAL' | 'BOLD'")

export type FontWeightNameSchema = typeof FontWeightNameSchema.infer

export const FontWeightSchema = type({
  'Name?': type(FontWeightNameSchema).and(
    type('unknown').describe('The lexical name for the level of boldness of the text display.'),
  ),
}).describe('The option that determines the text display weight, or boldness.')

export type FontWeightSchema = typeof FontWeightSchema.infer

export const FontStyleSchema = type("'NORMAL' | 'ITALIC'")

export type FontStyleSchema = typeof FontStyleSchema.infer

export const FontConfigurationSchema = type({
  'FontSize?': type(FontSizeSchema).and(
    type('unknown').describe('The option that determines the text display size.'),
  ),
  'FontDecoration?': type(FontDecorationSchema).and(
    type('unknown').describe('Determines the appearance of decorative lines on the text.'),
  ),
  'FontColor?': type(HexColorSchema).and(
    type('unknown').describe('Determines the color of the text.'),
  ),
  'FontWeight?': type(FontWeightSchema).and(
    type('unknown').describe('The option that determines the text display weight, or boldness.'),
  ),
  'FontStyle?': type(FontStyleSchema).and(
    type('unknown').describe(
      'Determines the text display face that is inherited by the given font family.',
    ),
  ),
}).describe('Configures the display properties of the given text.')

export type FontConfigurationSchema = typeof FontConfigurationSchema.infer

export const LabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the label is visible.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the label.'),
  ),
  'CustomLabel?': type(StringSchema).and(type('unknown').describe('The text for the label.')),
}).describe('The share label options for the labels.')

export type LabelOptionsSchema = typeof LabelOptionsSchema.infer

export const DateTimeFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DateTimeFormatSchema = typeof DateTimeFormatSchema.infer

export const DateTimePickerControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Customize how dates are formatted in controls.'),
  ),
}).describe('The display options of a control.')

export type DateTimePickerControlDisplayOptionsSchema =
  typeof DateTimePickerControlDisplayOptionsSchema.infer

export const ParameterDateTimePickerControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the <code>ParameterDateTimePickerControl</code>.'),
  ),
  'DisplayOptions?': type(DateTimePickerControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control from a date parameter that specifies date and time.')

export type ParameterDateTimePickerControlSchema = typeof ParameterDateTimePickerControlSchema.infer

export const ListControlSearchOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the search options in a list control.',
    ),
  ),
}).describe('The configuration of the search options in a list control.')

export type ListControlSearchOptionsSchema = typeof ListControlSearchOptionsSchema.infer

export const ListControlSelectAllOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the <code>Select all</code> options in a list control.',
    ),
  ),
}).describe('The configuration of the <code>Select all</code> options in a list control.')

export type ListControlSelectAllOptionsSchema = typeof ListControlSelectAllOptionsSchema.infer

export const ListControlDisplayOptionsSchema = type({
  'SearchOptions?': type(ListControlSearchOptionsSchema).and(
    type('unknown').describe('The configuration of the search options in a list control.'),
  ),
  'SelectAllOptions?': type(ListControlSelectAllOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the <code>Select all</code> options in a list control.',
    ),
  ),
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
}).describe('The display options of a control.')

export type ListControlDisplayOptionsSchema = typeof ListControlDisplayOptionsSchema.infer

export const SheetControlListTypeSchema = type("'MULTI_SELECT' | 'SINGLE_SELECT'")

export type SheetControlListTypeSchema = typeof SheetControlListTypeSchema.infer

export const ParameterSelectableValueListSchema = type(type(StringSchema).array()).and(
  type('unknown[] <= 50000'),
)

export type ParameterSelectableValueListSchema = typeof ParameterSelectableValueListSchema.infer

export const ColumnNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ColumnNameSchema = typeof ColumnNameSchema.infer

export const ColumnIdentifierSchema = type({
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that the column belongs to.'),
  ),
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('The name of the column.')),
}).describe('A column of a data set.')

export type ColumnIdentifierSchema = typeof ColumnIdentifierSchema.infer

export const ParameterSelectableValuesSchema = type({
  'Values?': type(ParameterSelectableValueListSchema).and(
    type('unknown').describe('The values that are used in <code>ParameterSelectableValues</code>.'),
  ),
  'LinkToDataSetColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column identifier that fetches values from the data set.'),
  ),
}).describe('A list of selectable values that are used in a control.')

export type ParameterSelectableValuesSchema = typeof ParameterSelectableValuesSchema.infer

export const CascadingControlSourceSchema = type({
  'SourceSheetControlId?': type(StringSchema).and(
    type('unknown').describe(
      'The source sheet control ID of a <code>CascadingControlSource</code>.',
    ),
  ),
  'ColumnToMatch?': type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column identifier that determines which column to look up for the source sheet control.',
    ),
  ),
}).describe('The source controls that are used in a <code>CascadingControlConfiguration</code>.')

export type CascadingControlSourceSchema = typeof CascadingControlSourceSchema.infer

export const CascadingControlSourceListSchema = type(
  type(CascadingControlSourceSchema).array(),
).and(type('unknown[] <= 200'))

export type CascadingControlSourceListSchema = typeof CascadingControlSourceListSchema.infer

export const CascadingControlConfigurationSchema = type({
  'SourceControls?': type(CascadingControlSourceListSchema).and(
    type('unknown').describe(
      'A list of source controls that determine the values that are used in the current control.',
    ),
  ),
}).describe(
  "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
)

export type CascadingControlConfigurationSchema = typeof CascadingControlConfigurationSchema.infer

export const ParameterListControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterListControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterListControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe('The source parameter name of the <code>ParameterListControl</code>.'),
  ),
  'DisplayOptions?': type(ListControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe('The type of <code>ParameterListControl</code>.'),
  ),
  'SelectableValues?': type(ParameterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
}).describe(
  'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
)

export type ParameterListControlSchema = typeof ParameterListControlSchema.infer

export const DropDownControlDisplayOptionsSchema = type({
  'SelectAllOptions?': type(ListControlSelectAllOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the <code>Select all</code> options in a dropdown control.',
    ),
  ),
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
}).describe('The display options of a control.')

export type DropDownControlDisplayOptionsSchema = typeof DropDownControlDisplayOptionsSchema.infer

export const ParameterDropDownControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterDropDownControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterDropDownControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterDropDownControl</code>.',
    ),
  ),
  'DisplayOptions?': type(DropDownControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      'The type parameter name of the <code>ParameterDropDownControl</code>.',
    ),
  ),
  'SelectableValues?': type(ParameterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
}).describe(
  'A control to display a dropdown list with buttons that are used to select a single value.',
)

export type ParameterDropDownControlSchema = typeof ParameterDropDownControlSchema.infer

export const TextControlPlaceholderOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'The visibility configuration of the placeholder options in a text control.',
    ),
  ),
}).describe('The configuration of the placeholder options in a text control.')

export type TextControlPlaceholderOptionsSchema = typeof TextControlPlaceholderOptionsSchema.infer

export const TextFieldControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'PlaceholderOptions?': type(TextControlPlaceholderOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the placeholder options in a text field control.',
    ),
  ),
}).describe('The display options of a control.')

export type TextFieldControlDisplayOptionsSchema = typeof TextFieldControlDisplayOptionsSchema.infer

export const ParameterTextFieldControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterTextFieldControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterTextFieldControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterTextFieldControl</code>.',
    ),
  ),
  'DisplayOptions?': type(TextFieldControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control to display a text box that is used to enter a single entry.')

export type ParameterTextFieldControlSchema = typeof ParameterTextFieldControlSchema.infer

export const TextAreaControlDelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type TextAreaControlDelimiterSchema = typeof TextAreaControlDelimiterSchema.infer

export const TextAreaControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'PlaceholderOptions?': type(TextControlPlaceholderOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the placeholder options in a text area control.',
    ),
  ),
}).describe('The display options of a control.')

export type TextAreaControlDisplayOptionsSchema = typeof TextAreaControlDisplayOptionsSchema.infer

export const ParameterTextAreaControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterTextAreaControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterTextAreaControl</code>.',
    ),
  ),
  'Delimiter?': type(TextAreaControlDelimiterSchema).and(
    type('unknown').describe('The delimiter that is used to separate the lines in text.'),
  ),
  'DisplayOptions?': type(TextAreaControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control to display a text box that is used to enter multiple entries.')

export type ParameterTextAreaControlSchema = typeof ParameterTextAreaControlSchema.infer

export const SliderControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
}).describe('The display options of a control.')

export type SliderControlDisplayOptionsSchema = typeof SliderControlDisplayOptionsSchema.infer

export const DoubleSchema = type('number')

export type DoubleSchema = typeof DoubleSchema.infer

export const ParameterSliderControlSchema = type({
  ParameterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>ParameterSliderControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>ParameterSliderControl</code>.'),
  ),
  SourceParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The source parameter name of the <code>ParameterSliderControl</code>.',
    ),
  ),
  'DisplayOptions?': type(SliderControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  MaximumValue: type(DoubleSchema).and(
    type('unknown').describe('The smaller value that is displayed at the left of the slider.'),
  ),
  MinimumValue: type(DoubleSchema).and(
    type('unknown').describe('The larger value that is displayed at the right of the slider.'),
  ),
  StepSize: type(DoubleSchema).and(
    type('unknown').describe('The number of increments that the slider bar is divided into.'),
  ),
}).describe(
  'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
)

export type ParameterSliderControlSchema = typeof ParameterSliderControlSchema.infer

export const ParameterControlSchema = type({
  'DateTimePicker?': type(ParameterDateTimePickerControlSchema).and(
    type('unknown').describe('A control from a date parameter that specifies date and time.'),
  ),
  'List?': type(ParameterListControlSchema).and(
    type('unknown').describe(
      'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
    ),
  ),
  'Dropdown?': type(ParameterDropDownControlSchema).and(
    type('unknown').describe(
      'A control to display a dropdown list with buttons that are used to select a single value.',
    ),
  ),
  'TextField?': type(ParameterTextFieldControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter a single entry.',
    ),
  ),
  'TextArea?': type(ParameterTextAreaControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter multiple entries.',
    ),
  ),
  'Slider?': type(ParameterSliderControlSchema).and(
    type('unknown').describe(
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
    ),
  ),
}).describe(
  '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ParameterControlSchema = typeof ParameterControlSchema.infer

export const ParameterControlListSchema = type(type(ParameterControlSchema).array()).and(
  type('unknown[] <= 200'),
)

export type ParameterControlListSchema = typeof ParameterControlListSchema.infer

export const SheetControlDateTimePickerTypeSchema = type("'SINGLE_VALUED' | 'DATE_RANGE'")

export type SheetControlDateTimePickerTypeSchema = typeof SheetControlDateTimePickerTypeSchema.infer

export const FilterDateTimePickerControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterDateTimePickerControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterDateTimePickerControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The source filter ID of the <code>FilterDateTimePickerControl</code>.',
    ),
  ),
  'DisplayOptions?': type(DateTimePickerControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlDateTimePickerTypeSchema).and(
    type('unknown').describe(
      '<p>The date time picker type of a <code>FilterDateTimePickerControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_VALUED</code>: The filter condition is a fixed date.</p> </li> <li> <p> <code>DATE_RANGE</code>: The filter condition is a date time range.</p> </li> </ul>',
    ),
  ),
}).describe('A control from a date filter that is used to specify date and time.')

export type FilterDateTimePickerControlSchema = typeof FilterDateTimePickerControlSchema.infer

export const FilterSelectableValuesSchema = type({
  'Values?': type(ParameterSelectableValueListSchema).and(
    type('unknown').describe(
      'The values that are used in the <code>FilterSelectableValues</code>.',
    ),
  ),
}).describe('A list of selectable values that are used in a control.')

export type FilterSelectableValuesSchema = typeof FilterSelectableValuesSchema.infer

export const FilterListControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterListControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterListControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterListControl</code>.'),
  ),
  'DisplayOptions?': type(ListControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      '<p>The type of <code>FilterListControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from the list.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from the list.</p> </li> </ul>',
    ),
  ),
  'SelectableValues?': type(FilterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
}).describe(
  'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
)

export type FilterListControlSchema = typeof FilterListControlSchema.infer

export const FilterDropDownControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterDropDownControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterDropDownControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterDropDownControl</code>.'),
  ),
  'DisplayOptions?': type(DropDownControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of the <code>FilterDropDownControl</code>.'),
  ),
  'Type?': type(SheetControlListTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the <code>FilterDropDownControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from a dropdown menu.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from a dropdown menu.</p> </li> </ul>',
    ),
  ),
  'SelectableValues?': type(FilterSelectableValuesSchema).and(
    type('unknown').describe('A list of selectable values that are used in a control.'),
  ),
  'CascadingControlConfiguration?': type(CascadingControlConfigurationSchema).and(
    type('unknown').describe(
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
    ),
  ),
}).describe(
  'A control to display a dropdown list with buttons that are used to select a single value.',
)

export type FilterDropDownControlSchema = typeof FilterDropDownControlSchema.infer

export const FilterTextFieldControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextFieldControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextFieldControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextFieldControl</code>.'),
  ),
  'DisplayOptions?': type(TextFieldControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control to display a text box that is used to enter a single entry.')

export type FilterTextFieldControlSchema = typeof FilterTextFieldControlSchema.infer

export const FilterTextAreaControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextAreaControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextAreaControl</code>.'),
  ),
  'Delimiter?': type(TextAreaControlDelimiterSchema).and(
    type('unknown').describe('The delimiter that is used to separate the lines in text.'),
  ),
  'DisplayOptions?': type(TextAreaControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control to display a text box that is used to enter multiple entries.')

export type FilterTextAreaControlSchema = typeof FilterTextAreaControlSchema.infer

export const SheetControlSliderTypeSchema = type("'SINGLE_POINT' | 'RANGE'")

export type SheetControlSliderTypeSchema = typeof SheetControlSliderTypeSchema.infer

export const FilterSliderControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterSliderControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterSliderControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterSliderControl</code>.'),
  ),
  'DisplayOptions?': type(SliderControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
  'Type?': type(SheetControlSliderTypeSchema).and(
    type('unknown').describe(
      '<p>The type of <code>FilterSliderControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_POINT</code>: Filter against(equals) a single data point.</p> </li> <li> <p> <code>RANGE</code>: Filter data that is in a specified range.</p> </li> </ul>',
    ),
  ),
  MaximumValue: type(DoubleSchema).and(
    type('unknown').describe('The smaller value that is displayed at the left of the slider.'),
  ),
  MinimumValue: type(DoubleSchema).and(
    type('unknown').describe('The larger value that is displayed at the right of the slider.'),
  ),
  StepSize: type(DoubleSchema).and(
    type('unknown').describe('The number of increments that the slider bar is divided into.'),
  ),
}).describe(
  'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
)

export type FilterSliderControlSchema = typeof FilterSliderControlSchema.infer

export const RelativeDateTimeControlDisplayOptionsSchema = type({
  'TitleOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('The options to configure the title visibility, name, and font size.'),
  ),
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Customize how dates are formatted in controls.'),
  ),
}).describe('The display options of a control.')

export type RelativeDateTimeControlDisplayOptionsSchema =
  typeof RelativeDateTimeControlDisplayOptionsSchema.infer

export const FilterRelativeDateTimeControlSchema = type({
  FilterControlId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>FilterTextAreaControl</code>.'),
  ),
  Title: type(SheetControlTitleSchema).and(
    type('unknown').describe('The title of the <code>FilterTextAreaControl</code>.'),
  ),
  SourceFilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The source filter ID of the <code>FilterTextAreaControl</code>.'),
  ),
  'DisplayOptions?': type(RelativeDateTimeControlDisplayOptionsSchema).and(
    type('unknown').describe('The display options of a control.'),
  ),
}).describe('A control from a date filter that is used to specify the relative date.')

export type FilterRelativeDateTimeControlSchema = typeof FilterRelativeDateTimeControlSchema.infer

export const FilterControlSchema = type({
  'DateTimePicker?': type(FilterDateTimePickerControlSchema).and(
    type('unknown').describe('A control from a date filter that is used to specify date and time.'),
  ),
  'List?': type(FilterListControlSchema).and(
    type('unknown').describe(
      'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
    ),
  ),
  'Dropdown?': type(FilterDropDownControlSchema).and(
    type('unknown').describe(
      'A control to display a dropdown list with buttons that are used to select a single value.',
    ),
  ),
  'TextField?': type(FilterTextFieldControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter a single entry.',
    ),
  ),
  'TextArea?': type(FilterTextAreaControlSchema).and(
    type('unknown').describe(
      'A control to display a text box that is used to enter multiple entries.',
    ),
  ),
  'Slider?': type(FilterSliderControlSchema).and(
    type('unknown').describe(
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
    ),
  ),
  'RelativeDateTime?': type(FilterRelativeDateTimeControlSchema).and(
    type('unknown').describe(
      'A control from a date filter that is used to specify the relative date.',
    ),
  ),
}).describe(
  '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilterControlSchema = typeof FilterControlSchema.infer

export const FilterControlListSchema = type(type(FilterControlSchema).array()).and(
  type('unknown[] <= 200'),
)

export type FilterControlListSchema = typeof FilterControlListSchema.infer

export const ShortPlainTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type ShortPlainTextSchema = typeof ShortPlainTextSchema.infer

export const ShortRichTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ShortRichTextSchema = typeof ShortRichTextSchema.infer

export const ShortFormatTextSchema = type({
  'PlainText?': type(ShortPlainTextSchema).and(type('unknown').describe('Plain text format.')),
  'RichText?': type(ShortRichTextSchema).and(
    type('unknown').describe(
      'Rich text. Examples of rich text include bold, underline, and italics.',
    ),
  ),
}).describe(
  '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ShortFormatTextSchema = typeof ShortFormatTextSchema.infer

export const VisualTitleLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the title label.'),
  ),
  'FormatText?': type(ShortFormatTextSchema).and(
    type('unknown').describe(
      'The short text format of the title label, such as plain text or rich text.',
    ),
  ),
}).describe('The title label options for a visual.')

export type VisualTitleLabelOptionsSchema = typeof VisualTitleLabelOptionsSchema.infer

export const LongPlainTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type LongPlainTextSchema = typeof LongPlainTextSchema.infer

export const LongRichTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type LongRichTextSchema = typeof LongRichTextSchema.infer

export const LongFormatTextSchema = type({
  'PlainText?': type(LongPlainTextSchema).and(type('unknown').describe('Plain text format.')),
  'RichText?': type(LongRichTextSchema).and(
    type('unknown').describe(
      'Rich text. Examples of rich text include bold, underline, and italics.',
    ),
  ),
}).describe(
  '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type LongFormatTextSchema = typeof LongFormatTextSchema.infer

export const VisualSubtitleLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the subtitle label.'),
  ),
  'FormatText?': type(LongFormatTextSchema).and(
    type('unknown').describe(
      'The long text format of the subtitle label, such as plain text or rich text.',
    ),
  ),
}).describe('The subtitle label options for a visual.')

export type VisualSubtitleLabelOptionsSchema = typeof VisualSubtitleLabelOptionsSchema.infer

export const FieldIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type FieldIdSchema = typeof FieldIdSchema.infer

export const HierarchyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type HierarchyIdSchema = typeof HierarchyIdSchema.infer

export const PrefixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type PrefixSchema = typeof PrefixSchema.infer

export const SuffixSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SuffixSchema = typeof SuffixSchema.infer

export const NumericSeparatorSymbolSchema = type("'COMMA' | 'DOT' | 'SPACE'")

export type NumericSeparatorSymbolSchema = typeof NumericSeparatorSymbolSchema.infer

export const ThousandSeparatorOptionsSchema = type({
  'Symbol?': type(NumericSeparatorSymbolSchema).and(
    type('unknown').describe('Determines the thousands separator symbol.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the thousands separator.'),
  ),
}).describe('The options that determine the thousands separator configuration.')

export type ThousandSeparatorOptionsSchema = typeof ThousandSeparatorOptionsSchema.infer

export const NumericSeparatorConfigurationSchema = type({
  'DecimalSeparator?': type(NumericSeparatorSymbolSchema).and(
    type('unknown').describe('Determines the decimal separator.'),
  ),
  'ThousandsSeparator?': type(ThousandSeparatorOptionsSchema).and(
    type('unknown').describe('The options that determine the thousands separator configuration.'),
  ),
}).describe('The options that determine the numeric separator configuration.')

export type NumericSeparatorConfigurationSchema = typeof NumericSeparatorConfigurationSchema.infer

export const DecimalPlacesSchema = type('number.integer >= 0 & number.integer <= 20')

export type DecimalPlacesSchema = typeof DecimalPlacesSchema.infer

export const DecimalPlacesConfigurationSchema = type({
  DecimalPlaces: type(DecimalPlacesSchema).and(
    type('unknown').describe('The values of the decimal places.'),
  ),
}).describe('The option that determines the decimal places configuration.')

export type DecimalPlacesConfigurationSchema = typeof DecimalPlacesConfigurationSchema.infer

export const NumberScaleSchema = type(
  "'NONE' | 'AUTO' | 'THOUSANDS' | 'MILLIONS' | 'BILLIONS' | 'TRILLIONS'",
)

export type NumberScaleSchema = typeof NumberScaleSchema.infer

export const NegativeValueDisplayModeSchema = type("'POSITIVE' | 'NEGATIVE'")

export type NegativeValueDisplayModeSchema = typeof NegativeValueDisplayModeSchema.infer

export const NegativeValueConfigurationSchema = type({
  DisplayMode: type(NegativeValueDisplayModeSchema).and(
    type('unknown').describe('Determines the display mode of the negative value configuration.'),
  ),
}).describe('The options that determine the negative value configuration.')

export type NegativeValueConfigurationSchema = typeof NegativeValueConfigurationSchema.infer

export const NullStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NullStringSchema = typeof NullStringSchema.infer

export const NullValueFormatConfigurationSchema = type({
  NullString: type(NullStringSchema).and(
    type('unknown').describe('Determines the null string of null values.'),
  ),
}).describe('The options that determine the null value format configuration.')

export type NullValueFormatConfigurationSchema = typeof NullValueFormatConfigurationSchema.infer

export const NumberDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the number format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the number format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NumberScale?': type(NumberScaleSchema).and(
    type('unknown').describe('Determines the number scale value of the number format.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
}).describe('The options that determine the number display format configuration.')

export type NumberDisplayFormatConfigurationSchema =
  typeof NumberDisplayFormatConfigurationSchema.infer

export const CurrencyCodeSchema = type('string').and(/[A-Z]{3}/)

export type CurrencyCodeSchema = typeof CurrencyCodeSchema.infer

export const CurrencyDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the currency format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the currency format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'Symbol?': type(CurrencyCodeSchema).and(
    type('unknown').describe('Determines the symbol for the currency format.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NumberScale?': type(NumberScaleSchema).and(
    type('unknown').describe('Determines the number scale value for the currency format.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
}).describe('The options that determine the currency display format configuration.')

export type CurrencyDisplayFormatConfigurationSchema =
  typeof CurrencyDisplayFormatConfigurationSchema.infer

export const PercentageDisplayFormatConfigurationSchema = type({
  'Prefix?': type(PrefixSchema).and(
    type('unknown').describe('Determines the prefix value of the percentage format.'),
  ),
  'Suffix?': type(SuffixSchema).and(
    type('unknown').describe('Determines the suffix value of the percentage format.'),
  ),
  'SeparatorConfiguration?': type(NumericSeparatorConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric separator configuration.'),
  ),
  'DecimalPlacesConfiguration?': type(DecimalPlacesConfigurationSchema).and(
    type('unknown').describe('The option that determines the decimal places configuration.'),
  ),
  'NegativeValueConfiguration?': type(NegativeValueConfigurationSchema).and(
    type('unknown').describe('The options that determine the negative value configuration.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
}).describe('The options that determine the percentage display format configuration.')

export type PercentageDisplayFormatConfigurationSchema =
  typeof PercentageDisplayFormatConfigurationSchema.infer

export const NumericFormatConfigurationSchema = type({
  'NumberDisplayFormatConfiguration?': type(NumberDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the number display format configuration.'),
  ),
  'CurrencyDisplayFormatConfiguration?': type(CurrencyDisplayFormatConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the currency display format configuration.',
    ),
  ),
  'PercentageDisplayFormatConfiguration?': type(PercentageDisplayFormatConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the percentage display format configuration.',
    ),
  ),
}).describe(
  '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type NumericFormatConfigurationSchema = typeof NumericFormatConfigurationSchema.infer

export const NumberFormatConfigurationSchema = type({
  'FormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the numeric format configuration.'),
  ),
}).describe('Formatting configuration for number fields.')

export type NumberFormatConfigurationSchema = typeof NumberFormatConfigurationSchema.infer

export const NumericalDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>NumericalDimensionField</code>.',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The dimension type field with numerical type columns.')

export type NumericalDimensionFieldSchema = typeof NumericalDimensionFieldSchema.infer

export const StringFormatConfigurationSchema = type({
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
  'NumericFormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The formatting configuration for numeric strings.'),
  ),
}).describe('Formatting configuration for string fields.')

export type StringFormatConfigurationSchema = typeof StringFormatConfigurationSchema.infer

export const CategoricalDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>CategoricalDimensionField</code>.',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The dimension type field with categorical type columns..')

export type CategoricalDimensionFieldSchema = typeof CategoricalDimensionFieldSchema.infer

export const TimeGranularitySchema = type(
  "'YEAR' | 'QUARTER' | 'MONTH' | 'WEEK' | 'DAY' | 'HOUR' | 'MINUTE' | 'SECOND' | 'MILLISECOND'",
)

export type TimeGranularitySchema = typeof TimeGranularitySchema.infer

export const DateTimeFormatConfigurationSchema = type({
  'DateTimeFormat?': type(DateTimeFormatSchema).and(
    type('unknown').describe('Determines the <code>DateTime</code> format.'),
  ),
  'NullValueFormatConfiguration?': type(NullValueFormatConfigurationSchema).and(
    type('unknown').describe('The options that determine the null value format configuration.'),
  ),
  'NumericFormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe(
      'The formatting configuration for numeric <code>DateTime</code> fields.',
    ),
  ),
}).describe('Formatting configuration for <code>DateTime</code> fields.')

export type DateTimeFormatConfigurationSchema = typeof DateTimeFormatConfigurationSchema.infer

export const DateDimensionFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>DateDimensionField</code>.'),
  ),
  'DateGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      '<p>The date granularity of the <code>DateDimensionField</code>. Choose one of the following options:</p> <ul> <li> <p> <code>YEAR</code> </p> </li> <li> <p> <code>QUARTER</code> </p> </li> <li> <p> <code>MONTH</code> </p> </li> <li> <p> <code>WEEK</code> </p> </li> <li> <p> <code>DAY</code> </p> </li> <li> <p> <code>HOUR</code> </p> </li> <li> <p> <code>MINUTE</code> </p> </li> <li> <p> <code>SECOND</code> </p> </li> <li> <p> <code>MILLISECOND</code> </p> </li> </ul>',
    ),
  ),
  'HierarchyId?': type(HierarchyIdSchema).and(type('unknown').describe('The custom hierarchy ID.')),
  'FormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The dimension type field with date type columns.')

export type DateDimensionFieldSchema = typeof DateDimensionFieldSchema.infer

export const DimensionFieldSchema = type({
  'NumericalDimensionField?': type(NumericalDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with numerical type columns.'),
  ),
  'CategoricalDimensionField?': type(CategoricalDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with categorical type columns.'),
  ),
  'DateDimensionField?': type(DateDimensionFieldSchema).and(
    type('unknown').describe('The dimension type field with date type columns.'),
  ),
}).describe('The dimension type field.')

export type DimensionFieldSchema = typeof DimensionFieldSchema.infer

export const DimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 200'),
)

export type DimensionFieldListSchema = typeof DimensionFieldListSchema.infer

export const SimpleNumericalAggregationFunctionSchema = type(
  "'SUM' | 'AVERAGE' | 'MIN' | 'MAX' | 'COUNT' | 'DISTINCT_COUNT' | 'VAR' | 'VARP' | 'STDEV' | 'STDEVP' | 'MEDIAN'",
)

export type SimpleNumericalAggregationFunctionSchema =
  typeof SimpleNumericalAggregationFunctionSchema.infer

export const PercentileValueSchema = type('number >= 0 & number <= 100')

export type PercentileValueSchema = typeof PercentileValueSchema.infer

export const PercentileAggregationSchema = type({
  'PercentileValue?': type(PercentileValueSchema).and(
    type('unknown').describe(
      'The percentile value. This value can be any numeric constant 0–100. A percentile value of 50 computes the median value of the measure.',
    ),
  ),
}).describe('An aggregation based on the percentile of values in a dimension or measure.')

export type PercentileAggregationSchema = typeof PercentileAggregationSchema.infer

export const NumericalAggregationFunctionSchema = type({
  'SimpleNumericalAggregation?': type(SimpleNumericalAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Built-in aggregation functions for numerical values.</p> <ul> <li> <p> <code>SUM</code>: The sum of a dimension or measure. </p> </li> <li> <p> <code>AVERAGE</code>: The average of a dimension or measure.</p> </li> <li> <p> <code>MIN</code>: The minimum value of a dimension or measure.</p> </li> <li> <p> <code>MAX</code>: The maximum value of a dimension or measure.</p> </li> <li> <p> <code>COUNT</code>: The count of a dimension or measure.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: The count of distinct values in a dimension or measure.</p> </li> <li> <p> <code>VAR</code>: The variance of a dimension or measure.</p> </li> <li> <p> <code>VARP</code>: The partitioned variance of a dimension or measure.</p> </li> <li> <p> <code>STDEV</code>: The standard deviation of a dimension or measure.</p> </li> <li> <p> <code>STDEVP</code>: The partitioned standard deviation of a dimension or measure.</p> </li> <li> <p> <code>MEDIAN</code>: The median value of a dimension or measure.</p> </li> </ul>',
    ),
  ),
  'PercentileAggregation?': type(PercentileAggregationSchema).and(
    type('unknown').describe(
      'An aggregation based on the percentile of values in a dimension or measure.',
    ),
  ),
}).describe('Aggregation for numerical values.')

export type NumericalAggregationFunctionSchema = typeof NumericalAggregationFunctionSchema.infer

export const NumericalMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>NumericalMeasureField</code>.'),
  ),
  'AggregationFunction?': type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The measure type field with numerical type columns.')

export type NumericalMeasureFieldSchema = typeof NumericalMeasureFieldSchema.infer

export const CategoricalAggregationFunctionSchema = type("'COUNT' | 'DISTINCT_COUNT'")

export type CategoricalAggregationFunctionSchema = typeof CategoricalAggregationFunctionSchema.infer

export const CategoricalMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe(
      'The column that is used in the <code>CategoricalMeasureField</code>.',
    ),
  ),
  'AggregationFunction?': type(CategoricalAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The measure type field with categorical type columns.')

export type CategoricalMeasureFieldSchema = typeof CategoricalMeasureFieldSchema.infer

export const DateAggregationFunctionSchema = type("'COUNT' | 'DISTINCT_COUNT' | 'MIN' | 'MAX'")

export type DateAggregationFunctionSchema = typeof DateAggregationFunctionSchema.infer

export const DateMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>DateMeasureField</code>.'),
  ),
  'AggregationFunction?': type(DateAggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the measure field.'),
  ),
  'FormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The measure type field with date type columns.')

export type DateMeasureFieldSchema = typeof DateMeasureFieldSchema.infer

export const ExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type ExpressionSchema = typeof ExpressionSchema.infer

export const CalculatedMeasureFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression in the table calculation.'),
  ),
}).describe('The table calculation measure field for pivot tables.')

export type CalculatedMeasureFieldSchema = typeof CalculatedMeasureFieldSchema.infer

export const MeasureFieldSchema = type({
  'NumericalMeasureField?': type(NumericalMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with numerical type columns.'),
  ),
  'CategoricalMeasureField?': type(CategoricalMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with categorical type columns.'),
  ),
  'DateMeasureField?': type(DateMeasureFieldSchema).and(
    type('unknown').describe('The measure type field with date type columns.'),
  ),
  'CalculatedMeasureField?': type(CalculatedMeasureFieldSchema).and(
    type('unknown').describe('The calculated measure field only used in pivot tables.'),
  ),
}).describe('The measure (metric) type field.')

export type MeasureFieldSchema = typeof MeasureFieldSchema.infer

export const MeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 200'),
)

export type MeasureFieldListSchema = typeof MeasureFieldListSchema.infer

export const TableAggregatedFieldWellsSchema = type({
  'GroupBy?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well for a pivot table. Values are grouped by group by fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are aggregated based on group by fields.',
    ),
  ),
}).describe('The aggregated field well for the table.')

export type TableAggregatedFieldWellsSchema = typeof TableAggregatedFieldWellsSchema.infer

export const FormatConfigurationSchema = type({
  'StringFormatConfiguration?': type(StringFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for string fields.'),
  ),
  'NumberFormatConfiguration?': type(NumberFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for number fields.'),
  ),
  'DateTimeFormatConfiguration?': type(DateTimeFormatConfigurationSchema).and(
    type('unknown').describe('Formatting configuration for <code>DateTime</code> fields.'),
  ),
}).describe('The formatting configuration for all types of field.')

export type FormatConfigurationSchema = typeof FormatConfigurationSchema.infer

export const UnaggregatedFieldSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The custom field ID.')),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that is used in the <code>UnaggregatedField</code>.'),
  ),
  'FormatConfiguration?': type(FormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the field.'),
  ),
}).describe('The unaggregated field for a table.')

export type UnaggregatedFieldSchema = typeof UnaggregatedFieldSchema.infer

export const UnaggregatedFieldListSchema = type(type(UnaggregatedFieldSchema).array()).and(
  type('unknown[] <= 200'),
)

export type UnaggregatedFieldListSchema = typeof UnaggregatedFieldListSchema.infer

export const TableUnaggregatedFieldWellsSchema = type({
  'Values?': type(UnaggregatedFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are unaggregated for an unaggregated table.',
    ),
  ),
}).describe('The unaggregated field well for the table.')

export type TableUnaggregatedFieldWellsSchema = typeof TableUnaggregatedFieldWellsSchema.infer

export const TableFieldWellsSchema = type({
  'TableAggregatedFieldWells?': type(TableAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for the table.'),
  ),
  'TableUnaggregatedFieldWells?': type(TableUnaggregatedFieldWellsSchema).and(
    type('unknown').describe('The unaggregated field well for the table.'),
  ),
}).describe(
  '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type TableFieldWellsSchema = typeof TableFieldWellsSchema.infer

export const SortDirectionSchema = type("'ASC' | 'DESC'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const FieldSortSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The sort configuration target field.'),
  ),
  Direction: type(SortDirectionSchema).and(
    type('unknown').describe(
      '<p>The sort direction. Choose one of the following options:</p> <ul> <li> <p> <code>ASC</code>: Ascending</p> </li> <li> <p> <code>DESC</code>: Descending</p> </li> </ul>',
    ),
  ),
}).describe('The sort configuration for a field in a field well.')

export type FieldSortSchema = typeof FieldSortSchema.infer

export const AggregationFunctionSchema = type({
  'NumericalAggregationFunction?': type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('Aggregation for numerical values.'),
  ),
  'CategoricalAggregationFunction?': type(CategoricalAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Aggregation for categorical values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> </ul>',
    ),
  ),
  'DateAggregationFunction?': type(DateAggregationFunctionSchema).and(
    type('unknown').describe(
      '<p>Aggregation for date values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> <li> <p> <code>MIN</code>: Select the smallest date value.</p> </li> <li> <p> <code>MAX</code>: Select the largest date value.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type AggregationFunctionSchema = typeof AggregationFunctionSchema.infer

export const ColumnSortSchema = type({
  SortBy: ColumnIdentifierSchema,
  Direction: type(SortDirectionSchema).and(type('unknown').describe('The sort direction.')),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function that is defined in the column sort.'),
  ),
}).describe('The sort configuration for a column that is not used in a field well.')

export type ColumnSortSchema = typeof ColumnSortSchema.infer

export const FieldSortOptionsSchema = type({
  'FieldSort?': type(FieldSortSchema).and(
    type('unknown').describe('The sort configuration for a field in a field well.'),
  ),
  'ColumnSort?': type(ColumnSortSchema).and(
    type('unknown').describe(
      'The sort configuration for a column that is not used in a field well.',
    ),
  ),
}).describe('The field sort options in a chart configuration.')

export type FieldSortOptionsSchema = typeof FieldSortOptionsSchema.infer

export const RowSortListSchema = type(type(FieldSortOptionsSchema).array()).and(
  type('unknown[] <= 100'),
)

export type RowSortListSchema = typeof RowSortListSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const PageNumberSchema = type('number.integer >= 0')

export type PageNumberSchema = typeof PageNumberSchema.infer

export const PaginationConfigurationSchema = type({
  PageSize: type(LongSchema).and(
    type('unknown').describe('Indicates how many items render in one page.'),
  ),
  PageNumber: type(PageNumberSchema).and(type('unknown').describe('Indicates the page number.')),
}).describe('The pagination configuration for a table visual or boxplot.')

export type PaginationConfigurationSchema = typeof PaginationConfigurationSchema.infer

export const TableSortConfigurationSchema = type({
  'RowSort?': type(RowSortListSchema).and(
    type('unknown').describe('The field sort options for rows in the table.'),
  ),
  'PaginationConfiguration?': type(PaginationConfigurationSchema).and(
    type('unknown').describe(
      'The pagination configuration (page size, page number) for the table.',
    ),
  ),
}).describe('The sort configuration for a <code>TableVisual</code>.')

export type TableSortConfigurationSchema = typeof TableSortConfigurationSchema.infer

export const TableOrientationSchema = type("'VERTICAL' | 'HORIZONTAL'")

export type TableOrientationSchema = typeof TableOrientationSchema.infer

export const TextWrapSchema = type("'NONE' | 'WRAP'")

export type TextWrapSchema = typeof TextWrapSchema.infer

export const HorizontalTextAlignmentSchema = type("'LEFT' | 'CENTER' | 'RIGHT' | 'AUTO'")

export type HorizontalTextAlignmentSchema = typeof HorizontalTextAlignmentSchema.infer

export const VerticalTextAlignmentSchema = type("'TOP' | 'MIDDLE' | 'BOTTOM'")

export type VerticalTextAlignmentSchema = typeof VerticalTextAlignmentSchema.infer

export const TableFieldHeightSchema = type('number.integer >= 8 & number.integer <= 500')

export type TableFieldHeightSchema = typeof TableFieldHeightSchema.infer

export const TableBorderThicknessSchema = type('number.integer >= 1 & number.integer <= 4')

export type TableBorderThicknessSchema = typeof TableBorderThicknessSchema.infer

export const TableBorderStyleSchema = type("'NONE' | 'SOLID'")

export type TableBorderStyleSchema = typeof TableBorderStyleSchema.infer

export const TableBorderOptionsSchema = type({
  'Color?': type(HexColorSchema).and(type('unknown').describe('The color of a table border.')),
  'Thickness?': type(TableBorderThicknessSchema).and(
    type('unknown').describe('The thickness of a table border.'),
  ),
  'Style?': type(TableBorderStyleSchema).and(
    type('unknown').describe('The style (none, solid) of a table border.'),
  ),
}).describe('The border options for a table border.')

export type TableBorderOptionsSchema = typeof TableBorderOptionsSchema.infer

export const TableSideBorderOptionsSchema = type({
  'InnerVertical?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the inner vertical border.'),
  ),
  'InnerHorizontal?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the inner horizontal border.'),
  ),
  'Left?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the left border.'),
  ),
  'Right?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the right border.'),
  ),
  'Top?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the top border.'),
  ),
  'Bottom?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('The table border options of the bottom border.'),
  ),
}).describe('The side border options for a table.')

export type TableSideBorderOptionsSchema = typeof TableSideBorderOptionsSchema.infer

export const GlobalTableBorderOptionsSchema = type({
  'UniformBorder?': type(TableBorderOptionsSchema).and(
    type('unknown').describe('Determines the options for uniform border.'),
  ),
  'SideSpecificBorder?': type(TableSideBorderOptionsSchema).and(
    type('unknown').describe('Determines the options for side specific border.'),
  ),
}).describe('Determines the border options for a table visual.')

export type GlobalTableBorderOptionsSchema = typeof GlobalTableBorderOptionsSchema.infer

export const TableCellStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the table cells.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the table cells.'),
  ),
  'TextWrap?': type(TextWrapSchema).and(
    type('unknown').describe('The text wrap (none, wrap) for the table cells.'),
  ),
  'HorizontalTextAlignment?': type(HorizontalTextAlignmentSchema).and(
    type('unknown').describe(
      'The horizontal text alignment (left, center, right, auto) for the table cells.',
    ),
  ),
  'VerticalTextAlignment?': type(VerticalTextAlignmentSchema).and(
    type('unknown').describe(
      'The vertical text alignment (top, middle, bottom) for the table cells.',
    ),
  ),
  'BackgroundColor?': type(HexColorSchema).and(
    type('unknown').describe('The background color for the table cells.'),
  ),
  'Height?': type(TableFieldHeightSchema).and(
    type('unknown').describe('The height color for the table cells.'),
  ),
  'Border?': type(GlobalTableBorderOptionsSchema).and(
    type('unknown').describe('The borders for the table cells.'),
  ),
}).describe('The table cell style for a cell in pivot table or table visual.')

export type TableCellStyleSchema = typeof TableCellStyleSchema.infer

export const WidgetStatusSchema = type("'ENABLED' | 'DISABLED'")

export type WidgetStatusSchema = typeof WidgetStatusSchema.infer

export const RowAlternateColorListSchema = type(type(HexColorSchema).array()).and(
  type('unknown[] <= 1'),
)

export type RowAlternateColorListSchema = typeof RowAlternateColorListSchema.infer

export const RowAlternateColorOptionsSchema = type({
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('Determines the widget status.'),
  ),
  'RowAlternateColors?': type(RowAlternateColorListSchema).and(
    type('unknown').describe('Determines the list of row alternate colors.'),
  ),
}).describe('Determines the row alternate color options.')

export type RowAlternateColorOptionsSchema = typeof RowAlternateColorOptionsSchema.infer

export const TableOptionsSchema = type({
  'Orientation?': type(TableOrientationSchema).and(
    type('unknown').describe('The orientation (vertical, horizontal) for a table.'),
  ),
  'HeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of a table header.'),
  ),
  'CellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of table cells.'),
  ),
  'RowAlternateColorOptions?': type(RowAlternateColorOptionsSchema).and(
    type('unknown').describe(
      'The row alternate color options (widget status, row alternate colors) for a table.',
    ),
  ),
}).describe('The table options for a table visual.')

export type TableOptionsSchema = typeof TableOptionsSchema.infer

export const TableTotalsPlacementSchema = type("'START' | 'END'")

export type TableTotalsPlacementSchema = typeof TableTotalsPlacementSchema.infer

export const TableTotalsScrollStatusSchema = type("'PINNED' | 'SCROLLED'")

export type TableTotalsScrollStatusSchema = typeof TableTotalsScrollStatusSchema.infer

export const TotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the total cells.'),
  ),
  'Placement?': type(TableTotalsPlacementSchema).and(
    type('unknown').describe('The placement (start, end) for the total cells.'),
  ),
  'ScrollStatus?': type(TableTotalsScrollStatusSchema).and(
    type('unknown').describe('The scroll status (pinned, scrolled) for the total cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the total cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('Cell styling options for the total cells.'),
  ),
}).describe('The total options for a table visual.')

export type TotalOptionsSchema = typeof TotalOptionsSchema.infer

export const PixelLengthSchema = type('string').describe(
  'String based length that is composed of value and unit in px',
)

export type PixelLengthSchema = typeof PixelLengthSchema.infer

export const CustomLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type CustomLabelSchema = typeof CustomLabelSchema.infer

export const URLTargetConfigurationSchema = type("'NEW_TAB' | 'NEW_WINDOW' | 'SAME_TAB'")

export type URLTargetConfigurationSchema = typeof URLTargetConfigurationSchema.infer

export const TableFieldCustomTextContentSchema = type({
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The string value of the custom text content for the table URL link content.',
    ),
  ),
  FontConfiguration: type(FontConfigurationSchema).and(
    type('unknown').describe(
      'The font configuration of the custom text content for the table URL link content.',
    ),
  ),
}).describe(
  'The custom text content (value, font configuration) for the table link content configuration.',
)

export type TableFieldCustomTextContentSchema = typeof TableFieldCustomTextContentSchema.infer

export const TableFieldIconSetTypeSchema = type("'LINK'")

export type TableFieldIconSetTypeSchema = typeof TableFieldIconSetTypeSchema.infer

export const TableFieldCustomIconContentSchema = type({
  'Icon?': type(TableFieldIconSetTypeSchema).and(
    type('unknown').describe(
      'The icon set type (link) of the custom icon content for table URL link content.',
    ),
  ),
}).describe('The custom icon content for the table link content configuration.')

export type TableFieldCustomIconContentSchema = typeof TableFieldCustomIconContentSchema.infer

export const TableFieldLinkContentConfigurationSchema = type({
  'CustomTextContent?': type(TableFieldCustomTextContentSchema).and(
    type('unknown').describe(
      'The custom text content (value, font configuration) for the table link content configuration.',
    ),
  ),
  'CustomIconContent?': type(TableFieldCustomIconContentSchema).and(
    type('unknown').describe('The custom icon content for the table link content configuration.'),
  ),
}).describe('The URL content (text, icon) for the table link configuration.')

export type TableFieldLinkContentConfigurationSchema =
  typeof TableFieldLinkContentConfigurationSchema.infer

export const TableFieldLinkConfigurationSchema = type({
  Target: type(URLTargetConfigurationSchema).and(
    type('unknown').describe(
      'The URL target (new tab, new window, same tab) for the table link configuration.',
    ),
  ),
  Content: type(TableFieldLinkContentConfigurationSchema).and(
    type('unknown').describe('The URL content (text, icon) for the table link configuration.'),
  ),
}).describe('The link configuration of a table field URL.')

export type TableFieldLinkConfigurationSchema = typeof TableFieldLinkConfigurationSchema.infer

export const TableCellImageScalingConfigurationSchema = type(
  "'FIT_TO_CELL_HEIGHT' | 'FIT_TO_CELL_WIDTH' | 'DO_NOT_SCALE'",
)

export type TableCellImageScalingConfigurationSchema =
  typeof TableCellImageScalingConfigurationSchema.infer

export const TableCellImageSizingConfigurationSchema = type({
  'TableCellImageScalingConfiguration?': type(TableCellImageScalingConfigurationSchema).and(
    type('unknown').describe(
      'The cell scaling configuration of the sizing options for the table image configuration.',
    ),
  ),
}).describe('The sizing options for the table image configuration.')

export type TableCellImageSizingConfigurationSchema =
  typeof TableCellImageSizingConfigurationSchema.infer

export const TableFieldImageConfigurationSchema = type({
  'SizingOptions?': type(TableCellImageSizingConfigurationSchema).and(
    type('unknown').describe('The sizing options for the table image configuration.'),
  ),
}).describe('The image configuration of a table field URL.')

export type TableFieldImageConfigurationSchema = typeof TableFieldImageConfigurationSchema.infer

export const TableFieldURLConfigurationSchema = type({
  'LinkConfiguration?': type(TableFieldLinkConfigurationSchema).and(
    type('unknown').describe('The link configuration of a table field URL.'),
  ),
  'ImageConfiguration?': type(TableFieldImageConfigurationSchema).and(
    type('unknown').describe('The image configuration of a table field URL.'),
  ),
}).describe('The URL configuration for a table field.')

export type TableFieldURLConfigurationSchema = typeof TableFieldURLConfigurationSchema.infer

export const TableFieldOptionSchema = type({
  FieldId: type(FieldIdSchema).and(type('unknown').describe('The field ID for a table field.')),
  'Width?': type(PixelLengthSchema).and(type('unknown').describe('The width for a table field.')),
  'CustomLabel?': type(CustomLabelSchema).and(
    type('unknown').describe('The custom label for a table field.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of a table field.'),
  ),
  'URLStyling?': type(TableFieldURLConfigurationSchema).and(
    type('unknown').describe('The URL configuration for a table field.'),
  ),
}).describe('The options for a table field.')

export type TableFieldOptionSchema = typeof TableFieldOptionSchema.infer

export const TableFieldOptionListSchema = type(type(TableFieldOptionSchema).array()).and(
  type('unknown[] <= 100'),
)

export type TableFieldOptionListSchema = typeof TableFieldOptionListSchema.infer

export const FieldOrderListSchema = type(type(FieldIdSchema).array()).and(type('unknown[] <= 100'))

export type FieldOrderListSchema = typeof FieldOrderListSchema.infer

export const TableFieldOptionsSchema = type({
  'SelectedFieldOptions?': type(TableFieldOptionListSchema).and(
    type('unknown').describe('The selected field options for the table field options.'),
  ),
  'Order?': type(FieldOrderListSchema).and(
    type('unknown').describe('The order of field IDs of the field options for a table visual.'),
  ),
}).describe('The field options for a table visual.')

export type TableFieldOptionsSchema = typeof TableFieldOptionsSchema.infer

export const TablePaginatedReportOptionsSchema = type({
  'VerticalOverflowVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of printing table overflow across pages.'),
  ),
  'OverflowColumnHeaderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of repeating header rows on each page.'),
  ),
}).describe('The paginated report options for a table visual.')

export type TablePaginatedReportOptionsSchema = typeof TablePaginatedReportOptionsSchema.infer

export const DataBarsOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID for the data bars options.'),
  ),
  'PositiveColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the positive data bar.'),
  ),
  'NegativeColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the negative data bar.'),
  ),
}).describe('The options for data bars.')

export type DataBarsOptionsSchema = typeof DataBarsOptionsSchema.infer

export const TableInlineVisualizationSchema = type({
  'DataBars?': type(DataBarsOptionsSchema).and(
    type('unknown').describe(
      'The configuration of the inline visualization of the data bars within a chart.',
    ),
  ),
}).describe('The inline visualization of a specific type to display within a chart.')

export type TableInlineVisualizationSchema = typeof TableInlineVisualizationSchema.infer

export const TableInlineVisualizationListSchema = type(
  type(TableInlineVisualizationSchema).array(),
).and(type('unknown[] <= 200'))

export type TableInlineVisualizationListSchema = typeof TableInlineVisualizationListSchema.infer

export const TableConfigurationSchema = type({
  'FieldWells?': type(TableFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(TableSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration for a <code>TableVisual</code>.'),
  ),
  'TableOptions?': type(TableOptionsSchema).and(
    type('unknown').describe('The table options for a table visual.'),
  ),
  'TotalOptions?': type(TotalOptionsSchema).and(
    type('unknown').describe('The total options for a table visual.'),
  ),
  'FieldOptions?': type(TableFieldOptionsSchema).and(
    type('unknown').describe('The field options for a table visual.'),
  ),
  'PaginatedReportOptions?': type(TablePaginatedReportOptionsSchema).and(
    type('unknown').describe('The paginated report options for a table visual.'),
  ),
  'TableInlineVisualizations?': type(TableInlineVisualizationListSchema).and(
    type('unknown').describe('A collection of inline visualizations to display within a chart.'),
  ),
}).describe('The configuration for a <code>TableVisual</code>.')

export type TableConfigurationSchema = typeof TableConfigurationSchema.infer

export const ConditionalFormattingSolidColorSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for solid color.',
    ),
  ),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color.')),
}).describe('Formatting configuration for solid color.')

export type ConditionalFormattingSolidColorSchema =
  typeof ConditionalFormattingSolidColorSchema.infer

export const GradientStopSchema = type({
  GradientOffset: type(DoubleSchema).and(
    type('unknown').describe('Determines gradient offset value.'),
  ),
  'DataValue?': type(DoubleSchema).and(type('unknown').describe('Determines the data value.')),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color.')),
}).describe('Determines the gradient stop configuration.')

export type GradientStopSchema = typeof GradientStopSchema.infer

export const GradientStopListSchema = type(type(GradientStopSchema).array()).and(
  type('unknown[] <= 100'),
)

export type GradientStopListSchema = typeof GradientStopListSchema.infer

export const GradientColorSchema = type({
  'Stops?': type(GradientStopListSchema).and(
    type('unknown').describe('The list of gradient color stops.'),
  ),
}).describe('Determines the gradient color settings.')

export type GradientColorSchema = typeof GradientColorSchema.infer

export const ConditionalFormattingGradientColorSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for gradient color.',
    ),
  ),
  Color: type(GradientColorSchema).and(type('unknown').describe('Determines the color.')),
}).describe('Formatting configuration for gradient color.')

export type ConditionalFormattingGradientColorSchema =
  typeof ConditionalFormattingGradientColorSchema.infer

export const ConditionalFormattingColorSchema = type({
  'Solid?': type(ConditionalFormattingSolidColorSchema).and(
    type('unknown').describe('Formatting configuration for solid color.'),
  ),
  'Gradient?': type(ConditionalFormattingGradientColorSchema).and(
    type('unknown').describe('Formatting configuration for gradient color.'),
  ),
}).describe('The formatting configuration for the color.')

export type ConditionalFormattingColorSchema = typeof ConditionalFormattingColorSchema.infer

export const ConditionalFormattingIconSetTypeSchema = type(
  "'PLUS_MINUS' | 'CHECK_X' | 'THREE_COLOR_ARROW' | 'THREE_GRAY_ARROW' | 'CARET_UP_MINUS_DOWN' | 'THREE_SHAPE' | 'THREE_CIRCLE' | 'FLAGS' | 'BARS' | 'FOUR_COLOR_ARROW' | 'FOUR_GRAY_ARROW'",
)

export type ConditionalFormattingIconSetTypeSchema =
  typeof ConditionalFormattingIconSetTypeSchema.infer

export const ConditionalFormattingIconSetSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression that determines the formatting configuration for the icon set.',
    ),
  ),
  'IconSetType?': type(ConditionalFormattingIconSetTypeSchema).and(
    type('unknown').describe('Determines the icon set type.'),
  ),
}).describe('Formatting configuration for icon set.')

export type ConditionalFormattingIconSetSchema = typeof ConditionalFormattingIconSetSchema.infer

export const IconSchema = type.enumerated(
  'CARET_UP',
  'CARET_DOWN',
  'PLUS',
  'MINUS',
  'ARROW_UP',
  'ARROW_DOWN',
  'ARROW_LEFT',
  'ARROW_UP_LEFT',
  'ARROW_DOWN_LEFT',
  'ARROW_RIGHT',
  'ARROW_UP_RIGHT',
  'ARROW_DOWN_RIGHT',
  'FACE_UP',
  'FACE_DOWN',
  'FACE_FLAT',
  'ONE_BAR',
  'TWO_BAR',
  'THREE_BAR',
  'CIRCLE',
  'TRIANGLE',
  'SQUARE',
  'FLAG',
  'THUMBS_UP',
  'THUMBS_DOWN',
  'CHECKMARK',
  'X',
)

export type IconSchema = typeof IconSchema.infer

export const UnicodeIconSchema = type('string').and(/^[^\u0000-\u00FF]$/)

export type UnicodeIconSchema = typeof UnicodeIconSchema.infer

export const ConditionalFormattingCustomIconOptionsSchema = type({
  'Icon?': type(IconSchema).and(type('unknown').describe('Determines the type of icon.')),
  'UnicodeIcon?': type(UnicodeIconSchema).and(
    type('unknown').describe('Determines the Unicode icon type.'),
  ),
}).describe('Custom icon options for an icon set.')

export type ConditionalFormattingCustomIconOptionsSchema =
  typeof ConditionalFormattingCustomIconOptionsSchema.infer

export const ConditionalFormattingIconDisplayOptionSchema = type("'ICON_ONLY'")

export type ConditionalFormattingIconDisplayOptionSchema =
  typeof ConditionalFormattingIconDisplayOptionSchema.infer

export const ConditionalFormattingIconDisplayConfigurationSchema = type({
  'IconDisplayOption?': type(ConditionalFormattingIconDisplayOptionSchema).and(
    type('unknown').describe('Determines the icon display configuration.'),
  ),
}).describe('Determines the icon display configuration.')

export type ConditionalFormattingIconDisplayConfigurationSchema =
  typeof ConditionalFormattingIconDisplayConfigurationSchema.infer

export const ConditionalFormattingCustomIconConditionSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression that determines the condition of the icon set.'),
  ),
  IconOptions: type(ConditionalFormattingCustomIconOptionsSchema).and(
    type('unknown').describe('Custom icon options for an icon set.'),
  ),
  'Color?': type(HexColorSchema).and(type('unknown').describe('Determines the color of the icon.')),
  'DisplayConfiguration?': type(ConditionalFormattingIconDisplayConfigurationSchema).and(
    type('unknown').describe('Determines the icon display configuration.'),
  ),
}).describe('Determines the custom condition for an icon set.')

export type ConditionalFormattingCustomIconConditionSchema =
  typeof ConditionalFormattingCustomIconConditionSchema.infer

export const ConditionalFormattingIconSchema = type({
  'IconSet?': type(ConditionalFormattingIconSetSchema).and(
    type('unknown').describe('Formatting configuration for icon set.'),
  ),
  'CustomCondition?': type(ConditionalFormattingCustomIconConditionSchema).and(
    type('unknown').describe('Determines the custom condition for an icon set.'),
  ),
}).describe('The formatting configuration for the icon.')

export type ConditionalFormattingIconSchema = typeof ConditionalFormattingIconSchema.infer

export const TextConditionalFormatSchema = type({
  'BackgroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting for the text background color.'),
  ),
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting for the text color.'),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe('The conditional formatting for the icon.'),
  ),
}).describe('The conditional formatting for the text.')

export type TextConditionalFormatSchema = typeof TextConditionalFormatSchema.infer

export const TableCellConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the cell for conditional formatting.'),
  ),
  'TextFormat?': type(TextConditionalFormatSchema).and(
    type('unknown').describe('The text format of the cell for conditional formatting.'),
  ),
}).describe('The cell conditional formatting option for a table.')

export type TableCellConditionalFormattingSchema = typeof TableCellConditionalFormattingSchema.infer

export const TableRowConditionalFormattingSchema = type({
  'BackgroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting color (solid, gradient) of the background for a table row.',
    ),
  ),
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting color (solid, gradient) of the text for a table row.',
    ),
  ),
}).describe('The conditional formatting of a table row.')

export type TableRowConditionalFormattingSchema = typeof TableRowConditionalFormattingSchema.infer

export const TableConditionalFormattingOptionSchema = type({
  'Cell?': type(TableCellConditionalFormattingSchema).and(
    type('unknown').describe('The cell conditional formatting option for a table.'),
  ),
  'Row?': type(TableRowConditionalFormattingSchema).and(
    type('unknown').describe('The row conditional formatting option for a table.'),
  ),
}).describe('Conditional formatting options for a <code>PivotTableVisual</code>.')

export type TableConditionalFormattingOptionSchema =
  typeof TableConditionalFormattingOptionSchema.infer

export const TableConditionalFormattingOptionListSchema = type(
  type(TableConditionalFormattingOptionSchema).array(),
).and(type('unknown[] <= 100'))

export type TableConditionalFormattingOptionListSchema =
  typeof TableConditionalFormattingOptionListSchema.infer

export const TableConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(TableConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options for a <code>PivotTableVisual</code>.'),
  ),
}).describe('The conditional formatting for a <code>PivotTableVisual</code>.')

export type TableConditionalFormattingSchema = typeof TableConditionalFormattingSchema.infer

export const VisualCustomActionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type VisualCustomActionNameSchema = typeof VisualCustomActionNameSchema.infer

export const VisualCustomActionTriggerSchema = type("'DATA_POINT_CLICK' | 'DATA_POINT_MENU'")

export type VisualCustomActionTriggerSchema = typeof VisualCustomActionTriggerSchema.infer

export const SelectedFieldListSchema = type(type(FieldIdSchema).array()).and(
  type('1 <= unknown[] <= 20'),
)

export type SelectedFieldListSchema = typeof SelectedFieldListSchema.infer

export const SelectedFieldOptionsSchema = type("'ALL_FIELDS'")

export type SelectedFieldOptionsSchema = typeof SelectedFieldOptionsSchema.infer

export const FilterOperationSelectedFieldsConfigurationSchema = type({
  'SelectedFields?': type(SelectedFieldListSchema).and(
    type('unknown').describe(
      'Chooses the fields that are filtered in <code>CustomActionFilterOperation</code>.',
    ),
  ),
  'SelectedFieldOptions?': type(SelectedFieldOptionsSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the options that choose which fields are filtered in the <code>CustomActionFilterOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_FIELDS</code>: Applies the filter operation to all fields.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilterOperationSelectedFieldsConfigurationSchema =
  typeof FilterOperationSelectedFieldsConfigurationSchema.infer

export const TargetVisualListSchema = type(type(ShortRestrictiveResourceIdSchema).array()).and(
  type('1 <= unknown[] <= 30'),
)

export type TargetVisualListSchema = typeof TargetVisualListSchema.infer

export const TargetVisualOptionsSchema = type("'ALL_VISUALS'")

export type TargetVisualOptionsSchema = typeof TargetVisualOptionsSchema.infer

export const SameSheetTargetVisualConfigurationSchema = type({
  'TargetVisuals?': type(TargetVisualListSchema).and(
    type('unknown').describe(
      'A list of the target visual IDs that are located in the same sheet of the analysis.',
    ),
  ),
  'TargetVisualOptions?': type(TargetVisualOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that choose the target visual in the same sheet.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_VISUALS</code>: Applies the filter operation to all visuals in the same sheet.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type SameSheetTargetVisualConfigurationSchema =
  typeof SameSheetTargetVisualConfigurationSchema.infer

export const FilterOperationTargetVisualsConfigurationSchema = type({
  'SameSheetTargetVisualConfiguration?': type(SameSheetTargetVisualConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of the same-sheet target visuals that you want to be filtered.',
    ),
  ),
}).describe(
  '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilterOperationTargetVisualsConfigurationSchema =
  typeof FilterOperationTargetVisualsConfigurationSchema.infer

export const CustomActionFilterOperationSchema = type({
  SelectedFieldsConfiguration: type(FilterOperationSelectedFieldsConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the fields to be filtered.'),
  ),
  TargetVisualsConfiguration: type(FilterOperationTargetVisualsConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the target visuals to be filtered.'),
  ),
}).describe('The filter operation that filters data included in a visual or in an entire sheet.')

export type CustomActionFilterOperationSchema = typeof CustomActionFilterOperationSchema.infer

export const LocalNavigationConfigurationSchema = type({
  TargetSheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The sheet that is targeted for navigation in the same analysis.'),
  ),
}).describe('The navigation configuration for <code>CustomActionNavigationOperation</code>.')

export type LocalNavigationConfigurationSchema = typeof LocalNavigationConfigurationSchema.infer

export const CustomActionNavigationOperationSchema = type({
  'LocalNavigationConfiguration?': type(LocalNavigationConfigurationSchema).and(
    type('unknown').describe('The configuration that chooses the navigation target.'),
  ),
}).describe(
  '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type CustomActionNavigationOperationSchema =
  typeof CustomActionNavigationOperationSchema.infer

export const URLOperationTemplateSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type URLOperationTemplateSchema = typeof URLOperationTemplateSchema.infer

export const CustomActionURLOperationSchema = type({
  URLTemplate: type(URLOperationTemplateSchema).and(
    type('unknown').describe('THe URL link of the <code>CustomActionURLOperation</code>.'),
  ),
  URLTarget: type(URLTargetConfigurationSchema).and(
    type('unknown').describe(
      '<p>The target of the <code>CustomActionURLOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>NEW_TAB</code>: Opens the target URL in a new browser tab.</p> </li> <li> <p> <code>NEW_WINDOW</code>: Opens the target URL in a new browser window.</p> </li> <li> <p> <code>SAME_TAB</code>: Opens the target URL in the same browser tab.</p> </li> </ul>',
    ),
  ),
}).describe('The URL operation that opens a link to another webpage.')

export type CustomActionURLOperationSchema = typeof CustomActionURLOperationSchema.infer

export const BooleanObjectSchema = type('boolean')

export type BooleanObjectSchema = typeof BooleanObjectSchema.infer

export const SensitiveStringObjectSchema = type('string')

export type SensitiveStringObjectSchema = typeof SensitiveStringObjectSchema.infer

export const StringDefaultValueListSchema = type(type(SensitiveStringObjectSchema).array()).and(
  type('unknown[] <= 50000'),
)

export type StringDefaultValueListSchema = typeof StringDefaultValueListSchema.infer

export const SensitiveLongObjectSchema = type('number.integer')

export type SensitiveLongObjectSchema = typeof SensitiveLongObjectSchema.infer

export const IntegerDefaultValueListSchema = type(type(SensitiveLongObjectSchema).array()).and(
  type('unknown[] <= 50000'),
)

export type IntegerDefaultValueListSchema = typeof IntegerDefaultValueListSchema.infer

export const SensitiveDoubleObjectSchema = type('number')

export type SensitiveDoubleObjectSchema = typeof SensitiveDoubleObjectSchema.infer

export const DecimalDefaultValueListSchema = type(type(SensitiveDoubleObjectSchema).array()).and(
  type('unknown[] <= 50000'),
)

export type DecimalDefaultValueListSchema = typeof DecimalDefaultValueListSchema.infer

export const DateTimeDefaultValueListSchema = type(type(SensitiveTimestampSchema).array()).and(
  type('unknown[] <= 50000'),
)

export type DateTimeDefaultValueListSchema = typeof DateTimeDefaultValueListSchema.infer

export const CustomParameterValuesSchema = type({
  'StringValues?': type(StringDefaultValueListSchema).and(
    type('unknown').describe('A list of string-type parameter values.'),
  ),
  'IntegerValues?': type(IntegerDefaultValueListSchema).and(
    type('unknown').describe('A list of integer-type parameter values.'),
  ),
  'DecimalValues?': type(DecimalDefaultValueListSchema).and(
    type('unknown').describe('A list of decimal-type parameter values.'),
  ),
  'DateTimeValues?': type(DateTimeDefaultValueListSchema).and(
    type('unknown').describe('A list of datetime-type parameter values.'),
  ),
}).describe(
  '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type CustomParameterValuesSchema = typeof CustomParameterValuesSchema.infer

export const CustomValuesConfigurationSchema = type({
  'IncludeNullValue?': type(BooleanObjectSchema).and(
    type('unknown').describe('Includes the null value in custom action parameter values.'),
  ),
  CustomValues: CustomParameterValuesSchema,
}).describe(
  'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
)

export type CustomValuesConfigurationSchema = typeof CustomValuesConfigurationSchema.infer

export const SelectAllValueOptionsSchema = type("'ALL_VALUES'")

export type SelectAllValueOptionsSchema = typeof SelectAllValueOptionsSchema.infer

export const DestinationParameterValueConfigurationSchema = type({
  'CustomValuesConfiguration?': type(CustomValuesConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of custom values for destination parameter in <code>DestinationParameterValueConfiguration</code>.',
    ),
  ),
  'SelectAllValueOptions?': type(SelectAllValueOptionsSchema).and(
    type('unknown').describe('The configuration that selects all options.'),
  ),
  'SourceParameterName?': type(StringSchema).and(
    type('unknown').describe('The source parameter name of the destination parameter.'),
  ),
  'SourceField?': type(FieldIdSchema).and(
    type('unknown').describe('The source field ID of the destination parameter.'),
  ),
}).describe(
  '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type DestinationParameterValueConfigurationSchema =
  typeof DestinationParameterValueConfigurationSchema.infer

export const SetParameterValueConfigurationSchema = type({
  DestinationParameterName: type(ParameterNameSchema).and(
    type('unknown').describe(
      'The destination parameter name of the <code>SetParameterValueConfiguration</code>.',
    ),
  ),
  Value: DestinationParameterValueConfigurationSchema,
}).describe('The configuration of adding parameters in action.')

export type SetParameterValueConfigurationSchema = typeof SetParameterValueConfigurationSchema.infer

export const SetParameterValueConfigurationListSchema = type(
  type(SetParameterValueConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 200'))

export type SetParameterValueConfigurationListSchema =
  typeof SetParameterValueConfigurationListSchema.infer

export const CustomActionSetParametersOperationSchema = type({
  ParameterValueConfigurations: type(SetParameterValueConfigurationListSchema).and(
    type('unknown').describe('The parameter that determines the value configuration.'),
  ),
}).describe('The set parameter operation that sets parameters in custom action.')

export type CustomActionSetParametersOperationSchema =
  typeof CustomActionSetParametersOperationSchema.infer

export const VisualCustomActionOperationSchema = type({
  'FilterOperation?': type(CustomActionFilterOperationSchema).and(
    type('unknown').describe(
      'The filter operation that filters data included in a visual or in an entire sheet.',
    ),
  ),
  'NavigationOperation?': type(CustomActionNavigationOperationSchema).and(
    type('unknown').describe(
      'The navigation operation that navigates between different sheets in the same analysis.',
    ),
  ),
  'URLOperation?': type(CustomActionURLOperationSchema).and(
    type('unknown').describe('The URL operation that opens a link to another webpage.'),
  ),
  'SetParametersOperation?': type(CustomActionSetParametersOperationSchema).and(
    type('unknown').describe('The set parameter operation that sets parameters in custom action.'),
  ),
}).describe(
  '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type VisualCustomActionOperationSchema = typeof VisualCustomActionOperationSchema.infer

export const VisualCustomActionOperationListSchema = type(
  type(VisualCustomActionOperationSchema).array(),
).and(type('1 <= unknown[] <= 2'))

export type VisualCustomActionOperationListSchema =
  typeof VisualCustomActionOperationListSchema.infer

export const VisualCustomActionSchema = type({
  CustomActionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the <code>VisualCustomAction</code>.'),
  ),
  Name: type(VisualCustomActionNameSchema).and(
    type('unknown').describe('The name of the <code>VisualCustomAction</code>.'),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('The status of the <code>VisualCustomAction</code>.'),
  ),
  Trigger: type(VisualCustomActionTriggerSchema).and(
    type('unknown').describe(
      '<p>The trigger of the <code>VisualCustomAction</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DATA_POINT_CLICK</code>: Initiates a custom action by a left pointer click on a data point.</p> </li> <li> <p> <code>DATA_POINT_MENU</code>: Initiates a custom action by right pointer click from the menu.</p> </li> </ul>',
    ),
  ),
  ActionOperations: type(VisualCustomActionOperationListSchema).and(
    type('unknown').describe(
      '<p>A list of <code>VisualCustomActionOperations</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
    ),
  ),
}).describe('A custom action defined on a visual.')

export type VisualCustomActionSchema = typeof VisualCustomActionSchema.infer

export const VisualCustomActionListSchema = type(type(VisualCustomActionSchema).array()).and(
  type('unknown[] <= 10'),
)

export type VisualCustomActionListSchema = typeof VisualCustomActionListSchema.infer

export const TableVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(TableConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(TableConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for a <code>PivotTableVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type TableVisualSchema = typeof TableVisualSchema.infer

export const PivotTableDimensionListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 40'),
)

export type PivotTableDimensionListSchema = typeof PivotTableDimensionListSchema.infer

export const PivotMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 40'),
)

export type PivotMeasureFieldListSchema = typeof PivotMeasureFieldListSchema.infer

export const PivotTableAggregatedFieldWellsSchema = type({
  'Rows?': type(PivotTableDimensionListSchema).and(
    type('unknown').describe(
      'The rows field well for a pivot table. Values are grouped by rows fields.',
    ),
  ),
  'Columns?': type(PivotTableDimensionListSchema).and(
    type('unknown').describe(
      'The columns field well for a pivot table. Values are grouped by columns fields.',
    ),
  ),
  'Values?': type(PivotMeasureFieldListSchema).and(
    type('unknown').describe(
      'The values field well for a pivot table. Values are aggregated based on rows and columns fields.',
    ),
  ),
}).describe('The aggregated field well for the pivot table.')

export type PivotTableAggregatedFieldWellsSchema = typeof PivotTableAggregatedFieldWellsSchema.infer

export const PivotTableFieldWellsSchema = type({
  'PivotTableAggregatedFieldWells?': type(PivotTableAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for the pivot table.'),
  ),
}).describe(
  '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type PivotTableFieldWellsSchema = typeof PivotTableFieldWellsSchema.infer

export const FieldValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type FieldValueSchema = typeof FieldValueSchema.infer

export const DataPathValueSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the field that needs to be sorted.'),
  ),
  FieldValue: type(FieldValueSchema).and(
    type('unknown').describe('The actual value of the field that needs to be sorted.'),
  ),
}).describe('The data path that needs to be sorted.')

export type DataPathValueSchema = typeof DataPathValueSchema.infer

export const DataPathValueListSchema = type(type(DataPathValueSchema).array()).and(
  type('unknown[] <= 20'),
)

export type DataPathValueListSchema = typeof DataPathValueListSchema.infer

export const DataPathSortSchema = type({
  Direction: type(SortDirectionSchema).and(
    type('unknown').describe('Determines the sort direction.'),
  ),
  SortPaths: type(DataPathValueListSchema).and(
    type('unknown').describe('The list of data paths that need to be sorted.'),
  ),
}).describe('Allows data paths to be sorted by a specific data value.')

export type DataPathSortSchema = typeof DataPathSortSchema.infer

export const PivotTableSortBySchema = type({
  'Field?': type(FieldSortSchema).and(
    type('unknown').describe(
      'The field sort (field id, direction) for the pivot table sort by options.',
    ),
  ),
  'Column?': type(ColumnSortSchema).and(
    type('unknown').describe(
      'The column sort (field id, direction) for the pivot table sort by options.',
    ),
  ),
  'DataPath?': type(DataPathSortSchema).and(
    type('unknown').describe(
      'The data path sort (data path value, direction) for the pivot table sort by options.',
    ),
  ),
}).describe('The sort by field for the field sort options.')

export type PivotTableSortBySchema = typeof PivotTableSortBySchema.infer

export const PivotFieldSortOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID for the field sort options.'),
  ),
  SortBy: type(PivotTableSortBySchema).and(
    type('unknown').describe('The sort by field for the field sort options.'),
  ),
}).describe('The field sort options for a pivot table sort configuration.')

export type PivotFieldSortOptionsSchema = typeof PivotFieldSortOptionsSchema.infer

export const PivotFieldSortOptionsListSchema = type(type(PivotFieldSortOptionsSchema).array()).and(
  type('unknown[] <= 200'),
)

export type PivotFieldSortOptionsListSchema = typeof PivotFieldSortOptionsListSchema.infer

export const PivotTableSortConfigurationSchema = type({
  'FieldSortOptions?': type(PivotFieldSortOptionsListSchema).and(
    type('unknown').describe('The field sort options for a pivot table sort configuration.'),
  ),
}).describe('The sort configuration for a <code>PivotTableVisual</code>.')

export type PivotTableSortConfigurationSchema = typeof PivotTableSortConfigurationSchema.infer

export const PivotTableMetricPlacementSchema = type("'ROW' | 'COLUMN'")

export type PivotTableMetricPlacementSchema = typeof PivotTableMetricPlacementSchema.infer

export const PivotTableOptionsSchema = type({
  'MetricPlacement?': type(PivotTableMetricPlacementSchema).and(
    type('unknown').describe('The metric placement (row, column) options.'),
  ),
  'SingleMetricVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the single metric options.'),
  ),
  'ColumnNamesVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the column names.'),
  ),
  'ToggleButtonsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the pivot table.'),
  ),
  'ColumnHeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of the column header.'),
  ),
  'RowHeaderStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of the row headers.'),
  ),
  'CellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of cells.'),
  ),
  'RowFieldNamesStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The table cell style of row field names.'),
  ),
  'RowAlternateColorOptions?': type(RowAlternateColorOptionsSchema).and(
    type('unknown').describe(
      'The row alternate color options (widget status, row alternate colors).',
    ),
  ),
  'CollapsedRowDimensionsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "The visibility setting of a pivot table's collapsed row dimension fields. If the value of this structure is <code>HIDDEN</code>, all collapsed columns in a pivot table are automatically hidden. The default value is <code>VISIBLE</code>.",
    ),
  ),
}).describe('The table options for a pivot table visual.')

export type PivotTableOptionsSchema = typeof PivotTableOptionsSchema.infer

export const PivotTableSubtotalLevelSchema = type("'ALL' | 'CUSTOM' | 'LAST'")

export type PivotTableSubtotalLevelSchema = typeof PivotTableSubtotalLevelSchema.infer

export const PivotTableFieldSubtotalOptionsSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the subtotal options.'),
  ),
}).describe('The optional configuration of subtotals cells.')

export type PivotTableFieldSubtotalOptionsSchema = typeof PivotTableFieldSubtotalOptionsSchema.infer

export const PivotTableFieldSubtotalOptionsListSchema = type(
  type(PivotTableFieldSubtotalOptionsSchema).array(),
).and(type('unknown[] <= 100'))

export type PivotTableFieldSubtotalOptionsListSchema =
  typeof PivotTableFieldSubtotalOptionsListSchema.infer

export const SubtotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the subtotal cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the subtotal cells.'),
  ),
  'FieldLevel?': type(PivotTableSubtotalLevelSchema).and(
    type('unknown').describe('The field level (all, custom, last) for the subtotal cells.'),
  ),
  'FieldLevelOptions?': type(PivotTableFieldSubtotalOptionsListSchema).and(
    type('unknown').describe('The optional configuration of subtotal cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotal cells.'),
  ),
  'ValueCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotals of value cells.'),
  ),
  'MetricHeaderCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the subtotals of header cells.'),
  ),
}).describe('The subtotal options.')

export type SubtotalOptionsSchema = typeof SubtotalOptionsSchema.infer

export const PivotTotalOptionsSchema = type({
  'TotalsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration for the total cells.'),
  ),
  'Placement?': type(TableTotalsPlacementSchema).and(
    type('unknown').describe('The placement (start, end) for the total cells.'),
  ),
  'ScrollStatus?': type(TableTotalsScrollStatusSchema).and(
    type('unknown').describe('The scroll status (pinned, scrolled) for the total cells.'),
  ),
  'CustomLabel?': type(StringSchema).and(
    type('unknown').describe('The custom label string for the total cells.'),
  ),
  'TotalCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the total cells.'),
  ),
  'ValueCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the totals of value cells.'),
  ),
  'MetricHeaderCellStyle?': type(TableCellStyleSchema).and(
    type('unknown').describe('The cell styling options for the total of header cells.'),
  ),
}).describe('The optional configuration of totals cells in a <code>PivotTableVisual</code>.')

export type PivotTotalOptionsSchema = typeof PivotTotalOptionsSchema.infer

export const PivotTableTotalOptionsSchema = type({
  'RowSubtotalOptions?': type(SubtotalOptionsSchema).and(
    type('unknown').describe('The row subtotal options.'),
  ),
  'ColumnSubtotalOptions?': type(SubtotalOptionsSchema).and(
    type('unknown').describe('The column subtotal options.'),
  ),
  'RowTotalOptions?': type(PivotTotalOptionsSchema).and(
    type('unknown').describe('The row total options.'),
  ),
  'ColumnTotalOptions?': type(PivotTotalOptionsSchema).and(
    type('unknown').describe('The column total options.'),
  ),
}).describe('The total options for a pivot table visual.')

export type PivotTableTotalOptionsSchema = typeof PivotTableTotalOptionsSchema.infer

export const PivotTableFieldOptionSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the pivot table field.'),
  ),
  'CustomLabel?': type(CustomLabelSchema).and(
    type('unknown').describe('The custom label of the pivot table field.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the pivot table field.'),
  ),
}).describe('The selected field options for the pivot table field options.')

export type PivotTableFieldOptionSchema = typeof PivotTableFieldOptionSchema.infer

export const PivotTableFieldOptionListSchema = type(type(PivotTableFieldOptionSchema).array()).and(
  type('unknown[] <= 100'),
)

export type PivotTableFieldOptionListSchema = typeof PivotTableFieldOptionListSchema.infer

export const PivotTableDataPathOptionSchema = type({
  DataPathList: type(DataPathValueListSchema).and(
    type('unknown').describe('The list of data path values for the data path options.'),
  ),
  'Width?': type(PixelLengthSchema).and(
    type('unknown').describe('The width of the data path option.'),
  ),
}).describe('The data path options for the pivot table field options.')

export type PivotTableDataPathOptionSchema = typeof PivotTableDataPathOptionSchema.infer

export const PivotTableDataPathOptionListSchema = type(
  type(PivotTableDataPathOptionSchema).array(),
).and(type('unknown[] <= 100'))

export type PivotTableDataPathOptionListSchema = typeof PivotTableDataPathOptionListSchema.infer

export const PivotTableFieldOptionsSchema = type({
  'SelectedFieldOptions?': type(PivotTableFieldOptionListSchema).and(
    type('unknown').describe('The selected field options for the pivot table field options.'),
  ),
  'DataPathOptions?': type(PivotTableDataPathOptionListSchema).and(
    type('unknown').describe('The data path options for the pivot table field options.'),
  ),
}).describe('The field options for a pivot table visual.')

export type PivotTableFieldOptionsSchema = typeof PivotTableFieldOptionsSchema.infer

export const PivotTablePaginatedReportOptionsSchema = type({
  'VerticalOverflowVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the printing table overflow across pages.'),
  ),
  'OverflowColumnHeaderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the repeating header rows on each page.'),
  ),
}).describe('The paginated report options for a pivot table visual.')

export type PivotTablePaginatedReportOptionsSchema =
  typeof PivotTablePaginatedReportOptionsSchema.infer

export const PivotTableConfigurationSchema = type({
  'FieldWells?': type(PivotTableFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(PivotTableSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration for a <code>PivotTableVisual</code>.'),
  ),
  'TableOptions?': type(PivotTableOptionsSchema).and(
    type('unknown').describe('The table options for a pivot table visual.'),
  ),
  'TotalOptions?': type(PivotTableTotalOptionsSchema).and(
    type('unknown').describe('The total options for a pivot table visual.'),
  ),
  'FieldOptions?': type(PivotTableFieldOptionsSchema).and(
    type('unknown').describe('The field options for a pivot table visual.'),
  ),
  'PaginatedReportOptions?': type(PivotTablePaginatedReportOptionsSchema).and(
    type('unknown').describe('The paginated report options for a pivot table visual.'),
  ),
}).describe('The configuration for a <code>PivotTableVisual</code>.')

export type PivotTableConfigurationSchema = typeof PivotTableConfigurationSchema.infer

export const PivotTableConditionalFormattingScopeRoleSchema = type(
  "'FIELD' | 'FIELD_TOTAL' | 'GRAND_TOTAL'",
)

export type PivotTableConditionalFormattingScopeRoleSchema =
  typeof PivotTableConditionalFormattingScopeRoleSchema.infer

export const PivotTableConditionalFormattingScopeSchema = type({
  'Role?': type(PivotTableConditionalFormattingScopeRoleSchema).and(
    type('unknown').describe(
      'The role (field, field total, grand total) of the cell for conditional formatting.',
    ),
  ),
}).describe('The scope of the cell for conditional formatting.')

export type PivotTableConditionalFormattingScopeSchema =
  typeof PivotTableConditionalFormattingScopeSchema.infer

export const PivotTableCellConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the cell for conditional formatting.'),
  ),
  'TextFormat?': type(TextConditionalFormatSchema).and(
    type('unknown').describe('The text format of the cell for conditional formatting.'),
  ),
  'Scope?': type(PivotTableConditionalFormattingScopeSchema).and(
    type('unknown').describe('The scope of the cell for conditional formatting.'),
  ),
}).describe('The cell conditional formatting option for a pivot table.')

export type PivotTableCellConditionalFormattingSchema =
  typeof PivotTableCellConditionalFormattingSchema.infer

export const PivotTableConditionalFormattingOptionSchema = type({
  'Cell?': type(PivotTableCellConditionalFormattingSchema).and(
    type('unknown').describe('The cell conditional formatting option for a pivot table.'),
  ),
}).describe('Conditional formatting options for a <code>PivotTableVisual</code>.')

export type PivotTableConditionalFormattingOptionSchema =
  typeof PivotTableConditionalFormattingOptionSchema.infer

export const PivotTableConditionalFormattingOptionListSchema = type(
  type(PivotTableConditionalFormattingOptionSchema).array(),
).and(type('unknown[] <= 100'))

export type PivotTableConditionalFormattingOptionListSchema =
  typeof PivotTableConditionalFormattingOptionListSchema.infer

export const PivotTableConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(PivotTableConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options for a <code>PivotTableVisual</code>.'),
  ),
}).describe('The conditional formatting for a <code>PivotTableVisual</code>.')

export type PivotTableConditionalFormattingSchema =
  typeof PivotTableConditionalFormattingSchema.infer

export const PivotTableVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(PivotTableConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(PivotTableConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for a <code>PivotTableVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type PivotTableVisualSchema = typeof PivotTableVisualSchema.infer

export const SmallMultiplesDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type SmallMultiplesDimensionFieldListSchema =
  typeof SmallMultiplesDimensionFieldListSchema.infer

export const BarChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category (y-axis) field well of a bar chart.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a bar chart. Values are aggregated by category.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The color (group/color) field well of a bar chart.'),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a bar chart.'),
  ),
}).describe('The aggregated field wells of a bar chart.')

export type BarChartAggregatedFieldWellsSchema = typeof BarChartAggregatedFieldWellsSchema.infer

export const BarChartFieldWellsSchema = type({
  'BarChartAggregatedFieldWells?': type(BarChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a bar chart.'),
  ),
}).describe(
  '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type BarChartFieldWellsSchema = typeof BarChartFieldWellsSchema.infer

export const FieldSortOptionsListSchema = type(type(FieldSortOptionsSchema).array()).and(
  type('unknown[] <= 100'),
)

export type FieldSortOptionsListSchema = typeof FieldSortOptionsListSchema.infer

export const OtherCategoriesSchema = type("'INCLUDE' | 'EXCLUDE'")

export type OtherCategoriesSchema = typeof OtherCategoriesSchema.infer

export const ItemsLimitConfigurationSchema = type({
  'ItemsLimit?': type(LongSchema).and(
    type('unknown').describe(
      'The limit on how many items of a field are showed in the chart. For example, the number of slices that are displayed in a pie chart.',
    ),
  ),
  'OtherCategories?': type(OtherCategoriesSchema).and(
    type('unknown').describe(
      '<p>The <code>Show other</code> of an axis in the chart. Choose one of the following options:</p> <ul> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>EXCLUDE</code> </p> </li> </ul>',
    ),
  ),
}).describe('The limit configuration of the visual display for an axis.')

export type ItemsLimitConfigurationSchema = typeof ItemsLimitConfigurationSchema.infer

export const BarChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of categories displayed in a bar chart.'),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of color fields in a bar chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of values displayed in a bar chart.'),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
}).describe('sort-configuration-description')

export type BarChartSortConfigurationSchema = typeof BarChartSortConfigurationSchema.infer

export const BarChartOrientationSchema = type("'HORIZONTAL' | 'VERTICAL'")

export type BarChartOrientationSchema = typeof BarChartOrientationSchema.infer

export const BarsArrangementSchema = type("'CLUSTERED' | 'STACKED' | 'STACKED_PERCENT'")

export type BarsArrangementSchema = typeof BarsArrangementSchema.infer

export const DataPathColorSchema = type({
  Element: type(DataPathValueSchema).and(
    type('unknown').describe('The element that the color needs to be applied to.'),
  ),
  Color: type(HexColorSchema).and(
    type('unknown').describe('The color that needs to be applied to the element.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The time granularity of the field that the color needs to be applied to.',
    ),
  ),
}).describe('The color map that determines the color options for a particular element.')

export type DataPathColorSchema = typeof DataPathColorSchema.infer

export const DataPathColorListSchema = type(type(DataPathColorSchema).array()).and(
  type('unknown[] <= 5000'),
)

export type DataPathColorListSchema = typeof DataPathColorListSchema.infer

export const VisualPaletteSchema = type({
  'ChartColor?': type(HexColorSchema).and(
    type('unknown').describe('The chart color options for the visual palette.'),
  ),
  'ColorMap?': type(DataPathColorListSchema).and(
    type('unknown').describe('The color map options for the visual palette.'),
  ),
}).describe('The visual display options for the visual palette.')

export type VisualPaletteSchema = typeof VisualPaletteSchema.infer

export const VisiblePanelRowsSchema = type('number.integer >= 1 & number.integer <= 10')

export type VisiblePanelRowsSchema = typeof VisiblePanelRowsSchema.infer

export const VisiblePanelColumnsSchema = type('number.integer >= 1 & number.integer <= 10')

export type VisiblePanelColumnsSchema = typeof VisiblePanelColumnsSchema.infer

export const PanelTitleOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not panel titles are displayed.'),
  ),
  'FontConfiguration?': FontConfigurationSchema,
  'HorizontalTextAlignment?': type(HorizontalTextAlignmentSchema).and(
    type('unknown').describe('Sets the horizontal text alignment of the title within each panel.'),
  ),
}).describe('The options that determine the title styles for each small multiples panel.')

export type PanelTitleOptionsSchema = typeof PanelTitleOptionsSchema.infer

export const PanelBorderStyleSchema = type("'SOLID' | 'DASHED' | 'DOTTED'")

export type PanelBorderStyleSchema = typeof PanelBorderStyleSchema.infer

export const HexColorWithTransparencySchema = type('string').and(/^#[A-F0-9]{6}(?:[A-F0-9]{2})?$/)

export type HexColorWithTransparencySchema = typeof HexColorWithTransparencySchema.infer

export const PanelConfigurationSchema = type({
  'Title?': type(PanelTitleOptionsSchema).and(
    type('unknown').describe('Configures the title display within each small multiples panel.'),
  ),
  'BorderVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not each panel displays a border.'),
  ),
  'BorderThickness?': type(PixelLengthSchema).and(
    type('unknown').describe('Sets the line thickness of panel borders.'),
  ),
  'BorderStyle?': type(PanelBorderStyleSchema).and(
    type('unknown').describe('Sets the line style of panel borders.'),
  ),
  'BorderColor?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('Sets the line color of panel borders.'),
  ),
  'GutterVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines whether or not negative space between sibling panels is rendered.',
    ),
  ),
  'GutterSpacing?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'Sets the total amount of negative space to display between sibling panels.',
    ),
  ),
  'BackgroundVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines whether or not a background for each small multiples panel is rendered.',
    ),
  ),
  'BackgroundColor?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('Sets the background color for each panel.'),
  ),
}).describe(
  'A collection of options that configure how each panel displays in a small multiples chart.',
)

export type PanelConfigurationSchema = typeof PanelConfigurationSchema.infer

export const SmallMultiplesOptionsSchema = type({
  'MaxVisibleRows?': type(VisiblePanelRowsSchema).and(
    type('unknown').describe(
      '<p>Sets the maximum number of visible rows to display in the grid of small multiples panels.</p> <p>The default value is <code>Auto</code>, which automatically adjusts the rows in the grid to fit the overall layout and size of the given chart.</p>',
    ),
  ),
  'MaxVisibleColumns?': type(VisiblePanelColumnsSchema).and(
    type('unknown').describe(
      '<p>Sets the maximum number of visible columns to display in the grid of small multiples panels.</p> <p>The default is <code>Auto</code>, which automatically adjusts the columns in the grid to fit the overall layout and size of the given chart.</p>',
    ),
  ),
  'PanelConfiguration?': type(PanelConfigurationSchema).and(
    type('unknown').describe('Configures the display options for each small multiples panel.'),
  ),
}).describe("Options that determine the layout and display options of a chart's small multiples.")

export type SmallMultiplesOptionsSchema = typeof SmallMultiplesOptionsSchema.infer

export const AxisTickLabelOptionsSchema = type({
  'LabelOptions?': type(LabelOptionsSchema).and(
    type('unknown').describe('Determines whether or not the axis ticks are visible.'),
  ),
  'RotationAngle?': type(DoubleSchema).and(
    type('unknown').describe('The rotation angle of the axis tick labels.'),
  ),
}).describe('The tick label options of an axis.')

export type AxisTickLabelOptionsSchema = typeof AxisTickLabelOptionsSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const AxisLinearScaleSchema = type({
  'StepCount?': type(IntegerSchema).and(
    type('unknown').describe('The step count setup of a linear axis.'),
  ),
  'StepSize?': type(DoubleSchema).and(
    type('unknown').describe('The step size setup of a linear axis.'),
  ),
}).describe(
  '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type AxisLinearScaleSchema = typeof AxisLinearScaleSchema.infer

export const AxisLogarithmicScaleSchema = type({
  'Base?': type(DoubleSchema).and(
    type('unknown').describe('The base setup of a logarithmic axis scale.'),
  ),
}).describe('The logarithmic axis scale setup.')

export type AxisLogarithmicScaleSchema = typeof AxisLogarithmicScaleSchema.infer

export const AxisScaleSchema = type({
  'Linear?': type(AxisLinearScaleSchema).and(
    type('unknown').describe('The linear axis scale setup.'),
  ),
  'Logarithmic?': type(AxisLogarithmicScaleSchema).and(
    type('unknown').describe('The logarithmic axis scale setup.'),
  ),
}).describe(
  '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type AxisScaleSchema = typeof AxisScaleSchema.infer

export const AxisDisplayMinMaxRangeSchema = type({
  'Minimum?': type(DoubleSchema).and(
    type('unknown').describe('The minimum setup for an axis display range.'),
  ),
  'Maximum?': type(DoubleSchema).and(
    type('unknown').describe('The maximum setup for an axis display range.'),
  ),
}).describe('The minimum and maximum setup for an axis display range.')

export type AxisDisplayMinMaxRangeSchema = typeof AxisDisplayMinMaxRangeSchema.infer

export const AxisDisplayDataDrivenRangeSchema = type({}).describe(
  'The options that are saved for future extension.',
)

export type AxisDisplayDataDrivenRangeSchema = typeof AxisDisplayDataDrivenRangeSchema.infer

export const AxisDisplayRangeSchema = type({
  'MinMax?': type(AxisDisplayMinMaxRangeSchema).and(
    type('unknown').describe('The minimum and maximum setup of an axis display range.'),
  ),
  'DataDriven?': type(AxisDisplayDataDrivenRangeSchema).and(
    type('unknown').describe('The data-driven setup of an axis display range.'),
  ),
}).describe(
  '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type AxisDisplayRangeSchema = typeof AxisDisplayRangeSchema.infer

export const NumericAxisOptionsSchema = type({
  'Scale?': type(AxisScaleSchema).and(
    type('unknown').describe('The scale setup of a numeric axis.'),
  ),
  'Range?': type(AxisDisplayRangeSchema).and(
    type('unknown').describe('The range setup of a numeric axis.'),
  ),
}).describe('The options for an axis with a numeric field.')

export type NumericAxisOptionsSchema = typeof NumericAxisOptionsSchema.infer

export const DateAxisOptionsSchema = type({
  'MissingDateVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not missing dates are displayed.'),
  ),
}).describe('The options that determine how a date axis is displayed.')

export type DateAxisOptionsSchema = typeof DateAxisOptionsSchema.infer

export const AxisDataOptionsSchema = type({
  'NumericAxisOptions?': type(NumericAxisOptionsSchema).and(
    type('unknown').describe('The options for an axis with a numeric field.'),
  ),
  'DateAxisOptions?': type(DateAxisOptionsSchema).and(
    type('unknown').describe('The options for an axis with a date field.'),
  ),
}).describe(
  '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type AxisDataOptionsSchema = typeof AxisDataOptionsSchema.infer

export const PercentNumberSchema = type('number >= 0 & number <= 100')

export type PercentNumberSchema = typeof PercentNumberSchema.infer

export const PercentVisibleRangeSchema = type({
  'From?': type(PercentNumberSchema).and(type('unknown').describe('The lower bound of the range.')),
  'To?': type(PercentNumberSchema).and(type('unknown').describe('The top bound of the range.')),
}).describe('The percent range in the visible range.')

export type PercentVisibleRangeSchema = typeof PercentVisibleRangeSchema.infer

export const VisibleRangeOptionsSchema = type({
  'PercentRange?': type(PercentVisibleRangeSchema).and(
    type('unknown').describe('The percent range in the visible range.'),
  ),
}).describe('The range options for the data zoom scroll bar.')

export type VisibleRangeOptionsSchema = typeof VisibleRangeOptionsSchema.infer

export const ScrollBarOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the data zoom scroll bar.'),
  ),
  'VisibleRange?': type(VisibleRangeOptionsSchema).and(
    type('unknown').describe('The visibility range for the data zoom scroll bar.'),
  ),
}).describe('The visual display options for a data zoom scroll bar.')

export type ScrollBarOptionsSchema = typeof ScrollBarOptionsSchema.infer

export const AxisDisplayOptionsSchema = type({
  'TickLabelOptions?': type(AxisTickLabelOptionsSchema).and(
    type('unknown').describe('The tick label options of an axis.'),
  ),
  'AxisLineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the axis line is visible.'),
  ),
  'GridLineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the grid line is visible.'),
  ),
  'DataOptions?': type(AxisDataOptionsSchema).and(
    type('unknown').describe('The data options for an axis.'),
  ),
  'ScrollbarOptions?': type(ScrollBarOptionsSchema).and(
    type('unknown').describe('The scroll bar options for an axis.'),
  ),
  'AxisOffset?': type(PixelLengthSchema).and(
    type('unknown').describe(
      "The offset value that determines the starting placement of the axis within a visual's bounds.",
    ),
  ),
}).describe('The display options for the axis label.')

export type AxisDisplayOptionsSchema = typeof AxisDisplayOptionsSchema.infer

export const AxisLabelReferenceOptionsSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field that the axis label is targeted to.'),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the axis label is targeted to.'),
  ),
}).describe('The reference that specifies where the axis label is applied to.')

export type AxisLabelReferenceOptionsSchema = typeof AxisLabelReferenceOptionsSchema.infer

export const AxisLabelOptionsSchema = type({
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the axis label.'),
  ),
  'CustomLabel?': type(StringSchema).and(type('unknown').describe('The text for the axis label.')),
  'ApplyTo?': type(AxisLabelReferenceOptionsSchema).and(
    type('unknown').describe('The options that indicate which field the label belongs to.'),
  ),
}).describe(
  'The label options for a chart axis. You must specify the field that the label is targeted to.',
)

export type AxisLabelOptionsSchema = typeof AxisLabelOptionsSchema.infer

export const AxisLabelOptionsListSchema = type(type(AxisLabelOptionsSchema).array()).and(
  type('unknown[] <= 100'),
)

export type AxisLabelOptionsListSchema = typeof AxisLabelOptionsListSchema.infer

export const ChartAxisLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>The visibility of an axis label on a chart. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code>: Shows the axis.</p> </li> <li> <p> <code>HIDDEN</code>: Hides the axis.</p> </li> </ul>',
    ),
  ),
  'SortIconVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "The visibility configuration of the sort icon on a chart's axis label.",
    ),
  ),
  'AxisLabelOptions?': type(AxisLabelOptionsListSchema).and(
    type('unknown').describe('The label options for a chart axis.'),
  ),
}).describe('The label options for an axis on a chart.')

export type ChartAxisLabelOptionsSchema = typeof ChartAxisLabelOptionsSchema.infer

export const LegendPositionSchema = type("'AUTO' | 'RIGHT' | 'BOTTOM' | 'TOP'")

export type LegendPositionSchema = typeof LegendPositionSchema.infer

export const LegendOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the legend is visible.'),
  ),
  'Title?': type(LabelOptionsSchema).and(
    type('unknown').describe('The custom title for the legend.'),
  ),
  'Position?': type(LegendPositionSchema).and(
    type('unknown').describe(
      '<p>The positions for the legend. Choose one of the following options:</p> <ul> <li> <p> <code>AUTO</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> <li> <p> <code>BOTTOM</code> </p> </li> <li> <p> <code>LEFT</code> </p> </li> </ul>',
    ),
  ),
  'Width?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width of the legend. If this value is omitted, a default width is used when rendering.',
    ),
  ),
  'Height?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The height of the legend. If this value is omitted, a default height is used when rendering.',
    ),
  ),
}).describe('The options for the legend setup of a visual.')

export type LegendOptionsSchema = typeof LegendOptionsSchema.infer

export const FieldLabelTypeSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe('Indicates the field that is targeted by the field label.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the field label.'),
  ),
}).describe('The field label type.')

export type FieldLabelTypeSchema = typeof FieldLabelTypeSchema.infer

export const DataPathLabelTypeSchema = type({
  'FieldId?': type(FieldIdSchema).and(
    type('unknown').describe(
      'The field ID of the field that the data label needs to be applied to.',
    ),
  ),
  'FieldValue?': type(FieldValueSchema).and(
    type('unknown').describe('The actual value of the field that is labeled.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the data label.'),
  ),
}).describe('The option that specifies individual data values for labels.')

export type DataPathLabelTypeSchema = typeof DataPathLabelTypeSchema.infer

export const RangeEndsLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the range ends label.'),
  ),
}).describe('The range ends label type of a data path label.')

export type RangeEndsLabelTypeSchema = typeof RangeEndsLabelTypeSchema.infer

export const MinimumLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the minimum label.'),
  ),
}).describe('The minimum label of a data path label.')

export type MinimumLabelTypeSchema = typeof MinimumLabelTypeSchema.infer

export const MaximumLabelTypeSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the maximum label.'),
  ),
}).describe('The maximum label of a data path label.')

export type MaximumLabelTypeSchema = typeof MaximumLabelTypeSchema.infer

export const DataLabelTypeSchema = type({
  'FieldLabelType?': type(FieldLabelTypeSchema).and(
    type('unknown').describe('Determines the label configuration for the entire field.'),
  ),
  'DataPathLabelType?': type(DataPathLabelTypeSchema).and(
    type('unknown').describe('The option that specifies individual data values for labels.'),
  ),
  'RangeEndsLabelType?': type(RangeEndsLabelTypeSchema).and(
    type('unknown').describe('Determines the label configuration for range end value in a visual.'),
  ),
  'MinimumLabelType?': type(MinimumLabelTypeSchema).and(
    type('unknown').describe(
      'Determines the label configuration for the minimum value in a visual.',
    ),
  ),
  'MaximumLabelType?': type(MaximumLabelTypeSchema).and(
    type('unknown').describe(
      'Determines the label configuration for the maximum value in a visual.',
    ),
  ),
}).describe(
  '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type DataLabelTypeSchema = typeof DataLabelTypeSchema.infer

export const DataLabelTypesSchema = type(type(DataLabelTypeSchema).array()).and(
  type('unknown[] <= 100'),
)

export type DataLabelTypesSchema = typeof DataLabelTypesSchema.infer

export const DataLabelPositionSchema = type(
  "'INSIDE' | 'OUTSIDE' | 'LEFT' | 'TOP' | 'BOTTOM' | 'RIGHT'",
)

export type DataLabelPositionSchema = typeof DataLabelPositionSchema.infer

export const DataLabelContentSchema = type("'VALUE' | 'PERCENT' | 'VALUE_AND_PERCENT'")

export type DataLabelContentSchema = typeof DataLabelContentSchema.infer

export const DataLabelOverlapSchema = type("'DISABLE_OVERLAP' | 'ENABLE_OVERLAP'")

export type DataLabelOverlapSchema = typeof DataLabelOverlapSchema.infer

export const DataLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the data labels.'),
  ),
  'CategoryLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the category field labels.'),
  ),
  'MeasureLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the measure field labels.'),
  ),
  'DataLabelTypes?': type(DataLabelTypesSchema).and(
    type('unknown').describe('The option that determines the data label type.'),
  ),
  'Position?': type(DataLabelPositionSchema).and(
    type('unknown').describe('Determines the position of the data labels.'),
  ),
  'LabelContent?': type(DataLabelContentSchema).and(
    type('unknown').describe('Determines the content of the data labels.'),
  ),
  'LabelFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('Determines the font configuration of the data labels.'),
  ),
  'LabelColor?': type(HexColorSchema).and(
    type('unknown').describe('Determines the color of the data labels.'),
  ),
  'Overlap?': type(DataLabelOverlapSchema).and(
    type('unknown').describe(
      'Determines whether overlap is enabled or disabled for the data labels.',
    ),
  ),
}).describe('The options that determine the presentation of the data labels.')

export type DataLabelOptionsSchema = typeof DataLabelOptionsSchema.infer

export const SelectedTooltipTypeSchema = type("'BASIC' | 'DETAILED'")

export type SelectedTooltipTypeSchema = typeof SelectedTooltipTypeSchema.infer

export const TooltipTitleTypeSchema = type("'NONE' | 'PRIMARY_VALUE'")

export type TooltipTitleTypeSchema = typeof TooltipTitleTypeSchema.infer

export const FieldTooltipItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The unique ID of the field that is targeted by the tooltip.'),
  ),
  'Label?': type(StringSchema).and(type('unknown').describe('The label of the tooltip item.')),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the tooltip item.'),
  ),
}).describe('The tooltip item for the fields.')

export type FieldTooltipItemSchema = typeof FieldTooltipItemSchema.infer

export const ColumnTooltipItemSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The target column of the tooltip item.'),
  ),
  'Label?': type(StringSchema).and(type('unknown').describe('The label of the tooltip item.')),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the tooltip item.'),
  ),
  'Aggregation?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the column tooltip item.'),
  ),
}).describe('The tooltip item for the columns that are not part of a field well.')

export type ColumnTooltipItemSchema = typeof ColumnTooltipItemSchema.infer

export const TooltipItemSchema = type({
  'FieldTooltipItem?': type(FieldTooltipItemSchema).and(
    type('unknown').describe('The tooltip item for the fields.'),
  ),
  'ColumnTooltipItem?': type(ColumnTooltipItemSchema).and(
    type('unknown').describe('The tooltip item for the columns that are not part of a field well.'),
  ),
}).describe(
  '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type TooltipItemSchema = typeof TooltipItemSchema.infer

export const TooltipItemListSchema = type(type(TooltipItemSchema).array()).and(
  type('unknown[] <= 100'),
)

export type TooltipItemListSchema = typeof TooltipItemListSchema.infer

export const FieldBasedTooltipSchema = type({
  'AggregationVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of <code>Show aggregations</code>.'),
  ),
  'TooltipTitleType?': type(TooltipTitleTypeSchema).and(
    type('unknown').describe(
      "<p>The type for the &gt;tooltip title. Choose one of the following options:</p> <ul> <li> <p> <code>NONE</code>: Doesn't use the primary value as the title.</p> </li> <li> <p> <code>PRIMARY_VALUE</code>: Uses primary value as the title.</p> </li> </ul>",
    ),
  ),
  'TooltipFields?': type(TooltipItemListSchema).and(
    type('unknown').describe('The fields configuration in the tooltip.'),
  ),
}).describe('The setup for the detailed tooltip.')

export type FieldBasedTooltipSchema = typeof FieldBasedTooltipSchema.infer

export const TooltipOptionsSchema = type({
  'TooltipVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines whether or not the tooltip is visible.'),
  ),
  'SelectedTooltipType?': type(SelectedTooltipTypeSchema).and(
    type('unknown').describe(
      '<p>The selected type for the tooltip. Choose one of the following options:</p> <ul> <li> <p> <code>BASIC</code>: A basic tooltip.</p> </li> <li> <p> <code>DETAILED</code>: A detailed tooltip.</p> </li> </ul>',
    ),
  ),
  'FieldBasedTooltip?': type(FieldBasedTooltipSchema).and(
    type('unknown').describe(
      'The setup for the detailed tooltip. The tooltip setup is always saved. The display type is decided based on the tooltip type.',
    ),
  ),
}).describe('The display options for the visual tooltip.')

export type TooltipOptionsSchema = typeof TooltipOptionsSchema.infer

export const ReferenceLineStaticDataConfigurationSchema = type({
  Value: type(SensitiveDoubleSchema).and(
    type('unknown').describe('The double input of the static data.'),
  ),
}).describe('The static data configuration of the reference line data configuration.')

export type ReferenceLineStaticDataConfigurationSchema =
  typeof ReferenceLineStaticDataConfigurationSchema.infer

export const ReferenceLineDynamicDataConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the dynamic data targets.'),
  ),
  MeasureAggregationFunction: type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function that is used in the dynamic data.'),
  ),
  Calculation: type(NumericalAggregationFunctionSchema).and(
    type('unknown').describe('The calculation that is used in the dynamic data.'),
  ),
}).describe('The dynamic configuration of the reference line data configuration.')

export type ReferenceLineDynamicDataConfigurationSchema =
  typeof ReferenceLineDynamicDataConfigurationSchema.infer

export const AxisBindingSchema = type("'PRIMARY_YAXIS' | 'SECONDARY_YAXIS'")

export type AxisBindingSchema = typeof AxisBindingSchema.infer

export const ReferenceLineDataConfigurationSchema = type({
  'StaticConfiguration?': type(ReferenceLineStaticDataConfigurationSchema).and(
    type('unknown').describe(
      'The static data configuration of the reference line data configuration.',
    ),
  ),
  'DynamicConfiguration?': type(ReferenceLineDynamicDataConfigurationSchema).and(
    type('unknown').describe('The dynamic configuration of the reference line data configuration.'),
  ),
  'AxisBinding?': type(AxisBindingSchema).and(
    type('unknown').describe(
      '<p>The axis binding type of the reference line. Choose one of the following options:</p> <ul> <li> <p>PrimaryY</p> </li> <li> <p>SecondaryY</p> </li> </ul>',
    ),
  ),
}).describe('The data configuration of the reference line.')

export type ReferenceLineDataConfigurationSchema = typeof ReferenceLineDataConfigurationSchema.infer

export const ReferenceLinePatternTypeSchema = type("'SOLID' | 'DASHED' | 'DOTTED'")

export type ReferenceLinePatternTypeSchema = typeof ReferenceLinePatternTypeSchema.infer

export const ReferenceLineStyleConfigurationSchema = type({
  'Pattern?': type(ReferenceLinePatternTypeSchema).and(
    type('unknown').describe(
      '<p>The pattern type of the line style. Choose one of the following options:</p> <ul> <li> <p> <code>SOLID</code> </p> </li> <li> <p> <code>DASHED</code> </p> </li> <li> <p> <code>DOTTED</code> </p> </li> </ul>',
    ),
  ),
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The hex color of the reference line.'),
  ),
}).describe('The style configuration of the reference line.')

export type ReferenceLineStyleConfigurationSchema =
  typeof ReferenceLineStyleConfigurationSchema.infer

export const ReferenceLineValueLabelRelativePositionSchema = type(
  "'BEFORE_CUSTOM_LABEL' | 'AFTER_CUSTOM_LABEL'",
)

export type ReferenceLineValueLabelRelativePositionSchema =
  typeof ReferenceLineValueLabelRelativePositionSchema.infer

export const ReferenceLineValueLabelConfigurationSchema = type({
  'RelativePosition?': type(ReferenceLineValueLabelRelativePositionSchema).and(
    type('unknown').describe(
      '<p>The relative position of the value label. Choose one of the following options:</p> <ul> <li> <p> <code>BEFORE_CUSTOM_LABEL</code> </p> </li> <li> <p> <code>AFTER_CUSTOM_LABEL</code> </p> </li> </ul>',
    ),
  ),
  'FormatConfiguration?': type(NumericFormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of the value label.'),
  ),
}).describe('The value label configuration of the label in a reference line.')

export type ReferenceLineValueLabelConfigurationSchema =
  typeof ReferenceLineValueLabelConfigurationSchema.infer

export const ReferenceLineCustomLabelConfigurationSchema = type({
  CustomLabel: type(NonEmptyStringSchema).and(
    type('unknown').describe('The string text of the custom label.'),
  ),
}).describe('The configuration for a custom label on a <code>ReferenceLine</code>.')

export type ReferenceLineCustomLabelConfigurationSchema =
  typeof ReferenceLineCustomLabelConfigurationSchema.infer

export const ReferenceLineLabelHorizontalPositionSchema = type("'LEFT' | 'CENTER' | 'RIGHT'")

export type ReferenceLineLabelHorizontalPositionSchema =
  typeof ReferenceLineLabelHorizontalPositionSchema.infer

export const ReferenceLineLabelVerticalPositionSchema = type("'ABOVE' | 'BELOW'")

export type ReferenceLineLabelVerticalPositionSchema =
  typeof ReferenceLineLabelVerticalPositionSchema.infer

export const ReferenceLineLabelConfigurationSchema = type({
  'ValueLabelConfiguration?': type(ReferenceLineValueLabelConfigurationSchema).and(
    type('unknown').describe('The value label configuration of the label in a reference line.'),
  ),
  'CustomLabelConfiguration?': type(ReferenceLineCustomLabelConfigurationSchema).and(
    type('unknown').describe('The custom label configuration of the label in a reference line.'),
  ),
  'FontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The font configuration of the label in a reference line.'),
  ),
  'FontColor?': type(HexColorSchema).and(
    type('unknown').describe('The font color configuration of the label in a reference line.'),
  ),
  'HorizontalPosition?': type(ReferenceLineLabelHorizontalPositionSchema).and(
    type('unknown').describe(
      '<p>The horizontal position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>LEFT</code> </p> </li> <li> <p> <code>CENTER</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> </ul>',
    ),
  ),
  'VerticalPosition?': type(ReferenceLineLabelVerticalPositionSchema).and(
    type('unknown').describe(
      '<p>The vertical position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ABOVE</code> </p> </li> <li> <p> <code>BELOW</code> </p> </li> </ul>',
    ),
  ),
}).describe('The label configuration of a reference line.')

export type ReferenceLineLabelConfigurationSchema =
  typeof ReferenceLineLabelConfigurationSchema.infer

export const ReferenceLineSchema = type({
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul>',
    ),
  ),
  DataConfiguration: type(ReferenceLineDataConfigurationSchema).and(
    type('unknown').describe('The data configuration of the reference line.'),
  ),
  'StyleConfiguration?': type(ReferenceLineStyleConfigurationSchema).and(
    type('unknown').describe('The style configuration of the reference line.'),
  ),
  'LabelConfiguration?': type(ReferenceLineLabelConfigurationSchema).and(
    type('unknown').describe('The label configuration of the reference line.'),
  ),
}).describe('The reference line visual display options.')

export type ReferenceLineSchema = typeof ReferenceLineSchema.infer

export const ReferenceLineListSchema = type(type(ReferenceLineSchema).array()).and(
  type('unknown[] <= 20'),
)

export type ReferenceLineListSchema = typeof ReferenceLineListSchema.infer

export const ContributorDimensionListSchema = type(type(ColumnIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type ContributorDimensionListSchema = typeof ContributorDimensionListSchema.infer

export const ContributionAnalysisDefaultSchema = type({
  MeasureFieldId: type(FieldIdSchema).and(
    type('unknown').describe('The measure field that is used in the contribution analysis.'),
  ),
  ContributorDimensions: type(ContributorDimensionListSchema).and(
    type('unknown').describe(
      'The dimensions columns that are used in the contribution analysis, usually a list of <code>ColumnIdentifiers</code>.',
    ),
  ),
}).describe('The contribution analysis visual display for a line, pie, or bar chart.')

export type ContributionAnalysisDefaultSchema = typeof ContributionAnalysisDefaultSchema.infer

export const ContributionAnalysisDefaultListSchema = type(
  type(ContributionAnalysisDefaultSchema).array(),
).and(type('1 <= unknown[] <= 200'))

export type ContributionAnalysisDefaultListSchema =
  typeof ContributionAnalysisDefaultListSchema.infer

export const BarChartConfigurationSchema = type({
  'FieldWells?': type(BarChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(BarChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>BarChartVisual</code>.'),
  ),
  'Orientation?': type(BarChartOrientationSchema).and(
    type('unknown').describe(
      '<p>The orientation of the bars in a bar chart visual. There are two valid values in this structure:</p> <ul> <li> <p> <code>HORIZONTAL</code>: Used for charts that have horizontal bars. Visuals that use this value are horizontal bar charts, horizontal stacked bar charts, and horizontal stacked 100% bar charts.</p> </li> <li> <p> <code>VERTICAL</code>: Used for charts that have vertical bars. Visuals that use this value are vertical bar charts, vertical stacked bar charts, and vertical stacked 100% bar charts.</p> </li> </ul>',
    ),
  ),
  'BarsArrangement?': type(BarsArrangementSchema).and(
    type('unknown').describe(
      'Determines the arrangement of the bars. The orientation and arrangement of bars determine the type of bar that is used in the visual.',
    ),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) for bar chart category.',
    ),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a bar chart.',
    ),
  ),
  'ValueAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) for a bar chart value.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a bar chart value.',
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) for a color that is used in a bar chart.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe(
      'The contribution analysis (anomaly configuration) setup of the visual.',
    ),
  ),
}).describe('The configuration of a <code>BarChartVisual</code>.')

export type BarChartConfigurationSchema = typeof BarChartConfigurationSchema.infer

export const ExplicitHierarchyColumnListSchema = type(type(ColumnIdentifierSchema).array()).and(
  type('2 <= unknown[] <= 10'),
)

export type ExplicitHierarchyColumnListSchema = typeof ExplicitHierarchyColumnListSchema.infer

export const NumericEqualityDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The value of the double input numeric drill down filter.'),
  ),
}).describe('The category drill down filter.')

export type NumericEqualityDrillDownFilterSchema = typeof NumericEqualityDrillDownFilterSchema.infer

export const CategoryValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
)

export type CategoryValueSchema = typeof CategoryValueSchema.infer

export const CategoryValueListSchema = type(type(CategoryValueSchema).array()).and(
  type('unknown[] <= 100000'),
)

export type CategoryValueListSchema = typeof CategoryValueListSchema.infer

export const CategoryDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  CategoryValues: type(CategoryValueListSchema).and(
    type('unknown').describe(
      'A list of the string inputs that are the values of the category drill down filter.',
    ),
  ),
}).describe('The numeric equality type drill down filter.')

export type CategoryDrillDownFilterSchema = typeof CategoryDrillDownFilterSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const TimeRangeDrillDownFilterSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  RangeMinimum: type(TimestampSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  RangeMaximum: type(TimestampSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  TimeGranularity: type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
}).describe('The time range drill down filter.')

export type TimeRangeDrillDownFilterSchema = typeof TimeRangeDrillDownFilterSchema.infer

export const DrillDownFilterSchema = type({
  'NumericEqualityFilter?': type(NumericEqualityDrillDownFilterSchema).and(
    type('unknown').describe(
      'The numeric equality type drill down filter. This filter is used for number type columns.',
    ),
  ),
  'CategoryFilter?': type(CategoryDrillDownFilterSchema).and(
    type('unknown').describe(
      'The category type drill down filter. This filter is used for string type columns.',
    ),
  ),
  'TimeRangeFilter?': type(TimeRangeDrillDownFilterSchema).and(
    type('unknown').describe(
      'The time range drill down filter. This filter is used for date time columns.',
    ),
  ),
}).describe(
  '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type DrillDownFilterSchema = typeof DrillDownFilterSchema.infer

export const DrillDownFilterListSchema = type(type(DrillDownFilterSchema).array()).and(
  type('unknown[] <= 10'),
)

export type DrillDownFilterListSchema = typeof DrillDownFilterListSchema.infer

export const ExplicitHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the explicit hierarchy.'),
  ),
  Columns: type(ExplicitHierarchyColumnListSchema).and(
    type('unknown').describe('The list of columns that define the explicit hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the explicit hierarchy.',
    ),
  ),
}).describe(
  "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
)

export type ExplicitHierarchySchema = typeof ExplicitHierarchySchema.infer

export const DateTimeHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the <code>DateTime</code> hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the <code>DateTime</code> hierarchy.',
    ),
  ),
}).describe('The option that determines the hierarchy of any <code>DateTime</code> fields.')

export type DateTimeHierarchySchema = typeof DateTimeHierarchySchema.infer

export const PredefinedHierarchyColumnListSchema = type(type(ColumnIdentifierSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type PredefinedHierarchyColumnListSchema = typeof PredefinedHierarchyColumnListSchema.infer

export const PredefinedHierarchySchema = type({
  HierarchyId: type(HierarchyIdSchema).and(
    type('unknown').describe('The hierarchy ID of the predefined hierarchy.'),
  ),
  Columns: type(PredefinedHierarchyColumnListSchema).and(
    type('unknown').describe('The list of columns that define the predefined hierarchy.'),
  ),
  'DrillDownFilters?': type(DrillDownFilterListSchema).and(
    type('unknown').describe(
      'The option that determines the drill down filters for the predefined hierarchy.',
    ),
  ),
}).describe(
  'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
)

export type PredefinedHierarchySchema = typeof PredefinedHierarchySchema.infer

export const ColumnHierarchySchema = type({
  'ExplicitHierarchy?': type(ExplicitHierarchySchema).and(
    type('unknown').describe(
      "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
    ),
  ),
  'DateTimeHierarchy?': type(DateTimeHierarchySchema).and(
    type('unknown').describe(
      'The option that determines the hierarchy of any <code>DateTime</code> fields.',
    ),
  ),
  'PredefinedHierarchy?': type(PredefinedHierarchySchema).and(
    type('unknown').describe(
      'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
    ),
  ),
}).describe('The option that determines the hierarchy of the fields for a visual element.')

export type ColumnHierarchySchema = typeof ColumnHierarchySchema.infer

export const ColumnHierarchyListSchema = type(type(ColumnHierarchySchema).array()).and(
  type('unknown[] <= 2'),
)

export type ColumnHierarchyListSchema = typeof ColumnHierarchyListSchema.infer

export const BarChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(BarChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type BarChartVisualSchema = typeof BarChartVisualSchema.infer

export const KPIFieldWellsSchema = type({
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a KPI visual.'),
  ),
  'TargetValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The target value field wells of a KPI visual.'),
  ),
  'TrendGroups?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The trend group field wells of a KPI visual.'),
  ),
}).describe('The field well configuration of a KPI visual.')

export type KPIFieldWellsSchema = typeof KPIFieldWellsSchema.infer

export const KPISortConfigurationSchema = type({
  'TrendGroupSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the trend group fields.'),
  ),
}).describe('The sort configuration of a KPI visual.')

export type KPISortConfigurationSchema = typeof KPISortConfigurationSchema.infer

export const ProgressBarOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the progress bar.'),
  ),
}).describe('The options that determine the presentation of the progress bar of a KPI visual.')

export type ProgressBarOptionsSchema = typeof ProgressBarOptionsSchema.infer

export const TrendArrowOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the trend arrows.'),
  ),
}).describe('The options that determine the presentation of trend arrows in a KPI visual.')

export type TrendArrowOptionsSchema = typeof TrendArrowOptionsSchema.infer

export const SecondaryValueOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the secondary value.'),
  ),
}).describe('The options that determine the presentation of the secondary value of a KPI visual.')

export type SecondaryValueOptionsSchema = typeof SecondaryValueOptionsSchema.infer

export const ComparisonMethodSchema = type("'DIFFERENCE' | 'PERCENT_DIFFERENCE' | 'PERCENT'")

export type ComparisonMethodSchema = typeof ComparisonMethodSchema.infer

export const ComparisonFormatConfigurationSchema = type({
  'NumberDisplayFormatConfiguration?': type(NumberDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The number display format.'),
  ),
  'PercentageDisplayFormatConfiguration?': type(PercentageDisplayFormatConfigurationSchema).and(
    type('unknown').describe('The percentage display format.'),
  ),
}).describe(
  '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ComparisonFormatConfigurationSchema = typeof ComparisonFormatConfigurationSchema.infer

export const ComparisonConfigurationSchema = type({
  'ComparisonMethod?': type(ComparisonMethodSchema).and(
    type('unknown').describe(
      '<p>The method of the comparison. Choose from the following options:</p> <ul> <li> <p> <code>DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT_DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT</code> </p> </li> </ul>',
    ),
  ),
  'ComparisonFormat?': type(ComparisonFormatConfigurationSchema).and(
    type('unknown').describe('The format of the comparison.'),
  ),
}).describe('The comparison display configuration of a KPI or gauge chart.')

export type ComparisonConfigurationSchema = typeof ComparisonConfigurationSchema.infer

export const PrimaryValueDisplayTypeSchema = type("'HIDDEN' | 'COMPARISON' | 'ACTUAL'")

export type PrimaryValueDisplayTypeSchema = typeof PrimaryValueDisplayTypeSchema.infer

export const KPIOptionsSchema = type({
  'ProgressBar?': type(ProgressBarOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the progress bar of a KPI visual.',
    ),
  ),
  'TrendArrows?': type(TrendArrowOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of trend arrows in a KPI visual.',
    ),
  ),
  'SecondaryValue?': type(SecondaryValueOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the secondary value of a KPI visual.',
    ),
  ),
  'Comparison?': type(ComparisonConfigurationSchema).and(
    type('unknown').describe('The comparison configuration of a KPI visual.'),
  ),
  'PrimaryValueDisplayType?': type(PrimaryValueDisplayTypeSchema).and(
    type('unknown').describe('The options that determine the primary value display type.'),
  ),
  'PrimaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the primary value font configuration.'),
  ),
  'SecondaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the secondary value font configuration.'),
  ),
}).describe('The options that determine the presentation of a KPI visual.')

export type KPIOptionsSchema = typeof KPIOptionsSchema.infer

export const KPIConfigurationSchema = type({
  'FieldWells?': type(KPIFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a KPI visual.'),
  ),
  'SortConfiguration?': type(KPISortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a KPI visual.'),
  ),
  'KPIOptions?': type(KPIOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of a KPI visual.'),
  ),
}).describe('The configuration of a KPI visual.')

export type KPIConfigurationSchema = typeof KPIConfigurationSchema.infer

export const KPIPrimaryValueConditionalFormattingSchema = type({
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe("The conditional formatting of the primary value's text color."),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe("The conditional formatting of the primary value's icon."),
  ),
}).describe('The conditional formatting for the primary value of a KPI visual.')

export type KPIPrimaryValueConditionalFormattingSchema =
  typeof KPIPrimaryValueConditionalFormattingSchema.infer

export const KPIProgressBarConditionalFormattingSchema = type({
  'ForegroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe("The conditional formatting of the progress bar's foreground color."),
  ),
}).describe('The conditional formatting for the progress bar of a KPI visual.')

export type KPIProgressBarConditionalFormattingSchema =
  typeof KPIProgressBarConditionalFormattingSchema.infer

export const KPIConditionalFormattingOptionSchema = type({
  'PrimaryValue?': type(KPIPrimaryValueConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for the primary value of a KPI visual.'),
  ),
  'ProgressBar?': type(KPIProgressBarConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting for the progress bar of a KPI visual.'),
  ),
}).describe('The conditional formatting options of a KPI visual.')

export type KPIConditionalFormattingOptionSchema = typeof KPIConditionalFormattingOptionSchema.infer

export const KPIConditionalFormattingOptionListSchema = type(
  type(KPIConditionalFormattingOptionSchema).array(),
).and(type('unknown[] <= 100'))

export type KPIConditionalFormattingOptionListSchema =
  typeof KPIConditionalFormattingOptionListSchema.infer

export const KPIConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(KPIConditionalFormattingOptionListSchema).and(
    type('unknown').describe('The conditional formatting options of a KPI visual.'),
  ),
}).describe('The conditional formatting of a KPI visual.')

export type KPIConditionalFormattingSchema = typeof KPIConditionalFormattingSchema.infer

export const KPIVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(KPIConfigurationSchema).and(
    type('unknown').describe('The configuration of a KPI visual.'),
  ),
  'ConditionalFormatting?': type(KPIConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a KPI visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type KPIVisualSchema = typeof KPIVisualSchema.infer

export const PieChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category (group/color) field wells of a pie chart.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a pie chart. Values are aggregated based on categories.',
    ),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a pie chart.'),
  ),
}).describe('The field well configuration of a pie chart.')

export type PieChartAggregatedFieldWellsSchema = typeof PieChartAggregatedFieldWellsSchema.infer

export const PieChartFieldWellsSchema = type({
  'PieChartAggregatedFieldWells?': type(PieChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a pie chart.'),
  ),
}).describe(
  '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type PieChartFieldWellsSchema = typeof PieChartFieldWellsSchema.infer

export const PieChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of categories that are displayed in a pie chart.',
    ),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
}).describe('The sort configuration of a pie chart.')

export type PieChartSortConfigurationSchema = typeof PieChartSortConfigurationSchema.infer

export const ArcThicknessSchema = type("'SMALL' | 'MEDIUM' | 'LARGE' | 'WHOLE'")

export type ArcThicknessSchema = typeof ArcThicknessSchema.infer

export const ArcOptionsSchema = type({
  'ArcThickness?': type(ArcThicknessSchema).and(
    type('unknown').describe('The arc thickness of a <code>GaugeChartVisual</code>.'),
  ),
}).describe('The options that determine the arc thickness of a <code>GaugeChartVisual</code>.')

export type ArcOptionsSchema = typeof ArcOptionsSchema.infer

export const DonutCenterOptionsSchema = type({
  'LabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      "Determines the visibility of the label in a donut chart. In the Amazon QuickSight console, this option is called <code>'Show total'</code>.",
    ),
  ),
}).describe(
  "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
)

export type DonutCenterOptionsSchema = typeof DonutCenterOptionsSchema.infer

export const DonutOptionsSchema = type({
  'ArcOptions?': type(ArcOptionsSchema).and(
    type('unknown').describe(
      '<p>The option for define the arc of the chart shape. Valid values are as follows:</p> <ul> <li> <p> <code>WHOLE</code> - A pie chart</p> </li> <li> <p> <code>SMALL</code>- A small-sized donut chart</p> </li> <li> <p> <code>MEDIUM</code>- A medium-sized donut chart</p> </li> <li> <p> <code>LARGE</code>- A large-sized donut chart</p> </li> </ul>',
    ),
  ),
  'DonutCenterOptions?': type(DonutCenterOptionsSchema).and(
    type('unknown').describe(
      "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
    ),
  ),
}).describe('The options for configuring a donut chart or pie chart.')

export type DonutOptionsSchema = typeof DonutOptionsSchema.infer

export const PieChartConfigurationSchema = type({
  'FieldWells?': type(PieChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(PieChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a pie chart.'),
  ),
  'DonutOptions?': type(DonutOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the shape of the chart. This option determines whether the chart is a pie chart or a donut chart.',
    ),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the group/color that is displayed in a pie chart.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The label options for the value that is displayed in a pie chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe(
      'The contribution analysis (anomaly configuration) setup of the visual.',
    ),
  ),
}).describe('The configuration of a pie chart.')

export type PieChartConfigurationSchema = typeof PieChartConfigurationSchema.infer

export const PieChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(PieChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a pie chart.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type PieChartVisualSchema = typeof PieChartVisualSchema.infer

export const GaugeChartFieldWellsSchema = type({
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a <code>GaugeChartVisual</code>.'),
  ),
  'TargetValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The target value field wells of a <code>GaugeChartVisual</code>.'),
  ),
}).describe('The field well configuration of a <code>GaugeChartVisual</code>.')

export type GaugeChartFieldWellsSchema = typeof GaugeChartFieldWellsSchema.infer

export const ArcAxisDisplayRangeSchema = type({
  'Min?': type(DoubleSchema).and(
    type('unknown').describe('The minimum value of the arc axis range.'),
  ),
  'Max?': type(DoubleSchema).and(
    type('unknown').describe('The maximum value of the arc axis range.'),
  ),
}).describe('The arc axis range of a <code>GaugeChartVisual</code>.')

export type ArcAxisDisplayRangeSchema = typeof ArcAxisDisplayRangeSchema.infer

export const ArcAxisConfigurationSchema = type({
  'Range?': type(ArcAxisDisplayRangeSchema).and(
    type('unknown').describe('The arc axis range of a <code>GaugeChartVisual</code>.'),
  ),
  'ReserveRange?': type(IntegerSchema).and(
    type('unknown').describe('The reserved range of the arc axis.'),
  ),
}).describe('The arc axis configuration of a <code>GaugeChartVisual</code>.')

export type ArcAxisConfigurationSchema = typeof ArcAxisConfigurationSchema.infer

export const ArcThicknessOptionsSchema = type("'SMALL' | 'MEDIUM' | 'LARGE'")

export type ArcThicknessOptionsSchema = typeof ArcThicknessOptionsSchema.infer

export const ArcConfigurationSchema = type({
  'ArcAngle?': type(DoubleSchema).and(
    type('unknown').describe(
      'The option that determines the arc angle of a <code>GaugeChartVisual</code>.',
    ),
  ),
  'ArcThickness?': type(ArcThicknessOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
    ),
  ),
}).describe('The arc configuration of a <code>GaugeChartVisual</code>.')

export type ArcConfigurationSchema = typeof ArcConfigurationSchema.infer

export const GaugeChartOptionsSchema = type({
  'PrimaryValueDisplayType?': type(PrimaryValueDisplayTypeSchema).and(
    type('unknown').describe('The options that determine the primary value display type.'),
  ),
  'Comparison?': type(ComparisonConfigurationSchema).and(
    type('unknown').describe('The comparison configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'ArcAxis?': type(ArcAxisConfigurationSchema).and(
    type('unknown').describe('The arc axis configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'Arc?': type(ArcConfigurationSchema).and(
    type('unknown').describe('The arc configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'PrimaryValueFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe('The options that determine the primary value font configuration.'),
  ),
}).describe('The options that determine the presentation of the <code>GaugeChartVisual</code>.')

export type GaugeChartOptionsSchema = typeof GaugeChartOptionsSchema.infer

export const GaugeChartConfigurationSchema = type({
  'FieldWells?': type(GaugeChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'GaugeChartOptions?': type(GaugeChartOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
    ),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'TooltipOptions?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe(
      'The visual palette configuration of a <code>GaugeChartVisual</code>.',
    ),
  ),
}).describe('The configuration of a <code>GaugeChartVisual</code>.')

export type GaugeChartConfigurationSchema = typeof GaugeChartConfigurationSchema.infer

export const GaugeChartPrimaryValueConditionalFormattingSchema = type({
  'TextColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting of the primary value text color.'),
  ),
  'Icon?': type(ConditionalFormattingIconSchema).and(
    type('unknown').describe('The conditional formatting of the primary value icon.'),
  ),
}).describe('The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.')

export type GaugeChartPrimaryValueConditionalFormattingSchema =
  typeof GaugeChartPrimaryValueConditionalFormattingSchema.infer

export const GaugeChartArcConditionalFormattingSchema = type({
  'ForegroundColor?': type(ConditionalFormattingColorSchema).and(
    type('unknown').describe('The conditional formatting of the arc foreground color.'),
  ),
}).describe(
  'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
)

export type GaugeChartArcConditionalFormattingSchema =
  typeof GaugeChartArcConditionalFormattingSchema.infer

export const GaugeChartConditionalFormattingOptionSchema = type({
  'PrimaryValue?': type(GaugeChartPrimaryValueConditionalFormattingSchema).and(
    type('unknown').describe(
      'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
    ),
  ),
  'Arc?': type(GaugeChartArcConditionalFormattingSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
    ),
  ),
}).describe('Conditional formatting options of a <code>GaugeChartVisual</code>.')

export type GaugeChartConditionalFormattingOptionSchema =
  typeof GaugeChartConditionalFormattingOptionSchema.infer

export const GaugeChartConditionalFormattingOptionListSchema = type(
  type(GaugeChartConditionalFormattingOptionSchema).array(),
).and(type('unknown[] <= 100'))

export type GaugeChartConditionalFormattingOptionListSchema =
  typeof GaugeChartConditionalFormattingOptionListSchema.infer

export const GaugeChartConditionalFormattingSchema = type({
  'ConditionalFormattingOptions?': type(GaugeChartConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options of a <code>GaugeChartVisual</code>.'),
  ),
}).describe('The conditional formatting of a <code>GaugeChartVisual</code>.')

export type GaugeChartConditionalFormattingSchema =
  typeof GaugeChartConditionalFormattingSchema.infer

export const GaugeChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(GaugeChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>GaugeChartVisual</code>.'),
  ),
  'ConditionalFormatting?': type(GaugeChartConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a <code>GaugeChartVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type GaugeChartVisualSchema = typeof GaugeChartVisualSchema.infer

export const LineChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The category field wells of a line chart. Values are grouped by category fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a line chart. Values are aggregated based on categories.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The color field wells of a line chart. Values are grouped by category fields.',
    ),
  ),
  'SmallMultiples?': type(SmallMultiplesDimensionFieldListSchema).and(
    type('unknown').describe('The small multiples field well of a line chart.'),
  ),
}).describe('The field well configuration of a line chart.')

export type LineChartAggregatedFieldWellsSchema = typeof LineChartAggregatedFieldWellsSchema.infer

export const LineChartFieldWellsSchema = type({
  'LineChartAggregatedFieldWells?': type(LineChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a line chart.'),
  ),
}).describe('The field well configuration of a line chart.')

export type LineChartFieldWellsSchema = typeof LineChartFieldWellsSchema.infer

export const LineChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of categories that are displayed in a line chart.',
    ),
  ),
  'ColorItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of lines that are displayed in a line chart.',
    ),
  ),
  'SmallMultiplesSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the small multiples field.'),
  ),
  'SmallMultiplesLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of small multiples panels that are displayed.',
    ),
  ),
}).describe('The sort configuration of a line chart.')

export type LineChartSortConfigurationSchema = typeof LineChartSortConfigurationSchema.infer

export const PeriodsForwardSchema = type('number.integer >= 1 & number.integer <= 1000')

export type PeriodsForwardSchema = typeof PeriodsForwardSchema.infer

export const PeriodsBackwardSchema = type('number.integer >= 0 & number.integer <= 1000')

export type PeriodsBackwardSchema = typeof PeriodsBackwardSchema.infer

export const PredictionIntervalSchema = type('number.integer >= 50 & number.integer <= 95')

export type PredictionIntervalSchema = typeof PredictionIntervalSchema.infer

export const SeasonalitySchema = type('number.integer >= 1 & number.integer <= 180')

export type SeasonalitySchema = typeof SeasonalitySchema.infer

export const TimeBasedForecastPropertiesSchema = type({
  'PeriodsForward?': type(PeriodsForwardSchema).and(
    type('unknown').describe('The periods forward setup of a forecast computation.'),
  ),
  'PeriodsBackward?': type(PeriodsBackwardSchema).and(
    type('unknown').describe('The periods backward setup of a forecast computation.'),
  ),
  'UpperBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The upper boundary setup of a forecast computation.'),
  ),
  'LowerBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The lower boundary setup of a forecast computation.'),
  ),
  'PredictionInterval?': type(PredictionIntervalSchema).and(
    type('unknown').describe('The prediction interval setup of a forecast computation.'),
  ),
  'Seasonality?': type(SeasonalitySchema).and(
    type('unknown').describe(
      '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>NULL</code>: The input is set to <code>NULL</code>.</p> </li> <li> <p> <code>NON_NULL</code>: The input is set to a custom value.</p> </li> </ul>',
    ),
  ),
}).describe('The forecast properties setup of a forecast in the line chart.')

export type TimeBasedForecastPropertiesSchema = typeof TimeBasedForecastPropertiesSchema.infer

export const WhatIfPointScenarioSchema = type({
  Date: type(TimestampSchema).and(
    type('unknown').describe('The date that you need the forecast results for.'),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The target value that you want to meet for the provided date.'),
  ),
}).describe('Provides the forecast to meet the target for a particular date.')

export type WhatIfPointScenarioSchema = typeof WhatIfPointScenarioSchema.infer

export const WhatIfRangeScenarioSchema = type({
  StartDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The start date in the date range that you need the forecast results for.',
    ),
  ),
  EndDate: type(TimestampSchema).and(
    type('unknown').describe(
      'The end date in the date range that you need the forecast results for.',
    ),
  ),
  Value: type(DoubleSchema).and(
    type('unknown').describe('The target value that you want to meet for the provided date range.'),
  ),
}).describe('Provides the forecast to meet the target for a particular date range.')

export type WhatIfRangeScenarioSchema = typeof WhatIfRangeScenarioSchema.infer

export const ForecastScenarioSchema = type({
  'WhatIfPointScenario?': type(WhatIfPointScenarioSchema).and(
    type('unknown').describe('The what-if analysis forecast setup with the target date.'),
  ),
  'WhatIfRangeScenario?': type(WhatIfRangeScenarioSchema).and(
    type('unknown').describe('The what-if analysis forecast setup with the date range.'),
  ),
}).describe('The forecast scenario of a forecast in the line chart.')

export type ForecastScenarioSchema = typeof ForecastScenarioSchema.infer

export const ForecastConfigurationSchema = type({
  'ForecastProperties?': type(TimeBasedForecastPropertiesSchema).and(
    type('unknown').describe('The forecast properties setup of a forecast in the line chart.'),
  ),
  'Scenario?': type(ForecastScenarioSchema).and(
    type('unknown').describe('The forecast scenario of a forecast in the line chart.'),
  ),
}).describe("The forecast configuration that is used in a line chart's display properties.")

export type ForecastConfigurationSchema = typeof ForecastConfigurationSchema.infer

export const ForecastConfigurationListSchema = type(type(ForecastConfigurationSchema).array()).and(
  type('unknown[] <= 10'),
)

export type ForecastConfigurationListSchema = typeof ForecastConfigurationListSchema.infer

export const LineChartTypeSchema = type("'LINE' | 'AREA' | 'STACKED_AREA'")

export type LineChartTypeSchema = typeof LineChartTypeSchema.infer

export const MissingDataTreatmentOptionSchema = type(
  "'INTERPOLATE' | 'SHOW_AS_ZERO' | 'SHOW_AS_BLANK'",
)

export type MissingDataTreatmentOptionSchema = typeof MissingDataTreatmentOptionSchema.infer

export const MissingDataConfigurationSchema = type({
  'TreatmentOption?': type(MissingDataTreatmentOptionSchema).and(
    type('unknown').describe(
      '<p>The treatment option that determines how missing data should be rendered. Choose from the following options:</p> <ul> <li> <p> <code>INTERPOLATE</code>: Interpolate missing values between the prior and the next known value.</p> </li> <li> <p> <code>SHOW_AS_ZERO</code>: Show missing values as the value <code>0</code>.</p> </li> <li> <p> <code>SHOW_AS_BLANK</code>: Display a blank space when rendering missing data.</p> </li> </ul>',
    ),
  ),
}).describe(
  'The configuration options that determine how missing data is treated during the rendering of a line chart.',
)

export type MissingDataConfigurationSchema = typeof MissingDataConfigurationSchema.infer

export const MissingDataConfigurationListSchema = type(
  type(MissingDataConfigurationSchema).array(),
).and(type('unknown[] <= 100'))

export type MissingDataConfigurationListSchema = typeof MissingDataConfigurationListSchema.infer

export const LineSeriesAxisDisplayOptionsSchema = type({
  'AxisOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the line series axis.',
    ),
  ),
  'MissingDataConfigurations?': type(MissingDataConfigurationListSchema).and(
    type('unknown').describe(
      'The configuration options that determine how missing data is treated during the rendering of a line chart.',
    ),
  ),
}).describe('The series axis configuration of a line chart.')

export type LineSeriesAxisDisplayOptionsSchema = typeof LineSeriesAxisDisplayOptionsSchema.infer

export const LineInterpolationSchema = type("'LINEAR' | 'SMOOTH' | 'STEPPED'")

export type LineInterpolationSchema = typeof LineInterpolationSchema.infer

export const LineChartLineStyleSchema = type("'SOLID' | 'DOTTED' | 'DASHED'")

export type LineChartLineStyleSchema = typeof LineChartLineStyleSchema.infer

export const LineChartLineStyleSettingsSchema = type({
  'LineVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Configuration option that determines whether to show the line for the series.',
    ),
  ),
  'LineInterpolation?': type(LineInterpolationSchema).and(
    type('unknown').describe(
      '<p>Interpolation style for line series.</p> <ul> <li> <p> <code>LINEAR</code>: Show as default, linear style.</p> </li> <li> <p> <code>SMOOTH</code>: Show as a smooth curve.</p> </li> <li> <p> <code>STEPPED</code>: Show steps in line.</p> </li> </ul>',
    ),
  ),
  'LineStyle?': type(LineChartLineStyleSchema).and(
    type('unknown').describe(
      '<p>Line style for line series.</p> <ul> <li> <p> <code>SOLID</code>: Show as a solid line.</p> </li> <li> <p> <code>DOTTED</code>: Show as a dotted line.</p> </li> <li> <p> <code>DASHED</code>: Show as a dashed line.</p> </li> </ul>',
    ),
  ),
  'LineWidth?': type(PixelLengthSchema).and(
    type('unknown').describe('Width that determines the line thickness.'),
  ),
}).describe('Line styles options for a line series in <code>LineChartVisual</code>.')

export type LineChartLineStyleSettingsSchema = typeof LineChartLineStyleSettingsSchema.infer

export const LineChartMarkerShapeSchema = type(
  "'CIRCLE' | 'TRIANGLE' | 'SQUARE' | 'DIAMOND' | 'ROUNDED_SQUARE'",
)

export type LineChartMarkerShapeSchema = typeof LineChartMarkerShapeSchema.infer

export const LineChartMarkerStyleSettingsSchema = type({
  'MarkerVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Configuration option that determines whether to show the markers in the series.',
    ),
  ),
  'MarkerShape?': type(LineChartMarkerShapeSchema).and(
    type('unknown').describe(
      '<p>Shape option for markers in the series.</p> <ul> <li> <p> <code>CIRCLE</code>: Show marker as a circle.</p> </li> <li> <p> <code>TRIANGLE</code>: Show marker as a triangle.</p> </li> <li> <p> <code>SQUARE</code>: Show marker as a square.</p> </li> <li> <p> <code>DIAMOND</code>: Show marker as a diamond.</p> </li> <li> <p> <code>ROUNDED_SQUARE</code>: Show marker as a rounded square.</p> </li> </ul>',
    ),
  ),
  'MarkerSize?': type(PixelLengthSchema).and(
    type('unknown').describe('Size of marker in the series.'),
  ),
  'MarkerColor?': type(HexColorSchema).and(
    type('unknown').describe('Color of marker in the series.'),
  ),
}).describe('Marker styles options for a line series in <code>LineChartVisual</code>.')

export type LineChartMarkerStyleSettingsSchema = typeof LineChartMarkerStyleSettingsSchema.infer

export const LineChartDefaultSeriesSettingsSchema = type({
  'AxisBinding?': type(AxisBindingSchema).and(
    type('unknown').describe('The axis to which you are binding all line series to.'),
  ),
  'LineStyleSettings?': type(LineChartLineStyleSettingsSchema).and(
    type('unknown').describe('Line styles options for all line series in the visual.'),
  ),
  'MarkerStyleSettings?': type(LineChartMarkerStyleSettingsSchema).and(
    type('unknown').describe('Marker styles options for all line series in the visual.'),
  ),
}).describe(
  'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
)

export type LineChartDefaultSeriesSettingsSchema = typeof LineChartDefaultSeriesSettingsSchema.infer

export const LineChartSeriesSettingsSchema = type({
  'LineStyleSettings?': type(LineChartLineStyleSettingsSchema).and(
    type('unknown').describe(
      'Line styles options for a line series in <code>LineChartVisual</code>.',
    ),
  ),
  'MarkerStyleSettings?': type(LineChartMarkerStyleSettingsSchema).and(
    type('unknown').describe(
      'Marker styles options for a line series in <code>LineChartVisual</code>.',
    ),
  ),
}).describe('The options that determine the presentation of a line series in the visual')

export type LineChartSeriesSettingsSchema = typeof LineChartSeriesSettingsSchema.infer

export const FieldSeriesItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe(
      'The field ID of the field for which you are setting the axis binding.',
    ),
  ),
  AxisBinding: type(AxisBindingSchema).and(
    type('unknown').describe('The axis that you are binding the field to.'),
  ),
  'Settings?': type(LineChartSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of line series associated to the field.',
    ),
  ),
}).describe('The field series item configuration of a line chart.')

export type FieldSeriesItemSchema = typeof FieldSeriesItemSchema.infer

export const DataFieldSeriesItemSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the field that you are setting the axis binding to.'),
  ),
  'FieldValue?': type(SensitiveStringSchema).and(
    type('unknown').describe(
      'The field value of the field that you are setting the axis binding to.',
    ),
  ),
  AxisBinding: type(AxisBindingSchema).and(
    type('unknown').describe('The axis that you are binding the field to.'),
  ),
  'Settings?': type(LineChartSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of line series associated to the field.',
    ),
  ),
}).describe('The data field series item configuration of a line chart.')

export type DataFieldSeriesItemSchema = typeof DataFieldSeriesItemSchema.infer

export const SeriesItemSchema = type({
  'FieldSeriesItem?': type(FieldSeriesItemSchema).and(
    type('unknown').describe('The field series item configuration of a line chart.'),
  ),
  'DataFieldSeriesItem?': type(DataFieldSeriesItemSchema).and(
    type('unknown').describe('The data field series item configuration of a line chart.'),
  ),
}).describe(
  '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type SeriesItemSchema = typeof SeriesItemSchema.infer

export const SeriesItemListSchema = type(type(SeriesItemSchema).array()).and(
  type('unknown[] <= 10'),
)

export type SeriesItemListSchema = typeof SeriesItemListSchema.infer

export const LineChartConfigurationSchema = type({
  'FieldWells?': type(LineChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a line chart.'),
  ),
  'SortConfiguration?': type(LineChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a line chart.'),
  ),
  'ForecastConfigurations?': type(ForecastConfigurationListSchema).and(
    type('unknown').describe('The forecast configuration of a line chart.'),
  ),
  'Type?': type(LineChartTypeSchema).and(
    type('unknown').describe('Determines the type of the line chart.'),
  ),
  'SmallMultiplesOptions?': type(SmallMultiplesOptionsSchema).and(
    type('unknown').describe('The small multiples setup for the visual.'),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis label.'),
  ),
  'PrimaryYAxisDisplayOptions?': type(LineSeriesAxisDisplayOptionsSchema).and(
    type('unknown').describe('The series axis configuration of a line chart.'),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis label.'),
  ),
  'SecondaryYAxisDisplayOptions?': type(LineSeriesAxisDisplayOptionsSchema).and(
    type('unknown').describe('The series axis configuration of a line chart.'),
  ),
  'SecondaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the secondary y-axis label.',
    ),
  ),
  'DefaultSeriesSettings?': type(LineChartDefaultSeriesSettingsSchema).and(
    type('unknown').describe(
      'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
    ),
  ),
  'Series?': type(SeriesItemListSchema).and(
    type('unknown').describe('The series item configuration of a line chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend configuration of a line chart.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a line chart.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference lines configuration of a line chart.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a line chart.'),
  ),
  'ContributionAnalysisDefaults?': type(ContributionAnalysisDefaultListSchema).and(
    type('unknown').describe("The default configuration of a line chart's contribution analysis."),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a line chart.'),
  ),
}).describe('The configuration of a line chart.')

export type LineChartConfigurationSchema = typeof LineChartConfigurationSchema.infer

export const LineChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(LineChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a line chart.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type LineChartVisualSchema = typeof LineChartVisualSchema.infer

export const HeatMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type HeatMapDimensionFieldListSchema = typeof HeatMapDimensionFieldListSchema.infer

export const HeatMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type HeatMapMeasureFieldListSchema = typeof HeatMapMeasureFieldListSchema.infer

export const HeatMapAggregatedFieldWellsSchema = type({
  'Rows?': type(HeatMapDimensionFieldListSchema).and(
    type('unknown').describe('The rows field well of a heat map.'),
  ),
  'Columns?': type(HeatMapDimensionFieldListSchema).and(
    type('unknown').describe('The columns field well of a heat map.'),
  ),
  'Values?': type(HeatMapMeasureFieldListSchema).and(
    type('unknown').describe('The values field well of a heat map.'),
  ),
}).describe('The aggregated field wells of a heat map.')

export type HeatMapAggregatedFieldWellsSchema = typeof HeatMapAggregatedFieldWellsSchema.infer

export const HeatMapFieldWellsSchema = type({
  'HeatMapAggregatedFieldWells?': type(HeatMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a heat map.'),
  ),
}).describe(
  '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type HeatMapFieldWellsSchema = typeof HeatMapFieldWellsSchema.infer

export const HeatMapSortConfigurationSchema = type({
  'HeatMapRowSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The field sort configuration of the rows fields.'),
  ),
  'HeatMapColumnSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe(
      "The column sort configuration for heat map for columns that aren't a part of a field well.",
    ),
  ),
  'HeatMapRowItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of rows that are displayed in a heat map.'),
  ),
  'HeatMapColumnItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of columns that are displayed in a heat map.',
    ),
  ),
}).describe('The sort configuration of a heat map.')

export type HeatMapSortConfigurationSchema = typeof HeatMapSortConfigurationSchema.infer

export const DataColorSchema = type({
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The color that is applied to the data value.'),
  ),
  'DataValue?': type(DoubleSchema).and(
    type('unknown').describe('The data value that the color is applied to.'),
  ),
}).describe('Determines the color that is applied to a particular data value.')

export type DataColorSchema = typeof DataColorSchema.infer

export const ColorScaleColorListSchema = type(type(DataColorSchema).array()).and(
  type('2 <= unknown[] <= 3'),
)

export type ColorScaleColorListSchema = typeof ColorScaleColorListSchema.infer

export const ColorFillTypeSchema = type("'DISCRETE' | 'GRADIENT'")

export type ColorFillTypeSchema = typeof ColorFillTypeSchema.infer

export const ColorScaleSchema = type({
  Colors: type(ColorScaleColorListSchema).and(
    type('unknown').describe('Determines the list of colors that are applied to the visual.'),
  ),
  ColorFillType: type(ColorFillTypeSchema).and(
    type('unknown').describe('Determines the color fill type.'),
  ),
  'NullValueColor?': type(DataColorSchema).and(
    type('unknown').describe('Determines the color that is applied to null values.'),
  ),
}).describe('Determines the color scale that is applied to the visual.')

export type ColorScaleSchema = typeof ColorScaleSchema.infer

export const HeatMapConfigurationSchema = type({
  'FieldWells?': type(HeatMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(HeatMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a heat map.'),
  ),
  'RowLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the row that is displayed in a <code>heat map</code>.',
    ),
  ),
  'ColumnLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The label options of the column that is displayed in a heat map.'),
  ),
  'ColorScale?': type(ColorScaleSchema).and(
    type('unknown').describe(
      'The color options (gradient color, point of divergence) in a heat map.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
}).describe('The configuration of a heat map.')

export type HeatMapConfigurationSchema = typeof HeatMapConfigurationSchema.infer

export const HeatMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(HeatMapConfigurationSchema).and(
    type('unknown').describe('The configuration of a heat map.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type HeatMapVisualSchema = typeof HeatMapVisualSchema.infer

export const TreeMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type TreeMapDimensionFieldListSchema = typeof TreeMapDimensionFieldListSchema.infer

export const TreeMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type TreeMapMeasureFieldListSchema = typeof TreeMapMeasureFieldListSchema.infer

export const TreeMapAggregatedFieldWellsSchema = type({
  'Groups?': type(TreeMapDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a tree map. Values are grouped based on group by fields.',
    ),
  ),
  'Sizes?': type(TreeMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field well of a tree map. Values are aggregated based on group by fields.',
    ),
  ),
  'Colors?': type(TreeMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The color field well of a tree map. Values are grouped by aggregations based on group by fields.',
    ),
  ),
}).describe('Aggregated field wells of a tree map.')

export type TreeMapAggregatedFieldWellsSchema = typeof TreeMapAggregatedFieldWellsSchema.infer

export const TreeMapFieldWellsSchema = type({
  'TreeMapAggregatedFieldWells?': type(TreeMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a tree map.'),
  ),
}).describe(
  '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type TreeMapFieldWellsSchema = typeof TreeMapFieldWellsSchema.infer

export const TreeMapSortConfigurationSchema = type({
  'TreeMapSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of group by fields.'),
  ),
  'TreeMapGroupItemsLimitConfiguration?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of groups that are displayed.'),
  ),
}).describe('The sort configuration of a tree map.')

export type TreeMapSortConfigurationSchema = typeof TreeMapSortConfigurationSchema.infer

export const TreeMapConfigurationSchema = type({
  'FieldWells?': type(TreeMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(TreeMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a tree map.'),
  ),
  'GroupLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) of the groups that are displayed in a tree map.',
    ),
  ),
  'SizeLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) of the sizes that are displayed in a tree map.',
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility) for the colors displayed in a tree map.',
    ),
  ),
  'ColorScale?': type(ColorScaleSchema).and(
    type('unknown').describe(
      'The color options (gradient color, point of divergence) of a tree map.',
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
}).describe('The configuration of a tree map.')

export type TreeMapConfigurationSchema = typeof TreeMapConfigurationSchema.infer

export const TreeMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(TreeMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type TreeMapVisualSchema = typeof TreeMapVisualSchema.infer

export const GeospatialMapAggregatedFieldWellsSchema = type({
  'Geospatial?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      'The geospatial field wells of a geospatial map. Values are grouped by geospatial fields.',
    ),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field wells of a geospatial map. Values are aggregated based on geospatial fields.',
    ),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The color field wells of a geospatial map.'),
  ),
}).describe('The aggregated field wells for a geospatial map.')

export type GeospatialMapAggregatedFieldWellsSchema =
  typeof GeospatialMapAggregatedFieldWellsSchema.infer

export const GeospatialMapFieldWellsSchema = type({
  'GeospatialMapAggregatedFieldWells?': type(GeospatialMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well for a geospatial map.'),
  ),
}).describe(
  '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type GeospatialMapFieldWellsSchema = typeof GeospatialMapFieldWellsSchema.infer

export const LatitudeSchema = type('number >= -90 & number <= 90')

export type LatitudeSchema = typeof LatitudeSchema.infer

export const LongitudeSchema = type('number >= -1800 & number <= 1800')

export type LongitudeSchema = typeof LongitudeSchema.infer

export const GeospatialCoordinateBoundsSchema = type({
  North: type(LatitudeSchema).and(
    type('unknown').describe(
      'The latitude of the north bound of the geospatial coordinate bounds.',
    ),
  ),
  South: type(LatitudeSchema).and(
    type('unknown').describe(
      'The latitude of the south bound of the geospatial coordinate bounds.',
    ),
  ),
  West: type(LongitudeSchema).and(
    type('unknown').describe(
      'The longitude of the west bound of the geospatial coordinate bounds.',
    ),
  ),
  East: type(LongitudeSchema).and(
    type('unknown').describe(
      'The longitude of the east bound of the geospatial coordinate bounds.',
    ),
  ),
}).describe('The bound options (north, south, west, east) of the geospatial window options.')

export type GeospatialCoordinateBoundsSchema = typeof GeospatialCoordinateBoundsSchema.infer

export const MapZoomModeSchema = type("'AUTO' | 'MANUAL'")

export type MapZoomModeSchema = typeof MapZoomModeSchema.infer

export const GeospatialWindowOptionsSchema = type({
  'Bounds?': type(GeospatialCoordinateBoundsSchema).and(
    type('unknown').describe(
      'The bounds options (north, south, west, east) of the geospatial window options.',
    ),
  ),
  'MapZoomMode?': type(MapZoomModeSchema).and(
    type('unknown').describe('The map zoom modes (manual, auto) of the geospatial window options.'),
  ),
}).describe('The window options of the geospatial map visual.')

export type GeospatialWindowOptionsSchema = typeof GeospatialWindowOptionsSchema.infer

export const BaseMapStyleTypeSchema = type("'LIGHT_GRAY' | 'DARK_GRAY' | 'STREET' | 'IMAGERY'")

export type BaseMapStyleTypeSchema = typeof BaseMapStyleTypeSchema.infer

export const GeospatialMapStyleOptionsSchema = type({
  'BaseMapStyle?': type(BaseMapStyleTypeSchema).and(
    type('unknown').describe('The base map style of the geospatial map.'),
  ),
}).describe('The map style options of the geospatial map.')

export type GeospatialMapStyleOptionsSchema = typeof GeospatialMapStyleOptionsSchema.infer

export const GeospatialSelectedPointStyleSchema = type("'POINT' | 'CLUSTER'")

export type GeospatialSelectedPointStyleSchema = typeof GeospatialSelectedPointStyleSchema.infer

export const SimpleClusterMarkerSchema = type({
  'Color?': type(HexColorSchema).and(
    type('unknown').describe('The color of the simple cluster marker.'),
  ),
}).describe('The simple cluster marker of the cluster marker.')

export type SimpleClusterMarkerSchema = typeof SimpleClusterMarkerSchema.infer

export const ClusterMarkerSchema = type({
  'SimpleClusterMarker?': type(SimpleClusterMarkerSchema).and(
    type('unknown').describe('The simple cluster marker of the cluster marker.'),
  ),
}).describe('The cluster marker that is a part of the cluster marker configuration.')

export type ClusterMarkerSchema = typeof ClusterMarkerSchema.infer

export const ClusterMarkerConfigurationSchema = type({
  'ClusterMarker?': type(ClusterMarkerSchema).and(
    type('unknown').describe(
      'The cluster marker that is a part of the cluster marker configuration',
    ),
  ),
}).describe('The cluster marker configuration of the geospatial map selected point style.')

export type ClusterMarkerConfigurationSchema = typeof ClusterMarkerConfigurationSchema.infer

export const GeospatialPointStyleOptionsSchema = type({
  'SelectedPointStyle?': type(GeospatialSelectedPointStyleSchema).and(
    type('unknown').describe('The selected point styles (point, cluster) of the geospatial map.'),
  ),
  'ClusterMarkerConfiguration?': type(ClusterMarkerConfigurationSchema).and(
    type('unknown').describe('The cluster marker configuration of the geospatial point style.'),
  ),
}).describe('The point style of the geospatial map.')

export type GeospatialPointStyleOptionsSchema = typeof GeospatialPointStyleOptionsSchema.infer

export const GeospatialMapConfigurationSchema = type({
  'FieldWells?': type(GeospatialMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'WindowOptions?': type(GeospatialWindowOptionsSchema).and(
    type('unknown').describe('The window options of the geospatial map.'),
  ),
  'MapStyleOptions?': type(GeospatialMapStyleOptionsSchema).and(
    type('unknown').describe('The map style options of the geospatial map.'),
  ),
  'PointStyleOptions?': type(GeospatialPointStyleOptionsSchema).and(
    type('unknown').describe('The point style options of the geospatial map.'),
  ),
  'VisualPalette?': VisualPaletteSchema,
}).describe('The configuration of a <code>GeospatialMapVisual</code>.')

export type GeospatialMapConfigurationSchema = typeof GeospatialMapConfigurationSchema.infer

export const GeospatialMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(GeospatialMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type GeospatialMapVisualSchema = typeof GeospatialMapVisualSchema.infer

export const FilledMapDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type FilledMapDimensionFieldListSchema = typeof FilledMapDimensionFieldListSchema.infer

export const FilledMapMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type FilledMapMeasureFieldListSchema = typeof FilledMapMeasureFieldListSchema.infer

export const FilledMapAggregatedFieldWellsSchema = type({
  'Geospatial?': type(FilledMapDimensionFieldListSchema).and(
    type('unknown').describe(
      'The aggregated location field well of the filled map. Values are grouped by location fields.',
    ),
  ),
  'Values?': type(FilledMapMeasureFieldListSchema).and(
    type('unknown').describe(
      'The aggregated color field well of a filled map. Values are aggregated based on location fields.',
    ),
  ),
}).describe('The aggregated field well of the filled map.')

export type FilledMapAggregatedFieldWellsSchema = typeof FilledMapAggregatedFieldWellsSchema.infer

export const FilledMapFieldWellsSchema = type({
  'FilledMapAggregatedFieldWells?': type(FilledMapAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field well of the filled map.'),
  ),
}).describe(
  '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilledMapFieldWellsSchema = typeof FilledMapFieldWellsSchema.infer

export const FilledMapSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the location fields.'),
  ),
}).describe('The sort configuration of a <code>FilledMapVisual</code>.')

export type FilledMapSortConfigurationSchema = typeof FilledMapSortConfigurationSchema.infer

export const FilledMapConfigurationSchema = type({
  'FieldWells?': type(FilledMapFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(FilledMapSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>FilledMapVisual</code>.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'WindowOptions?': type(GeospatialWindowOptionsSchema).and(
    type('unknown').describe('The window options of the filled map visual.'),
  ),
  'MapStyleOptions?': type(GeospatialMapStyleOptionsSchema).and(
    type('unknown').describe('The map style options of the filled map visual.'),
  ),
}).describe('The configuration for a <code>FilledMapVisual</code>.')

export type FilledMapConfigurationSchema = typeof FilledMapConfigurationSchema.infer

export const ShapeConditionalFormatSchema = type({
  BackgroundColor: type(ConditionalFormattingColorSchema).and(
    type('unknown').describe(
      'The conditional formatting for the shape background color of a filled map visual.',
    ),
  ),
}).describe('The shape conditional formatting of a filled map visual.')

export type ShapeConditionalFormatSchema = typeof ShapeConditionalFormatSchema.infer

export const FilledMapShapeConditionalFormattingSchema = type({
  FieldId: type(FieldIdSchema).and(
    type('unknown').describe('The field ID of the filled map shape.'),
  ),
  'Format?': type(ShapeConditionalFormatSchema).and(
    type('unknown').describe(
      "The conditional formatting that determines the background color of a filled map's shape.",
    ),
  ),
}).describe('The conditional formatting that determines the shape of the filled map.')

export type FilledMapShapeConditionalFormattingSchema =
  typeof FilledMapShapeConditionalFormattingSchema.infer

export const FilledMapConditionalFormattingOptionSchema = type({
  Shape: type(FilledMapShapeConditionalFormattingSchema).and(
    type('unknown').describe(
      'The conditional formatting that determines the shape of the filled map.',
    ),
  ),
}).describe('Conditional formatting options of a <code>FilledMapVisual</code>.')

export type FilledMapConditionalFormattingOptionSchema =
  typeof FilledMapConditionalFormattingOptionSchema.infer

export const FilledMapConditionalFormattingOptionListSchema = type(
  type(FilledMapConditionalFormattingOptionSchema).array(),
).and(type('unknown[] <= 200'))

export type FilledMapConditionalFormattingOptionListSchema =
  typeof FilledMapConditionalFormattingOptionListSchema.infer

export const FilledMapConditionalFormattingSchema = type({
  ConditionalFormattingOptions: type(FilledMapConditionalFormattingOptionListSchema).and(
    type('unknown').describe('Conditional formatting options of a <code>FilledMapVisual</code>.'),
  ),
}).describe('The conditional formatting of a <code>FilledMapVisual</code>.')

export type FilledMapConditionalFormattingSchema = typeof FilledMapConditionalFormattingSchema.infer

export const FilledMapVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(FilledMapConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'ConditionalFormatting?': type(FilledMapConditionalFormattingSchema).and(
    type('unknown').describe('The conditional formatting of a <code>FilledMapVisual</code>.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type FilledMapVisualSchema = typeof FilledMapVisualSchema.infer

export const FunnelChartDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type FunnelChartDimensionFieldListSchema = typeof FunnelChartDimensionFieldListSchema.infer

export const FunnelChartMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type FunnelChartMeasureFieldListSchema = typeof FunnelChartMeasureFieldListSchema.infer

export const FunnelChartAggregatedFieldWellsSchema = type({
  'Category?': type(FunnelChartDimensionFieldListSchema).and(
    type('unknown').describe(
      'The category field wells of a funnel chart. Values are grouped by category fields.',
    ),
  ),
  'Values?': type(FunnelChartMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a funnel chart. Values are aggregated based on categories.',
    ),
  ),
}).describe('The field well configuration of a <code>FunnelChartVisual</code>.')

export type FunnelChartAggregatedFieldWellsSchema =
  typeof FunnelChartAggregatedFieldWellsSchema.infer

export const FunnelChartFieldWellsSchema = type({
  'FunnelChartAggregatedFieldWells?': type(FunnelChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>FunnelChartVisual</code>.'),
  ),
}).describe(
  '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FunnelChartFieldWellsSchema = typeof FunnelChartFieldWellsSchema.infer

export const FunnelChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of categories displayed.'),
  ),
}).describe('The sort configuration of a <code>FunnelChartVisual</code>.')

export type FunnelChartSortConfigurationSchema = typeof FunnelChartSortConfigurationSchema.infer

export const FunnelChartMeasureDataLabelStyleSchema = type(
  "'VALUE_ONLY' | 'PERCENTAGE_BY_FIRST_STAGE' | 'PERCENTAGE_BY_PREVIOUS_STAGE' | 'VALUE_AND_PERCENTAGE_BY_FIRST_STAGE' | 'VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE'",
)

export type FunnelChartMeasureDataLabelStyleSchema =
  typeof FunnelChartMeasureDataLabelStyleSchema.infer

export const FunnelChartDataLabelOptionsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility option that determines if data labels are displayed.'),
  ),
  'CategoryLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the category labels within the data labels.'),
  ),
  'MeasureLabelVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of the measure labels within the data labels.'),
  ),
  'Position?': type(DataLabelPositionSchema).and(
    type('unknown').describe(
      'Determines the positioning of the data label relative to a section of the funnel.',
    ),
  ),
  'LabelFontConfiguration?': type(FontConfigurationSchema).and(
    type('unknown').describe(
      '<p>The font configuration for the data labels.</p> <p>Only the <code>FontSize</code> attribute of the font configuration is used for data labels.</p>',
    ),
  ),
  'LabelColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the data label text.'),
  ),
  'MeasureDataLabelStyle?': type(FunnelChartMeasureDataLabelStyleSchema).and(
    type('unknown').describe('Determines the style of the metric labels.'),
  ),
}).describe('The options that determine the presentation of the data labels.')

export type FunnelChartDataLabelOptionsSchema = typeof FunnelChartDataLabelOptionsSchema.infer

export const FunnelChartConfigurationSchema = type({
  'FieldWells?': type(FunnelChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'SortConfiguration?': type(FunnelChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options of the categories that are displayed in a <code>FunnelChartVisual</code>.',
    ),
  ),
  'ValueLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options for the values that are displayed in a <code>FunnelChartVisual</code>.',
    ),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'DataLabelOptions?': type(FunnelChartDataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the data labels.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe(
      'The visual palette configuration of a <code>FunnelChartVisual</code>.',
    ),
  ),
}).describe('The configuration of a <code>FunnelChartVisual</code>.')

export type FunnelChartConfigurationSchema = typeof FunnelChartConfigurationSchema.infer

export const FunnelChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(FunnelChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>FunnelChartVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type FunnelChartVisualSchema = typeof FunnelChartVisualSchema.infer

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = type({
  'XAxis?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is aggregated by category.</p>',
    ),
  ),
  'YAxis?': type(MeasureFieldListSchema).and(
    type('unknown').describe(
      '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is aggregated by category.</p>',
    ),
  ),
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category field well of a scatter plot.'),
  ),
  'Size?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The size field well of a scatter plot.'),
  ),
}).describe('The aggregated field well of a scatter plot.')

export type ScatterPlotCategoricallyAggregatedFieldWellsSchema =
  typeof ScatterPlotCategoricallyAggregatedFieldWellsSchema.infer

export const ScatterPlotUnaggregatedFieldWellsSchema = type({
  'XAxis?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is a dimension field and cannot be aggregated.</p>',
    ),
  ),
  'YAxis?': type(DimensionFieldListSchema).and(
    type('unknown').describe(
      '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is a dimension field and cannot be aggregated.</p>',
    ),
  ),
  'Size?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The size field well of a scatter plot.'),
  ),
}).describe('The unaggregated field wells of a scatter plot.')

export type ScatterPlotUnaggregatedFieldWellsSchema =
  typeof ScatterPlotUnaggregatedFieldWellsSchema.infer

export const ScatterPlotFieldWellsSchema = type({
  'ScatterPlotCategoricallyAggregatedFieldWells?': type(
    ScatterPlotCategoricallyAggregatedFieldWellsSchema,
  ).and(
    type('unknown').describe(
      'The aggregated field wells of a scatter plot. Scatter plots that have a field in the category (group/color) field will have aggregated field wells. The x and y-axes of these scatter plots are aggregated by category.',
    ),
  ),
  'ScatterPlotUnaggregatedFieldWells?': type(ScatterPlotUnaggregatedFieldWellsSchema).and(
    type('unknown').describe(
      'The unaggregated field wells of a scatter plot. Scatter plots without a category field well have unaggregated field wells. The x and y-axes of these scatter plots are unaggregated.',
    ),
  ),
}).describe(
  '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ScatterPlotFieldWellsSchema = typeof ScatterPlotFieldWellsSchema.infer

export const ScatterPlotConfigurationSchema = type({
  'FieldWells?': type(ScatterPlotFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's x-axis.",
    ),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of the scatter plot's x-axis.",
    ),
  ),
  'YAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's y-axis.",
    ),
  ),
  'YAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of the scatter plot's y-axis.",
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The options that determine if visual data labels are displayed.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
}).describe('The configuration of a scatter plot.')

export type ScatterPlotConfigurationSchema = typeof ScatterPlotConfigurationSchema.infer

export const ScatterPlotVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(ScatterPlotConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type ScatterPlotVisualSchema = typeof ScatterPlotVisualSchema.infer

export const ComboChartAggregatedFieldWellsSchema = type({
  'Category?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The aggregated category field wells of a combo chart.'),
  ),
  'BarValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The aggregated <code>BarValues</code> field well of a combo chart.'),
  ),
  'Colors?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The aggregated colors field well of a combo chart.'),
  ),
  'LineValues?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The aggregated <code>LineValues</code> field well of a combo chart.'),
  ),
}).describe('The aggregated field wells of a combo chart.')

export type ComboChartAggregatedFieldWellsSchema = typeof ComboChartAggregatedFieldWellsSchema.infer

export const ComboChartFieldWellsSchema = type({
  'ComboChartAggregatedFieldWells?': type(ComboChartAggregatedFieldWellsSchema).and(
    type('unknown').describe(
      'The aggregated field wells of a combo chart. Combo charts only have aggregated field wells. Columns in a combo chart are aggregated by category.',
    ),
  ),
}).describe(
  '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ComboChartFieldWellsSchema = typeof ComboChartFieldWellsSchema.infer

export const ComboChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category field well in a combo chart.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The item limit configuration for the category field well of a combo chart.',
    ),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the color field well in a combo chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The item limit configuration of the color field well in a combo chart.',
    ),
  ),
}).describe('The sort configuration of a <code>ComboChartVisual</code>.')

export type ComboChartSortConfigurationSchema = typeof ComboChartSortConfigurationSchema.infer

export const ComboChartConfigurationSchema = type({
  'FieldWells?': type(ComboChartFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(ComboChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>ComboChartVisual</code>.'),
  ),
  'BarsArrangement?': type(BarsArrangementSchema).and(
    type('unknown').describe(
      '<p>Determines the bar arrangement in a combo chart. The following are valid values in this structure:</p> <ul> <li> <p> <code>CLUSTERED</code>: For clustered bar combo charts.</p> </li> <li> <p> <code>STACKED</code>: For stacked bar combo charts.</p> </li> <li> <p> <code>STACKED_PERCENT</code>: Do not use. If you use this value, the operation returns a validation error.</p> </li> </ul>',
    ),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The category axis of a combo chart.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility, and sort icon visibility) of a combo chart category (group/color) field well.',
    ),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, and axis step) of a combo chart's primary y-axis (bar) field well.",
    ),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's primary y-axis (bar) field well.",
    ),
  ),
  'SecondaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      "The label display options (grid line, range, scale, axis step) of a combo chart's secondary y-axis (line) field well.",
    ),
  ),
  'SecondaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's secondary y-axis(line) field well.",
    ),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      "The label options (label text, label visibility, and sort icon visibility) of a combo chart's color field well.",
    ),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'BarDataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a bar in a combo chart.</p>',
    ),
  ),
  'LineDataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe(
      '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a line in a combo chart.</p>',
    ),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
}).describe('The configuration of a <code>ComboChartVisual</code>.')

export type ComboChartConfigurationSchema = typeof ComboChartConfigurationSchema.infer

export const ComboChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(ComboChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type ComboChartVisualSchema = typeof ComboChartVisualSchema.infer

export const BoxPlotDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type BoxPlotDimensionFieldListSchema = typeof BoxPlotDimensionFieldListSchema.infer

export const BoxPlotMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 5'),
)

export type BoxPlotMeasureFieldListSchema = typeof BoxPlotMeasureFieldListSchema.infer

export const BoxPlotAggregatedFieldWellsSchema = type({
  'GroupBy?': type(BoxPlotDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a box plot chart. Values are grouped based on group by fields.',
    ),
  ),
  'Values?': type(BoxPlotMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field well of a box plot chart. Values are aggregated based on group by fields.',
    ),
  ),
}).describe('The aggregated field well for a box plot.')

export type BoxPlotAggregatedFieldWellsSchema = typeof BoxPlotAggregatedFieldWellsSchema.infer

export const BoxPlotFieldWellsSchema = type({
  'BoxPlotAggregatedFieldWells?': type(BoxPlotAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a box plot.'),
  ),
}).describe(
  '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type BoxPlotFieldWellsSchema = typeof BoxPlotFieldWellsSchema.infer

export const BoxPlotSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of a group by fields.'),
  ),
  'PaginationConfiguration?': type(PaginationConfigurationSchema).and(
    type('unknown').describe('The pagination configuration of a table visual or box plot.'),
  ),
}).describe('The sort configuration of a <code>BoxPlotVisual</code>.')

export type BoxPlotSortConfigurationSchema = typeof BoxPlotSortConfigurationSchema.infer

export const BoxPlotFillStyleSchema = type("'SOLID' | 'TRANSPARENT'")

export type BoxPlotFillStyleSchema = typeof BoxPlotFillStyleSchema.infer

export const BoxPlotStyleOptionsSchema = type({
  'FillStyle?': type(BoxPlotFillStyleSchema).and(
    type('unknown').describe('The fill styles (solid, transparent) of the box plot.'),
  ),
}).describe('The style options of the box plot.')

export type BoxPlotStyleOptionsSchema = typeof BoxPlotStyleOptionsSchema.infer

export const BoxPlotOptionsSchema = type({
  'StyleOptions?': type(BoxPlotStyleOptionsSchema).and(
    type('unknown').describe('The style options of the box plot.'),
  ),
  'OutlierVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of the outlier in a box plot.'),
  ),
  'AllDataPointsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe('Determines the visibility of all data points of the box plot.'),
  ),
}).describe('The options of a box plot visual.')

export type BoxPlotOptionsSchema = typeof BoxPlotOptionsSchema.infer

export const BoxPlotChartConfigurationSchema = type({
  'FieldWells?': type(BoxPlotFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(BoxPlotSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>BoxPlotVisual</code>.'),
  ),
  'BoxPlotOptions?': type(BoxPlotOptionsSchema).and(
    type('unknown').describe('The box plot chart options for a box plot visual'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) of a box plot category.',
    ),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort Icon visibility) of a box plot category.',
    ),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe(
      'The label display options (grid line, range, scale, axis step) of a box plot category.',
    ),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility and sort icon visibility) of a box plot value.',
    ),
  ),
  'Legend?': LegendOptionsSchema,
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip display setup of the visual.'),
  ),
  'ReferenceLines?': type(ReferenceLineListSchema).and(
    type('unknown').describe('The reference line setup of the visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
}).describe('The configuration of a <code>BoxPlotVisual</code>.')

export type BoxPlotChartConfigurationSchema = typeof BoxPlotChartConfigurationSchema.infer

export const BoxPlotVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(BoxPlotChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type BoxPlotVisualSchema = typeof BoxPlotVisualSchema.infer

export const WaterfallChartAggregatedFieldWellsSchema = type({
  'Categories?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The category field wells of a waterfall visual.'),
  ),
  'Values?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The value field wells of a waterfall visual.'),
  ),
  'Breakdowns?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The breakdown field wells of a waterfall visual.'),
  ),
}).describe('The field well configuration of a waterfall visual.')

export type WaterfallChartAggregatedFieldWellsSchema =
  typeof WaterfallChartAggregatedFieldWellsSchema.infer

export const WaterfallChartFieldWellsSchema = type({
  'WaterfallChartAggregatedFieldWells?': type(WaterfallChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a waterfall visual.'),
  ),
}).describe('The field well configuration of a waterfall visual.')

export type WaterfallChartFieldWellsSchema = typeof WaterfallChartFieldWellsSchema.infer

export const WaterfallChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the category fields.'),
  ),
  'BreakdownItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The limit on the number of bar groups that are displayed.'),
  ),
}).describe('The sort configuration of a waterfall visual.')

export type WaterfallChartSortConfigurationSchema =
  typeof WaterfallChartSortConfigurationSchema.infer

export const WaterfallChartOptionsSchema = type({
  'TotalBarLabel?': type(StringSchema).and(
    type('unknown').describe('This option determines the total bar label of a waterfall visual.'),
  ),
}).describe('The options that determine the presentation of a waterfall visual.')

export type WaterfallChartOptionsSchema = typeof WaterfallChartOptionsSchema.infer

export const WaterfallChartConfigurationSchema = type({
  'FieldWells?': type(WaterfallChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a waterfall visual.'),
  ),
  'SortConfiguration?': type(WaterfallChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a waterfall visual.'),
  ),
  'WaterfallChartOptions?': type(WaterfallChartOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of a waterfall visual.'),
  ),
  'CategoryAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the presentation of the category axis label.',
    ),
  ),
  'CategoryAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the category axis.'),
  ),
  'PrimaryYAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis label.'),
  ),
  'PrimaryYAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend configuration of a waterfall visual.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a waterfall visual.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a waterfall visual.'),
  ),
}).describe('The configuration for a waterfall visual.')

export type WaterfallChartConfigurationSchema = typeof WaterfallChartConfigurationSchema.infer

export const WaterfallVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(WaterfallChartConfigurationSchema).and(
    type('unknown').describe('The configuration for a waterfall visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type WaterfallVisualSchema = typeof WaterfallVisualSchema.infer

export const HistogramMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type HistogramMeasureFieldListSchema = typeof HistogramMeasureFieldListSchema.infer

export const HistogramAggregatedFieldWellsSchema = type({
  'Values?': type(HistogramMeasureFieldListSchema).and(
    type('unknown').describe(
      'The value field wells of a histogram. Values are aggregated by <code>COUNT</code> or <code>DISTINCT_COUNT</code>.',
    ),
  ),
}).describe('The field well configuration of a histogram.')

export type HistogramAggregatedFieldWellsSchema = typeof HistogramAggregatedFieldWellsSchema.infer

export const HistogramFieldWellsSchema = type({
  'HistogramAggregatedFieldWells?': type(HistogramAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a histogram.'),
  ),
}).describe('The field well configuration of a histogram.')

export type HistogramFieldWellsSchema = typeof HistogramFieldWellsSchema.infer

export const HistogramBinTypeSchema = type("'BIN_COUNT' | 'BIN_WIDTH'")

export type HistogramBinTypeSchema = typeof HistogramBinTypeSchema.infer

export const BinCountValueSchema = type('number.integer >= 0')

export type BinCountValueSchema = typeof BinCountValueSchema.infer

export const BinCountOptionsSchema = type({
  'Value?': type(BinCountValueSchema).and(
    type('unknown').describe('The options that determine the bin count value.'),
  ),
}).describe('The options that determine the bin count of a histogram.')

export type BinCountOptionsSchema = typeof BinCountOptionsSchema.infer

export const BinWidthValueSchema = type('number >= 0')

export type BinWidthValueSchema = typeof BinWidthValueSchema.infer

export const BinCountLimitSchema = type('number.integer >= 0 & number.integer <= 1000')

export type BinCountLimitSchema = typeof BinCountLimitSchema.infer

export const BinWidthOptionsSchema = type({
  'Value?': type(BinWidthValueSchema).and(
    type('unknown').describe('The options that determine the bin width value.'),
  ),
  'BinCountLimit?': type(BinCountLimitSchema).and(
    type('unknown').describe('The options that determine the bin count limit.'),
  ),
}).describe('The options that determine the bin width of a histogram.')

export type BinWidthOptionsSchema = typeof BinWidthOptionsSchema.infer

export const HistogramBinOptionsSchema = type({
  'SelectedBinType?': type(HistogramBinTypeSchema).and(
    type('unknown').describe('The options that determine the selected bin type.'),
  ),
  'BinCount?': type(BinCountOptionsSchema).and(
    type('unknown').describe('The options that determine the bin count of a histogram.'),
  ),
  'BinWidth?': type(BinWidthOptionsSchema).and(
    type('unknown').describe('The options that determine the bin width of a histogram.'),
  ),
  'StartValue?': type(DoubleSchema).and(
    type('unknown').describe('The options that determine the bin start value.'),
  ),
}).describe('The options that determine the presentation of histogram bins.')

export type HistogramBinOptionsSchema = typeof HistogramBinOptionsSchema.infer

export const HistogramConfigurationSchema = type({
  'FieldWells?': type(HistogramFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a histogram.'),
  ),
  'XAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis.'),
  ),
  'XAxisLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the x-axis label.'),
  ),
  'YAxisDisplayOptions?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of the y-axis.'),
  ),
  'BinOptions?': type(HistogramBinOptionsSchema).and(
    type('unknown').describe('The options that determine the presentation of histogram bins.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a histogram.'),
  ),
  'Tooltip?': type(TooltipOptionsSchema).and(
    type('unknown').describe('The tooltip configuration of a histogram.'),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The visual palette configuration of a histogram.'),
  ),
}).describe('The configuration for a <code>HistogramVisual</code>.')

export type HistogramConfigurationSchema = typeof HistogramConfigurationSchema.infer

export const HistogramVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(HistogramConfigurationSchema).and(
    type('unknown').describe('The configuration for a <code>HistogramVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type HistogramVisualSchema = typeof HistogramVisualSchema.infer

export const WordCloudDimensionFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 10'),
)

export type WordCloudDimensionFieldListSchema = typeof WordCloudDimensionFieldListSchema.infer

export const WordCloudMeasureFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type WordCloudMeasureFieldListSchema = typeof WordCloudMeasureFieldListSchema.infer

export const WordCloudAggregatedFieldWellsSchema = type({
  'GroupBy?': type(WordCloudDimensionFieldListSchema).and(
    type('unknown').describe(
      'The group by field well of a word cloud. Values are grouped by group by fields.',
    ),
  ),
  'Size?': type(WordCloudMeasureFieldListSchema).and(
    type('unknown').describe(
      'The size field well of a word cloud. Values are aggregated based on group by fields.',
    ),
  ),
}).describe('The aggregated field wells of a word cloud.')

export type WordCloudAggregatedFieldWellsSchema = typeof WordCloudAggregatedFieldWellsSchema.infer

export const WordCloudFieldWellsSchema = type({
  'WordCloudAggregatedFieldWells?': type(WordCloudAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a word cloud.'),
  ),
}).describe(
  '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type WordCloudFieldWellsSchema = typeof WordCloudFieldWellsSchema.infer

export const WordCloudSortConfigurationSchema = type({
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of groups that are displayed in a word cloud.',
    ),
  ),
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of group by fields.'),
  ),
}).describe('The sort configuration of a word cloud visual.')

export type WordCloudSortConfigurationSchema = typeof WordCloudSortConfigurationSchema.infer

export const WordCloudWordOrientationSchema = type("'HORIZONTAL' | 'HORIZONTAL_AND_VERTICAL'")

export type WordCloudWordOrientationSchema = typeof WordCloudWordOrientationSchema.infer

export const WordCloudWordScalingSchema = type("'EMPHASIZE' | 'NORMAL'")

export type WordCloudWordScalingSchema = typeof WordCloudWordScalingSchema.infer

export const WordCloudCloudLayoutSchema = type("'FLUID' | 'NORMAL'")

export type WordCloudCloudLayoutSchema = typeof WordCloudCloudLayoutSchema.infer

export const WordCloudWordCasingSchema = type("'LOWER_CASE' | 'EXISTING_CASE'")

export type WordCloudWordCasingSchema = typeof WordCloudWordCasingSchema.infer

export const WordCloudWordPaddingSchema = type("'NONE' | 'SMALL' | 'MEDIUM' | 'LARGE'")

export type WordCloudWordPaddingSchema = typeof WordCloudWordPaddingSchema.infer

export const WordCloudMaximumStringLengthSchema = type(
  'number.integer >= 1 & number.integer <= 100',
)

export type WordCloudMaximumStringLengthSchema = typeof WordCloudMaximumStringLengthSchema.infer

export const WordCloudOptionsSchema = type({
  'WordOrientation?': type(WordCloudWordOrientationSchema).and(
    type('unknown').describe(
      'The word orientation options (horizontal, horizontal_and_vertical) for the words in a word cloud.',
    ),
  ),
  'WordScaling?': type(WordCloudWordScalingSchema).and(
    type('unknown').describe(
      'The word scaling options (emphasize, normal) for the words in a word cloud.',
    ),
  ),
  'CloudLayout?': type(WordCloudCloudLayoutSchema).and(
    type('unknown').describe('The cloud layout options (fluid, normal) of a word cloud.'),
  ),
  'WordCasing?': type(WordCloudWordCasingSchema).and(
    type('unknown').describe(
      'The word casing options (lower_case, existing_case) for the words in a word cloud.',
    ),
  ),
  'WordPadding?': type(WordCloudWordPaddingSchema).and(
    type('unknown').describe(
      'The word padding options (none, small, medium, large) for the words in a word cloud.',
    ),
  ),
  'MaximumStringLength?': type(WordCloudMaximumStringLengthSchema).and(
    type('unknown').describe('The length limit of each word from 1-100.'),
  ),
}).describe('The word cloud options for a word cloud visual.')

export type WordCloudOptionsSchema = typeof WordCloudOptionsSchema.infer

export const WordCloudChartConfigurationSchema = type({
  'FieldWells?': type(WordCloudFieldWellsSchema).and(
    type('unknown').describe('The field wells of the visual.'),
  ),
  'SortConfiguration?': type(WordCloudSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a word cloud visual.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe(
      'The label options (label text, label visibility, and sort icon visibility) for the word cloud category.',
    ),
  ),
  'WordCloudOptions?': type(WordCloudOptionsSchema).and(
    type('unknown').describe('The options for a word cloud visual.'),
  ),
}).describe('The configuration of a word cloud visual.')

export type WordCloudChartConfigurationSchema = typeof WordCloudChartConfigurationSchema.infer

export const WordCloudVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(WordCloudChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe(
  '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type WordCloudVisualSchema = typeof WordCloudVisualSchema.infer

export const TopBottomRankedComputationResultSizeSchema = type(
  'number.integer >= 1 & number.integer <= 20',
)

export type TopBottomRankedComputationResultSizeSchema =
  typeof TopBottomRankedComputationResultSizeSchema.infer

export const TopBottomComputationTypeSchema = type("'TOP' | 'BOTTOM'")

export type TopBottomComputationTypeSchema = typeof TopBottomComputationTypeSchema.infer

export const TopBottomRankedComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'ResultSize?': type(TopBottomRankedComputationResultSizeSchema).and(
    type('unknown').describe('The result size of a top and bottom ranked computation.'),
  ),
  Type: type(TopBottomComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The computation type. Choose one of the following options:</p> <ul> <li> <p>TOP: A top ranked computation.</p> </li> <li> <p>BOTTOM: A bottom ranked computation.</p> </li> </ul>',
    ),
  ),
}).describe('The top ranked and bottom ranked computation configuration.')

export type TopBottomRankedComputationSchema = typeof TopBottomRankedComputationSchema.infer

export const TopBottomMoversComputationMoverSizeSchema = type(
  'number.integer >= 1 & number.integer <= 20',
)

export type TopBottomMoversComputationMoverSizeSchema =
  typeof TopBottomMoversComputationMoverSizeSchema.infer

export const TopBottomSortOrderSchema = type("'PERCENT_DIFFERENCE' | 'ABSOLUTE_DIFFERENCE'")

export type TopBottomSortOrderSchema = typeof TopBottomSortOrderSchema.infer

export const TopBottomMoversComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'MoverSize?': type(TopBottomMoversComputationMoverSizeSchema).and(
    type('unknown').describe('The mover size setup of the top and bottom movers computation.'),
  ),
  'SortOrder?': type(TopBottomSortOrderSchema).and(
    type('unknown').describe('The sort order setup of the top and bottom movers computation.'),
  ),
  Type: type(TopBottomComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The computation type. Choose from the following options:</p> <ul> <li> <p>TOP: Top movers computation.</p> </li> <li> <p>BOTTOM: Bottom movers computation.</p> </li> </ul>',
    ),
  ),
}).describe('The top movers and bottom movers computation setup.')

export type TopBottomMoversComputationSchema = typeof TopBottomMoversComputationSchema.infer

export const TotalAggregationComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Value: type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
}).describe('The total aggregation computation configuration.')

export type TotalAggregationComputationSchema = typeof TotalAggregationComputationSchema.infer

export const MaximumMinimumComputationTypeSchema = type("'MAXIMUM' | 'MINIMUM'")

export type MaximumMinimumComputationTypeSchema = typeof MaximumMinimumComputationTypeSchema.infer

export const MaximumMinimumComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  Type: type(MaximumMinimumComputationTypeSchema).and(
    type('unknown').describe(
      '<p>The type of computation. Choose one of the following options:</p> <ul> <li> <p>MAXIMUM: A maximum computation.</p> </li> <li> <p>MINIMUM: A minimum computation.</p> </li> </ul>',
    ),
  ),
}).describe('The maximum and minimum computation configuration.')

export type MaximumMinimumComputationSchema = typeof MaximumMinimumComputationSchema.infer

export const MetricComparisonComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  FromValue: type(MeasureFieldSchema).and(
    type('unknown').describe('The field that is used in a metric comparison from value setup.'),
  ),
  TargetValue: type(MeasureFieldSchema).and(
    type('unknown').describe('The field that is used in a metric comparison to value setup.'),
  ),
}).describe('The metric comparison computation configuration.')

export type MetricComparisonComputationSchema = typeof MetricComparisonComputationSchema.infer

export const PeriodOverPeriodComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
}).describe('The period over period computation configuration.')

export type PeriodOverPeriodComputationSchema = typeof PeriodOverPeriodComputationSchema.infer

export const PeriodToDateComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodTimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      '<p>The time granularity setup of period to date computation. Choose from the following options:</p> <ul> <li> <p>YEAR: Year to date.</p> </li> <li> <p>MONTH: Month to date.</p> </li> </ul>',
    ),
  ),
}).describe('The period to date computation configuration.')

export type PeriodToDateComputationSchema = typeof PeriodToDateComputationSchema.infer

export const GrowthRatePeriodSizeSchema = type('number.integer >= 2 & number.integer <= 52')

export type GrowthRatePeriodSizeSchema = typeof GrowthRatePeriodSizeSchema.infer

export const GrowthRateComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodSize?': type(GrowthRatePeriodSizeSchema).and(
    type('unknown').describe('The period size setup of a growth rate computation.'),
  ),
}).describe('The growth rate computation configuration.')

export type GrowthRateComputationSchema = typeof GrowthRateComputationSchema.infer

export const UniqueValuesComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Category: type(DimensionFieldSchema).and(
    type('unknown').describe('The category field that is used in a computation.'),
  ),
}).describe('The unique values computation configuration.')

export type UniqueValuesComputationSchema = typeof UniqueValuesComputationSchema.infer

export const ForecastComputationSeasonalitySchema = type("'AUTOMATIC' | 'CUSTOM'")

export type ForecastComputationSeasonalitySchema = typeof ForecastComputationSeasonalitySchema.infer

export const ForecastComputationCustomSeasonalityValueSchema = type(
  'number.integer >= 1 & number.integer <= 180',
)

export type ForecastComputationCustomSeasonalityValueSchema =
  typeof ForecastComputationCustomSeasonalityValueSchema.infer

export const ForecastComputationSchema = type({
  ComputationId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for a computation.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('The name of a computation.')),
  Time: type(DimensionFieldSchema).and(
    type('unknown').describe('The time field that is used in a computation.'),
  ),
  'Value?': type(MeasureFieldSchema).and(
    type('unknown').describe('The value field that is used in a computation.'),
  ),
  'PeriodsForward?': type(PeriodsForwardSchema).and(
    type('unknown').describe('The periods forward setup of a forecast computation.'),
  ),
  'PeriodsBackward?': type(PeriodsBackwardSchema).and(
    type('unknown').describe('The periods backward setup of a forecast computation.'),
  ),
  'UpperBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The upper boundary setup of a forecast computation.'),
  ),
  'LowerBoundary?': type(DoubleSchema).and(
    type('unknown').describe('The lower boundary setup of a forecast computation.'),
  ),
  'PredictionInterval?': type(PredictionIntervalSchema).and(
    type('unknown').describe('The prediction interval setup of a forecast computation.'),
  ),
  'Seasonality?': type(ForecastComputationSeasonalitySchema).and(
    type('unknown').describe(
      '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> </p> </li> <li> <p> <code>CUSTOM</code>: Checks the custom seasonality value.</p> </li> </ul>',
    ),
  ),
  'CustomSeasonalityValue?': type(ForecastComputationCustomSeasonalityValueSchema).and(
    type('unknown').describe('The custom seasonality value setup of a forecast computation.'),
  ),
}).describe('The forecast computation configuration.')

export type ForecastComputationSchema = typeof ForecastComputationSchema.infer

export const ComputationSchema = type({
  'TopBottomRanked?': type(TopBottomRankedComputationSchema).and(
    type('unknown').describe('The top ranked and bottom ranked computation configuration.'),
  ),
  'TopBottomMovers?': type(TopBottomMoversComputationSchema).and(
    type('unknown').describe('The top movers and bottom movers computation configuration.'),
  ),
  'TotalAggregation?': type(TotalAggregationComputationSchema).and(
    type('unknown').describe('The total aggregation computation configuration.'),
  ),
  'MaximumMinimum?': type(MaximumMinimumComputationSchema).and(
    type('unknown').describe('The maximum and minimum computation configuration.'),
  ),
  'MetricComparison?': type(MetricComparisonComputationSchema).and(
    type('unknown').describe('The metric comparison computation configuration.'),
  ),
  'PeriodOverPeriod?': type(PeriodOverPeriodComputationSchema).and(
    type('unknown').describe('The period over period computation configuration.'),
  ),
  'PeriodToDate?': type(PeriodToDateComputationSchema).and(
    type('unknown').describe(
      'The period to <code>DataSetIdentifier</code> computation configuration.',
    ),
  ),
  'GrowthRate?': type(GrowthRateComputationSchema).and(
    type('unknown').describe('The growth rate computation configuration.'),
  ),
  'UniqueValues?': type(UniqueValuesComputationSchema).and(
    type('unknown').describe('The unique values computation configuration.'),
  ),
  'Forecast?': type(ForecastComputationSchema).and(
    type('unknown').describe('The forecast computation configuration.'),
  ),
}).describe(
  '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ComputationSchema = typeof ComputationSchema.infer

export const ComputationListSchema = type(type(ComputationSchema).array()).and(
  type('unknown[] <= 100'),
)

export type ComputationListSchema = typeof ComputationListSchema.infer

export const NarrativeStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 150000 || ctx.mustBe('at most 150000 characters'),
)

export type NarrativeStringSchema = typeof NarrativeStringSchema.infer

export const CustomNarrativeOptionsSchema = type({
  Narrative: type(NarrativeStringSchema).and(
    type('unknown').describe('The string input of custom narrative.'),
  ),
}).describe('The custom narrative options.')

export type CustomNarrativeOptionsSchema = typeof CustomNarrativeOptionsSchema.infer

export const InsightConfigurationSchema = type({
  'Computations?': type(ComputationListSchema).and(
    type('unknown').describe('The computations configurations of the insight visual'),
  ),
  'CustomNarrative?': type(CustomNarrativeOptionsSchema).and(
    type('unknown').describe('The custom narrative of the insight visual.'),
  ),
}).describe('The configuration of an insight visual.')

export type InsightConfigurationSchema = typeof InsightConfigurationSchema.infer

export const InsightVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'InsightConfiguration?': type(InsightConfigurationSchema).and(
    type('unknown').describe('The configuration of an insight visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The dataset that is used in the insight visual.'),
  ),
}).describe(
  '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type InsightVisualSchema = typeof InsightVisualSchema.infer

export const SankeyDiagramAggregatedFieldWellsSchema = type({
  'Source?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The source field wells of a sankey diagram.'),
  ),
  'Destination?': type(DimensionFieldListSchema).and(
    type('unknown').describe('The destination field wells of a sankey diagram.'),
  ),
  'Weight?': type(MeasureFieldListSchema).and(
    type('unknown').describe('The weight field wells of a sankey diagram.'),
  ),
}).describe('The field well configuration of a sankey diagram.')

export type SankeyDiagramAggregatedFieldWellsSchema =
  typeof SankeyDiagramAggregatedFieldWellsSchema.infer

export const SankeyDiagramFieldWellsSchema = type({
  'SankeyDiagramAggregatedFieldWells?': type(SankeyDiagramAggregatedFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a sankey diagram.'),
  ),
}).describe('The field well configuration of a sankey diagram.')

export type SankeyDiagramFieldWellsSchema = typeof SankeyDiagramFieldWellsSchema.infer

export const SankeyDiagramSortConfigurationSchema = type({
  'WeightSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The sort configuration of the weight fields.'),
  ),
  'SourceItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of source nodes that are displayed in a sankey diagram.',
    ),
  ),
  'DestinationItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe(
      'The limit on the number of destination nodes that are displayed in a sankey diagram.',
    ),
  ),
}).describe('The sort configuration of a sankey diagram.')

export type SankeyDiagramSortConfigurationSchema = typeof SankeyDiagramSortConfigurationSchema.infer

export const SankeyDiagramChartConfigurationSchema = type({
  'FieldWells?': type(SankeyDiagramFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a sankey diagram.'),
  ),
  'SortConfiguration?': type(SankeyDiagramSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a sankey diagram.'),
  ),
  'DataLabels?': type(DataLabelOptionsSchema).and(
    type('unknown').describe('The data label configuration of a sankey diagram.'),
  ),
}).describe('The configuration of a sankey diagram.')

export type SankeyDiagramChartConfigurationSchema =
  typeof SankeyDiagramChartConfigurationSchema.infer

export const SankeyDiagramVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(SankeyDiagramChartConfigurationSchema).and(
    type('unknown').describe('The configuration of a sankey diagram.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type SankeyDiagramVisualSchema = typeof SankeyDiagramVisualSchema.infer

export const CustomContentTypeSchema = type("'IMAGE' | 'OTHER_EMBEDDED_CONTENT'")

export type CustomContentTypeSchema = typeof CustomContentTypeSchema.infer

export const CustomContentImageScalingConfigurationSchema = type(
  "'FIT_TO_HEIGHT' | 'FIT_TO_WIDTH' | 'DO_NOT_SCALE' | 'SCALE_TO_VISUAL'",
)

export type CustomContentImageScalingConfigurationSchema =
  typeof CustomContentImageScalingConfigurationSchema.infer

export const CustomContentConfigurationSchema = type({
  'ContentUrl?': type(URLOperationTemplateSchema).and(
    type('unknown').describe(
      'The input URL that links to the custom content that you want in the custom visual.',
    ),
  ),
  'ContentType?': type(CustomContentTypeSchema).and(
    type('unknown').describe(
      'The content type of the custom content visual. You can use this to have the visual render as an image.',
    ),
  ),
  'ImageScaling?': type(CustomContentImageScalingConfigurationSchema).and(
    type('unknown').describe(
      "The sizing options for the size of the custom content visual. This structure is required when the <code>ContentType</code> of the visual is <code>'IMAGE'</code>.",
    ),
  ),
}).describe('The configuration of a <code>CustomContentVisual</code>.')

export type CustomContentConfigurationSchema = typeof CustomContentConfigurationSchema.infer

export const CustomContentVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(CustomContentConfigurationSchema).and(
    type('unknown').describe('The configuration of a <code>CustomContentVisual</code>.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe(
      "The dataset that is used to create the custom content visual. You can't create a visual without a dataset.",
    ),
  ),
}).describe(
  '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type CustomContentVisualSchema = typeof CustomContentVisualSchema.infer

export const EmptyVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe(
      'The data set that is used in the empty visual. Every visual requires a dataset to render.',
    ),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
}).describe(
  '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
)

export type EmptyVisualSchema = typeof EmptyVisualSchema.infer

export const RadarChartCategoryFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type RadarChartCategoryFieldListSchema = typeof RadarChartCategoryFieldListSchema.infer

export const RadarChartColorFieldListSchema = type(type(DimensionFieldSchema).array()).and(
  type('unknown[] <= 1'),
)

export type RadarChartColorFieldListSchema = typeof RadarChartColorFieldListSchema.infer

export const RadarChartValuesFieldListSchema = type(type(MeasureFieldSchema).array()).and(
  type('unknown[] <= 20'),
)

export type RadarChartValuesFieldListSchema = typeof RadarChartValuesFieldListSchema.infer

export const RadarChartAggregatedFieldWellsSchema = type({
  'Category?': type(RadarChartCategoryFieldListSchema).and(
    type('unknown').describe('The aggregated field well categories of a radar chart.'),
  ),
  'Color?': type(RadarChartColorFieldListSchema).and(
    type('unknown').describe(
      'The color that are assigned to the aggregated field wells of a radar chart.',
    ),
  ),
  'Values?': type(RadarChartValuesFieldListSchema).and(
    type('unknown').describe(
      'The values that are assigned to the aggregated field wells of a radar chart.',
    ),
  ),
}).describe('The aggregated field well configuration of a <code>RadarChartVisual</code>.')

export type RadarChartAggregatedFieldWellsSchema = typeof RadarChartAggregatedFieldWellsSchema.infer

export const RadarChartFieldWellsSchema = type({
  'RadarChartAggregatedFieldWells?': type(RadarChartAggregatedFieldWellsSchema).and(
    type('unknown').describe('The aggregated field wells of a radar chart visual.'),
  ),
}).describe('The field wells of a radar chart visual.')

export type RadarChartFieldWellsSchema = typeof RadarChartFieldWellsSchema.infer

export const RadarChartSortConfigurationSchema = type({
  'CategorySort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The category sort options of a radar chart.'),
  ),
  'CategoryItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The category items limit for a radar chart.'),
  ),
  'ColorSort?': type(FieldSortOptionsListSchema).and(
    type('unknown').describe('The color sort configuration of a radar chart.'),
  ),
  'ColorItemsLimit?': type(ItemsLimitConfigurationSchema).and(
    type('unknown').describe('The color items limit of a radar chart.'),
  ),
}).describe('The sort configuration of a <code>RadarChartVisual</code>.')

export type RadarChartSortConfigurationSchema = typeof RadarChartSortConfigurationSchema.infer

export const RadarChartShapeSchema = type("'CIRCLE' | 'POLYGON'")

export type RadarChartShapeSchema = typeof RadarChartShapeSchema.infer

export const RadarChartAreaStyleSettingsSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility settings of a radar chart.'),
  ),
}).describe('The configured style settings of a radar chart.')

export type RadarChartAreaStyleSettingsSchema = typeof RadarChartAreaStyleSettingsSchema.infer

export const RadarChartSeriesSettingsSchema = type({
  'AreaStyleSettings?': type(RadarChartAreaStyleSettingsSchema).and(
    type('unknown').describe('The area style settings of a radar chart.'),
  ),
}).describe('The series settings of a radar chart.')

export type RadarChartSeriesSettingsSchema = typeof RadarChartSeriesSettingsSchema.infer

export const RadarChartStartAngleSchema = type('number >= -360 & number <= 360')

export type RadarChartStartAngleSchema = typeof RadarChartStartAngleSchema.infer

export const RadarChartConfigurationSchema = type({
  'FieldWells?': type(RadarChartFieldWellsSchema).and(
    type('unknown').describe('The field well configuration of a <code>RadarChartVisual</code>.'),
  ),
  'SortConfiguration?': type(RadarChartSortConfigurationSchema).and(
    type('unknown').describe('The sort configuration of a <code>RadarChartVisual</code>.'),
  ),
  'Shape?': type(RadarChartShapeSchema).and(
    type('unknown').describe('The shape of the radar chart.'),
  ),
  'BaseSeriesSettings?': type(RadarChartSeriesSettingsSchema).and(
    type('unknown').describe('The base sreies settings of a radar chart.'),
  ),
  'StartAngle?': type(RadarChartStartAngleSchema).and(
    type('unknown').describe("The start angle of a radar chart's axis."),
  ),
  'VisualPalette?': type(VisualPaletteSchema).and(
    type('unknown').describe('The palette (chart color) display setup of the visual.'),
  ),
  'AlternateBandColorsVisibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      'Determines the visibility of the colors of alternatign bands in a radar chart.',
    ),
  ),
  'AlternateBandEvenColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the even-numbered alternate bands of a radar chart.'),
  ),
  'AlternateBandOddColor?': type(HexColorSchema).and(
    type('unknown').describe('The color of the odd-numbered alternate bands of a radar chart.'),
  ),
  'CategoryAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The category axis of a radar chart.'),
  ),
  'CategoryLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The category label options of a radar chart.'),
  ),
  'ColorAxis?': type(AxisDisplayOptionsSchema).and(
    type('unknown').describe('The color axis of a radar chart.'),
  ),
  'ColorLabelOptions?': type(ChartAxisLabelOptionsSchema).and(
    type('unknown').describe('The color label options of a radar chart.'),
  ),
  'Legend?': type(LegendOptionsSchema).and(
    type('unknown').describe('The legend display setup of the visual.'),
  ),
}).describe('The configuration of a <code>RadarChartVisual</code>.')

export type RadarChartConfigurationSchema = typeof RadarChartConfigurationSchema.infer

export const RadarChartVisualSchema = type({
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
    ),
  ),
  'Title?': type(VisualTitleLabelOptionsSchema).and(
    type('unknown').describe('The title that is displayed on the visual.'),
  ),
  'Subtitle?': type(VisualSubtitleLabelOptionsSchema).and(
    type('unknown').describe('The subtitle that is displayed on the visual.'),
  ),
  'ChartConfiguration?': type(RadarChartConfigurationSchema).and(
    type('unknown').describe('The configuration settings of the visual.'),
  ),
  'Actions?': type(VisualCustomActionListSchema).and(
    type('unknown').describe('The list of custom actions that are configured for a visual.'),
  ),
  'ColumnHierarchies?': type(ColumnHierarchyListSchema).and(
    type('unknown').describe('The column hierarchy that is used during drill-downs and drill-ups.'),
  ),
}).describe('A radar chart visual.')

export type RadarChartVisualSchema = typeof RadarChartVisualSchema.infer

export const VisualSchema = type({
  'TableVisual?': type(TableVisualSchema).and(
    type('unknown').describe(
      '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'PivotTableVisual?': type(PivotTableVisualSchema).and(
    type('unknown').describe(
      '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'BarChartVisual?': type(BarChartVisualSchema).and(
    type('unknown').describe(
      '<p>A bar chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'KPIVisual?': type(KPIVisualSchema).and(
    type('unknown').describe(
      '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'PieChartVisual?': type(PieChartVisualSchema).and(
    type('unknown').describe(
      '<p>A pie or donut chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'GaugeChartVisual?': type(GaugeChartVisualSchema).and(
    type('unknown').describe(
      '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'LineChartVisual?': type(LineChartVisualSchema).and(
    type('unknown').describe(
      '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'HeatMapVisual?': type(HeatMapVisualSchema).and(
    type('unknown').describe(
      '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'TreeMapVisual?': type(TreeMapVisualSchema).and(
    type('unknown').describe(
      '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'GeospatialMapVisual?': type(GeospatialMapVisualSchema).and(
    type('unknown').describe(
      '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilledMapVisual?': type(FilledMapVisualSchema).and(
    type('unknown').describe(
      '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FunnelChartVisual?': type(FunnelChartVisualSchema).and(
    type('unknown').describe(
      '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ScatterPlotVisual?': type(ScatterPlotVisualSchema).and(
    type('unknown').describe(
      '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ComboChartVisual?': type(ComboChartVisualSchema).and(
    type('unknown').describe(
      '<p>A combo chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'BoxPlotVisual?': type(BoxPlotVisualSchema).and(
    type('unknown').describe(
      '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'WaterfallVisual?': type(WaterfallVisualSchema).and(
    type('unknown').describe(
      '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'HistogramVisual?': type(HistogramVisualSchema).and(
    type('unknown').describe(
      '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'WordCloudVisual?': type(WordCloudVisualSchema).and(
    type('unknown').describe(
      '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'InsightVisual?': type(InsightVisualSchema).and(
    type('unknown').describe(
      '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'SankeyDiagramVisual?': type(SankeyDiagramVisualSchema).and(
    type('unknown').describe(
      '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'CustomContentVisual?': type(CustomContentVisualSchema).and(
    type('unknown').describe(
      '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'EmptyVisual?': type(EmptyVisualSchema).and(type('unknown').describe('An empty visual.')),
  'RadarChartVisual?': type(RadarChartVisualSchema).and(
    type('unknown').describe(
      '<p>A radar chart visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/radar-chart.html">Using radar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type VisualSchema = typeof VisualSchema.infer

export const VisualListSchema = type(type(VisualSchema).array()).and(type('unknown[] <= 30'))

export type VisualListSchema = typeof VisualListSchema.infer

export const SheetTextBoxContentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 150000 || ctx.mustBe('at most 150000 characters'),
)

export type SheetTextBoxContentSchema = typeof SheetTextBoxContentSchema.infer

export const SheetTextBoxSchema = type({
  SheetTextBoxId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The unique identifier for a text box. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have text boxes that share identifiers.',
    ),
  ),
  'Content?': type(SheetTextBoxContentSchema).and(
    type('unknown').describe('The content that is displayed in the text box.'),
  ),
}).describe('A text box.')

export type SheetTextBoxSchema = typeof SheetTextBoxSchema.infer

export const SheetTextBoxListSchema = type(type(SheetTextBoxSchema).array()).and(
  type('unknown[] <= 100'),
)

export type SheetTextBoxListSchema = typeof SheetTextBoxListSchema.infer

export const LayoutElementTypeSchema = type(
  "'VISUAL' | 'FILTER_CONTROL' | 'PARAMETER_CONTROL' | 'TEXT_BOX'",
)

export type LayoutElementTypeSchema = typeof LayoutElementTypeSchema.infer

export const GridLayoutElementColumnIndexSchema = type('number.integer >= 0 & number.integer <= 35')

export type GridLayoutElementColumnIndexSchema = typeof GridLayoutElementColumnIndexSchema.infer

export const GridLayoutElementColumnSpanSchema = type('number.integer >= 1 & number.integer <= 36')

export type GridLayoutElementColumnSpanSchema = typeof GridLayoutElementColumnSpanSchema.infer

export const GridLayoutElementRowIndexSchema = type('number.integer >= 0 & number.integer <= 9009')

export type GridLayoutElementRowIndexSchema = typeof GridLayoutElementRowIndexSchema.infer

export const GridLayoutElementRowSpanSchema = type('number.integer >= 1 & number.integer <= 21')

export type GridLayoutElementRowSpanSchema = typeof GridLayoutElementRowSpanSchema.infer

export const GridLayoutElementSchema = type({
  ElementId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('A unique identifier for an element within a grid layout.'),
  ),
  ElementType: type(LayoutElementTypeSchema).and(type('unknown').describe('The type of element.')),
  'ColumnIndex?': type(GridLayoutElementColumnIndexSchema).and(
    type('unknown').describe('The column index for the upper left corner of an element.'),
  ),
  ColumnSpan: type(GridLayoutElementColumnSpanSchema).and(
    type('unknown').describe('The width of a grid element expressed as a number of grid columns.'),
  ),
  'RowIndex?': type(GridLayoutElementRowIndexSchema).and(
    type('unknown').describe('The row index for the upper left corner of an element.'),
  ),
  RowSpan: type(GridLayoutElementRowSpanSchema).and(
    type('unknown').describe('The height of a grid element expressed as a number of grid rows.'),
  ),
}).describe('An element within a grid layout.')

export type GridLayoutElementSchema = typeof GridLayoutElementSchema.infer

export const GridLayoutElementListSchema = type(type(GridLayoutElementSchema).array()).and(
  type('unknown[] <= 430'),
)

export type GridLayoutElementListSchema = typeof GridLayoutElementListSchema.infer

export const ResizeOptionSchema = type("'FIXED' | 'RESPONSIVE'")

export type ResizeOptionSchema = typeof ResizeOptionSchema.infer

export const GridLayoutScreenCanvasSizeOptionsSchema = type({
  ResizeOption: type(ResizeOptionSchema).and(
    type('unknown').describe(
      '<p>This value determines the layout behavior when the viewport is resized.</p> <ul> <li> <p> <code>FIXED</code>: A fixed width will be used when optimizing the layout. In the Amazon QuickSight console, this option is called <code>Classic</code>.</p> </li> <li> <p> <code>RESPONSIVE</code>: The width of the canvas will be responsive and optimized to the view port. In the Amazon QuickSight console, this option is called <code>Tiled</code>.</p> </li> </ul>',
    ),
  ),
  'OptimizedViewPortWidth?': type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width that the view port will be optimized for when the layout renders.',
    ),
  ),
}).describe('The options that determine the sizing of the canvas used in a grid layout.')

export type GridLayoutScreenCanvasSizeOptionsSchema =
  typeof GridLayoutScreenCanvasSizeOptionsSchema.infer

export const GridLayoutCanvasSizeOptionsSchema = type({
  'ScreenCanvasSizeOptions?': type(GridLayoutScreenCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the sizing of the canvas used in a grid layout.',
    ),
  ),
}).describe('Configuration options for the canvas of a grid layout.')

export type GridLayoutCanvasSizeOptionsSchema = typeof GridLayoutCanvasSizeOptionsSchema.infer

export const GridLayoutConfigurationSchema = type({
  Elements: type(GridLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in a grid layout.'),
  ),
  'CanvasSizeOptions?': GridLayoutCanvasSizeOptionsSchema,
}).describe(
  '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
)

export type GridLayoutConfigurationSchema = typeof GridLayoutConfigurationSchema.infer

export const UnlimitedPixelLengthSchema = type('string').describe(
  'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
)

export type UnlimitedPixelLengthSchema = typeof UnlimitedPixelLengthSchema.infer

export const SheetElementConfigurationOverridesSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe(
      '<p>Determines whether or not the overrides are visible. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code> </p> </li> <li> <p> <code>HIDDEN</code> </p> </li> </ul>',
    ),
  ),
}).describe('The override configuration of the rendering rules of a sheet.')

export type SheetElementConfigurationOverridesSchema =
  typeof SheetElementConfigurationOverridesSchema.infer

export const SheetElementRenderingRuleSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the rendering rules of a sheet.'),
  ),
  ConfigurationOverrides: type(SheetElementConfigurationOverridesSchema).and(
    type('unknown').describe('The override configuration of the rendering rules of a sheet.'),
  ),
}).describe('The rendering rules of a sheet that uses a free-form layout.')

export type SheetElementRenderingRuleSchema = typeof SheetElementRenderingRuleSchema.infer

export const SheetElementRenderingRuleListSchema = type(
  type(SheetElementRenderingRuleSchema).array(),
).and(type('unknown[] <= 10000'))

export type SheetElementRenderingRuleListSchema = typeof SheetElementRenderingRuleListSchema.infer

export const FreeFormLayoutElementBorderStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The border visibility of a free-form layout element.'),
  ),
  'Color?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('The border color of a free-form layout element.'),
  ),
}).describe('The background style configuration of a free-form layout element.')

export type FreeFormLayoutElementBorderStyleSchema =
  typeof FreeFormLayoutElementBorderStyleSchema.infer

export const FreeFormLayoutElementBackgroundStyleSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The background visibility of a free-form layout element.'),
  ),
  'Color?': type(HexColorWithTransparencySchema).and(
    type('unknown').describe('The background color of a free-form layout element.'),
  ),
}).describe('The background style configuration of a free-form layout element.')

export type FreeFormLayoutElementBackgroundStyleSchema =
  typeof FreeFormLayoutElementBackgroundStyleSchema.infer

export const LoadingAnimationSchema = type({
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility configuration of <code>LoadingAnimation</code>.'),
  ),
}).describe('The configuration of loading animation in free-form layout. ')

export type LoadingAnimationSchema = typeof LoadingAnimationSchema.infer

export const FreeFormLayoutElementSchema = type({
  ElementId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('A unique identifier for an element within a free-form layout.'),
  ),
  ElementType: type(LayoutElementTypeSchema).and(type('unknown').describe('The type of element.')),
  XAxisLocation: type(PixelLengthSchema).and(
    type('unknown').describe('The x-axis coordinate of the element.'),
  ),
  YAxisLocation: type(UnlimitedPixelLengthSchema).and(
    type('unknown').describe('The y-axis coordinate of the element.'),
  ),
  Width: type(PixelLengthSchema).and(
    type('unknown').describe('The width of an element within a free-form layout.'),
  ),
  Height: type(PixelLengthSchema).and(
    type('unknown').describe('The height of an element within a free-form layout.'),
  ),
  'Visibility?': type(VisibilitySchema).and(
    type('unknown').describe('The visibility of an element within a free-form layout.'),
  ),
  'RenderingRules?': type(SheetElementRenderingRuleListSchema).and(
    type('unknown').describe(
      'The rendering rules that determine when an element should be displayed within a free-form layout.',
    ),
  ),
  'BorderStyle?': type(FreeFormLayoutElementBorderStyleSchema).and(
    type('unknown').describe('The border style configuration of a free-form layout element.'),
  ),
  'SelectedBorderStyle?': type(FreeFormLayoutElementBorderStyleSchema).and(
    type('unknown').describe(
      'The border style configuration of a free-form layout element. This border style is used when the element is selected.',
    ),
  ),
  'BackgroundStyle?': type(FreeFormLayoutElementBackgroundStyleSchema).and(
    type('unknown').describe('The background style configuration of a free-form layout element.'),
  ),
  'LoadingAnimation?': type(LoadingAnimationSchema).and(
    type('unknown').describe('The loading animation configuration of a free-form layout element.'),
  ),
}).describe('An element within a free-form layout.')

export type FreeFormLayoutElementSchema = typeof FreeFormLayoutElementSchema.infer

export const FreeFromLayoutElementListSchema = type(type(FreeFormLayoutElementSchema).array()).and(
  type('unknown[] <= 430'),
)

export type FreeFromLayoutElementListSchema = typeof FreeFromLayoutElementListSchema.infer

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = type({
  OptimizedViewPortWidth: type(PixelLengthSchema).and(
    type('unknown').describe(
      'The width that the view port will be optimized for when the layout renders.',
    ),
  ),
}).describe('The options that determine the sizing of the canvas used in a free-form layout.')

export type FreeFormLayoutScreenCanvasSizeOptionsSchema =
  typeof FreeFormLayoutScreenCanvasSizeOptionsSchema.infer

export const FreeFormLayoutCanvasSizeOptionsSchema = type({
  'ScreenCanvasSizeOptions?': type(FreeFormLayoutScreenCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'The options that determine the sizing of the canvas used in a free-form layout.',
    ),
  ),
}).describe('Configuration options for the canvas of a free-form layout.')

export type FreeFormLayoutCanvasSizeOptionsSchema =
  typeof FreeFormLayoutCanvasSizeOptionsSchema.infer

export const FreeFormLayoutConfigurationSchema = type({
  Elements: type(FreeFromLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in a free-form layout.'),
  ),
  'CanvasSizeOptions?': FreeFormLayoutCanvasSizeOptionsSchema,
}).describe('The configuration of a free-form layout.')

export type FreeFormLayoutConfigurationSchema = typeof FreeFormLayoutConfigurationSchema.infer

export const FreeFormSectionLayoutConfigurationSchema = type({
  Elements: type(FreeFromLayoutElementListSchema).and(
    type('unknown').describe('The elements that are included in the free-form layout.'),
  ),
}).describe('The free-form layout configuration of a section.')

export type FreeFormSectionLayoutConfigurationSchema =
  typeof FreeFormSectionLayoutConfigurationSchema.infer

export const SectionLayoutConfigurationSchema = type({
  FreeFormLayout: type(FreeFormSectionLayoutConfigurationSchema).and(
    type('unknown').describe('The free-form layout configuration of a section.'),
  ),
}).describe('The layout configuration of a section.')

export type SectionLayoutConfigurationSchema = typeof SectionLayoutConfigurationSchema.infer

export const LengthSchema = type('string').describe(
  'String based length that is composed of value and unit',
)

export type LengthSchema = typeof LengthSchema.infer

export const SpacingSchema = type({
  'Top?': type(LengthSchema).and(type('unknown').describe('Define the top spacing.')),
  'Bottom?': type(LengthSchema).and(type('unknown').describe('Define the bottom spacing.')),
  'Left?': type(LengthSchema).and(type('unknown').describe('Define the left spacing.')),
  'Right?': type(LengthSchema).and(type('unknown').describe('Define the right spacing.')),
}).describe('The configuration of spacing (often a margin or padding).')

export type SpacingSchema = typeof SpacingSchema.infer

export const SectionStyleSchema = type({
  'Height?': type(PixelLengthSchema).and(
    type('unknown').describe(
      '<p>The height of a section.</p> <p>Heights can only be defined for header and footer sections. The default height margin is 0.5 inches. </p>',
    ),
  ),
  'Padding?': type(SpacingSchema).and(
    type('unknown').describe(
      '<p>The spacing between section content and its top, bottom, left, and right edges.</p> <p>There is no padding by default.</p>',
    ),
  ),
}).describe('The options that style a section.')

export type SectionStyleSchema = typeof SectionStyleSchema.infer

export const HeaderFooterSectionConfigurationSchema = type({
  SectionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of the header or footer section.'),
  ),
  Layout: type(SectionLayoutConfigurationSchema).and(
    type('unknown').describe('The layout configuration of the header or footer section.'),
  ),
  'Style?': type(SectionStyleSchema).and(
    type('unknown').describe('The style options of a header or footer section.'),
  ),
}).describe('The configuration of a header or footer section.')

export type HeaderFooterSectionConfigurationSchema =
  typeof HeaderFooterSectionConfigurationSchema.infer

export const HeaderFooterSectionConfigurationListSchema = type(
  type(HeaderFooterSectionConfigurationSchema).array(),
).and(type('unknown[] <= 1'))

export type HeaderFooterSectionConfigurationListSchema =
  typeof HeaderFooterSectionConfigurationListSchema.infer

export const BodySectionContentSchema = type({
  'Layout?': type(SectionLayoutConfigurationSchema).and(
    type('unknown').describe('The layout configuration of a body section.'),
  ),
}).describe('The configuration of content in a body section.')

export type BodySectionContentSchema = typeof BodySectionContentSchema.infer

export const SectionPageBreakStatusSchema = type("'ENABLED' | 'DISABLED'")

export type SectionPageBreakStatusSchema = typeof SectionPageBreakStatusSchema.infer

export const SectionAfterPageBreakSchema = type({
  'Status?': type(SectionPageBreakStatusSchema).and(
    type('unknown').describe(
      'The option that enables or disables a page break at the end of a section.',
    ),
  ),
}).describe('The configuration of a page break after a section.')

export type SectionAfterPageBreakSchema = typeof SectionAfterPageBreakSchema.infer

export const SectionPageBreakConfigurationSchema = type({
  'After?': type(SectionAfterPageBreakSchema).and(
    type('unknown').describe('The configuration of a page break after a section.'),
  ),
}).describe('The configuration of a page break for a section.')

export type SectionPageBreakConfigurationSchema = typeof SectionPageBreakConfigurationSchema.infer

export const BodySectionConfigurationSchema = type({
  SectionId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of a body section.'),
  ),
  Content: type(BodySectionContentSchema).and(
    type('unknown').describe('The configuration of content in a body section.'),
  ),
  'Style?': type(SectionStyleSchema).and(
    type('unknown').describe('The style options of a body section.'),
  ),
  'PageBreakConfiguration?': type(SectionPageBreakConfigurationSchema).and(
    type('unknown').describe('The configuration of a page break for a section.'),
  ),
}).describe('The configuration of a body section.')

export type BodySectionConfigurationSchema = typeof BodySectionConfigurationSchema.infer

export const BodySectionConfigurationListSchema = type(
  type(BodySectionConfigurationSchema).array(),
).and(type('unknown[] <= 28'))

export type BodySectionConfigurationListSchema = typeof BodySectionConfigurationListSchema.infer

export const PaperSizeSchema = type(
  "'US_LETTER' | 'US_LEGAL' | 'US_TABLOID_LEDGER' | 'A0' | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'JIS_B4' | 'JIS_B5'",
)

export type PaperSizeSchema = typeof PaperSizeSchema.infer

export const PaperOrientationSchema = type("'PORTRAIT' | 'LANDSCAPE'")

export type PaperOrientationSchema = typeof PaperOrientationSchema.infer

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = type({
  'PaperSize?': type(PaperSizeSchema).and(
    type('unknown').describe('The paper size that is used to define canvas dimensions.'),
  ),
  'PaperOrientation?': type(PaperOrientationSchema).and(
    type('unknown').describe(
      '<p>The paper orientation that is used to define canvas dimensions. Choose one of the following options:</p> <ul> <li> <p>PORTRAIT</p> </li> <li> <p>LANDSCAPE</p> </li> </ul>',
    ),
  ),
  'PaperMargin?': type(SpacingSchema).and(
    type('unknown').describe(
      'Defines the spacing between the canvas content and the top, bottom, left, and right edges.',
    ),
  ),
}).describe('The options for a paper canvas of a section-based layout.')

export type SectionBasedLayoutPaperCanvasSizeOptionsSchema =
  typeof SectionBasedLayoutPaperCanvasSizeOptionsSchema.infer

export const SectionBasedLayoutCanvasSizeOptionsSchema = type({
  'PaperCanvasSizeOptions?': type(SectionBasedLayoutPaperCanvasSizeOptionsSchema).and(
    type('unknown').describe('The options for a paper canvas of a section-based layout.'),
  ),
}).describe('The options for the canvas of a section-based layout.')

export type SectionBasedLayoutCanvasSizeOptionsSchema =
  typeof SectionBasedLayoutCanvasSizeOptionsSchema.infer

export const SectionBasedLayoutConfigurationSchema = type({
  HeaderSections: type(HeaderFooterSectionConfigurationListSchema).and(
    type('unknown').describe('A list of header section configurations.'),
  ),
  BodySections: type(BodySectionConfigurationListSchema).and(
    type('unknown').describe('A list of body section configurations.'),
  ),
  FooterSections: type(HeaderFooterSectionConfigurationListSchema).and(
    type('unknown').describe('A list of footer section configurations.'),
  ),
  CanvasSizeOptions: type(SectionBasedLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('The options for the canvas of a section-based layout.'),
  ),
}).describe('The configuration for a section-based layout.')

export type SectionBasedLayoutConfigurationSchema =
  typeof SectionBasedLayoutConfigurationSchema.infer

export const LayoutConfigurationSchema = type({
  'GridLayout?': type(GridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A type of layout that can be used on a sheet. In a grid layout, visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size. A grid layout can be configured to behave in one of two ways when the viewport is resized: <code>FIXED</code> or <code>RESPONSIVE</code>.',
    ),
  ),
  'FreeFormLayout?': type(FreeFormLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A free-form is optimized for a fixed width and has more control over the exact placement of layout elements.',
    ),
  ),
  'SectionBasedLayout?': type(SectionBasedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'A section based layout organizes visuals into multiple sections and has customized header, footer and page break.',
    ),
  ),
}).describe(
  '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type LayoutConfigurationSchema = typeof LayoutConfigurationSchema.infer

export const LayoutSchema = type({
  Configuration: type(LayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines what the type of layout for a sheet.',
    ),
  ),
}).describe(
  '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type LayoutSchema = typeof LayoutSchema.infer

export const LayoutListSchema = type(type(LayoutSchema).array()).and(type('unknown[] == 1'))

export type LayoutListSchema = typeof LayoutListSchema.infer

export const SheetControlLayoutConfigurationSchema = type({
  'GridLayout?': type(GridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines the elements and canvas size options of sheet control.',
    ),
  ),
}).describe(
  'The configuration that determines the elements and canvas size options of sheet control.',
)

export type SheetControlLayoutConfigurationSchema =
  typeof SheetControlLayoutConfigurationSchema.infer

export const SheetControlLayoutSchema = type({
  Configuration: type(SheetControlLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that determines the elements and canvas size options of sheet control.',
    ),
  ),
}).describe('A grid layout to define the placement of sheet control.')

export type SheetControlLayoutSchema = typeof SheetControlLayoutSchema.infer

export const SheetControlLayoutListSchema = type(type(SheetControlLayoutSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type SheetControlLayoutListSchema = typeof SheetControlLayoutListSchema.infer

export const SheetContentTypeSchema = type("'PAGINATED' | 'INTERACTIVE'")

export type SheetContentTypeSchema = typeof SheetContentTypeSchema.infer

export const SheetDefinitionSchema = type({
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier of a sheet.'),
  ),
  'Title?': type(SheetTitleSchema).and(type('unknown').describe('The title of the sheet.')),
  'Description?': type(SheetDescriptionSchema).and(
    type('unknown').describe('A description of the sheet.'),
  ),
  'Name?': type(SheetNameSchema).and(
    type('unknown').describe(
      "The name of the sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
    ),
  ),
  'ParameterControls?': type(ParameterControlListSchema).and(
    type('unknown').describe(
      '<p>The list of parameter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-controls.html">Using a Control with a Parameter in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterControls?': type(FilterControlListSchema).and(
    type('unknown').describe(
      '<p>The list of filter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filter-controls.html">Adding filter controls to analysis sheets</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'Visuals?': type(VisualListSchema).and(
    type('unknown').describe(
      'A list of the visuals that are on a sheet. Visual placement is determined by the layout of the sheet.',
    ),
  ),
  'TextBoxes?': type(SheetTextBoxListSchema).and(
    type('unknown').describe('The text boxes that are on a sheet.'),
  ),
  'Layouts?': type(LayoutListSchema).and(
    type('unknown').describe(
      '<p>Layouts define how the components of a sheet are arranged.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'SheetControlLayouts?': type(SheetControlLayoutListSchema).and(
    type('unknown').describe('The control layouts of the sheet.'),
  ),
  'ContentType?': type(SheetContentTypeSchema).and(
    type('unknown').describe(
      '<p>The layout content type of the sheet. Choose one of the following options:</p> <ul> <li> <p> <code>PAGINATED</code>: Creates a sheet for a paginated report.</p> </li> <li> <p> <code>INTERACTIVE</code>: Creates a sheet for an interactive dashboard.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
)

export type SheetDefinitionSchema = typeof SheetDefinitionSchema.infer

export const SheetDefinitionListSchema = type(type(SheetDefinitionSchema).array()).and(
  type('unknown[] <= 20'),
)

export type SheetDefinitionListSchema = typeof SheetDefinitionListSchema.infer

export const CalculatedFieldSchema = type({
  DataSetIdentifier: type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that is used in this calculated field.'),
  ),
  Name: type(ColumnNameSchema).and(type('unknown').describe('The name of the calculated field.')),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the calculated field.'),
  ),
}).describe('The calculated field of an analysis.')

export type CalculatedFieldSchema = typeof CalculatedFieldSchema.infer

export const CalculatedFieldsSchema = type(type(CalculatedFieldSchema).array()).and(
  type('unknown[] <= 100'),
)

export type CalculatedFieldsSchema = typeof CalculatedFieldsSchema.infer

export const ParameterValueTypeSchema = type("'MULTI_VALUED' | 'SINGLE_VALUED'")

export type ParameterValueTypeSchema = typeof ParameterValueTypeSchema.infer

export const DynamicDefaultValueSchema = type({
  'UserNameColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the username.'),
  ),
  'GroupNameColumn?': type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the group name.'),
  ),
  DefaultValueColumn: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that contains the default value of each user or group.'),
  ),
}).describe('Defines different defaults to the users or groups based on mapping.')

export type DynamicDefaultValueSchema = typeof DynamicDefaultValueSchema.infer

export const StringDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>StringDefaultValues</code>. Different defaults displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(StringDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DecimalDefaultValues</code>.'),
  ),
}).describe('The default values of the <code>StringParameterDeclaration</code>.')

export type StringDefaultValuesSchema = typeof StringDefaultValuesSchema.infer

export const ValueWhenUnsetOptionSchema = type("'RECOMMENDED_VALUE' | 'NULL'")

export type ValueWhenUnsetOptionSchema = typeof ValueWhenUnsetOptionSchema.infer

export const StringValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveStringSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
}).describe(
  'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
)

export type StringValueWhenUnsetConfigurationSchema =
  typeof StringValueWhenUnsetConfigurationSchema.infer

export const StringParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(StringDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(StringValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
    ),
  ),
}).describe('A parameter declaration for the <code>String</code> data type.')

export type StringParameterDeclarationSchema = typeof StringParameterDeclarationSchema.infer

export const DecimalDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>DecimalDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(DecimalDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DecimalDefaultValues</code>.'),
  ),
}).describe('The default values of the <code>DecimalParameterDeclaration</code>.')

export type DecimalDefaultValuesSchema = typeof DecimalDefaultValuesSchema.infer

export const DecimalValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveDoubleSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
}).describe(
  'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
)

export type DecimalValueWhenUnsetConfigurationSchema =
  typeof DecimalValueWhenUnsetConfigurationSchema.infer

export const DecimalParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(DecimalDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(DecimalValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
    ),
  ),
}).describe('A parameter declaration for the <code>Decimal</code> data type.')

export type DecimalParameterDeclarationSchema = typeof DecimalParameterDeclarationSchema.infer

export const IntegerDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>IntegerDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(IntegerDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>IntegerDefaultValues</code>.'),
  ),
}).describe('The default values of the <code>IntegerParameterDeclaration</code>.')

export type IntegerDefaultValuesSchema = typeof IntegerDefaultValuesSchema.infer

export const IntegerValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveLongSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
}).describe(
  '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type IntegerValueWhenUnsetConfigurationSchema =
  typeof IntegerValueWhenUnsetConfigurationSchema.infer

export const IntegerParameterDeclarationSchema = type({
  ParameterValueType: type(ParameterValueTypeSchema).and(
    type('unknown').describe(
      'The value type determines whether the parameter is a single-value or multi-value parameter.',
    ),
  ),
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(IntegerDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'ValueWhenUnset?': type(IntegerValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Integer</code> data type.'),
  ),
}).describe('A parameter declaration for the <code>Integer</code> data type.')

export type IntegerParameterDeclarationSchema = typeof IntegerParameterDeclarationSchema.infer

export const RollingDateConfigurationSchema = type({
  'DataSetIdentifier?': type(DataSetIdentifierSchema).and(
    type('unknown').describe('The data set that is used in the rolling date configuration.'),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('The expression of the rolling date configuration.'),
  ),
}).describe('The rolling date configuration of a date time filter.')

export type RollingDateConfigurationSchema = typeof RollingDateConfigurationSchema.infer

export const DateTimeDefaultValuesSchema = type({
  'DynamicValue?': type(DynamicDefaultValueSchema).and(
    type('unknown').describe(
      'The dynamic value of the <code>DataTimeDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
    ),
  ),
  'StaticValues?': type(DateTimeDefaultValueListSchema).and(
    type('unknown').describe('The static values of the <code>DataTimeDefaultValues</code>.'),
  ),
  'RollingDate?': type(RollingDateConfigurationSchema).and(
    type('unknown').describe(
      'The rolling date of the <code>DataTimeDefaultValues</code>. The date is determined from the dataset based on input expression.',
    ),
  ),
}).describe('The default values of the <code>DateTimeParameterDeclaration</code>.')

export type DateTimeDefaultValuesSchema = typeof DateTimeDefaultValuesSchema.infer

export const DateTimeValueWhenUnsetConfigurationSchema = type({
  'ValueWhenUnsetOption?': type(ValueWhenUnsetOptionSchema).and(
    type('unknown').describe(
      '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
    ),
  ),
  'CustomValue?': type(SensitiveTimestampSchema).and(
    type('unknown').describe("A custom value that's used when the value of a parameter isn't set."),
  ),
}).describe(
  'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
)

export type DateTimeValueWhenUnsetConfigurationSchema =
  typeof DateTimeValueWhenUnsetConfigurationSchema.infer

export const DateTimeParameterDeclarationSchema = type({
  Name: type(ParameterNameSchema).and(
    type('unknown').describe('The name of the parameter that is being declared.'),
  ),
  'DefaultValues?': type(DateTimeDefaultValuesSchema).and(
    type('unknown').describe(
      'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
    ),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  'ValueWhenUnset?': type(DateTimeValueWhenUnsetConfigurationSchema).and(
    type('unknown').describe(
      'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
    ),
  ),
}).describe('A parameter declaration for the <code>DateTime</code> data type.')

export type DateTimeParameterDeclarationSchema = typeof DateTimeParameterDeclarationSchema.infer

export const ParameterDeclarationSchema = type({
  'StringParameterDeclaration?': type(StringParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>String</code> data type.'),
  ),
  'DecimalParameterDeclaration?': type(DecimalParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Decimal</code> data type.'),
  ),
  'IntegerParameterDeclaration?': type(IntegerParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>Integer</code> data type.'),
  ),
  'DateTimeParameterDeclaration?': type(DateTimeParameterDeclarationSchema).and(
    type('unknown').describe('A parameter declaration for the <code>DateTime</code> data type.'),
  ),
}).describe(
  '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type ParameterDeclarationSchema = typeof ParameterDeclarationSchema.infer

export const ParameterDeclarationListSchema = type(type(ParameterDeclarationSchema).array()).and(
  type('unknown[] <= 200'),
)

export type ParameterDeclarationListSchema = typeof ParameterDeclarationListSchema.infer

export const CategoryFilterMatchOperatorSchema = type(
  "'EQUALS' | 'DOES_NOT_EQUAL' | 'CONTAINS' | 'DOES_NOT_CONTAIN' | 'STARTS_WITH' | 'ENDS_WITH'",
)

export type CategoryFilterMatchOperatorSchema = typeof CategoryFilterMatchOperatorSchema.infer

export const CategoryFilterSelectAllOptionsSchema = type("'FILTER_ALL_VALUES'")

export type CategoryFilterSelectAllOptionsSchema = typeof CategoryFilterSelectAllOptionsSchema.infer

export const FilterListConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValues?': type(CategoryValueListSchema).and(
    type('unknown').describe('The list of category values for the filter.'),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
}).describe('A list of filter configurations.')

export type FilterListConfigurationSchema = typeof FilterListConfigurationSchema.infer

export const FilterNullOptionSchema = type("'ALL_VALUES' | 'NULLS_ONLY' | 'NON_NULLS_ONLY'")

export type FilterNullOptionSchema = typeof FilterNullOptionSchema.infer

export const CustomFilterListConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValues?': type(CategoryValueListSchema).and(
    type('unknown').describe('The list of category values for the filter.'),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
}).describe('A list of custom filter values.')

export type CustomFilterListConfigurationSchema = typeof CustomFilterListConfigurationSchema.infer

export const CustomFilterConfigurationSchema = type({
  MatchOperator: type(CategoryFilterMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'CategoryValue?': type(CategoryValueSchema).and(
    type('unknown').describe(
      '<p>The category value for the filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
    ),
  ),
  'SelectAllOptions?': type(CategoryFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>CategoryValue</code>.</p>',
    ),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A custom filter that filters based on a single value. This filter can be partially matched.',
)

export type CustomFilterConfigurationSchema = typeof CustomFilterConfigurationSchema.infer

export const CategoryFilterConfigurationSchema = type({
  'FilterListConfiguration?': type(FilterListConfigurationSchema).and(
    type('unknown').describe(
      'A list of filter configurations. In the Amazon QuickSight console, this filter type is called a filter list.',
    ),
  ),
  'CustomFilterListConfiguration?': type(CustomFilterListConfigurationSchema).and(
    type('unknown').describe(
      'A list of custom filter values. In the Amazon QuickSight console, this filter type is called a custom filter list.',
    ),
  ),
  'CustomFilterConfiguration?': type(CustomFilterConfigurationSchema).and(
    type('unknown').describe(
      'A custom filter that filters based on a single value. This filter can be partially matched.',
    ),
  ),
}).describe(
  '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type CategoryFilterConfigurationSchema = typeof CategoryFilterConfigurationSchema.infer

export const CategoryFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  Configuration: type(CategoryFilterConfigurationSchema).and(
    type('unknown').describe('The configuration for a <code>CategoryFilter</code>.'),
  ),
}).describe(
  '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type CategoryFilterSchema = typeof CategoryFilterSchema.infer

export const NumericRangeFilterValueSchema = type({
  'StaticValue?': type(DoubleSchema).and(
    type('unknown').describe('The static value of the numeric range filter.'),
  ),
  'Parameter?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter that is used in the numeric range.'),
  ),
}).describe('The value input pf the numeric range filter.')

export type NumericRangeFilterValueSchema = typeof NumericRangeFilterValueSchema.infer

export const NumericFilterSelectAllOptionsSchema = type("'FILTER_ALL_VALUES'")

export type NumericFilterSelectAllOptionsSchema = typeof NumericFilterSelectAllOptionsSchema.infer

export const NumericRangeFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'IncludeMinimum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the minimum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'IncludeMaximum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the maximum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'RangeMinimum?': type(NumericRangeFilterValueSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  'RangeMaximum?': type(NumericRangeFilterValueSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  'SelectAllOptions?': type(NumericFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the filter.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
}).describe('A <code>NumericRangeFilter</code> filters values that are within the value range.')

export type NumericRangeFilterSchema = typeof NumericRangeFilterSchema.infer

export const NumericEqualityMatchOperatorSchema = type("'EQUALS' | 'DOES_NOT_EQUAL'")

export type NumericEqualityMatchOperatorSchema = typeof NumericEqualityMatchOperatorSchema.infer

export const NumericEqualityFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Value?': type(DoubleSchema).and(type('unknown').describe('The input value.')),
  'SelectAllOptions?': type(NumericFilterSelectAllOptionsSchema).and(
    type('unknown').describe(
      '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
    ),
  ),
  MatchOperator: type(NumericEqualityMatchOperatorSchema).and(
    type('unknown').describe(
      'The match operator that is used to determine if a filter should be applied.',
    ),
  ),
  'AggregationFunction?': type(AggregationFunctionSchema).and(
    type('unknown').describe('The aggregation function of the filter.'),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
)

export type NumericEqualityFilterSchema = typeof NumericEqualityFilterSchema.infer

export const TimeEqualityFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Value?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The value of a <code>TimeEquality</code> filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>Value</code>.</p>',
    ),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
}).describe('A <code>TimeEqualityFilter</code> filters values that are equal to a given value.')

export type TimeEqualityFilterSchema = typeof TimeEqualityFilterSchema.infer

export const TimeRangeFilterValueSchema = type({
  'StaticValue?': type(TimestampSchema).and(type('unknown').describe('The static input value.')),
  'RollingDate?': type(RollingDateConfigurationSchema).and(
    type('unknown').describe('The rolling date input value.'),
  ),
  'Parameter?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter type input value.'),
  ),
}).describe(
  '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type TimeRangeFilterValueSchema = typeof TimeRangeFilterValueSchema.infer

export const ExcludePeriodConfigurationSchema = type({
  Amount: type(IntegerSchema).and(
    type('unknown').describe('The amount or number of the exclude period.'),
  ),
  Granularity: type(TimeGranularitySchema).and(
    type('unknown').describe('The granularity or unit (day, month, year) of the exclude period.'),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the exclude period. Choose from the following options:</p> <ul> <li> <p> <code>ENABLED</code> </p> </li> <li> <p> <code>DISABLED</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
)

export type ExcludePeriodConfigurationSchema = typeof ExcludePeriodConfigurationSchema.infer

export const TimeRangeFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'IncludeMinimum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the minimum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'IncludeMaximum?': type(BooleanSchema).and(
    type('unknown').describe(
      'Determines whether the maximum value in the filter value range should be included in the filtered results.',
    ),
  ),
  'RangeMinimumValue?': type(TimeRangeFilterValueSchema).and(
    type('unknown').describe('The minimum value for the filter value range.'),
  ),
  'RangeMaximumValue?': type(TimeRangeFilterValueSchema).and(
    type('unknown').describe('The maximum value for the filter value range.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
  'ExcludePeriodConfiguration?': type(ExcludePeriodConfigurationSchema).and(
    type('unknown').describe('The exclude period of the time range filter.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
}).describe('A <code>TimeRangeFilter</code> filters values that are between two specified values.')

export type TimeRangeFilterSchema = typeof TimeRangeFilterSchema.infer

export const AnchorOptionSchema = type("'NOW'")

export type AnchorOptionSchema = typeof AnchorOptionSchema.infer

export const AnchorDateConfigurationSchema = type({
  'AnchorOption?': type(AnchorOptionSchema).and(
    type('unknown').describe(
      '<p>The options for the date configuration. Choose one of the options below:</p> <ul> <li> <p> <code>NOW</code> </p> </li> </ul>',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe(
      'The name of the parameter that is used for the anchor date configuration.',
    ),
  ),
}).describe('The date configuration of the filter.')

export type AnchorDateConfigurationSchema = typeof AnchorDateConfigurationSchema.infer

export const RelativeDateTypeSchema = type("'PREVIOUS' | 'THIS' | 'LAST' | 'NOW' | 'NEXT'")

export type RelativeDateTypeSchema = typeof RelativeDateTypeSchema.infer

export const RelativeDatesFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  AnchorDateConfiguration: type(AnchorDateConfigurationSchema).and(
    type('unknown').describe('The date configuration of the filter.'),
  ),
  'MinimumGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The minimum granularity (period granularity) of the relative dates filter.',
    ),
  ),
  TimeGranularity: type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  RelativeDateType: type(RelativeDateTypeSchema).and(
    type('unknown').describe(
      '<p>The range date type of the filter. Choose one of the options below:</p> <ul> <li> <p> <code>PREVIOUS</code> </p> </li> <li> <p> <code>THIS</code> </p> </li> <li> <p> <code>LAST</code> </p> </li> <li> <p> <code>NOW</code> </p> </li> <li> <p> <code>NEXT</code> </p> </li> </ul>',
    ),
  ),
  'RelativeDateValue?': type(IntegerSchema).and(
    type('unknown').describe('The date value of the filter.'),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
  NullOption: type(FilterNullOptionSchema).and(
    type('unknown').describe(
      '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
    ),
  ),
  'ExcludePeriodConfiguration?': type(ExcludePeriodConfigurationSchema).and(
    type('unknown').describe('The configuration for the exclude period of the filter.'),
  ),
}).describe('A <code>RelativeDatesFilter</code> filters relative dates values.')

export type RelativeDatesFilterSchema = typeof RelativeDatesFilterSchema.infer

export const AggregationSortConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that determines the sort order of aggregated values.'),
  ),
  SortDirection: type(SortDirectionSchema).and(
    type('unknown').describe(
      '<p>The sort direction of values.</p> <ul> <li> <p> <code>ASC</code>: Sort in ascending order.</p> </li> <li> <p> <code>DESC</code>: Sort in descending order.</p> </li> </ul>',
    ),
  ),
  AggregationFunction: type(AggregationFunctionSchema).and(
    type('unknown').describe('The function that aggregates the values in <code>Column</code>.'),
  ),
}).describe('The configuration options to sort aggregated values.')

export type AggregationSortConfigurationSchema = typeof AggregationSortConfigurationSchema.infer

export const AggregationSortConfigurationListSchema = type(
  type(AggregationSortConfigurationSchema).array(),
).and(type('unknown[] <= 100'))

export type AggregationSortConfigurationListSchema =
  typeof AggregationSortConfigurationListSchema.infer

export const TopBottomFilterSchema = type({
  FilterId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
    ),
  ),
  Column: type(ColumnIdentifierSchema).and(
    type('unknown').describe('The column that the filter is applied to.'),
  ),
  'Limit?': type(IntegerSchema).and(
    type('unknown').describe('The number of items to include in the top bottom filter results.'),
  ),
  AggregationSortConfigurations: type(AggregationSortConfigurationListSchema).and(
    type('unknown').describe('The aggregation and sort configuration of the top bottom filter.'),
  ),
  'TimeGranularity?': type(TimeGranularitySchema).and(
    type('unknown').describe(
      'The level of time precision that is used to aggregate <code>DateTime</code> values.',
    ),
  ),
  'ParameterName?': type(ParameterNameSchema).and(
    type('unknown').describe('The parameter whose value should be used for the filter value.'),
  ),
}).describe('A <code>TopBottomFilter</code> filters values that are at the top or the bottom.')

export type TopBottomFilterSchema = typeof TopBottomFilterSchema.infer

export const FilterSchema = type({
  'CategoryFilter?': type(CategoryFilterSchema).and(
    type('unknown').describe(
      '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'NumericRangeFilter?': type(NumericRangeFilterSchema).and(
    type('unknown').describe(
      'A <code>NumericRangeFilter</code> filters numeric values that are either inside or outside a given numeric range.',
    ),
  ),
  'NumericEqualityFilter?': type(NumericEqualityFilterSchema).and(
    type('unknown').describe(
      'A <code>NumericEqualityFilter</code> filters numeric values that equal or do not equal a given numeric value.',
    ),
  ),
  'TimeEqualityFilter?': type(TimeEqualityFilterSchema).and(
    type('unknown').describe(
      'A <code>TimeEqualityFilter</code> filters date-time values that equal or do not equal a given date/time value.',
    ),
  ),
  'TimeRangeFilter?': type(TimeRangeFilterSchema).and(
    type('unknown').describe(
      'A <code>TimeRangeFilter</code> filters date-time values that are either inside or outside a given date/time range.',
    ),
  ),
  'RelativeDatesFilter?': type(RelativeDatesFilterSchema).and(
    type('unknown').describe(
      'A <code>RelativeDatesFilter</code> filters date values that are relative to a given date.',
    ),
  ),
  'TopBottomFilter?': type(TopBottomFilterSchema).and(
    type('unknown').describe(
      'A <code>TopBottomFilter</code> filters data to the top or bottom values for a given column.',
    ),
  ),
}).describe(
  '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilterSchema = typeof FilterSchema.infer

export const FilterListSchema = type(type(FilterSchema).array()).and(type('unknown[] <= 20'))

export type FilterListSchema = typeof FilterListSchema.infer

export const FilterVisualScopeSchema = type("'ALL_VISUALS' | 'SELECTED_VISUALS'")

export type FilterVisualScopeSchema = typeof FilterVisualScopeSchema.infer

export const FilteredVisualsListSchema = type(type(ShortRestrictiveResourceIdSchema).array()).and(
  type('unknown[] <= 50'),
)

export type FilteredVisualsListSchema = typeof FilteredVisualsListSchema.infer

export const SheetVisualScopingConfigurationSchema = type({
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The selected sheet that the filter is applied to.'),
  ),
  Scope: type(FilterVisualScopeSchema).and(
    type('unknown').describe(
      '<p>The scope of the applied entities. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_VISUALS</code> </p> </li> <li> <p> <code>SELECTED_VISUALS</code> </p> </li> </ul>',
    ),
  ),
  'VisualIds?': type(FilteredVisualsListSchema).and(
    type('unknown').describe('The selected visuals that the filter is applied to.'),
  ),
}).describe('The filter that is applied to the options.')

export type SheetVisualScopingConfigurationSchema =
  typeof SheetVisualScopingConfigurationSchema.infer

export const SheetVisualScopingConfigurationsSchema = type(
  type(SheetVisualScopingConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type SheetVisualScopingConfigurationsSchema =
  typeof SheetVisualScopingConfigurationsSchema.infer

export const SelectedSheetsFilterScopeConfigurationSchema = type({
  'SheetVisualScopingConfigurations?': type(SheetVisualScopingConfigurationsSchema).and(
    type('unknown').describe(
      'The sheet ID and visual IDs of the sheet and visuals that the filter is applied to.',
    ),
  ),
}).describe(
  '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type SelectedSheetsFilterScopeConfigurationSchema =
  typeof SelectedSheetsFilterScopeConfigurationSchema.infer

export const FilterScopeConfigurationSchema = type({
  'SelectedSheets?': type(SelectedSheetsFilterScopeConfigurationSchema).and(
    type('unknown').describe('The configuration for applying a filter to specific sheets.'),
  ),
}).describe(
  '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
)

export type FilterScopeConfigurationSchema = typeof FilterScopeConfigurationSchema.infer

export const CrossDatasetTypesSchema = type("'ALL_DATASETS' | 'SINGLE_DATASET'")

export type CrossDatasetTypesSchema = typeof CrossDatasetTypesSchema.infer

export const FilterGroupSchema = type({
  FilterGroupId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The value that uniquely identifies a <code>FilterGroup</code> within a dashboard, template, or analysis.',
    ),
  ),
  Filters: type(FilterListSchema).and(
    type('unknown').describe('The list of filters that are present in a <code>FilterGroup</code>.'),
  ),
  ScopeConfiguration: type(FilterScopeConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration that specifies what scope to apply to a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
    ),
  ),
  'Status?': type(WidgetStatusSchema).and(
    type('unknown').describe('The status of the <code>FilterGroup</code>.'),
  ),
  CrossDataset: type(CrossDatasetTypesSchema).and(
    type('unknown').describe(
      '<p>The filter new feature which can apply filter group to all data sets. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_DATASETS</code> </p> </li> <li> <p> <code>SINGLE_DATASET</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
)

export type FilterGroupSchema = typeof FilterGroupSchema.infer

export const FilterGroupListSchema = type(type(FilterGroupSchema).array()).and(
  type('unknown[] <= 2000'),
)

export type FilterGroupListSchema = typeof FilterGroupListSchema.infer

export const ColumnRoleSchema = type("'DIMENSION' | 'MEASURE'")

export type ColumnRoleSchema = typeof ColumnRoleSchema.infer

export const ColumnConfigurationSchema = type({
  Column: type(ColumnIdentifierSchema).and(type('unknown').describe('The column.')),
  'FormatConfiguration?': type(FormatConfigurationSchema).and(
    type('unknown').describe('The format configuration of a column.'),
  ),
  'Role?': type(ColumnRoleSchema).and(type('unknown').describe('The role of the column.')),
}).describe('The general configuration of a column.')

export type ColumnConfigurationSchema = typeof ColumnConfigurationSchema.infer

export const ColumnConfigurationListSchema = type(type(ColumnConfigurationSchema).array()).and(
  type('unknown[] <= 200'),
)

export type ColumnConfigurationListSchema = typeof ColumnConfigurationListSchema.infer

export const DefaultGridLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(GridLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('Determines the screen canvas size options for a grid layout.'),
  ),
}).describe('The options that determine the default settings for a grid layout configuration.')

export type DefaultGridLayoutConfigurationSchema = typeof DefaultGridLayoutConfigurationSchema.infer

export const DefaultFreeFormLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(FreeFormLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe('Determines the screen canvas size options for a free-form layout.'),
  ),
}).describe('The options that determine the default settings of a free-form layout configuration.')

export type DefaultFreeFormLayoutConfigurationSchema =
  typeof DefaultFreeFormLayoutConfigurationSchema.infer

export const DefaultInteractiveLayoutConfigurationSchema = type({
  'Grid?': type(DefaultGridLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a grid layout configuration.',
    ),
  ),
  'FreeForm?': type(DefaultFreeFormLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings of a free-form layout configuration.',
    ),
  ),
}).describe('The options that determine the default settings for interactive layout configuration.')

export type DefaultInteractiveLayoutConfigurationSchema =
  typeof DefaultInteractiveLayoutConfigurationSchema.infer

export const DefaultSectionBasedLayoutConfigurationSchema = type({
  CanvasSizeOptions: type(SectionBasedLayoutCanvasSizeOptionsSchema).and(
    type('unknown').describe(
      'Determines the screen canvas size options for a section-based layout.',
    ),
  ),
}).describe(
  'The options that determine the default settings for a section-based layout configuration.',
)

export type DefaultSectionBasedLayoutConfigurationSchema =
  typeof DefaultSectionBasedLayoutConfigurationSchema.infer

export const DefaultPaginatedLayoutConfigurationSchema = type({
  'SectionBased?': type(DefaultSectionBasedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a section-based layout configuration.',
    ),
  ),
}).describe('The options that determine the default settings for a paginated layout configuration.')

export type DefaultPaginatedLayoutConfigurationSchema =
  typeof DefaultPaginatedLayoutConfigurationSchema.infer

export const DefaultNewSheetConfigurationSchema = type({
  'InteractiveLayoutConfiguration?': type(DefaultInteractiveLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for interactive layout configuration.',
    ),
  ),
  'PaginatedLayoutConfiguration?': type(DefaultPaginatedLayoutConfigurationSchema).and(
    type('unknown').describe(
      'The options that determine the default settings for a paginated layout configuration.',
    ),
  ),
  'SheetContentType?': type(SheetContentTypeSchema).and(
    type('unknown').describe('The option that determines the sheet content type.'),
  ),
}).describe('The configuration for default new sheet settings.')

export type DefaultNewSheetConfigurationSchema = typeof DefaultNewSheetConfigurationSchema.infer

export const AnalysisDefaultsSchema = type({
  DefaultNewSheetConfiguration: type(DefaultNewSheetConfigurationSchema).and(
    type('unknown').describe('The configuration for default new sheet settings.'),
  ),
}).describe('The configuration for default analysis settings.')

export type AnalysisDefaultsSchema = typeof AnalysisDefaultsSchema.infer

export const UnsupportedUserEditionExceptionSchema = type('unknown')

export type UnsupportedUserEditionExceptionSchema =
  typeof UnsupportedUserEditionExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown')

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const CreateDashboardResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN of the dashboard.')),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the dashboard, including the version number of the first version that is created.',
    ),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the dashboard creation request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateDashboardResponseSchema = typeof CreateDashboardResponseSchema.infer

export const DashboardSourceTemplateSchema = type({
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe('Dataset references.'),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).describe('Dashboard source template.')

export type DashboardSourceTemplateSchema = typeof DashboardSourceTemplateSchema.infer

export const DashboardBehaviorSchema = type("'ENABLED' | 'DISABLED'")

export type DashboardBehaviorSchema = typeof DashboardBehaviorSchema.infer

export const AdHocFilteringOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('Availability status.'),
  ),
}).describe('An ad hoc (one-time) filtering option.')

export type AdHocFilteringOptionSchema = typeof AdHocFilteringOptionSchema.infer

export const ExportToCSVOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('Availability status.'),
  ),
}).describe('Export to .csv option.')

export type ExportToCSVOptionSchema = typeof ExportToCSVOptionSchema.infer

export const DashboardUIStateSchema = type("'EXPANDED' | 'COLLAPSED'")

export type DashboardUIStateSchema = typeof DashboardUIStateSchema.infer

export const SheetControlsOptionSchema = type({
  'VisibilityState?': type(DashboardUIStateSchema).and(
    type('unknown').describe('Visibility state.'),
  ),
}).describe('Sheet controls option.')

export type SheetControlsOptionSchema = typeof SheetControlsOptionSchema.infer

export const ExportHiddenFieldsOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the export hidden fields options of a dashbaord.'),
  ),
}).describe('Determines if hidden fields are included in an exported dashboard.')

export type ExportHiddenFieldsOptionSchema = typeof ExportHiddenFieldsOptionSchema.infer

export const DashboardVisualPublishOptionsSchema = type({
  'ExportHiddenFieldsOption?': type(ExportHiddenFieldsOptionSchema).and(
    type('unknown').describe('Determines if hidden fields are included in an exported dashboard.'),
  ),
}).describe('The visual publish options of a visual in a dashboard')

export type DashboardVisualPublishOptionsSchema = typeof DashboardVisualPublishOptionsSchema.infer

export const SheetLayoutElementMaximizationOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the sheet layout maximization options of a dashbaord.'),
  ),
}).describe('The sheet layout maximization options of a dashbaord.')

export type SheetLayoutElementMaximizationOptionSchema =
  typeof SheetLayoutElementMaximizationOptionSchema.infer

export const VisualMenuOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe("The availaiblity status of a visual's menu options."),
  ),
}).describe('The menu options for a visual.')

export type VisualMenuOptionSchema = typeof VisualMenuOptionSchema.infer

export const VisualAxisSortOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe("The availaiblity status of a visual's axis sort options."),
  ),
}).describe('The axis sort options for a visual.')

export type VisualAxisSortOptionSchema = typeof VisualAxisSortOptionSchema.infer

export const ExportWithHiddenFieldsOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the export with hidden fields options.'),
  ),
}).describe('Determines whether or not hidden fields are visible on exported dashbaords.')

export type ExportWithHiddenFieldsOptionSchema = typeof ExportWithHiddenFieldsOptionSchema.infer

export const DataPointDrillUpDownOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the drill down options of data points.'),
  ),
}).describe('The drill down options for data points in a dashbaord.')

export type DataPointDrillUpDownOptionSchema = typeof DataPointDrillUpDownOptionSchema.infer

export const DataPointMenuLabelOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the data point menu options.'),
  ),
}).describe('The data point menu options of a dashboard.')

export type DataPointMenuLabelOptionSchema = typeof DataPointMenuLabelOptionSchema.infer

export const DataPointTooltipOptionSchema = type({
  'AvailabilityStatus?': type(DashboardBehaviorSchema).and(
    type('unknown').describe('The status of the data point tool tip options.'),
  ),
}).describe('The data point tooltip options.')

export type DataPointTooltipOptionSchema = typeof DataPointTooltipOptionSchema.infer

export const ResourceIdSchema = type('string')

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const CreateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'IngestionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'IngestionId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateDataSetResponseSchema = typeof CreateDataSetResponseSchema.infer

export const RelationalTableCatalogSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type RelationalTableCatalogSchema = typeof RelationalTableCatalogSchema.infer

export const RelationalTableSchemaSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type RelationalTableSchemaSchema = typeof RelationalTableSchemaSchema.infer

export const RelationalTableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RelationalTableNameSchema = typeof RelationalTableNameSchema.infer

export const InputColumnDataTypeSchema = type(
  "'STRING' | 'INTEGER' | 'DECIMAL' | 'DATETIME' | 'BIT' | 'BOOLEAN' | 'JSON'",
)

export type InputColumnDataTypeSchema = typeof InputColumnDataTypeSchema.infer

export const InputColumnSchema = type({
  Name: type(ColumnNameSchema).and(
    type('unknown').describe('The name of this column in the underlying data source.'),
  ),
  Type: type(InputColumnDataTypeSchema).and(
    type('unknown').describe('The data type of the column.'),
  ),
}).describe('Metadata for a column that is used as the input of a transform operation.')

export type InputColumnSchema = typeof InputColumnSchema.infer

export const InputColumnListSchema = type(type(InputColumnSchema).array()).and(
  type('1 <= unknown[] <= 2048'),
)

export type InputColumnListSchema = typeof InputColumnListSchema.infer

export const RelationalTableSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data source.'),
  ),
  'Catalog?': type(RelationalTableCatalogSchema).and(
    type('unknown').describe('The catalog associated with a table.'),
  ),
  'Schema?': type(RelationalTableSchemaSchema).and(
    type('unknown').describe(
      'The schema name. This name applies to certain relational database engines.',
    ),
  ),
  Name: type(RelationalTableNameSchema).and(
    type('unknown').describe('The name of the relational table.'),
  ),
  InputColumns: type(InputColumnListSchema).and(
    type('unknown').describe('The column schema of the table.'),
  ),
}).describe('A physical table type for relational data sources.')

export type RelationalTableSchema = typeof RelationalTableSchema.infer

export const CustomSqlNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomSqlNameSchema = typeof CustomSqlNameSchema.infer

export const SqlQuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type SqlQuerySchema = typeof SqlQuerySchema.infer

export const CustomSqlSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  Name: type(CustomSqlNameSchema).and(
    type('unknown').describe('A display name for the SQL query result.'),
  ),
  SqlQuery: type(SqlQuerySchema).and(type('unknown').describe('The SQL query.')),
  'Columns?': type(InputColumnListSchema).and(
    type('unknown').describe('The column schema from the SQL query result set.'),
  ),
}).describe('A physical table type built from the results of the custom SQL query.')

export type CustomSqlSchema = typeof CustomSqlSchema.infer

export const FileFormatSchema = type("'CSV' | 'TSV' | 'CLF' | 'ELF' | 'XLSX' | 'JSON'")

export type FileFormatSchema = typeof FileFormatSchema.infer

export const PositiveIntegerSchema = type('number.integer >= 1')

export type PositiveIntegerSchema = typeof PositiveIntegerSchema.infer

export const TextQualifierSchema = type("'DOUBLE_QUOTE' | 'SINGLE_QUOTE'")

export type TextQualifierSchema = typeof TextQualifierSchema.infer

export const DelimiterSchema = type('string').narrow(
  (data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'),
)

export type DelimiterSchema = typeof DelimiterSchema.infer

export const UploadSettingsSchema = type({
  'Format?': type(FileFormatSchema).and(type('unknown').describe('File format.')),
  'StartFromRow?': type(PositiveIntegerSchema).and(
    type('unknown').describe('A row number to start reading data from.'),
  ),
  'ContainsHeader?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the file has a header row, or the files each have a header row.',
    ),
  ),
  'TextQualifier?': type(TextQualifierSchema).and(type('unknown').describe('Text qualifier.')),
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe('The delimiter between values in the file.'),
  ),
}).describe('Information about the format for a source file or files.')

export type UploadSettingsSchema = typeof UploadSettingsSchema.infer

export const S3SourceSchema = type({
  DataSourceArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data source.'),
  ),
  'UploadSettings?': type(UploadSettingsSchema).and(
    type('unknown').describe('Information about the format for the S3 source file or files.'),
  ),
  InputColumns: type(InputColumnListSchema).and(
    type('unknown').describe(
      "<p>A physical table type for an S3 data source.</p> <note> <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p> </note>",
    ),
  ),
}).describe('A physical table type for an S3 data source.')

export type S3SourceSchema = typeof S3SourceSchema.infer

export const PhysicalTableSchema = type({
  'RelationalTable?': type(RelationalTableSchema).and(
    type('unknown').describe('A physical table type for relational data sources.'),
  ),
  'CustomSql?': type(CustomSqlSchema).and(
    type('unknown').describe(
      'A physical table type built from the results of the custom SQL query.',
    ),
  ),
  'S3Source?': type(S3SourceSchema).and(
    type('unknown').describe('A physical table type for as S3 data source.'),
  ),
}).describe(
  'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type PhysicalTableSchema = typeof PhysicalTableSchema.infer

export const LogicalTableAliasSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type LogicalTableAliasSchema = typeof LogicalTableAliasSchema.infer

export const ProjectedColumnListSchema = type(type(StringSchema).array()).and(
  type('1 <= unknown[] <= 2000'),
)

export type ProjectedColumnListSchema = typeof ProjectedColumnListSchema.infer

export const ProjectOperationSchema = type({
  ProjectedColumns: type(ProjectedColumnListSchema).and(
    type('unknown').describe('Projected columns.'),
  ),
}).describe(
  'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
)

export type ProjectOperationSchema = typeof ProjectOperationSchema.infer

export const FilterOperationSchema = type({
  ConditionExpression: type(ExpressionSchema).and(
    type('unknown').describe(
      'An expression that must evaluate to a Boolean value. Rows for which the expression evaluates to true are kept in the dataset.',
    ),
  ),
}).describe('A transform operation that filters rows based on a condition.')

export type FilterOperationSchema = typeof FilterOperationSchema.infer

export const ColumnIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ColumnIdSchema = typeof ColumnIdSchema.infer

export const CalculatedColumnSchema = type({
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('Column name.')),
  ColumnId: type(ColumnIdSchema).and(
    type('unknown').describe(
      'A unique ID to identify a calculated column. During a dataset update, if the column ID of a calculated column matches that of an existing calculated column, Amazon QuickSight preserves the existing calculated column.',
    ),
  ),
  Expression: type(ExpressionSchema).and(
    type('unknown').describe('An expression that defines the calculated column.'),
  ),
}).describe('A calculated column for a dataset.')

export type CalculatedColumnSchema = typeof CalculatedColumnSchema.infer

export const CalculatedColumnListSchema = type(type(CalculatedColumnSchema).array()).and(
  type('1 <= unknown[] <= 128'),
)

export type CalculatedColumnListSchema = typeof CalculatedColumnListSchema.infer

export const CreateColumnsOperationSchema = type({
  Columns: type(CalculatedColumnListSchema).and(
    type('unknown').describe('Calculated columns to create.'),
  ),
}).describe(
  'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
)

export type CreateColumnsOperationSchema = typeof CreateColumnsOperationSchema.infer

export const RenameColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The name of the column to be renamed.'),
  ),
  NewColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The new name for the column.'),
  ),
}).describe('A transform operation that renames a column.')

export type RenameColumnOperationSchema = typeof RenameColumnOperationSchema.infer

export const ColumnDataTypeSchema = type("'STRING' | 'INTEGER' | 'DECIMAL' | 'DATETIME'")

export type ColumnDataTypeSchema = typeof ColumnDataTypeSchema.infer

export const TypeCastFormatSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
)

export type TypeCastFormatSchema = typeof TypeCastFormatSchema.infer

export const CastColumnTypeOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(type('unknown').describe('Column name.')),
  NewColumnType: type(ColumnDataTypeSchema).and(type('unknown').describe('New column data type.')),
  'Format?': type(TypeCastFormatSchema).and(
    type('unknown').describe(
      'When casting a column from string to datetime type, you can supply a string in a format supported by Amazon QuickSight to denote the source data format.',
    ),
  ),
}).describe('A transform operation that casts a column to a different type.')

export type CastColumnTypeOperationSchema = typeof CastColumnTypeOperationSchema.infer

export const GeoSpatialDataRoleSchema = type(
  "'COUNTRY' | 'STATE' | 'COUNTY' | 'CITY' | 'POSTCODE' | 'LONGITUDE' | 'LATITUDE'",
)

export type GeoSpatialDataRoleSchema = typeof GeoSpatialDataRoleSchema.infer

export const ColumnDescriptiveTextSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type ColumnDescriptiveTextSchema = typeof ColumnDescriptiveTextSchema.infer

export const ColumnDescriptionSchema = type({
  'Text?': type(ColumnDescriptiveTextSchema).and(
    type('unknown').describe('The text of a description for a column.'),
  ),
}).describe('Metadata that contains a description for a column.')

export type ColumnDescriptionSchema = typeof ColumnDescriptionSchema.infer

export const ColumnTagSchema = type({
  'ColumnGeographicRole?': type(GeoSpatialDataRoleSchema).and(
    type('unknown').describe('A geospatial role for a column.'),
  ),
  'ColumnDescription?': type(ColumnDescriptionSchema).and(
    type('unknown').describe('A description for a column.'),
  ),
}).describe(
  'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type ColumnTagSchema = typeof ColumnTagSchema.infer

export const ColumnTagListSchema = type(type(ColumnTagSchema).array()).and(
  type('1 <= unknown[] <= 16'),
)

export type ColumnTagListSchema = typeof ColumnTagListSchema.infer

export const TagColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The column that this operation acts on.'),
  ),
  Tags: type(ColumnTagListSchema).and(
    type('unknown').describe(
      '<p>The dataset column tag, currently only used for geospatial type tagging.</p> <note> <p>This is not tags for the Amazon Web Services tagging feature.</p> </note>',
    ),
  ),
}).describe('A transform operation that tags a column with additional information.')

export type TagColumnOperationSchema = typeof TagColumnOperationSchema.infer

export const ColumnTagNameSchema = type("'COLUMN_GEOGRAPHIC_ROLE' | 'COLUMN_DESCRIPTION'")

export type ColumnTagNameSchema = typeof ColumnTagNameSchema.infer

export const ColumnTagNamesSchema = type(ColumnTagNameSchema).array()

export type ColumnTagNamesSchema = typeof ColumnTagNamesSchema.infer

export const UntagColumnOperationSchema = type({
  ColumnName: type(ColumnNameSchema).and(
    type('unknown').describe('The column that this operation acts on.'),
  ),
  TagNames: type(ColumnTagNamesSchema).and(
    type('unknown').describe('The column tags to remove from this column.'),
  ),
}).describe('A transform operation that removes tags associated with a column.')

export type UntagColumnOperationSchema = typeof UntagColumnOperationSchema.infer

export const TransformOperationSchema = type({
  'ProjectOperation?': type(ProjectOperationSchema).and(
    type('unknown').describe(
      'An operation that projects columns. Operations that come after a projection can only refer to projected columns.',
    ),
  ),
  'FilterOperation?': type(FilterOperationSchema).and(
    type('unknown').describe('An operation that filters rows based on some condition.'),
  ),
  'CreateColumnsOperation?': type(CreateColumnsOperationSchema).and(
    type('unknown').describe(
      'An operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
    ),
  ),
  'RenameColumnOperation?': type(RenameColumnOperationSchema).and(
    type('unknown').describe('An operation that renames a column.'),
  ),
  'CastColumnTypeOperation?': type(CastColumnTypeOperationSchema).and(
    type('unknown').describe('A transform operation that casts a column to a different type.'),
  ),
  'TagColumnOperation?': type(TagColumnOperationSchema).and(
    type('unknown').describe('An operation that tags a column with additional information.'),
  ),
  'UntagColumnOperation?': UntagColumnOperationSchema,
}).describe(
  'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type TransformOperationSchema = typeof TransformOperationSchema.infer

export const TransformOperationListSchema = type(type(TransformOperationSchema).array()).and(
  type('1 <= unknown[] <= 2048'),
)

export type TransformOperationListSchema = typeof TransformOperationListSchema.infer

export const LogicalTableIdSchema = type('string')
  .and(/[0-9a-zA-Z-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type LogicalTableIdSchema = typeof LogicalTableIdSchema.infer

export const JoinKeyPropertiesSchema = type({
  'UniqueKey?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates that a row in a table is uniquely identified by the columns in a join key. This is used by Amazon QuickSight to optimize query performance.',
    ),
  ),
}).describe('Properties associated with the columns participating in a join.')

export type JoinKeyPropertiesSchema = typeof JoinKeyPropertiesSchema.infer

export const JoinTypeSchema = type("'INNER' | 'OUTER' | 'LEFT' | 'RIGHT'")

export type JoinTypeSchema = typeof JoinTypeSchema.infer

export const OnClauseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type OnClauseSchema = typeof OnClauseSchema.infer

export const JoinInstructionSchema = type({
  LeftOperand: type(LogicalTableIdSchema).and(
    type('unknown').describe('The operand on the left side of a join.'),
  ),
  RightOperand: type(LogicalTableIdSchema).and(
    type('unknown').describe('The operand on the right side of a join.'),
  ),
  'LeftJoinKeyProperties?': type(JoinKeyPropertiesSchema).and(
    type('unknown').describe('Join key properties of the left operand.'),
  ),
  'RightJoinKeyProperties?': type(JoinKeyPropertiesSchema).and(
    type('unknown').describe('Join key properties of the right operand.'),
  ),
  Type: type(JoinTypeSchema).and(type('unknown').describe('The type of join that it is.')),
  OnClause: type(OnClauseSchema).and(
    type('unknown').describe(
      'The join instructions provided in the <code>ON</code> clause of a join.',
    ),
  ),
}).describe('The instructions associated with a join. ')

export type JoinInstructionSchema = typeof JoinInstructionSchema.infer

export const PhysicalTableIdSchema = type('string')
  .and(/[0-9a-zA-Z-]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type PhysicalTableIdSchema = typeof PhysicalTableIdSchema.infer

export const LogicalTableSourceSchema = type({
  'JoinInstruction?': type(JoinInstructionSchema).and(
    type('unknown').describe('Specifies the result of a join of two logical tables.'),
  ),
  'PhysicalTableId?': type(PhysicalTableIdSchema).and(
    type('unknown').describe('Physical table ID.'),
  ),
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Number (ARN) of the parent dataset.'),
  ),
}).describe(
  'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type LogicalTableSourceSchema = typeof LogicalTableSourceSchema.infer

export const LogicalTableSchema = type({
  Alias: type(LogicalTableAliasSchema).and(
    type('unknown').describe('A display name for the logical table.'),
  ),
  'DataTransforms?': type(TransformOperationListSchema).and(
    type('unknown').describe(
      'Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. ',
    ),
  ),
  Source: type(LogicalTableSourceSchema).and(
    type('unknown').describe('Source of this logical table.'),
  ),
}).describe(
  'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
)

export type LogicalTableSchema = typeof LogicalTableSchema.infer

export const ColumnGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ColumnGroupNameSchema = typeof ColumnGroupNameSchema.infer

export const GeoSpatialCountryCodeSchema = type("'US'")

export type GeoSpatialCountryCodeSchema = typeof GeoSpatialCountryCodeSchema.infer

export const ColumnListSchema = type(type(ColumnNameSchema).array()).and(
  type('1 <= unknown[] <= 16'),
)

export type ColumnListSchema = typeof ColumnListSchema.infer

export const GeoSpatialColumnGroupSchema = type({
  Name: type(ColumnGroupNameSchema).and(
    type('unknown').describe('A display name for the hierarchy.'),
  ),
  'CountryCode?': type(GeoSpatialCountryCodeSchema).and(type('unknown').describe('Country code.')),
  Columns: type(ColumnListSchema).and(type('unknown').describe('Columns in this hierarchy.')),
}).describe('Geospatial column group that denotes a hierarchy.')

export type GeoSpatialColumnGroupSchema = typeof GeoSpatialColumnGroupSchema.infer

export const ColumnGroupSchema = type({
  'GeoSpatialColumnGroup?': type(GeoSpatialColumnGroupSchema).and(
    type('unknown').describe('Geospatial column group that denotes a hierarchy.'),
  ),
}).describe(
  'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type ColumnGroupSchema = typeof ColumnGroupSchema.infer

export const FieldFolderDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
)

export type FieldFolderDescriptionSchema = typeof FieldFolderDescriptionSchema.infer

export const FolderColumnListSchema = type(type(StringSchema).array()).and(
  type('unknown[] <= 5000'),
)

export type FolderColumnListSchema = typeof FolderColumnListSchema.infer

export const FieldFolderSchema = type({
  'description?': type(FieldFolderDescriptionSchema).and(
    type('unknown').describe('The description for a field folder.'),
  ),
  'columns?': type(FolderColumnListSchema).and(
    type('unknown').describe('A folder has a list of columns. A column can only be in one folder.'),
  ),
}).describe('A FieldFolder element is a folder that contains fields and nested subfolders.')

export type FieldFolderSchema = typeof FieldFolderSchema.infer

export const RowLevelPermissionPolicySchema = type("'GRANT_ACCESS' | 'DENY_ACCESS'")

export type RowLevelPermissionPolicySchema = typeof RowLevelPermissionPolicySchema.infer

export const RowLevelPermissionFormatVersionSchema = type("'VERSION_1' | 'VERSION_2'")

export type RowLevelPermissionFormatVersionSchema =
  typeof RowLevelPermissionFormatVersionSchema.infer

export const StatusSchema = type("'ENABLED' | 'DISABLED'")

export type StatusSchema = typeof StatusSchema.infer

export const SessionTagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SessionTagKeySchema = typeof SessionTagKeySchema.infer

export const RowLevelPermissionTagDelimiterSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
)

export type RowLevelPermissionTagDelimiterSchema = typeof RowLevelPermissionTagDelimiterSchema.infer

export const SessionTagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SessionTagValueSchema = typeof SessionTagValueSchema.infer

export const RowLevelPermissionTagRuleSchema = type({
  TagKey: type(SessionTagKeySchema).and(type('unknown').describe('The unique key for a tag.')),
  ColumnName: type(StringSchema).and(
    type('unknown').describe('The column name that a tag key is assigned to.'),
  ),
  'TagMultiValueDelimiter?': type(RowLevelPermissionTagDelimiterSchema).and(
    type('unknown').describe(
      'A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.',
    ),
  ),
  'MatchAllValue?': type(SessionTagValueSchema).and(
    type('unknown').describe(
      'A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.',
    ),
  ),
}).describe('A set of rules associated with a tag.')

export type RowLevelPermissionTagRuleSchema = typeof RowLevelPermissionTagRuleSchema.infer

export const RowLevelPermissionTagRuleListSchema = type(
  type(RowLevelPermissionTagRuleSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type RowLevelPermissionTagRuleListSchema = typeof RowLevelPermissionTagRuleListSchema.infer

export const RowLevelPermissionTagRuleConfigurationSchema = type(
  type(SessionTagKeySchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type RowLevelPermissionTagRuleConfigurationSchema =
  typeof RowLevelPermissionTagRuleConfigurationSchema.infer

export const RowLevelPermissionTagRuleConfigurationListSchema = type(
  type(RowLevelPermissionTagRuleConfigurationSchema).array(),
).and(type('1 <= unknown[] <= 50'))

export type RowLevelPermissionTagRuleConfigurationListSchema =
  typeof RowLevelPermissionTagRuleConfigurationListSchema.infer

export const PrincipalListSchema = type(type(StringSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type PrincipalListSchema = typeof PrincipalListSchema.infer

export const ColumnNameListSchema = type(type(StringSchema).array()).and(type('unknown[] >= 1'))

export type ColumnNameListSchema = typeof ColumnNameListSchema.infer

export const ColumnLevelPermissionRuleSchema = type({
  'Principals?': type(PrincipalListSchema).and(
    type('unknown').describe(
      'An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.',
    ),
  ),
  'ColumnNames?': type(ColumnNameListSchema).and(
    type('unknown').describe('An array of column names.'),
  ),
}).describe(
  'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
)

export type ColumnLevelPermissionRuleSchema = typeof ColumnLevelPermissionRuleSchema.infer

export const CreateDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of creating the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateDataSourceResponseSchema = typeof CreateDataSourceResponseSchema.infer

export const DomainSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type DomainSchema = typeof DomainSchema.infer

export const AmazonElasticsearchParametersSchema = type({
  Domain: type(DomainSchema).and(type('unknown').describe('The OpenSearch domain.')),
}).describe('The parameters for OpenSearch.')

export type AmazonElasticsearchParametersSchema = typeof AmazonElasticsearchParametersSchema.infer

export const WorkGroupSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type WorkGroupSchema = typeof WorkGroupSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RoleArnSchema = typeof RoleArnSchema.infer

export const AthenaParametersSchema = type({
  'WorkGroup?': type(WorkGroupSchema).and(
    type('unknown').describe('The workgroup that Amazon Athena uses.'),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.',
    ),
  ),
}).describe('Parameters for Amazon Athena.')

export type AthenaParametersSchema = typeof AthenaParametersSchema.infer

export const HostSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HostSchema = typeof HostSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type PortSchema = typeof PortSchema.infer

export const DatabaseSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DatabaseSchema = typeof DatabaseSchema.infer

export const AuroraParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('Parameters for Amazon Aurora.')

export type AuroraParametersSchema = typeof AuroraParametersSchema.infer

export const AuroraPostgreSqlParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The Amazon Aurora PostgreSQL-Compatible host to connect to.'),
  ),
  Port: type(PortSchema).and(
    type('unknown').describe('The port that Amazon Aurora PostgreSQL is listening on.'),
  ),
  Database: type(DatabaseSchema).and(
    type('unknown').describe('The Amazon Aurora PostgreSQL database to connect to.'),
  ),
}).describe('Parameters for Amazon Aurora PostgreSQL-Compatible Edition.')

export type AuroraPostgreSqlParametersSchema = typeof AuroraPostgreSqlParametersSchema.infer

export const DataSetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DataSetNameSchema = typeof DataSetNameSchema.infer

export const AwsIotAnalyticsParametersSchema = type({
  DataSetName: type(DataSetNameSchema).and(type('unknown').describe('Dataset name.')),
}).describe('The parameters for IoT Analytics.')

export type AwsIotAnalyticsParametersSchema = typeof AwsIotAnalyticsParametersSchema.infer

export const SiteBaseUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type SiteBaseUrlSchema = typeof SiteBaseUrlSchema.infer

export const JiraParametersSchema = type({
  SiteBaseUrl: type(SiteBaseUrlSchema).and(
    type('unknown').describe('The base URL of the Jira site.'),
  ),
}).describe('The parameters for Jira.')

export type JiraParametersSchema = typeof JiraParametersSchema.infer

export const MariaDbParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for MariaDB.')

export type MariaDbParametersSchema = typeof MariaDbParametersSchema.infer

export const MySqlParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for MySQL.')

export type MySqlParametersSchema = typeof MySqlParametersSchema.infer

export const OracleParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('An Oracle host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for Oracle.')

export type OracleParametersSchema = typeof OracleParametersSchema.infer

export const PostgreSqlParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for PostgreSQL.')

export type PostgreSqlParametersSchema = typeof PostgreSqlParametersSchema.infer

export const CatalogSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type CatalogSchema = typeof CatalogSchema.infer

export const PrestoParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Catalog: type(CatalogSchema).and(type('unknown').describe('Catalog.')),
}).describe('The parameters for Presto.')

export type PrestoParametersSchema = typeof PrestoParametersSchema.infer

export const InstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type InstanceIdSchema = typeof InstanceIdSchema.infer

export const RdsParametersSchema = type({
  InstanceId: type(InstanceIdSchema).and(type('unknown').describe('Instance ID.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for Amazon RDS.')

export type RdsParametersSchema = typeof RdsParametersSchema.infer

export const OptionalPortSchema = type('number.integer >= 0 & number.integer <= 65535')

export type OptionalPortSchema = typeof OptionalPortSchema.infer

export const ClusterIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClusterIdSchema = typeof ClusterIdSchema.infer

export const RedshiftParametersSchema = type({
  'Host?': type(HostSchema).and(
    type('unknown').describe(
      'Host. This field can be blank if <code>ClusterId</code> is provided.',
    ),
  ),
  'Port?': type(OptionalPortSchema).and(
    type('unknown').describe(
      'Port. This field can be blank if the <code>ClusterId</code> is provided.',
    ),
  ),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
  'ClusterId?': type(ClusterIdSchema).and(
    type('unknown').describe(
      'Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are provided.',
    ),
  ),
}).describe(
  'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
)

export type RedshiftParametersSchema = typeof RedshiftParametersSchema.infer

export const S3BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3BucketSchema = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3KeySchema = typeof S3KeySchema.infer

export const ManifestFileLocationSchema = type({
  Bucket: type(S3BucketSchema).and(type('unknown').describe('Amazon S3 bucket.')),
  Key: type(S3KeySchema).and(type('unknown').describe('Amazon S3 key that identifies an object.')),
}).describe('Amazon S3 manifest file location.')

export type ManifestFileLocationSchema = typeof ManifestFileLocationSchema.infer

export const S3ParametersSchema = type({
  ManifestFileLocation: type(ManifestFileLocationSchema).and(
    type('unknown').describe(
      'Location of the Amazon S3 manifest file. This is NULL if the manifest file was uploaded into Amazon QuickSight.',
    ),
  ),
  'RoleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.',
    ),
  ),
}).describe('The parameters for S3.')

export type S3ParametersSchema = typeof S3ParametersSchema.infer

export const ServiceNowParametersSchema = type({
  SiteBaseUrl: type(SiteBaseUrlSchema).and(type('unknown').describe('URL of the base site.')),
}).describe('The parameters for ServiceNow.')

export type ServiceNowParametersSchema = typeof ServiceNowParametersSchema.infer

export const WarehouseSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type WarehouseSchema = typeof WarehouseSchema.infer

export const SnowflakeParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
  Warehouse: type(WarehouseSchema).and(type('unknown').describe('Warehouse.')),
}).describe('The parameters for Snowflake.')

export type SnowflakeParametersSchema = typeof SnowflakeParametersSchema.infer

export const SparkParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
}).describe('The parameters for Spark.')

export type SparkParametersSchema = typeof SparkParametersSchema.infer

export const SqlServerParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for SQL Server.')

export type SqlServerParametersSchema = typeof SqlServerParametersSchema.infer

export const TeradataParametersSchema = type({
  Host: type(HostSchema).and(type('unknown').describe('Host.')),
  Port: type(PortSchema).and(type('unknown').describe('Port.')),
  Database: type(DatabaseSchema).and(type('unknown').describe('Database.')),
}).describe('The parameters for Teradata.')

export type TeradataParametersSchema = typeof TeradataParametersSchema.infer

export const QuerySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type QuerySchema = typeof QuerySchema.infer

export const TwitterParametersSchema = type({
  Query: type(QuerySchema).and(type('unknown').describe('Twitter query string.')),
  MaxRows: type(PositiveIntegerSchema).and(
    type('unknown').describe('Maximum number of rows to query Twitter.'),
  ),
}).describe('The parameters for Twitter.')

export type TwitterParametersSchema = typeof TwitterParametersSchema.infer

export const AmazonOpenSearchParametersSchema = type({
  Domain: type(DomainSchema).and(type('unknown').describe('The OpenSearch domain.')),
}).describe('The parameters for OpenSearch.')

export type AmazonOpenSearchParametersSchema = typeof AmazonOpenSearchParametersSchema.infer

export const ExasolParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The hostname or IP address of the Exasol data source.'),
  ),
  Port: type(PortSchema).and(type('unknown').describe('The port for the Exasol data source.')),
}).describe('The required parameters for connecting to an Exasol data source.')

export type ExasolParametersSchema = typeof ExasolParametersSchema.infer

export const SqlEndpointPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SqlEndpointPathSchema = typeof SqlEndpointPathSchema.infer

export const DatabricksParametersSchema = type({
  Host: type(HostSchema).and(
    type('unknown').describe('The host name of the Databricks data source.'),
  ),
  Port: type(PortSchema).and(type('unknown').describe('The port for the Databricks data source.')),
  SqlEndpointPath: type(SqlEndpointPathSchema).and(
    type('unknown').describe('The HTTP path of the Databricks data source.'),
  ),
}).describe('The required parameters that are needed to connect to a Databricks data source.')

export type DatabricksParametersSchema = typeof DatabricksParametersSchema.infer

export const UsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type UsernameSchema = typeof UsernameSchema.infer

export const PasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PasswordSchema = typeof PasswordSchema.infer

export const DataSourceParametersSchema = type({
  'AmazonElasticsearchParameters?': type(AmazonElasticsearchParametersSchema).and(
    type('unknown').describe('The parameters for OpenSearch.'),
  ),
  'AthenaParameters?': type(AthenaParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Athena.'),
  ),
  'AuroraParameters?': type(AuroraParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Aurora MySQL.'),
  ),
  'AuroraPostgreSqlParameters?': type(AuroraPostgreSqlParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Aurora.'),
  ),
  'AwsIotAnalyticsParameters?': type(AwsIotAnalyticsParametersSchema).and(
    type('unknown').describe('The parameters for IoT Analytics.'),
  ),
  'JiraParameters?': type(JiraParametersSchema).and(
    type('unknown').describe('The parameters for Jira.'),
  ),
  'MariaDbParameters?': type(MariaDbParametersSchema).and(
    type('unknown').describe('The parameters for MariaDB.'),
  ),
  'MySqlParameters?': type(MySqlParametersSchema).and(
    type('unknown').describe('The parameters for MySQL.'),
  ),
  'OracleParameters?': type(OracleParametersSchema).and(
    type('unknown').describe('The parameters for Oracle.'),
  ),
  'PostgreSqlParameters?': type(PostgreSqlParametersSchema).and(
    type('unknown').describe('The parameters for PostgreSQL.'),
  ),
  'PrestoParameters?': type(PrestoParametersSchema).and(
    type('unknown').describe('The parameters for Presto.'),
  ),
  'RdsParameters?': type(RdsParametersSchema).and(
    type('unknown').describe('The parameters for Amazon RDS.'),
  ),
  'RedshiftParameters?': type(RedshiftParametersSchema).and(
    type('unknown').describe('The parameters for Amazon Redshift.'),
  ),
  'S3Parameters?': type(S3ParametersSchema).and(type('unknown').describe('The parameters for S3.')),
  'ServiceNowParameters?': type(ServiceNowParametersSchema).and(
    type('unknown').describe('The parameters for ServiceNow.'),
  ),
  'SnowflakeParameters?': type(SnowflakeParametersSchema).and(
    type('unknown').describe('The parameters for Snowflake.'),
  ),
  'SparkParameters?': type(SparkParametersSchema).and(
    type('unknown').describe('The parameters for Spark.'),
  ),
  'SqlServerParameters?': type(SqlServerParametersSchema).and(
    type('unknown').describe('The parameters for SQL Server.'),
  ),
  'TeradataParameters?': type(TeradataParametersSchema).and(
    type('unknown').describe('The parameters for Teradata.'),
  ),
  'TwitterParameters?': type(TwitterParametersSchema).and(
    type('unknown').describe('The parameters for Twitter.'),
  ),
  'AmazonOpenSearchParameters?': type(AmazonOpenSearchParametersSchema).and(
    type('unknown').describe('The parameters for OpenSearch.'),
  ),
  'ExasolParameters?': type(ExasolParametersSchema).and(
    type('unknown').describe('The parameters for Exasol.'),
  ),
  'DatabricksParameters?': type(DatabricksParametersSchema).and(
    type('unknown').describe(
      'The required parameters that are needed to connect to a Databricks data source.',
    ),
  ),
}).describe(
  'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type DataSourceParametersSchema = typeof DataSourceParametersSchema.infer

export const DataSourceParametersListSchema = type(type(DataSourceParametersSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type DataSourceParametersListSchema = typeof DataSourceParametersListSchema.infer

export const CredentialPairSchema = type({
  Username: type(UsernameSchema).and(type('unknown').describe('User name.')),
  Password: type(PasswordSchema).and(type('unknown').describe('Password.')),
  'AlternateDataSourceParameters?': type(DataSourceParametersListSchema).and(
    type('unknown').describe(
      "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the <code>AlternateDataSourceParameters</code> list is null, the <code>DataSourceParameters</code> originally used with these <code>Credentials</code> is automatically allowed.",
    ),
  ),
}).describe('The combination of user name and password that are used as credentials.')

export type CredentialPairSchema = typeof CredentialPairSchema.infer

export const CopySourceArnSchema = type('string').and(
  /^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\/.+/,
)

export type CopySourceArnSchema = typeof CopySourceArnSchema.infer

export const SecretArnSchema = type('string')
  .and(/^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type SecretArnSchema = typeof SecretArnSchema.infer

export const RestrictiveResourceIdSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RestrictiveResourceIdSchema = typeof RestrictiveResourceIdSchema.infer

export const CreateFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the newly created folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The folder ID for the newly created folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The request ID for the newly created folder.'),
  ),
})

export type CreateFolderResponseSchema = typeof CreateFolderResponseSchema.infer

export const MemberTypeSchema = type("'DASHBOARD' | 'ANALYSIS' | 'DATASET'")

export type MemberTypeSchema = typeof MemberTypeSchema.infer

export const FolderMemberSchema = type({
  'MemberId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of an asset in the folder.'),
  ),
  'MemberType?': type(MemberTypeSchema).and(
    type('unknown').describe('The type of asset that it is.'),
  ),
}).describe('An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.')

export type FolderMemberSchema = typeof FolderMemberSchema.infer

export const CreateFolderMembershipResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderMember?': type(FolderMemberSchema).and(
    type('unknown').describe('Information about the member in the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateFolderMembershipResponseSchema = typeof CreateFolderMembershipResponseSchema.infer

export const GroupNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type GroupNameSchema = typeof GroupNameSchema.infer

export const GroupDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type GroupDescriptionSchema = typeof GroupDescriptionSchema.infer

export const GroupSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the group.'),
  ),
  'GroupName?': type(GroupNameSchema).and(type('unknown').describe('The name of the group.')),
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('The group description.'),
  ),
  'PrincipalId?': type(StringSchema).and(
    type('unknown').describe('The principal ID of the group.'),
  ),
}).describe(
  'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
)

export type GroupSchema = typeof GroupSchema.infer

export const CreateGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
}).describe('The response object for this operation.')

export type CreateGroupResponseSchema = typeof CreateGroupResponseSchema.infer

export const GroupMemberNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type GroupMemberNameSchema = typeof GroupMemberNameSchema.infer

export const GroupMemberSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the group member (user).'),
  ),
  'MemberName?': type(GroupMemberNameSchema).and(
    type('unknown').describe('The name of the group member (user).'),
  ),
}).describe(
  "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
)

export type GroupMemberSchema = typeof GroupMemberSchema.infer

export const CreateGroupMembershipResponseSchema = type({
  'GroupMember?': type(GroupMemberSchema).and(type('unknown').describe('The group member.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateGroupMembershipResponseSchema = typeof CreateGroupMembershipResponseSchema.infer

export const IAMPolicyAssignmentNameSchema = type('string')
  .and(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type IAMPolicyAssignmentNameSchema = typeof IAMPolicyAssignmentNameSchema.infer

export const AssignmentStatusSchema = type("'ENABLED' | 'DRAFT' | 'DISABLED'")

export type AssignmentStatusSchema = typeof AssignmentStatusSchema.infer

export const IdentityNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type IdentityNameSchema = typeof IdentityNameSchema.infer

export const IdentityNameListSchema = type(IdentityNameSchema).array()

export type IdentityNameListSchema = typeof IdentityNameListSchema.infer

export const IdentityMapSchema = type({ '[string]': IdentityNameListSchema })

export type IdentityMapSchema = typeof IdentityMapSchema.infer

export const CreateIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe(
      'The name of the assignment. This name must be unique within the Amazon Web Services account.',
    ),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('The ID for the assignment.')),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy that is applied to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateIAMPolicyAssignmentResponseSchema =
  typeof CreateIAMPolicyAssignmentResponseSchema.infer

export const ConcurrentUpdatingExceptionSchema = type('unknown')

export type ConcurrentUpdatingExceptionSchema = typeof ConcurrentUpdatingExceptionSchema.infer

export const IngestionStatusSchema = type(
  "'INITIALIZED' | 'QUEUED' | 'RUNNING' | 'FAILED' | 'COMPLETED' | 'CANCELLED'",
)

export type IngestionStatusSchema = typeof IngestionStatusSchema.infer

export const CreateIngestionResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the data ingestion.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('An ID for the ingestion.')),
  'IngestionStatus?': type(IngestionStatusSchema).and(
    type('unknown').describe('The ingestion status.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateIngestionResponseSchema = typeof CreateIngestionResponseSchema.infer

export const NamespaceStatusSchema = type(
  "'CREATED' | 'CREATING' | 'DELETING' | 'RETRYABLE_FAILURE' | 'NON_RETRYABLE_FAILURE'",
)

export type NamespaceStatusSchema = typeof NamespaceStatusSchema.infer

export const IdentityStoreSchema = type("'QUICKSIGHT'")

export type IdentityStoreSchema = typeof IdentityStoreSchema.infer

export const CreateNamespaceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the Amazon QuickSight namespace you created. '),
  ),
  'Name?': type(NamespaceSchema).and(
    type('unknown').describe('The name of the new namespace that you created.'),
  ),
  'CapacityRegion?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Region; that you want to use for the free SPICE capacity for the new namespace. This is set to the region that you run CreateNamespace in. ',
    ),
  ),
  'CreationStatus?': type(NamespaceStatusSchema).and(
    type('unknown').describe(
      'The status of the creation of the namespace. This is an asynchronous process. A status of <code>CREATED</code> means that your namespace is ready to use. If an error occurs, it indicates if the process is <code>retryable</code> or <code>non-retryable</code>. In the case of a non-retryable error, refer to the error message for follow-up tasks.',
    ),
  ),
  'IdentityStore?': type(IdentityStoreSchema).and(
    type('unknown').describe(
      'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type CreateNamespaceResponseSchema = typeof CreateNamespaceResponseSchema.infer

export const CreateRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
})

export type CreateRefreshScheduleResponseSchema = typeof CreateRefreshScheduleResponseSchema.infer

export const RefreshIntervalSchema = type(
  "'MINUTE15' | 'MINUTE30' | 'HOURLY' | 'DAILY' | 'WEEKLY' | 'MONTHLY'",
)

export type RefreshIntervalSchema = typeof RefreshIntervalSchema.infer

export const DayOfWeekSchema = type(
  "'SUNDAY' | 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY'",
)

export type DayOfWeekSchema = typeof DayOfWeekSchema.infer

export const DayOfMonthSchema = type('string')
  .and(/^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'))

export type DayOfMonthSchema = typeof DayOfMonthSchema.infer

export const ScheduleRefreshOnEntitySchema = type({
  'DayOfWeek?': type(DayOfWeekSchema).and(
    type('unknown').describe('The day of the week that you want to schedule a refresh on.'),
  ),
  'DayOfMonth?': type(DayOfMonthSchema).and(
    type('unknown').describe('The day of the month that you want to schedule refresh on.'),
  ),
}).describe('The refresh on entity for weekly or monthly schedules.')

export type ScheduleRefreshOnEntitySchema = typeof ScheduleRefreshOnEntitySchema.infer

export const RefreshFrequencySchema = type({
  Interval: type(RefreshIntervalSchema).and(
    type('unknown').describe(
      '<p>The interval between scheduled refreshes. Valid values are as follows:</p> <ul> <li> <p> <code>MINUTE15</code>: The dataset refreshes every 15 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>MINUTE30</code>:The dataset refreshes every 30 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>HOURLY</code>: The dataset refreshes every hour. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>DAILY</code>: The dataset refreshes every day.</p> </li> <li> <p> <code>WEEKLY</code>: The dataset refreshes every week.</p> </li> <li> <p> <code>MONTHLY</code>: The dataset refreshes every month.</p> </li> </ul>',
    ),
  ),
  'RefreshOnDay?': type(ScheduleRefreshOnEntitySchema).and(
    type('unknown').describe(
      'The day of the week that you want to schedule the refresh on. This value is required for weekly and monthly refresh intervals.',
    ),
  ),
  'Timezone?': type(StringSchema).and(
    type('unknown').describe(
      'The timezone that you want the refresh schedule to use. The timezone ID must match a corresponding ID found on <code>java.util.time.getAvailableIDs()</code>.',
    ),
  ),
  'TimeOfTheDay?': type(StringSchema).and(
    type('unknown').describe(
      'The time of day that you want the datset to refresh. This value is expressed in HH:MM format. This field is not required for schedules that refresh hourly.',
    ),
  ),
}).describe('Specifies the interval between each scheduled refresh of a dataset.')

export type RefreshFrequencySchema = typeof RefreshFrequencySchema.infer

export const IngestionTypeSchema = type("'INCREMENTAL_REFRESH' | 'FULL_REFRESH'").describe(
  'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
)

export type IngestionTypeSchema = typeof IngestionTypeSchema.infer

export const CreateTemplateResponseSchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The ARN for the template.')),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the template, including the version information of the first version.',
    ),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the template.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The template creation status.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateTemplateResponseSchema = typeof CreateTemplateResponseSchema.infer

export const TemplateSourceAnalysisSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  DataSetReferences: type(DataSetReferenceListSchema).and(
    type('unknown').describe(
      'A structure containing information about the dataset references used as placeholders in the template.',
    ),
  ),
}).describe('The source analysis of the template.')

export type TemplateSourceAnalysisSchema = typeof TemplateSourceAnalysisSchema.infer

export const TemplateSourceTemplateSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).describe('The source template of the template.')

export type TemplateSourceTemplateSchema = typeof TemplateSourceTemplateSchema.infer

export const ColumnSchemaSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the column schema.')),
  'DataType?': type(StringSchema).and(
    type('unknown').describe('The data type of the column schema.'),
  ),
  'GeographicRole?': type(StringSchema).and(
    type('unknown').describe('The geographic role of the column schema.'),
  ),
}).describe('The column schema.')

export type ColumnSchemaSchema = typeof ColumnSchemaSchema.infer

export const ColumnSchemaListSchema = type(type(ColumnSchemaSchema).array()).and(
  type('unknown[] <= 500'),
)

export type ColumnSchemaListSchema = typeof ColumnSchemaListSchema.infer

export const DataSetSchemaSchema = type({
  'ColumnSchemaList?': type(ColumnSchemaListSchema).and(
    type('unknown').describe('A structure containing the list of column schemas.'),
  ),
}).describe('Dataset schema.')

export type DataSetSchemaSchema = typeof DataSetSchemaSchema.infer

export const ColumnGroupColumnSchemaSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe("The name of the column group's column schema."),
  ),
}).describe('A structure describing the name, data type, and geographic role of the columns.')

export type ColumnGroupColumnSchemaSchema = typeof ColumnGroupColumnSchemaSchema.infer

export const ColumnGroupColumnSchemaListSchema = type(
  type(ColumnGroupColumnSchemaSchema).array(),
).and(type('unknown[] <= 500'))

export type ColumnGroupColumnSchemaListSchema = typeof ColumnGroupColumnSchemaListSchema.infer

export const ColumnGroupSchemaSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The name of the column group schema.')),
  'ColumnGroupColumnSchemaList?': type(ColumnGroupColumnSchemaListSchema).and(
    type('unknown').describe(
      'A structure containing the list of schemas for column group columns.',
    ),
  ),
}).describe('The column group schema.')

export type ColumnGroupSchemaSchema = typeof ColumnGroupSchemaSchema.infer

export const ColumnGroupSchemaListSchema = type(type(ColumnGroupSchemaSchema).array()).and(
  type('unknown[] <= 500'),
)

export type ColumnGroupSchemaListSchema = typeof ColumnGroupSchemaListSchema.infer

export const DataSetConfigurationSchema = type({
  'Placeholder?': type(StringSchema).and(type('unknown').describe('Placeholder.')),
  'DataSetSchema?': type(DataSetSchemaSchema).and(type('unknown').describe('Dataset schema.')),
  'ColumnGroupSchemaList?': type(ColumnGroupSchemaListSchema).and(
    type('unknown').describe('A structure containing the list of column group schemas.'),
  ),
}).describe('Dataset configuration.')

export type DataSetConfigurationSchema = typeof DataSetConfigurationSchema.infer

export const DataSetConfigurationListSchema = type(type(DataSetConfigurationSchema).array()).and(
  type('unknown[] <= 30'),
)

export type DataSetConfigurationListSchema = typeof DataSetConfigurationListSchema.infer

export const AliasNameSchema = type('string')
  .and(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AliasNameSchema = typeof AliasNameSchema.infer

export const VersionNumberSchema = type('number.integer >= 1')

export type VersionNumberSchema = typeof VersionNumberSchema.infer

export const TemplateAliasSchema = type({
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The display name of the template alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template alias.'),
  ),
  'TemplateVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template alias.'),
  ),
}).describe('The template alias.')

export type TemplateAliasSchema = typeof TemplateAliasSchema.infer

export const CreateTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(
    type('unknown').describe('Information about the template alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateTemplateAliasResponseSchema = typeof CreateTemplateAliasResponseSchema.infer

export const CreateThemeResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the theme.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the new theme.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the theme.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The theme creation status.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateThemeResponseSchema = typeof CreateThemeResponseSchema.infer

export const ColorListSchema = type(type(HexColorSchema).array()).and(type('unknown[] <= 100'))

export type ColorListSchema = typeof ColorListSchema.infer

export const DataColorPaletteSchema = type({
  'Colors?': type(ColorListSchema).and(
    type('unknown').describe('The hexadecimal codes for the colors.'),
  ),
  'MinMaxGradient?': type(ColorListSchema).and(
    type('unknown').describe(
      'The minimum and maximum hexadecimal codes that describe a color gradient. ',
    ),
  ),
  'EmptyFillColor?': type(HexColorSchema).and(
    type('unknown').describe(
      'The hexadecimal code of a color that applies to charts where a lack of data is highlighted.',
    ),
  ),
}).describe(
  'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
)

export type DataColorPaletteSchema = typeof DataColorPaletteSchema.infer

export const UIColorPaletteSchema = type({
  'PrimaryForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color of text and other foreground elements that appear over the primary background regions, such as grid lines, borders, table banding, icons, and so on.',
    ),
  ),
  'PrimaryBackground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The background color that applies to visuals and other high emphasis UI.',
    ),
  ),
  'SecondaryForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any sheet title, sheet control text, or UI that appears over the secondary background.',
    ),
  ),
  'SecondaryBackground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The background color that applies to the sheet background and sheet controls.',
    ),
  ),
  'Accent?': type(HexColorSchema).and(
    type('unknown').describe('This color is that applies to selected states and buttons.'),
  ),
  'AccentForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the accent color.',
    ),
  ),
  'Danger?': type(HexColorSchema).and(
    type('unknown').describe('The color that applies to error messages.'),
  ),
  'DangerForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the error color.',
    ),
  ),
  'Warning?': type(HexColorSchema).and(
    type('unknown').describe('This color that applies to warning and informational messages.'),
  ),
  'WarningForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the warning color.',
    ),
  ),
  'Success?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to success messages, for example the check mark for a successful download.',
    ),
  ),
  'SuccessForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the success color.',
    ),
  ),
  'Dimension?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to the names of fields that are identified as dimensions.',
    ),
  ),
  'DimensionForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the dimension color.',
    ),
  ),
  'Measure?': type(HexColorSchema).and(
    type('unknown').describe(
      'The color that applies to the names of fields that are identified as measures.',
    ),
  ),
  'MeasureForeground?': type(HexColorSchema).and(
    type('unknown').describe(
      'The foreground color that applies to any text or other elements that appear over the measure color.',
    ),
  ),
}).describe(
  'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
)

export type UIColorPaletteSchema = typeof UIColorPaletteSchema.infer

export const BorderStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe('The option to enable display of borders for visuals.'),
  ),
}).describe('The display options for tile borders for visuals.')

export type BorderStyleSchema = typeof BorderStyleSchema.infer

export const TileStyleSchema = type({
  'Border?': type(BorderStyleSchema).and(type('unknown').describe('The border around a tile.')),
}).describe('Display options related to tiles on a sheet.')

export type TileStyleSchema = typeof TileStyleSchema.infer

export const GutterStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe(
      'This Boolean value controls whether to display a gutter space between sheet tiles. ',
    ),
  ),
}).describe('The display options for gutter spacing between tiles on a sheet.')

export type GutterStyleSchema = typeof GutterStyleSchema.infer

export const MarginStyleSchema = type({
  'Show?': type(BooleanSchema).and(
    type('unknown').describe('This Boolean value controls whether to display sheet margins.'),
  ),
}).describe('The display options for margins around the outside edge of sheets.')

export type MarginStyleSchema = typeof MarginStyleSchema.infer

export const TileLayoutStyleSchema = type({
  'Gutter?': type(GutterStyleSchema).and(
    type('unknown').describe('The gutter settings that apply between tiles. '),
  ),
  'Margin?': type(MarginStyleSchema).and(
    type('unknown').describe('The margin settings that apply around the outside edge of sheets.'),
  ),
}).describe('The display options for the layout of tiles on a sheet.')

export type TileLayoutStyleSchema = typeof TileLayoutStyleSchema.infer

export const SheetStyleSchema = type({
  'Tile?': type(TileStyleSchema).and(type('unknown').describe('The display options for tiles.')),
  'TileLayout?': type(TileLayoutStyleSchema).and(
    type('unknown').describe('The layout options for tiles.'),
  ),
}).describe('The theme display options for sheets. ')

export type SheetStyleSchema = typeof SheetStyleSchema.infer

export const FontSchema = type({
  'FontFamily?': type(StringSchema).and(
    type('unknown').describe('Determines the font family settings.'),
  ),
}).describe('Determines the font settings.')

export type FontSchema = typeof FontSchema.infer

export const FontListSchema = type(type(FontSchema).array()).and(type('unknown[] <= 5'))

export type FontListSchema = typeof FontListSchema.infer

export const TypographySchema = type({
  'FontFamilies?': type(FontListSchema).and(
    type('unknown').describe('Determines the list of font families.'),
  ),
}).describe('Determines the typography options.')

export type TypographySchema = typeof TypographySchema.infer

export const ThemeAliasSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme alias.'),
  ),
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The display name of the theme alias.'),
  ),
  'ThemeVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme alias.'),
  ),
}).describe('An alias for a theme.')

export type ThemeAliasSchema = typeof ThemeAliasSchema.infer

export const CreateThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type CreateThemeAliasResponseSchema = typeof CreateThemeAliasResponseSchema.infer

export const DeleteAccountCustomizationResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteAccountCustomizationResponseSchema =
  typeof DeleteAccountCustomizationResponseSchema.infer

export const DeleteAccountSubscriptionResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteAccountSubscriptionResponseSchema =
  typeof DeleteAccountSubscriptionResponseSchema.infer

export const DeleteAnalysisResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the deleted analysis.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the deleted analysis.'),
  ),
  'DeletionTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the analysis is scheduled to be deleted.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DeleteAnalysisResponseSchema = typeof DeleteAnalysisResponseSchema.infer

export const DeleteDashboardResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Secure Socket Layer (SSL) properties that apply for the resource.',
    ),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the dashboard.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DeleteDashboardResponseSchema = typeof DeleteDashboardResponseSchema.infer

export const DeleteDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteDataSetResponseSchema = typeof DeleteDataSetResponseSchema.infer

export const DeleteDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteDataSetRefreshPropertiesResponseSchema =
  typeof DeleteDataSetRefreshPropertiesResponseSchema.infer

export const DeleteDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source that you deleted.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteDataSourceResponseSchema = typeof DeleteDataSourceResponseSchema.infer

export const DeleteFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name of the deleted folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DeleteFolderResponseSchema = typeof DeleteFolderResponseSchema.infer

export const DeleteFolderMembershipResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DeleteFolderMembershipResponseSchema = typeof DeleteFolderMembershipResponseSchema.infer

export const DeleteGroupResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteGroupResponseSchema = typeof DeleteGroupResponseSchema.infer

export const DeleteGroupMembershipResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteGroupMembershipResponseSchema = typeof DeleteGroupMembershipResponseSchema.infer

export const DeleteIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('The name of the assignment. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteIAMPolicyAssignmentResponseSchema =
  typeof DeleteIAMPolicyAssignmentResponseSchema.infer

export const DeleteNamespaceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteNamespaceResponseSchema = typeof DeleteNamespaceResponseSchema.infer

export const DeleteRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
})

export type DeleteRefreshScheduleResponseSchema = typeof DeleteRefreshScheduleResponseSchema.infer

export const DeleteTemplateResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the template.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteTemplateResponseSchema = typeof DeleteTemplateResponseSchema.infer

export const DeleteTemplateAliasResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the template associated with the deletion.'),
  ),
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The name for the template alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template you want to delete.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DeleteTemplateAliasResponseSchema = typeof DeleteTemplateAliasResponseSchema.infer

export const DeleteThemeResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the theme.'),
  ),
})

export type DeleteThemeResponseSchema = typeof DeleteThemeResponseSchema.infer

export const DeleteThemeAliasResponseSchema = type({
  'AliasName?': type(AliasNameSchema).and(
    type('unknown').describe('The name for the theme alias.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme resource using the deleted alias.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('An ID for the theme associated with the deletion.'),
  ),
})

export type DeleteThemeAliasResponseSchema = typeof DeleteThemeAliasResponseSchema.infer

export const DeleteUserResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteUserResponseSchema = typeof DeleteUserResponseSchema.infer

export const DeleteUserByPrincipalIdResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DeleteUserByPrincipalIdResponseSchema =
  typeof DeleteUserByPrincipalIdResponseSchema.infer

export const DescribeAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the customization that's associated with this Amazon Web Services account.",
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe("The ID for the Amazon Web Services account that you're describing."),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe("The Amazon QuickSight namespace that you're describing. "),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight customizations that exist in the current Amazon Web Services Region. ',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeAccountCustomizationResponseSchema =
  typeof DescribeAccountCustomizationResponseSchema.infer

export const EditionSchema = type("'STANDARD' | 'ENTERPRISE' | 'ENTERPRISE_AND_Q'")

export type EditionSchema = typeof EditionSchema.infer

export const AccountSettingsSchema = type({
  'AccountName?': type(StringSchema).and(
    type('unknown').describe(
      'The "account name" you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It is unique in all of Amazon Web Services and it appears only when users sign in.',
    ),
  ),
  'Edition?': type(EditionSchema).and(
    type('unknown').describe(
      "The edition of Amazon QuickSight that you're currently subscribed to: Enterprise edition or Standard edition.",
    ),
  ),
  'DefaultNamespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      'The default Amazon QuickSight namespace for your Amazon Web Services account. ',
    ),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The main notification email for your Amazon QuickSight subscription.',
    ),
  ),
  'PublicSharingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account. For more information about turning on public sharing, see <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdatePublicSharingSettings.html">UpdatePublicSharingSettings</a>.',
    ),
  ),
  'TerminationProtectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubsctiption</code> request. A <code>False</code> value will allow the ccount to be deleted. ",
    ),
  ),
}).describe('The Amazon QuickSight settings associated with your Amazon Web Services account.')

export type AccountSettingsSchema = typeof AccountSettingsSchema.infer

export const DescribeAccountSettingsResponseSchema = type({
  'AccountSettings?': type(AccountSettingsSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight settings for this Amazon Web Services account. This information includes the edition of Amazon Amazon QuickSight that you subscribed to (Standard or Enterprise) and the notification email for the Amazon QuickSight subscription. </p> <p>In the QuickSight console, the Amazon QuickSight subscription is sometimes referred to as a QuickSight "account" even though it\'s technically not an account by itself. Instead, it\'s a subscription to the Amazon QuickSight service for your Amazon Web Services account. The edition that you subscribe to applies to Amazon QuickSight in every Amazon Web Services Region where you use it.</p>',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeAccountSettingsResponseSchema =
  typeof DescribeAccountSettingsResponseSchema.infer

export const AccountInfoSchema = type({
  'AccountName?': type(StringSchema).and(
    type('unknown').describe(
      "The account name that you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It's unique over all of Amazon Web Services, and it appears only when users sign in.",
    ),
  ),
  'Edition?': type(EditionSchema).and(
    type('unknown').describe('The edition of your Amazon QuickSight account.'),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The email address that will be used for Amazon QuickSight to send notifications regarding your Amazon Web Services account or Amazon QuickSight subscription.',
    ),
  ),
  'AuthenticationType?': type(StringSchema).and(
    type('unknown').describe('The way that your Amazon QuickSight account is authenticated.'),
  ),
  'AccountSubscriptionStatus?': type(StringSchema).and(
    type('unknown').describe('The status of your account subscription.'),
  ),
}).describe(
  "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
)

export type AccountInfoSchema = typeof AccountInfoSchema.infer

export const DescribeAccountSubscriptionResponseSchema = type({
  'AccountInfo?': type(AccountInfoSchema).and(
    type('unknown').describe(
      "<p>A structure that contains the following elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeAccountSubscriptionResponseSchema =
  typeof DescribeAccountSubscriptionResponseSchema.infer

export const AnalysisNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AnalysisNameSchema = typeof AnalysisNameSchema.infer

export const AnalysisErrorTypeSchema = type(
  "'ACCESS_DENIED' | 'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'PARAMETER_VALUE_INCOMPATIBLE' | 'PARAMETER_TYPE_INVALID' | 'PARAMETER_NOT_FOUND' | 'COLUMN_TYPE_MISMATCH' | 'COLUMN_GEOGRAPHIC_ROLE_MISMATCH' | 'COLUMN_REPLACEMENT_MISSING'",
)

export type AnalysisErrorTypeSchema = typeof AnalysisErrorTypeSchema.infer

export const EntitySchema = type({
  'Path?': type(NonEmptyStringSchema).and(
    type('unknown').describe(
      'The hierarchical path of the entity within the analysis, template, or dashboard definition tree.',
    ),
  ),
}).describe('An object, structure, or sub-structure of an analysis, template, or dashboard.')

export type EntitySchema = typeof EntitySchema.infer

export const EntityListSchema = type(type(EntitySchema).array()).and(type('unknown[] <= 200'))

export type EntityListSchema = typeof EntityListSchema.infer

export const AnalysisErrorSchema = type({
  'Type?': type(AnalysisErrorTypeSchema).and(
    type('unknown').describe('The type of the analysis error.'),
  ),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('The message associated with the analysis error.'),
  ),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('Lists the violated entities that caused the analysis error'),
  ),
}).describe('Analysis error.')

export type AnalysisErrorSchema = typeof AnalysisErrorSchema.infer

export const AnalysisErrorListSchema = type(type(AnalysisErrorSchema).array()).and(
  type('unknown[] >= 1'),
)

export type AnalysisErrorListSchema = typeof AnalysisErrorListSchema.infer

export const DataSetArnsListSchema = type(type(ArnSchema).array()).and(type('unknown[] <= 100'))

export type DataSetArnsListSchema = typeof DataSetArnsListSchema.infer

export const SheetSchema = type({
  'SheetId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The unique identifier associated with a sheet.'),
  ),
  'Name?': type(SheetNameSchema).and(
    type('unknown').describe(
      "The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
    ),
  ),
}).describe(
  'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
)

export type SheetSchema = typeof SheetSchema.infer

export const SheetListSchema = type(type(SheetSchema).array()).and(type('unknown[] <= 20'))

export type SheetListSchema = typeof SheetListSchema.infer

export const AnalysisSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the analysis.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe('The descriptive name of the analysis.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('Status associated with the analysis.'),
  ),
  'Errors?': type(AnalysisErrorListSchema).and(
    type('unknown').describe('Errors associated with the analysis.'),
  ),
  'DataSetArns?': type(DataSetArnsListSchema).and(
    type('unknown').describe('The ARNs of the datasets of the analysis.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the analysis.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was last updated.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
}).describe('Metadata structure for an analysis in Amazon QuickSight')

export type AnalysisSchema = typeof AnalysisSchema.infer

export const DescribeAnalysisResponseSchema = type({
  'Analysis?': type(AnalysisSchema).and(
    type('unknown').describe(
      "A metadata structure that contains summary information for the analysis that you're describing.",
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeAnalysisResponseSchema = typeof DescribeAnalysisResponseSchema.infer

export const AnalysisDefinitionSchema = type({
  DataSetIdentifierDeclarations: type(DataSetIdentifierDeclarationListSchema).and(
    type('unknown').describe(
      'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe(
      'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
    ),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the analysis.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
}).describe('The definition of an analysis.')

export type AnalysisDefinitionSchema = typeof AnalysisDefinitionSchema.infer

export const DescribeAnalysisDefinitionResponseSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis described.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe('The descriptive name of the analysis.'),
  ),
  'Errors?': type(AnalysisErrorListSchema).and(
    type('unknown').describe('Errors associated with the analysis.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the analysis.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the analysis.'),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeAnalysisDefinitionResponseSchema =
  typeof DescribeAnalysisDefinitionResponseSchema.infer

export const ResourcePermissionListSchema = type(type(ResourcePermissionSchema).array()).and(
  type('1 <= unknown[] <= 64'),
)

export type ResourcePermissionListSchema = typeof ResourcePermissionListSchema.infer

export const DescribeAnalysisPermissionsResponseSchema = type({
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe("The ID of the analysis whose permissions you're describing."),
  ),
  'AnalysisArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the analysis whose permissions you're describing.",
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the principals and the resource-level permissions on an analysis.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeAnalysisPermissionsResponseSchema =
  typeof DescribeAnalysisPermissionsResponseSchema.infer

export const DashboardNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type DashboardNameSchema = typeof DashboardNameSchema.infer

export const DashboardErrorTypeSchema = type(
  "'ACCESS_DENIED' | 'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'PARAMETER_VALUE_INCOMPATIBLE' | 'PARAMETER_TYPE_INVALID' | 'PARAMETER_NOT_FOUND' | 'COLUMN_TYPE_MISMATCH' | 'COLUMN_GEOGRAPHIC_ROLE_MISMATCH' | 'COLUMN_REPLACEMENT_MISSING'",
)

export type DashboardErrorTypeSchema = typeof DashboardErrorTypeSchema.infer

export const DashboardErrorSchema = type({
  'Type?': type(DashboardErrorTypeSchema).and(type('unknown').describe('Type.')),
  'Message?': type(NonEmptyStringSchema).and(type('unknown').describe('Message.')),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('Lists the violated entities that caused the dashboard error.'),
  ),
}).describe('Dashboard error.')

export type DashboardErrorSchema = typeof DashboardErrorSchema.infer

export const DashboardErrorListSchema = type(type(DashboardErrorSchema).array()).and(
  type('unknown[] >= 1'),
)

export type DashboardErrorListSchema = typeof DashboardErrorListSchema.infer

export const VersionDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type VersionDescriptionSchema = typeof VersionDescriptionSchema.infer

export const DashboardVersionSchema = type({
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard version was created.'),
  ),
  'Errors?': type(DashboardErrorListSchema).and(
    type('unknown').describe('Errors associated with this dashboard version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('Version number for this version of the dashboard.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(type('unknown').describe('Source entity ARN.')),
  'DataSetArns?': type(DataSetArnsListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Numbers (ARNs) for the datasets that are associated with this version of the dashboard.',
    ),
  ),
  'Description?': type(VersionDescriptionSchema).and(type('unknown').describe('Description.')),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme associated with a version of the dashboard.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
}).describe('Dashboard version.')

export type DashboardVersionSchema = typeof DashboardVersionSchema.infer

export const DashboardSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('Dashboard ID.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('A display name for the dashboard.'),
  ),
  'Version?': type(DashboardVersionSchema).and(type('unknown').describe('Version.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard was created.'),
  ),
  'LastPublishedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was published.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was updated.'),
  ),
}).describe('Dashboard.')

export type DashboardSchema = typeof DashboardSchema.infer

export const DescribeDashboardResponseSchema = type({
  'Dashboard?': type(DashboardSchema).and(
    type('unknown').describe('Information about the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of this request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeDashboardResponseSchema = typeof DescribeDashboardResponseSchema.infer

export const DashboardVersionDefinitionSchema = type({
  DataSetIdentifierDeclarations: type(DataSetIdentifierDeclarationListSchema).and(
    type('unknown').describe(
      "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe('An array of sheet definitions for a dashboard.'),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the dashboard.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
}).describe('The contents of a dashboard.')

export type DashboardVersionDefinitionSchema = typeof DashboardVersionDefinitionSchema.infer

export const DashboardPublishOptionsSchema = type({
  'AdHocFilteringOption?': type(AdHocFilteringOptionSchema).and(
    type('unknown').describe('Ad hoc (one-time) filtering option.'),
  ),
  'ExportToCSVOption?': type(ExportToCSVOptionSchema).and(
    type('unknown').describe('Export to .csv option.'),
  ),
  'SheetControlsOption?': type(SheetControlsOptionSchema).and(
    type('unknown').describe('Sheet controls option.'),
  ),
  'VisualPublishOptions?': type(DashboardVisualPublishOptionsSchema).and(
    type('unknown').describe(
      'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
    ),
  ),
  'SheetLayoutElementMaximizationOption?': type(SheetLayoutElementMaximizationOptionSchema).and(
    type('unknown').describe('The sheet layout maximization options of a dashbaord.'),
  ),
  'VisualMenuOption?': type(VisualMenuOptionSchema).and(
    type('unknown').describe('The menu options of a visual in a dashboard.'),
  ),
  'VisualAxisSortOption?': type(VisualAxisSortOptionSchema).and(
    type('unknown').describe('The axis sort options of a dashboard.'),
  ),
  'ExportWithHiddenFieldsOption?': type(ExportWithHiddenFieldsOptionSchema).and(
    type('unknown').describe('Determines if hidden fields are exported with a dashboard.'),
  ),
  'DataPointDrillUpDownOption?': type(DataPointDrillUpDownOptionSchema).and(
    type('unknown').describe('The drill-down options of data points in a dashboard.'),
  ),
  'DataPointMenuLabelOption?': type(DataPointMenuLabelOptionSchema).and(
    type('unknown').describe('The data point menu label options of a dashboard.'),
  ),
  'DataPointTooltipOption?': type(DataPointTooltipOptionSchema).and(
    type('unknown').describe('The data point tool tip options of a dashboard.'),
  ),
}).describe('Dashboard publish options.')

export type DashboardPublishOptionsSchema = typeof DashboardPublishOptionsSchema.infer

export const DescribeDashboardDefinitionResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the dashboard described.'),
  ),
  'Errors?': type(DashboardErrorListSchema).and(
    type('unknown').describe('Errors associated with this dashboard version.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the dashboard version.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the dashboard.'),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
})

export type DescribeDashboardDefinitionResponseSchema =
  typeof DescribeDashboardDefinitionResponseSchema.infer

export const LinkSharingConfigurationSchema = type({
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A structure that contains the permissions of a shareable link.'),
  ),
}).describe('A structure that contains the configuration of a shareable link to the dashboard.')

export type LinkSharingConfigurationSchema = typeof LinkSharingConfigurationSchema.infer

export const DescribeDashboardPermissionsResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A structure that contains the permissions for the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'LinkSharingConfiguration?': type(LinkSharingConfigurationSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration of a shareable link that grants access to the dashboard. Your users can use the link to view and interact with the dashboard, if the dashboard has been shared with them. For more information about sharing dashboards, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sharing-a-dashboard.html">Sharing Dashboards</a>.',
    ),
  ),
})

export type DescribeDashboardPermissionsResponseSchema =
  typeof DescribeDashboardPermissionsResponseSchema.infer

export const ResourceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const PhysicalTableMapSchema = type({ '[string]': PhysicalTableSchema })

export type PhysicalTableMapSchema = typeof PhysicalTableMapSchema.infer

export const LogicalTableMapSchema = type({ '[string]': LogicalTableSchema })

export type LogicalTableMapSchema = typeof LogicalTableMapSchema.infer

export const OutputColumnSchema = type({
  'Name?': type(ColumnNameSchema).and(type('unknown').describe('A display name for the dataset.')),
  'Description?': type(ColumnDescriptiveTextSchema).and(
    type('unknown').describe('A description for a column.'),
  ),
  'Type?': type(ColumnDataTypeSchema).and(type('unknown').describe('Type.')),
}).describe('Output column.')

export type OutputColumnSchema = typeof OutputColumnSchema.infer

export const OutputColumnListSchema = type(OutputColumnSchema).array()

export type OutputColumnListSchema = typeof OutputColumnListSchema.infer

export const DataSetImportModeSchema = type("'SPICE' | 'DIRECT_QUERY'")

export type DataSetImportModeSchema = typeof DataSetImportModeSchema.infer

export const ColumnGroupListSchema = type(type(ColumnGroupSchema).array()).and(
  type('1 <= unknown[] <= 8'),
)

export type ColumnGroupListSchema = typeof ColumnGroupListSchema.infer

export const FieldFolderMapSchema = type({ '[string]': FieldFolderSchema })

export type FieldFolderMapSchema = typeof FieldFolderMapSchema.infer

export const RowLevelPermissionDataSetSchema = type({
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      'The namespace associated with the dataset that contains permissions for RLS.',
    ),
  ),
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
    ),
  ),
  PermissionPolicy: type(RowLevelPermissionPolicySchema).and(
    type('unknown').describe(
      'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
    ),
  ),
  'FormatVersion?': type(RowLevelPermissionFormatVersionSchema).and(
    type('unknown').describe(
      '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
    ),
  ),
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
    ),
  ),
}).describe(
  '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
)

export type RowLevelPermissionDataSetSchema = typeof RowLevelPermissionDataSetSchema.infer

export const RowLevelPermissionTagConfigurationSchema = type({
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
    ),
  ),
  TagRules: type(RowLevelPermissionTagRuleListSchema).and(
    type('unknown').describe(
      'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
    ),
  ),
  'TagRuleConfigurations?': type(RowLevelPermissionTagRuleConfigurationListSchema).and(
    type('unknown').describe(
      'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
    ),
  ),
}).describe('The configuration of tags on a dataset to set row-level security. ')

export type RowLevelPermissionTagConfigurationSchema =
  typeof RowLevelPermissionTagConfigurationSchema.infer

export const ColumnLevelPermissionRuleListSchema = type(
  type(ColumnLevelPermissionRuleSchema).array(),
).and(type('unknown[] >= 1'))

export type ColumnLevelPermissionRuleListSchema = typeof ColumnLevelPermissionRuleListSchema.infer

export const DataSetUsageConfigurationSchema = type({
  'DisableUseAsDirectQuerySource?': type(BooleanSchema).and(
    type('unknown').describe(
      'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
    ),
  ),
  'DisableUseAsImportedSource?': type(BooleanSchema).and(
    type('unknown').describe(
      "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
    ),
  ),
}).describe(
  'The usage configuration to apply to child datasets that reference this dataset as a source.',
)

export type DataSetUsageConfigurationSchema = typeof DataSetUsageConfigurationSchema.infer

export const DataSetSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the dataset.')),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the dataset.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dataset was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dataset was updated.'),
  ),
  'PhysicalTableMap?': type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  'OutputColumns?': type(OutputColumnListSchema).and(
    type('unknown').describe(
      'The list of columns after all transforms. These columns are available in templates, analyses, and dashboards.',
    ),
  ),
  'ImportMode?': type(DataSetImportModeSchema).and(
    type('unknown').describe(
      'A value that indicates whether you want to import the data into SPICE.',
    ),
  ),
  'ConsumedSpiceCapacityInBytes?': type(LongSchema).and(
    type('unknown').describe(
      "The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't imported into SPICE.",
    ),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe('The row-level security configuration for the dataset.'),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe('The element you can use to define tags for row-level security.'),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'DataSetUsageConfiguration?': type(DataSetUsageConfigurationSchema).and(
    type('unknown').describe(
      'The usage configuration to apply to child datasets that reference this dataset as a source.',
    ),
  ),
}).describe('Dataset.')

export type DataSetSchema = typeof DataSetSchema.infer

export const DescribeDataSetResponseSchema = type({
  'DataSet?': type(DataSetSchema).and(type('unknown').describe('Information on the dataset.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeDataSetResponseSchema = typeof DescribeDataSetResponseSchema.infer

export const DescribeDataSetPermissionsResponseSchema = type({
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the dataset.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeDataSetPermissionsResponseSchema =
  typeof DescribeDataSetPermissionsResponseSchema.infer

export const PositiveLongSchema = type('number.integer >= 1')

export type PositiveLongSchema = typeof PositiveLongSchema.infer

export const LookbackWindowSizeUnitSchema = type("'HOUR' | 'DAY' | 'WEEK'")

export type LookbackWindowSizeUnitSchema = typeof LookbackWindowSizeUnitSchema.infer

export const LookbackWindowSchema = type({
  ColumnName: type(StringSchema).and(
    type('unknown').describe('The name of the lookback window column.'),
  ),
  Size: type(PositiveLongSchema).and(type('unknown').describe('The lookback window column size.')),
  SizeUnit: type(LookbackWindowSizeUnitSchema).and(
    type('unknown').describe(
      'The size unit that is used for the lookback window column. Valid values for this structure are <code>HOUR</code>, <code>DAY</code>, and <code>WEEK</code>.',
    ),
  ),
}).describe('The lookback window setup of an incremental refresh configuration.')

export type LookbackWindowSchema = typeof LookbackWindowSchema.infer

export const IncrementalRefreshSchema = type({
  LookbackWindow: type(LookbackWindowSchema).and(
    type('unknown').describe('The lookback window setup for an incremental refresh configuration.'),
  ),
}).describe('The incremental refresh configuration for a dataset.')

export type IncrementalRefreshSchema = typeof IncrementalRefreshSchema.infer

export const RefreshConfigurationSchema = type({
  IncrementalRefresh: type(IncrementalRefreshSchema).and(
    type('unknown').describe('The incremental refresh for the dataset.'),
  ),
}).describe('The refresh configuration of a dataset.')

export type RefreshConfigurationSchema = typeof RefreshConfigurationSchema.infer

export const DataSetRefreshPropertiesSchema = type({
  RefreshConfiguration: type(RefreshConfigurationSchema).and(
    type('unknown').describe('The refresh configuration for a dataset.'),
  ),
}).describe('The refresh properties of a dataset.')

export type DataSetRefreshPropertiesSchema = typeof DataSetRefreshPropertiesSchema.infer

export const DescribeDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'DataSetRefreshProperties?': type(DataSetRefreshPropertiesSchema).and(
    type('unknown').describe('The dataset refresh properties.'),
  ),
})

export type DescribeDataSetRefreshPropertiesResponseSchema =
  typeof DescribeDataSetRefreshPropertiesResponseSchema.infer

export const DataSourceTypeSchema = type.enumerated(
  'ADOBE_ANALYTICS',
  'AMAZON_ELASTICSEARCH',
  'ATHENA',
  'AURORA',
  'AURORA_POSTGRESQL',
  'AWS_IOT_ANALYTICS',
  'GITHUB',
  'JIRA',
  'MARIADB',
  'MYSQL',
  'ORACLE',
  'POSTGRESQL',
  'PRESTO',
  'REDSHIFT',
  'S3',
  'SALESFORCE',
  'SERVICENOW',
  'SNOWFLAKE',
  'SPARK',
  'SQLSERVER',
  'TERADATA',
  'TWITTER',
  'TIMESTREAM',
  'AMAZON_OPENSEARCH',
  'EXASOL',
  'DATABRICKS',
)

export type DataSourceTypeSchema = typeof DataSourceTypeSchema.infer

export const VpcConnectionPropertiesSchema = type({
  VpcConnectionArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the VPC connection.'),
  ),
}).describe('VPC connection properties.')

export type VpcConnectionPropertiesSchema = typeof VpcConnectionPropertiesSchema.infer

export const SslPropertiesSchema = type({
  'DisableSsl?': type(BooleanSchema).and(
    type('unknown').describe('A Boolean option to control whether SSL should be disabled.'),
  ),
}).describe(
  'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
)

export type SslPropertiesSchema = typeof SslPropertiesSchema.infer

export const DataSourceErrorInfoTypeSchema = type(
  "'ACCESS_DENIED' | 'COPY_SOURCE_NOT_FOUND' | 'TIMEOUT' | 'ENGINE_VERSION_NOT_SUPPORTED' | 'UNKNOWN_HOST' | 'GENERIC_SQL_FAILURE' | 'CONFLICT' | 'UNKNOWN'",
)

export type DataSourceErrorInfoTypeSchema = typeof DataSourceErrorInfoTypeSchema.infer

export const DataSourceErrorInfoSchema = type({
  'Type?': type(DataSourceErrorInfoTypeSchema).and(type('unknown').describe('Error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('Error message.')),
}).describe('Error information for the data source creation or update.')

export type DataSourceErrorInfoSchema = typeof DataSourceErrorInfoSchema.infer

export const DataSourceSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  'Type?': type(DataSourceTypeSchema).and(
    type('unknown').describe(
      'The type of the data source. This type indicates which database engine the data source connects to.',
    ),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this data source was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this data source was updated.'),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
    ),
  ),
  'AlternateDataSourceParameters?': type(DataSourceParametersListSchema).and(
    type('unknown').describe(
      "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the <code>AlternateDataSourceParameters</code> list is null, the <code>Credentials</code> originally used with this <code>DataSourceParameters</code> are automatically allowed.",
    ),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'The VPC connection information. You need to use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
  'ErrorInfo?': type(DataSourceErrorInfoSchema).and(
    type('unknown').describe(
      'Error information from the last update or the creation of the data source.',
    ),
  ),
  'SecretArn?': type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
    ),
  ),
}).describe('The structure of a data source.')

export type DataSourceSchema = typeof DataSourceSchema.infer

export const DescribeDataSourceResponseSchema = type({
  'DataSource?': type(DataSourceSchema).and(
    type('unknown').describe('The information on the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeDataSourceResponseSchema = typeof DescribeDataSourceResponseSchema.infer

export const DescribeDataSourcePermissionsResponseSchema = type({
  'DataSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the data source.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeDataSourcePermissionsResponseSchema =
  typeof DescribeDataSourcePermissionsResponseSchema.infer

export const FolderNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type FolderNameSchema = typeof FolderNameSchema.infer

export const FolderTypeSchema = type("'SHARED'")

export type FolderTypeSchema = typeof FolderTypeSchema.infer

export const PathSchema = type(type(ArnSchema).array()).and(type('1 <= unknown[] <= 10'))

export type PathSchema = typeof PathSchema.infer

export const FolderSchema = type({
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the folder.'),
  ),
  'Name?': type(FolderNameSchema).and(type('unknown').describe('A display name for the folder.')),
  'FolderType?': type(FolderTypeSchema).and(type('unknown').describe('The type of folder it is.')),
  'FolderPath?': type(PathSchema).and(
    type('unknown').describe('An array of ancestor ARN strings for the folder.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was last updated.'),
  ),
}).describe('A folder in Amazon QuickSight.')

export type FolderSchema = typeof FolderSchema.infer

export const DescribeFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Folder?': type(FolderSchema).and(type('unknown').describe('Information about the folder.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeFolderResponseSchema = typeof DescribeFolderResponseSchema.infer

export const DescribeFolderPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions on the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeFolderPermissionsResponseSchema =
  typeof DescribeFolderPermissionsResponseSchema.infer

export const DescribeFolderResolvedPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions for the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeFolderResolvedPermissionsResponseSchema =
  typeof DescribeFolderResolvedPermissionsResponseSchema.infer

export const DescribeGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeGroupResponseSchema = typeof DescribeGroupResponseSchema.infer

export const DescribeGroupMembershipResponseSchema = type({
  'GroupMember?': GroupMemberSchema,
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeGroupMembershipResponseSchema =
  typeof DescribeGroupMembershipResponseSchema.infer

export const IAMPolicyAssignmentSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe('The Amazon Web Services account ID.'),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('Assignment ID.')),
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('Assignment name.'),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the IAM policy.'),
  ),
  'Identities?': type(IdentityMapSchema).and(type('unknown').describe('Identities.')),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('Assignment status.'),
  ),
}).describe('An Identity and Access Management (IAM) policy assignment.')

export type IAMPolicyAssignmentSchema = typeof IAMPolicyAssignmentSchema.infer

export const DescribeIAMPolicyAssignmentResponseSchema = type({
  'IAMPolicyAssignment?': type(IAMPolicyAssignmentSchema).and(
    type('unknown').describe('Information describing the IAM policy assignment.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeIAMPolicyAssignmentResponseSchema =
  typeof DescribeIAMPolicyAssignmentResponseSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const IngestionErrorTypeSchema = type.enumerated(
  'FAILURE_TO_ASSUME_ROLE',
  'INGESTION_SUPERSEDED',
  'INGESTION_CANCELED',
  'DATA_SET_DELETED',
  'DATA_SET_NOT_SPICE',
  'S3_UPLOADED_FILE_DELETED',
  'S3_MANIFEST_ERROR',
  'DATA_TOLERANCE_EXCEPTION',
  'SPICE_TABLE_NOT_FOUND',
  'DATA_SET_SIZE_LIMIT_EXCEEDED',
  'ROW_SIZE_LIMIT_EXCEEDED',
  'ACCOUNT_CAPACITY_LIMIT_EXCEEDED',
  'CUSTOMER_ERROR',
  'DATA_SOURCE_NOT_FOUND',
  'IAM_ROLE_NOT_AVAILABLE',
  'CONNECTION_FAILURE',
  'SQL_TABLE_NOT_FOUND',
  'PERMISSION_DENIED',
  'SSL_CERTIFICATE_VALIDATION_FAILURE',
  'OAUTH_TOKEN_FAILURE',
  'SOURCE_API_LIMIT_EXCEEDED_FAILURE',
  'PASSWORD_AUTHENTICATION_FAILURE',
  'SQL_SCHEMA_MISMATCH_ERROR',
  'INVALID_DATE_FORMAT',
  'INVALID_DATAPREP_SYNTAX',
  'SOURCE_RESOURCE_LIMIT_EXCEEDED',
  'SQL_INVALID_PARAMETER_VALUE',
  'QUERY_TIMEOUT',
  'SQL_NUMERIC_OVERFLOW',
  'UNRESOLVABLE_HOST',
  'UNROUTABLE_HOST',
  'SQL_EXCEPTION',
  'S3_FILE_INACCESSIBLE',
  'IOT_FILE_NOT_FOUND',
  'IOT_DATA_SET_FILE_EMPTY',
  'INVALID_DATA_SOURCE_CONFIG',
  'DATA_SOURCE_AUTH_FAILED',
  'DATA_SOURCE_CONNECTION_FAILED',
  'FAILURE_TO_PROCESS_JSON_FILE',
  'INTERNAL_SERVICE_ERROR',
  'REFRESH_SUPPRESSED_BY_EDIT',
  'PERMISSION_NOT_FOUND',
  'ELASTICSEARCH_CURSOR_NOT_ENABLED',
  'CURSOR_NOT_ENABLED',
  'DUPLICATE_COLUMN_NAMES_FOUND',
)

export type IngestionErrorTypeSchema = typeof IngestionErrorTypeSchema.infer

export const ErrorInfoSchema = type({
  'Type?': type(IngestionErrorTypeSchema).and(type('unknown').describe('Error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('Error message.')),
}).describe('Error information for the SPICE ingestion of a dataset.')

export type ErrorInfoSchema = typeof ErrorInfoSchema.infer

export const RowInfoSchema = type({
  'RowsIngested?': type(LongSchema).and(
    type('unknown').describe('The number of rows that were ingested.'),
  ),
  'RowsDropped?': type(LongSchema).and(
    type('unknown').describe('The number of rows that were not ingested.'),
  ),
  'TotalRowsInDataset?': type(LongSchema).and(
    type('unknown').describe('The total number of rows in the dataset.'),
  ),
}).describe('Information about rows for a data set SPICE ingestion.')

export type RowInfoSchema = typeof RowInfoSchema.infer

export const QueueInfoSchema = type({
  WaitingOnIngestion: type(StringSchema).and(
    type('unknown').describe('The ID of the queued ingestion.'),
  ),
  QueuedIngestion: type(StringSchema).and(
    type('unknown').describe(
      'The ID of the ongoing ingestion. The queued ingestion is waiting for the ongoing ingestion to complete.',
    ),
  ),
}).describe('Information about a queued dataset SPICE ingestion.')

export type QueueInfoSchema = typeof QueueInfoSchema.infer

export const IngestionRequestSourceSchema = type("'MANUAL' | 'SCHEDULED'")

export type IngestionRequestSourceSchema = typeof IngestionRequestSourceSchema.infer

export const IngestionRequestTypeSchema = type(
  "'INITIAL_INGESTION' | 'EDIT' | 'INCREMENTAL_REFRESH' | 'FULL_REFRESH'",
).describe(
  'This defines the type of ingestion request. This is returned as part of create ingestion response.',
)

export type IngestionRequestTypeSchema = typeof IngestionRequestTypeSchema.infer

export const IngestionSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'IngestionId?': type(IngestionIdSchema).and(type('unknown').describe('Ingestion ID.')),
  IngestionStatus: type(IngestionStatusSchema).and(type('unknown').describe('Ingestion status.')),
  'ErrorInfo?': type(ErrorInfoSchema).and(
    type('unknown').describe('Error information for this ingestion.'),
  ),
  'RowInfo?': RowInfoSchema,
  'QueueInfo?': QueueInfoSchema,
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The time that this ingestion started.'),
  ),
  'IngestionTimeInSeconds?': type(LongSchema).and(
    type('unknown').describe('The time that this ingestion took, measured in seconds.'),
  ),
  'IngestionSizeInBytes?': type(LongSchema).and(
    type('unknown').describe('The size of the data ingested, in bytes.'),
  ),
  'RequestSource?': type(IngestionRequestSourceSchema).and(
    type('unknown').describe('Event source for this ingestion.'),
  ),
  'RequestType?': type(IngestionRequestTypeSchema).and(
    type('unknown').describe('Type of this ingestion.'),
  ),
}).describe('Information about the SPICE ingestion for a dataset.')

export type IngestionSchema = typeof IngestionSchema.infer

export const DescribeIngestionResponseSchema = type({
  'Ingestion?': type(IngestionSchema).and(
    type('unknown').describe('Information about the ingestion.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeIngestionResponseSchema = typeof DescribeIngestionResponseSchema.infer

export const IpRestrictionRuleDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type IpRestrictionRuleDescriptionSchema = typeof IpRestrictionRuleDescriptionSchema.infer

export const IpRestrictionRuleMapSchema = type({ '[string]': IpRestrictionRuleDescriptionSchema })

export type IpRestrictionRuleMapSchema = typeof IpRestrictionRuleMapSchema.infer

export const NullableBooleanSchema = type('boolean')

export type NullableBooleanSchema = typeof NullableBooleanSchema.infer

export const DescribeIpRestrictionResponseSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that contains the IP rules.',
    ),
  ),
  'IpRestrictionRuleMap?': type(IpRestrictionRuleMapSchema).and(
    type('unknown').describe('A map that describes the IP rules with CIDR range and description.'),
  ),
  'Enabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('A value that specifies whether IP rules are turned on.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request. '),
  ),
})

export type DescribeIpRestrictionResponseSchema = typeof DescribeIpRestrictionResponseSchema.infer

export const NamespaceErrorTypeSchema = type("'PERMISSION_DENIED' | 'INTERNAL_SERVICE_ERROR'")

export type NamespaceErrorTypeSchema = typeof NamespaceErrorTypeSchema.infer

export const NamespaceErrorSchema = type({
  'Type?': type(NamespaceErrorTypeSchema).and(type('unknown').describe('The error type.')),
  'Message?': type(StringSchema).and(type('unknown').describe('The message for the error.')),
}).describe('Errors that occur during namespace creation.')

export type NamespaceErrorSchema = typeof NamespaceErrorSchema.infer

export const NamespaceInfoV2Schema = type({
  'Name?': type(NamespaceSchema).and(type('unknown').describe('The name of the error.')),
  'Arn?': type(ArnSchema).and(type('unknown').describe('The namespace ARN.')),
  'CapacityRegion?': type(StringSchema).and(
    type('unknown').describe('The namespace Amazon Web Services Region.'),
  ),
  'CreationStatus?': type(NamespaceStatusSchema).and(
    type('unknown').describe(
      'The creation status of a namespace that is not yet completely created.',
    ),
  ),
  'IdentityStore?': type(IdentityStoreSchema).and(
    type('unknown').describe('The identity store used for the namespace.'),
  ),
  'NamespaceError?': type(NamespaceErrorSchema).and(
    type('unknown').describe('An error that occurred when the namespace was created.'),
  ),
}).describe('The error type.')

export type NamespaceInfoV2Schema = typeof NamespaceInfoV2Schema.infer

export const DescribeNamespaceResponseSchema = type({
  'Namespace?': type(NamespaceInfoV2Schema).and(
    type('unknown').describe(
      "The information about the namespace that you're describing. The response includes the namespace ARN, name, Amazon Web Services Region, creation status, and identity store. <code>DescribeNamespace</code> also works for namespaces that are in the process of being created. For incomplete namespaces, this API operation lists the namespace error types and messages associated with the creation process.",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeNamespaceResponseSchema = typeof DescribeNamespaceResponseSchema.infer

export const RefreshScheduleSchema = type({
  ScheduleId: type(StringSchema).and(
    type('unknown').describe('An identifier for the refresh schedule.'),
  ),
  ScheduleFrequency: type(RefreshFrequencySchema).and(
    type('unknown').describe('The frequency for the refresh schedule.'),
  ),
  'StartAfterDateTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
    ),
  ),
  RefreshType: type(IngestionTypeSchema).and(
    type('unknown').describe(
      '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
}).describe('The refresh schedule of a dataset.')

export type RefreshScheduleSchema = typeof RefreshScheduleSchema.infer

export const DescribeRefreshScheduleResponseSchema = type({
  'RefreshSchedule?': type(RefreshScheduleSchema).and(
    type('unknown').describe('The refresh schedule.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
})

export type DescribeRefreshScheduleResponseSchema =
  typeof DescribeRefreshScheduleResponseSchema.infer

export const TemplateNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type TemplateNameSchema = typeof TemplateNameSchema.infer

export const TemplateErrorTypeSchema = type(
  "'SOURCE_NOT_FOUND' | 'DATA_SET_NOT_FOUND' | 'INTERNAL_FAILURE' | 'ACCESS_DENIED'",
)

export type TemplateErrorTypeSchema = typeof TemplateErrorTypeSchema.infer

export const TemplateErrorSchema = type({
  'Type?': type(TemplateErrorTypeSchema).and(type('unknown').describe('Type of error.')),
  'Message?': type(NonEmptyStringSchema).and(
    type('unknown').describe('Description of the error type.'),
  ),
  'ViolatedEntities?': type(EntityListSchema).and(
    type('unknown').describe('An error path that shows which entities caused the template error.'),
  ),
}).describe('List of errors that occurred when the template version creation failed.')

export type TemplateErrorSchema = typeof TemplateErrorSchema.infer

export const TemplateErrorListSchema = type(type(TemplateErrorSchema).array()).and(
  type('unknown[] >= 1'),
)

export type TemplateErrorListSchema = typeof TemplateErrorListSchema.infer

export const TemplateVersionSchema = type({
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this template version was created.'),
  ),
  'Errors?': type(TemplateErrorListSchema).and(
    type('unknown').describe('Errors associated with this template version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template version.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>The status that is associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'DataSetConfigurations?': type(DataSetConfigurationListSchema).and(
    type('unknown').describe(
      'Schema of the dataset identified by the placeholder. Any dashboard created from this template should be bound to new datasets matching the same schema described through this API operation.',
    ),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the template.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an analysis or template that was used to create this template.',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme associated with this version of the template.'),
  ),
  'Sheets?': type(SheetListSchema).and(
    type('unknown').describe(
      'A list of the associated sheets with the unique identifier and name of each sheet.',
    ),
  ),
}).describe('A version of a template.')

export type TemplateVersionSchema = typeof TemplateVersionSchema.infer

export const TemplateSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('The display name of the template.'),
  ),
  'Version?': type(TemplateVersionSchema).and(
    type('unknown').describe('A structure describing the versions of the template.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the template. This is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('Time when this was last updated.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('Time when this was created.'),
  ),
}).describe(
  '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
)

export type TemplateSchema = typeof TemplateSchema.infer

export const DescribeTemplateResponseSchema = type({
  'Template?': type(TemplateSchema).and(
    type('unknown').describe('The template structure for the object you want to describe.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeTemplateResponseSchema = typeof DescribeTemplateResponseSchema.infer

export const DescribeTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(
    type('unknown').describe('Information about the template alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeTemplateAliasResponseSchema = typeof DescribeTemplateAliasResponseSchema.infer

export const TemplateVersionDefinitionSchema = type({
  DataSetConfigurations: type(DataSetConfigurationListSchema).and(
    type('unknown').describe(
      'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
    ),
  ),
  'Sheets?': type(SheetDefinitionListSchema).and(
    type('unknown').describe('An array of sheet definitions for a template.'),
  ),
  'CalculatedFields?': type(CalculatedFieldsSchema).and(
    type('unknown').describe('An array of calculated field definitions for the template.'),
  ),
  'ParameterDeclarations?': type(ParameterDeclarationListSchema).and(
    type('unknown').describe(
      '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
    ),
  ),
  'FilterGroups?': type(FilterGroupListSchema).and(
    type('unknown').describe(
      '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
    ),
  ),
  'ColumnConfigurations?': type(ColumnConfigurationListSchema).and(
    type('unknown').describe(
      " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
    ),
  ),
  'AnalysisDefaults?': AnalysisDefaultsSchema,
}).describe('The detailed definition of a template.')

export type TemplateVersionDefinitionSchema = typeof TemplateVersionDefinitionSchema.infer

export const DescribeTemplateDefinitionResponseSchema = type({
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('The descriptive name of the template.'),
  ),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the template described.'),
  ),
  'Errors?': type(TemplateErrorListSchema).and(
    type('unknown').describe('Errors associated with the template version.'),
  ),
  'ResourceStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe(
      '<p>Status associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the theme of the template.'),
  ),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of the template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeTemplateDefinitionResponseSchema =
  typeof DescribeTemplateDefinitionResponseSchema.infer

export const DescribeTemplatePermissionsResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'TemplateArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeTemplatePermissionsResponseSchema =
  typeof DescribeTemplatePermissionsResponseSchema.infer

export const ThemeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ThemeNameSchema = typeof ThemeNameSchema.infer

export const ThemeConfigurationSchema = type({
  'DataColorPalette?': type(DataColorPaletteSchema).and(
    type('unknown').describe('Color properties that apply to chart data colors.'),
  ),
  'UIColorPalette?': type(UIColorPaletteSchema).and(
    type('unknown').describe(
      'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
    ),
  ),
  'Sheet?': type(SheetStyleSchema).and(
    type('unknown').describe('Display options related to sheets.'),
  ),
  'Typography?': TypographySchema,
}).describe(
  'The theme configuration. This configuration contains all of the display properties for a theme.',
)

export type ThemeConfigurationSchema = typeof ThemeConfigurationSchema.infer

export const ThemeErrorTypeSchema = type("'INTERNAL_FAILURE'")

export type ThemeErrorTypeSchema = typeof ThemeErrorTypeSchema.infer

export const ThemeErrorSchema = type({
  'Type?': type(ThemeErrorTypeSchema).and(type('unknown').describe('The type of error.')),
  'Message?': type(NonEmptyStringSchema).and(type('unknown').describe('The error message.')),
}).describe('Theme error.')

export type ThemeErrorSchema = typeof ThemeErrorSchema.infer

export const ThemeErrorListSchema = type(type(ThemeErrorSchema).array()).and(type('unknown[] >= 1'))

export type ThemeErrorListSchema = typeof ThemeErrorListSchema.infer

export const ThemeVersionSchema = type({
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the theme.'),
  ),
  'BaseThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme version was created.'),
  ),
  'Configuration?': type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains all the theme display properties.',
    ),
  ),
  'Errors?': type(ThemeErrorListSchema).and(
    type('unknown').describe('Errors associated with the theme.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the theme version.'),
  ),
}).describe('A version of a theme.')

export type ThemeVersionSchema = typeof ThemeVersionSchema.infer

export const ThemeTypeSchema = type("'QUICKSIGHT' | 'CUSTOM' | 'ALL'")

export type ThemeTypeSchema = typeof ThemeTypeSchema.infer

export const ThemeSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Name?': type(ThemeNameSchema).and(
    type('unknown').describe('The name that the user gives to the theme.'),
  ),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The identifier that the user gives to the theme.'),
  ),
  'Version?': ThemeVersionSchema,
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the theme was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the theme was last updated.'),
  ),
  'Type?': type(ThemeTypeSchema).and(
    type('unknown').describe(
      'The type of theme, based on how it was created. Valid values include: <code>QUICKSIGHT</code> and <code>CUSTOM</code>.',
    ),
  ),
}).describe('Summary information about a theme.')

export type ThemeSchema = typeof ThemeSchema.infer

export const DescribeThemeResponseSchema = type({
  'Theme?': type(ThemeSchema).and(
    type('unknown').describe('The information about the theme that you are describing.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeThemeResponseSchema = typeof DescribeThemeResponseSchema.infer

export const DescribeThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type DescribeThemeAliasResponseSchema = typeof DescribeThemeAliasResponseSchema.infer

export const DescribeThemePermissionsResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions set on the theme. '),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeThemePermissionsResponseSchema =
  typeof DescribeThemePermissionsResponseSchema.infer

export const UserNameSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type UserNameSchema = typeof UserNameSchema.infer

export const UserRoleSchema = type(
  "'ADMIN' | 'AUTHOR' | 'READER' | 'RESTRICTED_AUTHOR' | 'RESTRICTED_READER'",
)

export type UserRoleSchema = typeof UserRoleSchema.infer

export const IdentityTypeSchema = type("'IAM' | 'QUICKSIGHT'")

export type IdentityTypeSchema = typeof IdentityTypeSchema.infer

export const RoleNameSchema = type('string')
  .and(/^[a-zA-Z0-9+=,.@_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RoleNameSchema = typeof RoleNameSchema.infer

export const UserSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the user.'),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      "The user's user name. This value is required if you are registering a user that will be managed in Amazon QuickSight. In the output, the value for <code>UserName</code> is <code>N/A</code> when the value for <code>IdentityType</code> is <code>IAM</code> and the corresponding IAM user is deleted.",
    ),
  ),
  'Email?': type(StringSchema).and(type('unknown').describe("The user's email address.")),
  'Role?': type(UserRoleSchema).and(
    type('unknown').describe(
      "<p>The Amazon QuickSight role for the user. The user role can be one of the following:.</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
    ),
  ),
  'IdentityType?': type(IdentityTypeSchema).and(
    type('unknown').describe('The type of identity authentication used by the user.'),
  ),
  'Active?': type(BooleanSchema).and(
    type('unknown').describe(
      "The active status of user. When you create an Amazon QuickSight user that's not an IAM user or an Active Directory user, that user is inactive until they sign in and provide a password.",
    ),
  ),
  'PrincipalId?': type(StringSchema).and(type('unknown').describe('The principal ID of the user.')),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe('The custom permissions profile associated with this user.'),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let the user federate into Amazon QuickSight with an associated IAM role. The type can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider.</p> </li> </ul>',
    ),
  ),
  'ExternalLoginFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe('The URL of the external login provider.'),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for the user in the external login provider.'),
  ),
}).describe('A registered user of Amazon QuickSight. ')

export type UserSchema = typeof UserSchema.infer

export const DescribeUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The user name.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type DescribeUserResponseSchema = typeof DescribeUserResponseSchema.infer

export const EmbeddingUrlSchema = type('string')

export type EmbeddingUrlSchema = typeof EmbeddingUrlSchema.infer

export const GenerateEmbedUrlForAnonymousUserResponseSchema = type({
  EmbedUrl: type(EmbeddingUrlSchema).and(
    type('unknown').describe('The embed URL for the dashboard.'),
  ),
  Status: type(StatusCodeSchema).and(type('unknown').describe('The HTTP status of the request.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  AnonymousUserArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) to use for the anonymous Amazon QuickSight user.',
    ),
  ),
})

export type GenerateEmbedUrlForAnonymousUserResponseSchema =
  typeof GenerateEmbedUrlForAnonymousUserResponseSchema.infer

export const SessionTagSchema = type({
  Key: type(SessionTagKeySchema).and(type('unknown').describe('The key for the tag.')),
  Value: type(SessionTagValueSchema).and(
    type('unknown').describe('The value that you want to assign the tag.'),
  ),
}).describe('The key-value pair used for the row-level security tags feature.')

export type SessionTagSchema = typeof SessionTagSchema.infer

export const AnonymousUserDashboardEmbeddingConfigurationSchema = type({
  InitialDashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard.</p> <p>The Amazon Resource Name (ARN) of this dashboard must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
}).describe('Information about the dashboard that you want to embed.')

export type AnonymousUserDashboardEmbeddingConfigurationSchema =
  typeof AnonymousUserDashboardEmbeddingConfigurationSchema.infer

export const DashboardVisualIdSchema = type({
  DashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the dashboard that has the visual that you want to embed. The <code>DashboardId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.",
    ),
  ),
  SheetId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the sheet that the has visual that you want to embed. The <code>SheetId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
    ),
  ),
  VisualId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "The ID of the visual that you want to embed. The <code>VisualID</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
    ),
  ),
}).describe(
  "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
)

export type DashboardVisualIdSchema = typeof DashboardVisualIdSchema.infer

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = type({
  InitialDashboardVisualId: type(DashboardVisualIdSchema).and(
    type('unknown').describe(
      '<p>The visual ID for the visual that you want the user to see. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
}).describe(
  'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
)

export type AnonymousUserDashboardVisualEmbeddingConfigurationSchema =
  typeof AnonymousUserDashboardVisualEmbeddingConfigurationSchema.infer

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = type({
  InitialTopicId: type(RestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The QuickSight Q topic ID of the topic that you want the anonymous user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders the Q search bar with this topic pre-selected.</p> <p>The Amazon Resource Name (ARN) of this Q topic must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
}).describe('The settings that you want to use with the Q search bar.')

export type AnonymousUserQSearchBarEmbeddingConfigurationSchema =
  typeof AnonymousUserQSearchBarEmbeddingConfigurationSchema.infer

export const SessionLifetimeInMinutesInvalidExceptionSchema = type('unknown')

export type SessionLifetimeInMinutesInvalidExceptionSchema =
  typeof SessionLifetimeInMinutesInvalidExceptionSchema.infer

export const UnsupportedPricingPlanExceptionSchema = type('unknown')

export type UnsupportedPricingPlanExceptionSchema =
  typeof UnsupportedPricingPlanExceptionSchema.infer

export const GenerateEmbedUrlForRegisteredUserResponseSchema = type({
  EmbedUrl: type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'The embed URL for the Amazon QuickSight dashboard, visual, Q search bar, or console.',
    ),
  ),
  Status: type(StatusCodeSchema).and(type('unknown').describe('The HTTP status of the request.')),
  RequestId: type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type GenerateEmbedUrlForRegisteredUserResponseSchema =
  typeof GenerateEmbedUrlForRegisteredUserResponseSchema.infer

export const StatePersistenceConfigurationsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "Determines if a Amazon QuickSight dashboard's state persistence settings are turned on or off.",
    ),
  ),
}).describe('The state perssitence configuration of an embedded dashboard.')

export type StatePersistenceConfigurationsSchema = typeof StatePersistenceConfigurationsSchema.infer

export const RegisteredUserDashboardFeatureConfigurationsSchema = type({
  'StatePersistence?': type(StatePersistenceConfigurationsSchema).and(
    type('unknown').describe('The state persistence settings of an embedded dashboard.'),
  ),
}).describe('The feature configuration for an embedded dashboard.')

export type RegisteredUserDashboardFeatureConfigurationsSchema =
  typeof RegisteredUserDashboardFeatureConfigurationsSchema.infer

export const RegisteredUserDashboardEmbeddingConfigurationSchema = type({
  InitialDashboardId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard if the user has permissions to view it.</p> <p>If the user does not have permission to view this dashboard, they see a permissions error message.</p>',
    ),
  ),
  'FeatureConfigurations?': type(RegisteredUserDashboardFeatureConfigurationsSchema).and(
    type('unknown').describe(
      'The feature configurations of an embbedded Amazon QuickSight dashboard.',
    ),
  ),
}).describe('Information about the dashboard you want to embed.')

export type RegisteredUserDashboardEmbeddingConfigurationSchema =
  typeof RegisteredUserDashboardEmbeddingConfigurationSchema.infer

export const EntryPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type EntryPathSchema = typeof EntryPathSchema.infer

export const RegisteredUserConsoleFeatureConfigurationsSchema = type({
  'StatePersistence?': type(StatePersistenceConfigurationsSchema).and(
    type('unknown').describe(
      'The state persistence configurations of an embedded Amazon QuickSight console.',
    ),
  ),
}).describe('The feature configurations of an embedded Amazon QuickSight console.')

export type RegisteredUserConsoleFeatureConfigurationsSchema =
  typeof RegisteredUserConsoleFeatureConfigurationsSchema.infer

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = type({
  'InitialPath?': type(EntryPathSchema).and(
    type('unknown').describe(
      '<p>The initial URL path for the Amazon QuickSight console. <code>InitialPath</code> is required.</p> <p>The entry point URL is constrained to the following paths:</p> <ul> <li> <p> <code>/start</code> </p> </li> <li> <p> <code>/start/analyses</code> </p> </li> <li> <p> <code>/start/dashboards</code> </p> </li> <li> <p> <code>/start/favorites</code> </p> </li> <li> <p> <code>/dashboards/DashboardId</code>. <i>DashboardId</i> is the actual ID key from the Amazon QuickSight console URL of the dashboard.</p> </li> <li> <p> <code>/analyses/AnalysisId</code>. <i>AnalysisId</i> is the actual ID key from the Amazon QuickSight console URL of the analysis.</p> </li> </ul>',
    ),
  ),
  'FeatureConfigurations?': type(RegisteredUserConsoleFeatureConfigurationsSchema).and(
    type('unknown').describe(
      'The embedding configuration of an embedded Amazon QuickSight console.',
    ),
  ),
}).describe('Information about the Amazon QuickSight console that you want to embed.')

export type RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema =
  typeof RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema.infer

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = type({
  'InitialTopicId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe(
      "<p>The ID of the Q topic that you want to make the starting topic in the Q search bar. You can find a topic ID by navigating to the Topics pane in the Amazon QuickSight application and opening a topic. The ID is in the URL for the topic that you open.</p> <p>If you don't specify an initial topic, a list of all shared topics is shown in the Q bar for your readers. When you select an initial topic, you can specify whether or not readers are allowed to select other topics from the available ones in the list.</p>",
    ),
  ),
}).describe('Information about the Q search bar embedding experience.')

export type RegisteredUserQSearchBarEmbeddingConfigurationSchema =
  typeof RegisteredUserQSearchBarEmbeddingConfigurationSchema.infer

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = type({
  InitialDashboardVisualId: type(DashboardVisualIdSchema).and(
    type('unknown').describe(
      '<p>The visual ID for the visual that you want the user to embed. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
    ),
  ),
}).describe(
  'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
)

export type RegisteredUserDashboardVisualEmbeddingConfigurationSchema =
  typeof RegisteredUserDashboardVisualEmbeddingConfigurationSchema.infer

export const QuickSightUserNotFoundExceptionSchema = type('unknown')

export type QuickSightUserNotFoundExceptionSchema =
  typeof QuickSightUserNotFoundExceptionSchema.infer

export const GetDashboardEmbedUrlResponseSchema = type({
  'EmbedUrl?': type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'A single-use URL that you can put into your server-side webpage to embed your dashboard. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
}).describe('Output returned from the <code>GetDashboardEmbedUrl</code> operation.')

export type GetDashboardEmbedUrlResponseSchema = typeof GetDashboardEmbedUrlResponseSchema.infer

export const DomainNotWhitelistedExceptionSchema = type('unknown')

export type DomainNotWhitelistedExceptionSchema = typeof DomainNotWhitelistedExceptionSchema.infer

export const IdentityTypeNotSupportedExceptionSchema = type('unknown')

export type IdentityTypeNotSupportedExceptionSchema =
  typeof IdentityTypeNotSupportedExceptionSchema.infer

export const GetSessionEmbedUrlResponseSchema = type({
  'EmbedUrl?': type(EmbeddingUrlSchema).and(
    type('unknown').describe(
      'A single-use URL that you can put into your server-side web page to embed your Amazon QuickSight session. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type GetSessionEmbedUrlResponseSchema = typeof GetSessionEmbedUrlResponseSchema.infer

export const AnalysisSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the analysis.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis. This ID displays in the URL.'),
  ),
  'Name?': type(AnalysisNameSchema).and(
    type('unknown').describe(
      'The name of the analysis. This name is displayed in the Amazon QuickSight console. ',
    ),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The last known status for the analysis.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the analysis was last updated.'),
  ),
}).describe('The summary metadata that describes an analysis.')

export type AnalysisSummarySchema = typeof AnalysisSummarySchema.infer

export const AnalysisSummaryListSchema = type(type(AnalysisSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type AnalysisSummaryListSchema = typeof AnalysisSummaryListSchema.infer

export const ListAnalysesResponseSchema = type({
  'AnalysisSummaryList?': type(AnalysisSummaryListSchema).and(
    type('unknown').describe('Metadata describing each of the analyses that are listed.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListAnalysesResponseSchema = typeof ListAnalysesResponseSchema.infer

export const DashboardVersionSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard version was created.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(type('unknown').describe('Version number.')),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'SourceEntityArn?': type(ArnSchema).and(type('unknown').describe('Source entity ARN.')),
  'Description?': type(VersionDescriptionSchema).and(type('unknown').describe('Description.')),
}).describe('Dashboard version summary.')

export type DashboardVersionSummarySchema = typeof DashboardVersionSummarySchema.infer

export const DashboardVersionSummaryListSchema = type(
  type(DashboardVersionSummarySchema).array(),
).and(type('unknown[] <= 100'))

export type DashboardVersionSummaryListSchema = typeof DashboardVersionSummaryListSchema.infer

export const ListDashboardVersionsResponseSchema = type({
  'DashboardVersionSummaryList?': type(DashboardVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains information about each version of the dashboard.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListDashboardVersionsResponseSchema = typeof ListDashboardVersionsResponseSchema.infer

export const DashboardSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('Dashboard ID.'),
  ),
  'Name?': type(DashboardNameSchema).and(
    type('unknown').describe('A display name for the dashboard.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dashboard was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was updated.'),
  ),
  'PublishedVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('Published version number.'),
  ),
  'LastPublishedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dashboard was published.'),
  ),
}).describe('Dashboard summary.')

export type DashboardSummarySchema = typeof DashboardSummarySchema.infer

export const DashboardSummaryListSchema = type(type(DashboardSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type DashboardSummaryListSchema = typeof DashboardSummaryListSchema.infer

export const ListDashboardsResponseSchema = type({
  'DashboardSummaryList?': type(DashboardSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about the dashboards.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListDashboardsResponseSchema = typeof ListDashboardsResponseSchema.infer

export const DataSetSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(type('unknown').describe('The ID of the dataset.')),
  'Name?': type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the dataset.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this dataset was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this dataset was updated.'),
  ),
  'ImportMode?': type(DataSetImportModeSchema).and(
    type('unknown').describe(
      'A value that indicates whether you want to import the data into SPICE.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe('The row-level security configuration for the dataset.'),
  ),
  'RowLevelPermissionTagConfigurationApplied?': type(BooleanSchema).and(
    type('unknown').describe('Whether or not the row level permission tags are applied.'),
  ),
  'ColumnLevelPermissionRulesApplied?': type(BooleanSchema).and(
    type('unknown').describe(
      'A value that indicates if the dataset has column level permission configured.',
    ),
  ),
}).describe('Dataset summary.')

export type DataSetSummarySchema = typeof DataSetSummarySchema.infer

export const DataSetSummaryListSchema = type(DataSetSummarySchema).array()

export type DataSetSummaryListSchema = typeof DataSetSummaryListSchema.infer

export const ListDataSetsResponseSchema = type({
  'DataSetSummaries?': type(DataSetSummaryListSchema).and(
    type('unknown').describe('The list of dataset summaries.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListDataSetsResponseSchema = typeof ListDataSetsResponseSchema.infer

export const DataSourceListSchema = type(DataSourceSchema).array()

export type DataSourceListSchema = typeof DataSourceListSchema.infer

export const ListDataSourcesResponseSchema = type({
  'DataSources?': type(DataSourceListSchema).and(
    type('unknown').describe('A list of data sources.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListDataSourcesResponseSchema = typeof ListDataSourcesResponseSchema.infer

export const MemberIdArnPairSchema = type({
  'MemberId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the member.'),
  ),
  'MemberArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the member.'),
  ),
}).describe('An object that consists of a member Amazon Resource Name (ARN) and a member ID.')

export type MemberIdArnPairSchema = typeof MemberIdArnPairSchema.infer

export const FolderMemberListSchema = type(type(MemberIdArnPairSchema).array()).and(
  type('unknown[] <= 100'),
)

export type FolderMemberListSchema = typeof FolderMemberListSchema.infer

export const ListFolderMembersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderMemberList?': type(FolderMemberListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListFolderMembersResponseSchema = typeof ListFolderMembersResponseSchema.infer

export const FolderSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Name?': type(FolderNameSchema).and(type('unknown').describe('The display name of the folder.')),
  'FolderType?': type(FolderTypeSchema).and(type('unknown').describe('The type of folder.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that the folder was last updated.'),
  ),
}).describe('A summary of information about an existing Amazon QuickSight folder. ')

export type FolderSummarySchema = typeof FolderSummarySchema.infer

export const FolderSummaryListSchema = type(type(FolderSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type FolderSummaryListSchema = typeof FolderSummaryListSchema.infer

export const ListFoldersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderSummaryList?': type(FolderSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListFoldersResponseSchema = typeof ListFoldersResponseSchema.infer

export const GroupMemberListSchema = type(GroupMemberSchema).array()

export type GroupMemberListSchema = typeof GroupMemberListSchema.infer

export const ListGroupMembershipsResponseSchema = type({
  'GroupMemberList?': type(GroupMemberListSchema).and(
    type('unknown').describe('The list of the members of the group.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListGroupMembershipsResponseSchema = typeof ListGroupMembershipsResponseSchema.infer

export const GroupListSchema = type(GroupSchema).array()

export type GroupListSchema = typeof GroupListSchema.infer

export const ListGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(type('unknown').describe('The list of the groups.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListGroupsResponseSchema = typeof ListGroupsResponseSchema.infer

export const IAMPolicyAssignmentSummarySchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('Assignment name.'),
  ),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('Assignment status.'),
  ),
}).describe('IAM policy assignment summary.')

export type IAMPolicyAssignmentSummarySchema = typeof IAMPolicyAssignmentSummarySchema.infer

export const IAMPolicyAssignmentSummaryListSchema = type(IAMPolicyAssignmentSummarySchema).array()

export type IAMPolicyAssignmentSummaryListSchema = typeof IAMPolicyAssignmentSummaryListSchema.infer

export const ListIAMPolicyAssignmentsResponseSchema = type({
  'IAMPolicyAssignments?': type(IAMPolicyAssignmentSummaryListSchema).and(
    type('unknown').describe('Information describing the IAM policy assignments.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListIAMPolicyAssignmentsResponseSchema =
  typeof ListIAMPolicyAssignmentsResponseSchema.infer

export const ActiveIAMPolicyAssignmentSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('A name for the IAM policy assignment.'),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).describe('The active Identity and Access Management (IAM) policy assignment.')

export type ActiveIAMPolicyAssignmentSchema = typeof ActiveIAMPolicyAssignmentSchema.infer

export const ActiveIAMPolicyAssignmentListSchema = type(ActiveIAMPolicyAssignmentSchema).array()

export type ActiveIAMPolicyAssignmentListSchema = typeof ActiveIAMPolicyAssignmentListSchema.infer

export const ListIAMPolicyAssignmentsForUserResponseSchema = type({
  'ActiveAssignments?': type(ActiveIAMPolicyAssignmentListSchema).and(
    type('unknown').describe('The active assignments for this user.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListIAMPolicyAssignmentsForUserResponseSchema =
  typeof ListIAMPolicyAssignmentsForUserResponseSchema.infer

export const IngestionsSchema = type(IngestionSchema).array()

export type IngestionsSchema = typeof IngestionsSchema.infer

export const ListIngestionsResponseSchema = type({
  'Ingestions?': type(IngestionsSchema).and(type('unknown').describe('A list of the ingestions.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListIngestionsResponseSchema = typeof ListIngestionsResponseSchema.infer

export const NamespacesSchema = type(NamespaceInfoV2Schema).array()

export type NamespacesSchema = typeof NamespacesSchema.infer

export const ListNamespacesResponseSchema = type({
  'Namespaces?': type(NamespacesSchema).and(
    type('unknown').describe(
      'The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web Services Region, notification email address, creation status, and identity store.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'A unique pagination token that can be used in a subsequent request. Receiving <code>NextToken</code> in your response inticates that there is more data that can be returned. To receive the data, make another <code>ListNamespaces</code> API call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a <code>ListNamespaces</code> API call with an expired token, you will receive a <code>HTTP 400 InvalidNextTokenException</code> error.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListNamespacesResponseSchema = typeof ListNamespacesResponseSchema.infer

export const RefreshSchedulesSchema = type(
  type(RefreshScheduleSchema).and(
    type('unknown').describe('A list of <code>RefreshSchedule</code> objects.'),
  ),
).array()

export type RefreshSchedulesSchema = typeof RefreshSchedulesSchema.infer

export const ListRefreshSchedulesResponseSchema = type({
  'RefreshSchedules?': type(RefreshSchedulesSchema).and(
    type('unknown').describe('The list of refresh schedules for the dataset.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListRefreshSchedulesResponseSchema = typeof ListRefreshSchedulesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagListSchema = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const TemplateAliasListSchema = type(type(TemplateAliasSchema).array()).and(
  type('unknown[] <= 100'),
)

export type TemplateAliasListSchema = typeof TemplateAliasListSchema.infer

export const ListTemplateAliasesResponseSchema = type({
  'TemplateAliasList?': type(TemplateAliasListSchema).and(
    type('unknown').describe("A structure containing the list of the template's aliases."),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
})

export type ListTemplateAliasesResponseSchema = typeof ListTemplateAliasesResponseSchema.infer

export const TemplateVersionSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template version.'),
  ),
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template version.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The time that this template version was created.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the template version.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the template version.'),
  ),
}).describe('The template version.')

export type TemplateVersionSummarySchema = typeof TemplateVersionSummarySchema.infer

export const TemplateVersionSummaryListSchema = type(
  type(TemplateVersionSummarySchema).array(),
).and(type('unknown[] <= 100'))

export type TemplateVersionSummaryListSchema = typeof TemplateVersionSummaryListSchema.infer

export const ListTemplateVersionsResponseSchema = type({
  'TemplateVersionSummaryList?': type(TemplateVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure containing a list of all the versions of the specified template.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListTemplateVersionsResponseSchema = typeof ListTemplateVersionsResponseSchema.infer

export const TemplateSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('A summary of a template.')),
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('A display name for the template.'),
  ),
  'LatestVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe(
      'A structure containing a list of version numbers for the template summary.',
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this template was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time that this template was updated.'),
  ),
}).describe('The template summary.')

export type TemplateSummarySchema = typeof TemplateSummarySchema.infer

export const TemplateSummaryListSchema = type(type(TemplateSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type TemplateSummaryListSchema = typeof TemplateSummaryListSchema.infer

export const ListTemplatesResponseSchema = type({
  'TemplateSummaryList?': type(TemplateSummaryListSchema).and(
    type('unknown').describe('A structure containing information about the templates in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListTemplatesResponseSchema = typeof ListTemplatesResponseSchema.infer

export const ThemeAliasListSchema = type(type(ThemeAliasSchema).array()).and(
  type('unknown[] <= 100'),
)

export type ThemeAliasListSchema = typeof ThemeAliasListSchema.infer

export const ListThemeAliasesResponseSchema = type({
  'ThemeAliasList?': type(ThemeAliasListSchema).and(
    type('unknown').describe("A structure containing the list of the theme's aliases."),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
})

export type ListThemeAliasesResponseSchema = typeof ListThemeAliasesResponseSchema.infer

export const ThemeVersionSummarySchema = type({
  'VersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme version.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme version.'),
  ),
  'Description?': type(VersionDescriptionSchema).and(
    type('unknown').describe('The description of the theme version.'),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme version was created.'),
  ),
  'Status?': type(ResourceStatusSchema).and(
    type('unknown').describe('The status of the theme version.'),
  ),
}).describe('The theme version.')

export type ThemeVersionSummarySchema = typeof ThemeVersionSummarySchema.infer

export const ThemeVersionSummaryListSchema = type(type(ThemeVersionSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type ThemeVersionSummaryListSchema = typeof ThemeVersionSummaryListSchema.infer

export const ListThemeVersionsResponseSchema = type({
  'ThemeVersionSummaryList?': type(ThemeVersionSummaryListSchema).and(
    type('unknown').describe(
      'A structure containing a list of all the versions of the specified theme.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListThemeVersionsResponseSchema = typeof ListThemeVersionsResponseSchema.infer

export const ThemeSummarySchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'Name?': type(ThemeNameSchema).and(type('unknown').describe('the display name for the theme.')),
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'LatestVersionNumber?': type(VersionNumberSchema).and(
    type('unknown').describe('The latest version number for the theme. '),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that this theme was created.'),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The last date and time that this theme was updated.'),
  ),
}).describe('The theme summary.')

export type ThemeSummarySchema = typeof ThemeSummarySchema.infer

export const ThemeSummaryListSchema = type(type(ThemeSummarySchema).array()).and(
  type('unknown[] <= 100'),
)

export type ThemeSummaryListSchema = typeof ThemeSummaryListSchema.infer

export const ListThemesResponseSchema = type({
  'ThemeSummaryList?': type(ThemeSummaryListSchema).and(
    type('unknown').describe('Information about the themes in the list.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type ListThemesResponseSchema = typeof ListThemesResponseSchema.infer

export const ListUserGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(
    type('unknown').describe('The list of groups the user is a member of.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListUserGroupsResponseSchema = typeof ListUserGroupsResponseSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserListSchema = typeof UserListSchema.infer

export const ListUsersResponseSchema = type({
  'UserList?': type(UserListSchema).and(type('unknown').describe('The list of users.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type ListUsersResponseSchema = typeof ListUsersResponseSchema.infer

export const PutDataSetRefreshPropertiesResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type PutDataSetRefreshPropertiesResponseSchema =
  typeof PutDataSetRefreshPropertiesResponseSchema.infer

export const RegisterUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe("The user's user name.")),
  'UserInvitationUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type RegisterUserResponseSchema = typeof RegisterUserResponseSchema.infer

export const RestoreAnalysisResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the analysis that you're restoring.",
    ),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe("The ID of the analysis that you're restoring. "),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type RestoreAnalysisResponseSchema = typeof RestoreAnalysisResponseSchema.infer

export const SearchAnalysesResponseSchema = type({
  'AnalysisSummaryList?': type(AnalysisSummaryListSchema).and(
    type('unknown').describe('Metadata describing the analyses that you searched for.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request. '),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type SearchAnalysesResponseSchema = typeof SearchAnalysesResponseSchema.infer

export const FilterOperatorSchema = type("'StringEquals' | 'StringLike'")

export type FilterOperatorSchema = typeof FilterOperatorSchema.infer

export const AnalysisFilterAttributeSchema = type(
  "'QUICKSIGHT_USER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'ANALYSIS_NAME'",
)

export type AnalysisFilterAttributeSchema = typeof AnalysisFilterAttributeSchema.infer

export const AnalysisSearchFilterSchema = type({
  'Operator?': type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"ANALYSIS_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>ANALYSIS_NAME</code>.</p>',
    ),
  ),
  'Name?': type(AnalysisFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the analysis\' owners or viewers are returned. Implicit permissions from folders or groups are considered. </p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the analysis are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or viewers of the analyses are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>ANALYSIS_NAME</code>: Any analyses whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example <code>"Value"</code>. An example is <code>"arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
}).describe('A filter that you apply when searching for one or more analyses.')

export type AnalysisSearchFilterSchema = typeof AnalysisSearchFilterSchema.infer

export const SearchDashboardsResponseSchema = type({
  'DashboardSummaryList?': type(DashboardSummaryListSchema).and(
    type('unknown').describe(
      'The list of dashboards owned by the user specified in <code>Filters</code> in your request.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type SearchDashboardsResponseSchema = typeof SearchDashboardsResponseSchema.infer

export const DashboardFilterAttributeSchema = type(
  "'QUICKSIGHT_USER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DASHBOARD_NAME'",
)

export type DashboardFilterAttributeSchema = typeof DashboardFilterAttributeSchema.infer

export const DashboardSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"DASHBOARD_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DASHBOARD_NAME</code>.</p>',
    ),
  ),
  'Name?': type(DashboardFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the dashboards\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as the only owner of the dashboard are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners or viewers of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DASHBOARD_NAME</code>: Any dashboards whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>. ',
    ),
  ),
}).describe('A filter that you apply when searching for dashboards. ')

export type DashboardSearchFilterSchema = typeof DashboardSearchFilterSchema.infer

export const SearchDataSetsResponseSchema = type({
  'DataSetSummaries?': type(DataSetSummaryListSchema).and(
    type('unknown').describe(
      'A <code>DataSetSummaries</code> object that returns a summary of a dataset.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type SearchDataSetsResponseSchema = typeof SearchDataSetsResponseSchema.infer

export const DataSetFilterAttributeSchema = type(
  "'QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DATASET_NAME'",
)

export type DataSetFilterAttributeSchema = typeof DataSetFilterAttributeSchema.infer

export const DataSetSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose datasets you want to search in the <code>"Value"</code> field. For example, <code>"Name":"QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east- 1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the datasets you are searching for. For example, <code>"Name":"DATASET_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASET_NAME</code>.</p>',
    ),
  ),
  Name: type(DataSetFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the dataset owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners of the dataset are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as the only owner of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners if the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners or viewers of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASET_NAME</code>: Any datasets whose names have a substring match to this value will be returned.</p> </li> </ul>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
}).describe('A filter that you apply when searching for datasets.')

export type DataSetSearchFilterSchema = typeof DataSetSearchFilterSchema.infer

export const DataSourceSummarySchema = type({
  'Arn?': type(ArnSchema).and(type('unknown').describe('The arn of the datasource.')),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe('The unique ID of the data source.'),
  ),
  'Name?': type(ResourceNameSchema).and(type('unknown').describe('The name of the data source.')),
  'Type?': type(DataSourceTypeSchema).and(type('unknown').describe('The type of the data source.')),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time that the data source was created. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the data source was last updated. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
    ),
  ),
}).describe('A <code>DataSourceSummary</code> object that returns a summary of a data source.')

export type DataSourceSummarySchema = typeof DataSourceSummarySchema.infer

export const DataSourceSummaryListSchema = type(DataSourceSummarySchema).array()

export type DataSourceSummaryListSchema = typeof DataSourceSummaryListSchema.infer

export const SearchDataSourcesResponseSchema = type({
  'DataSourceSummaries?': type(DataSourceSummaryListSchema).and(
    type('unknown').describe(
      'A <code>DataSourceSummaries</code> object that returns a summary of a data source.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type SearchDataSourcesResponseSchema = typeof SearchDataSourcesResponseSchema.infer

export const DataSourceFilterAttributeSchema = type(
  "'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DATASOURCE_NAME'",
)

export type DataSourceFilterAttributeSchema = typeof DataSourceFilterAttributeSchema.infer

export const DataSourceSearchFilterSchema = type({
  Operator: type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose data sources you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the data sources you are searching for. For example, <code>"Name":"DATASOURCE_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASOURCE_NAME</code>.</p>',
    ),
  ),
  Name: type(DataSourceFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "DIRECT_QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners or viewers of the data sources are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners if the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as the only owner of the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASOURCE_NAME</code>: Any data sources whose names have a substring match to the provided value are returned.</p> </li> </ul>',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, for example <code>DIRECT_QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
    ),
  ),
}).describe('A filter that you apply when searching for data sources.')

export type DataSourceSearchFilterSchema = typeof DataSourceSearchFilterSchema.infer

export const SearchFoldersResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'FolderSummaryList?': type(FolderSummaryListSchema).and(
    type('unknown').describe(
      'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type SearchFoldersResponseSchema = typeof SearchFoldersResponseSchema.infer

export const FolderFilterAttributeSchema = type(
  "'PARENT_FOLDER_ARN' | 'DIRECT_QUICKSIGHT_OWNER' | 'DIRECT_QUICKSIGHT_SOLE_OWNER' | 'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER' | 'QUICKSIGHT_OWNER' | 'QUICKSIGHT_VIEWER_OR_OWNER' | 'FOLDER_NAME'",
)

export type FolderFilterAttributeSchema = typeof FolderFilterAttributeSchema.infer

export const FolderSearchFilterSchema = type({
  'Operator?': type(FilterOperatorSchema).and(
    type('unknown').describe(
      '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"FOLDER_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>FOLDER_NAME</code>.</p>',
    ),
  ),
  'Name?': type(FolderFilterAttributeSchema).and(
    type('unknown').describe(
      '<p>The name of a value that you want to use in the filter. For example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the folder\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as the only owner of the folder are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners or viewers of the folders are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>FOLDER_NAME</code>: Any folders whose names have a substring match to this value will be returned.</p> </li> <li> <p> <code>PARENT_FOLDER_ARN</code>: Provide an ARN of a folder, and any folders that are directly under that parent folder are returned. If you choose to use this option and leave the value blank, all root-level folders in the account are returned. </p> </li> </ul>',
    ),
  ),
  'Value?': type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item (in this example, <code>PARENT_FOLDER_ARN</code>), that you want to use as a filter. For example, <code>"Value": "arn:aws:quicksight:us-east-1:1:folder/folderId"</code>.',
    ),
  ),
}).describe('A filter to use to search an Amazon QuickSight folder.')

export type FolderSearchFilterSchema = typeof FolderSearchFilterSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const SearchGroupsResponseSchema = type({
  'GroupList?': type(GroupListSchema).and(
    type('unknown').describe(
      'A list of groups in a specified namespace that match the filters you set in your <code>SearchGroups</code> request.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type SearchGroupsResponseSchema = typeof SearchGroupsResponseSchema.infer

export const GroupFilterOperatorSchema = type("'StartsWith'")

export type GroupFilterOperatorSchema = typeof GroupFilterOperatorSchema.infer

export const GroupFilterAttributeSchema = type("'GROUP_NAME'")

export type GroupFilterAttributeSchema = typeof GroupFilterAttributeSchema.infer

export const GroupSearchFilterSchema = type({
  Operator: type(GroupFilterOperatorSchema).and(
    type('unknown').describe(
      'The comparison operator that you want to use as a filter, for example <code>"Operator": "StartsWith"</code>. Currently, the only supported operator is <code>StartsWith</code>.',
    ),
  ),
  Name: type(GroupFilterAttributeSchema).and(
    type('unknown').describe(
      'The name of the value that you want to use as a filter, for example <code>"Name": "GROUP_NAME"</code>. Currently, the only supported name is <code>GROUP_NAME</code>.',
    ),
  ),
  Value: type(StringSchema).and(
    type('unknown').describe(
      'The value of the named item, in this case <code>GROUP_NAME</code>, that you want to use as a filter.',
    ),
  ),
}).describe('A <code>GroupSearchFilter</code> object that you want to apply to your search.')

export type GroupSearchFilterSchema = typeof GroupSearchFilterSchema.infer

export const TagResourceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const UpdateAccountCustomizationResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.',
    ),
  ),
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID for the Amazon Web Services account that you want to update Amazon QuickSight customizations for.',
    ),
  ),
  'Namespace?': type(NamespaceSchema).and(
    type('unknown').describe(
      "The namespace associated with the customization that you're updating.",
    ),
  ),
  'AccountCustomization?': type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateAccountCustomizationResponseSchema =
  typeof UpdateAccountCustomizationResponseSchema.infer

export const UpdateAccountSettingsResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateAccountSettingsResponseSchema = typeof UpdateAccountSettingsResponseSchema.infer

export const UpdateAnalysisResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe("The ARN of the analysis that you're updating."),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis.'),
  ),
  'UpdateStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The update status of the last update that was made to the analysis.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateAnalysisResponseSchema = typeof UpdateAnalysisResponseSchema.infer

export const UpdateAnalysisPermissionsResponseSchema = type({
  'AnalysisArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the analysis that you updated.'),
  ),
  'AnalysisId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the analysis that you updated permissions for.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the principals and the resource-level permissions on an analysis.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateAnalysisPermissionsResponseSchema =
  typeof UpdateAnalysisPermissionsResponseSchema.infer

export const UpdateDashboardResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The ARN of the dashboard, including the version number.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the request.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateDashboardResponseSchema = typeof UpdateDashboardResponseSchema.infer

export const UpdateDashboardPermissionsResponseSchema = type({
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions on the dashboard.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'LinkSharingConfiguration?': type(LinkSharingConfigurationSchema).and(
    type('unknown').describe(
      'Updates the permissions of a shared link to an Amazon QuickSight dashboard.',
    ),
  ),
})

export type UpdateDashboardPermissionsResponseSchema =
  typeof UpdateDashboardPermissionsResponseSchema.infer

export const UpdateDashboardPublishedVersionResponseSchema = type({
  'DashboardId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the dashboard.'),
  ),
  'DashboardArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dashboard.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateDashboardPublishedVersionResponseSchema =
  typeof UpdateDashboardPublishedVersionResponseSchema.infer

export const UpdateDataSetResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'IngestionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'IngestionId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateDataSetResponseSchema = typeof UpdateDataSetResponseSchema.infer

export const UpdateDataSetPermissionsResponseSchema = type({
  'DataSetArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
  'DataSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateDataSetPermissionsResponseSchema =
  typeof UpdateDataSetPermissionsResponseSchema.infer

export const UpdateDataSourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'UpdateStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe("The update status of the data source's last update."),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateDataSourceResponseSchema = typeof UpdateDataSourceResponseSchema.infer

export const UpdateDataSourcePermissionsResponseSchema = type({
  'DataSourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the data source.'),
  ),
  'DataSourceId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateDataSourcePermissionsResponseSchema =
  typeof UpdateDataSourcePermissionsResponseSchema.infer

export const UpdateFolderResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateFolderResponseSchema = typeof UpdateFolderResponseSchema.infer

export const UpdateFolderPermissionsResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the folder.'),
  ),
  'FolderId?': type(RestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID of the folder.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('Information about the permissions for the folder.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateFolderPermissionsResponseSchema =
  typeof UpdateFolderPermissionsResponseSchema.infer

export const UpdateGroupResponseSchema = type({
  'Group?': type(GroupSchema).and(type('unknown').describe('The name of the group.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateGroupResponseSchema = typeof UpdateGroupResponseSchema.infer

export const UpdateIAMPolicyAssignmentResponseSchema = type({
  'AssignmentName?': type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe('The name of the assignment or rule.'),
  ),
  'AssignmentId?': type(StringSchema).and(type('unknown').describe('The ID of the assignment.')),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy applied to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
    ),
  ),
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateIAMPolicyAssignmentResponseSchema =
  typeof UpdateIAMPolicyAssignmentResponseSchema.infer

export const UpdateIpRestrictionResponseSchema = type({
  'AwsAccountId?': type(AwsAccountIdSchema).and(
    type('unknown').describe(
      'The ID of the Amazon Web Services account that contains the IP rules.',
    ),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request. '),
  ),
})

export type UpdateIpRestrictionResponseSchema = typeof UpdateIpRestrictionResponseSchema.infer

export const UpdatePublicSharingSettingsResponseSchema = type({
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdatePublicSharingSettingsResponseSchema =
  typeof UpdatePublicSharingSettingsResponseSchema.infer

export const UpdateRefreshScheduleResponseSchema = type({
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'ScheduleId?': type(StringSchema).and(
    type('unknown').describe('The ID of the refresh schedule.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the refresh schedule.'),
  ),
})

export type UpdateRefreshScheduleResponseSchema = typeof UpdateRefreshScheduleResponseSchema.infer

export const UpdateTemplateResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the template.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the template, including the version information of the first version.',
    ),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the template.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateTemplateResponseSchema = typeof UpdateTemplateResponseSchema.infer

export const UpdateTemplateAliasResponseSchema = type({
  'TemplateAlias?': type(TemplateAliasSchema).and(type('unknown').describe('The template alias.')),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateTemplateAliasResponseSchema = typeof UpdateTemplateAliasResponseSchema.infer

export const UpdateTemplatePermissionsResponseSchema = type({
  'TemplateId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the template.'),
  ),
  'TemplateArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateTemplatePermissionsResponseSchema =
  typeof UpdateTemplatePermissionsResponseSchema.infer

export const UpdateThemeResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the theme.'),
  ),
  'VersionArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the new version of the theme.'),
  ),
  'CreationStatus?': type(ResourceStatusSchema).and(
    type('unknown').describe('The creation status of the theme.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateThemeResponseSchema = typeof UpdateThemeResponseSchema.infer

export const UpdateThemeAliasResponseSchema = type({
  'ThemeAlias?': type(ThemeAliasSchema).and(
    type('unknown').describe('Information about the theme alias.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
})

export type UpdateThemeAliasResponseSchema = typeof UpdateThemeAliasResponseSchema.infer

export const UpdateThemePermissionsResponseSchema = type({
  'ThemeId?': type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe('The ID for the theme.'),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the theme.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resulting list of resource permissions for the theme.'),
  ),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateThemePermissionsResponseSchema = typeof UpdateThemePermissionsResponseSchema.infer

export const UpdateUserResponseSchema = type({
  'User?': type(UserSchema).and(type('unknown').describe('The Amazon QuickSight user.')),
  'RequestId?': type(StringSchema).and(
    type('unknown').describe('The Amazon Web Services request ID for this operation.'),
  ),
  'Status?': type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status of the request.'),
  ),
})

export type UpdateUserResponseSchema = typeof UpdateUserResponseSchema.infer

export const AdditionalDashboardIdListSchema = type(
  type(ShortRestrictiveResourceIdSchema).array(),
).and(type('1 <= unknown[] <= 20'))

export type AdditionalDashboardIdListSchema = typeof AdditionalDashboardIdListSchema.infer

export const AnalysisSearchFilterListSchema = type(type(AnalysisSearchFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type AnalysisSearchFilterListSchema = typeof AnalysisSearchFilterListSchema.infer

export const AnalysisSourceEntitySchema = type({
  'SourceTemplate?': type(AnalysisSourceTemplateSchema).and(
    type('unknown').describe('The source template for the source entity of the analysis.'),
  ),
}).describe('The source entity of an analysis.')

export type AnalysisSourceEntitySchema = typeof AnalysisSourceEntitySchema.infer

export const AnonymousUserEmbeddingExperienceConfigurationSchema = type({
  'Dashboard?': type(AnonymousUserDashboardEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
    ),
  ),
  'DashboardVisual?': type(AnonymousUserDashboardVisualEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
    ),
  ),
  'QSearchBar?': type(AnonymousUserQSearchBarEmbeddingConfigurationSchema).and(
    type('unknown').describe('The Q search bar that you want to use for anonymous user embedding.'),
  ),
}).describe(
  'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
)

export type AnonymousUserEmbeddingExperienceConfigurationSchema =
  typeof AnonymousUserEmbeddingExperienceConfigurationSchema.infer

export const ArnListSchema = type(ArnSchema).array()

export type ArnListSchema = typeof ArnListSchema.infer

export const AuthenticationMethodOptionSchema = type(
  "'IAM_AND_QUICKSIGHT' | 'IAM_ONLY' | 'ACTIVE_DIRECTORY'",
)

export type AuthenticationMethodOptionSchema = typeof AuthenticationMethodOptionSchema.infer

export const AwsAndAccountIdSchema = type('string').and(/^(aws|[0-9]{12})$/)

export type AwsAndAccountIdSchema = typeof AwsAndAccountIdSchema.infer

export const CIDRSchema = type('string').and(
  /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[1-9]))$/,
)

export type CIDRSchema = typeof CIDRSchema.infer

export const CancelIngestionRequestSchema = type({})

export type CancelIngestionRequestSchema = typeof CancelIngestionRequestSchema.infer

export const CreateAccountCustomizationRequestSchema = type({
  AccountCustomization: type(AccountCustomizationSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight customizations you\'re adding in the current Amazon Web Services Region. You can add these to an Amazon Web Services account and a QuickSight namespace. </p> <p>For example, you can add a default theme by setting <code>AccountCustomization</code> to the midnight theme: <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight::aws:theme/MIDNIGHT" }</code>. Or, you can add a custom theme by specifying <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight:us-west-2:111122223333:theme/bdb844d0-0fe9-4d9d-b520-0fe602d93639" }</code>. </p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('A list of the tags that you want to attach to this resource.'),
  ),
})

export type CreateAccountCustomizationRequestSchema =
  typeof CreateAccountCustomizationRequestSchema.infer

export const GroupsListSchema = type(StringSchema).array()

export type GroupsListSchema = typeof GroupsListSchema.infer

export const CreateAccountSubscriptionRequestSchema = type({
  Edition: type(EditionSchema).and(
    type('unknown').describe(
      '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
    ),
  ),
  AuthenticationMethod: type(AuthenticationMethodOptionSchema).and(
    type('unknown').describe(
      '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
    ),
  ),
  AccountName: type(StringSchema).and(
    type('unknown').describe(
      "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
    ),
  ),
  NotificationEmail: type(StringSchema).and(
    type('unknown').describe(
      'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
    ),
  ),
  'ActiveDirectoryName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
    ),
  ),
  'Realm?': type(StringSchema).and(
    type('unknown').describe(
      'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
    ),
  ),
  'DirectoryId?': type(StringSchema).and(
    type('unknown').describe(
      'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
    ),
  ),
  'AdminGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
    ),
  ),
  'AuthorGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
    ),
  ),
  'ReaderGroup?': type(GroupsListSchema).and(
    type('unknown').describe(
      'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
    ),
  ),
  'FirstName?': type(StringSchema).and(
    type('unknown').describe(
      'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'LastName?': type(StringSchema).and(
    type('unknown').describe(
      'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'EmailAddress?': type(StringSchema).and(
    type('unknown').describe(
      'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
  'ContactNumber?': type(StringSchema).and(
    type('unknown').describe(
      'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
    ),
  ),
})

export type CreateAccountSubscriptionRequestSchema =
  typeof CreateAccountSubscriptionRequestSchema.infer

export const ParametersSchema = type({
  'StringParameters?': type(StringParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of string.'),
  ),
  'IntegerParameters?': type(IntegerParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of integer.'),
  ),
  'DecimalParameters?': type(DecimalParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of decimal.'),
  ),
  'DateTimeParameters?': type(DateTimeParameterListSchema).and(
    type('unknown').describe('The parameters that have a data type of date-time.'),
  ),
}).describe("A list of Amazon QuickSight parameters and the list's override values.")

export type ParametersSchema = typeof ParametersSchema.infer

export const CreateAnalysisRequestSchema = type({
  Name: type(AnalysisNameSchema).and(
    type('unknown').describe(
      "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
    ),
  ),
  'SourceEntity?': type(AnalysisSourceEntitySchema).and(
    type('unknown').describe(
      "<p>A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template and one or more datasets.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
    ),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
})

export type CreateAnalysisRequestSchema = typeof CreateAnalysisRequestSchema.infer

export const DashboardSourceEntitySchema = type({
  'SourceTemplate?': type(DashboardSourceTemplateSchema).and(
    type('unknown').describe('Source template.'),
  ),
}).describe('Dashboard source entity.')

export type DashboardSourceEntitySchema = typeof DashboardSourceEntitySchema.infer

export const CreateDashboardRequestSchema = type({
  Name: type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type of parameters, and some parameters might accept multiple values. ',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
    ),
  ),
  'SourceEntity?': type(DashboardSourceEntitySchema).and(
    type('unknown').describe(
      '<p>The entity that you are using as a source when you create the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only create a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to create a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code>ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe('A description for the first version of the dashboard being created.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
    ),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
})

export type CreateDashboardRequestSchema = typeof CreateDashboardRequestSchema.infer

export const CreateDataSetRequestSchema = type({
  DataSetId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
    ),
  ),
  Name: type(ResourceNameSchema).and(type('unknown').describe('The display name for the dataset.')),
  PhysicalTableMap: type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  ImportMode: type(DataSetImportModeSchema).and(
    type('unknown').describe('Indicates whether you want to import the data into SPICE.'),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the dataset.'),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe(
      'The row-level security configuration for the data that you want to create.',
    ),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
    ),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
    ),
  ),
  'DataSetUsageConfiguration?': DataSetUsageConfigurationSchema,
})

export type CreateDataSetRequestSchema = typeof CreateDataSetRequestSchema.infer

export const DataSourceCredentialsSchema = type({
  'CredentialPair?': type(CredentialPairSchema).and(
    type('unknown').describe(
      'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
    ),
  ),
  'CopySourceArn?': type(CopySourceArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
    ),
  ),
  'SecretArn?': type(SecretArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
    ),
  ),
}).describe(
  'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
)

export type DataSourceCredentialsSchema = typeof DataSourceCredentialsSchema.infer

export const CreateDataSourceRequestSchema = type({
  DataSourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
    ),
  ),
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  Type: type(DataSourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
    ),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source.',
    ),
  ),
  'Credentials?': type(DataSourceCredentialsSchema).and(
    type('unknown').describe(
      'The credentials Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions on the data source.'),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
    ),
  ),
})

export type CreateDataSourceRequestSchema = typeof CreateDataSourceRequestSchema.infer

export const CreateFolderMembershipRequestSchema = type({})

export type CreateFolderMembershipRequestSchema = typeof CreateFolderMembershipRequestSchema.infer

export const CreateFolderRequestSchema = type({
  'Name?': type(FolderNameSchema).and(type('unknown').describe('The name of the folder.')),
  'FolderType?': type(FolderTypeSchema).and(
    type('unknown').describe(
      'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
    ),
  ),
  'ParentFolderArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Tags for the folder.')),
})

export type CreateFolderRequestSchema = typeof CreateFolderRequestSchema.infer

export const CreateGroupMembershipRequestSchema = type({})

export type CreateGroupMembershipRequestSchema = typeof CreateGroupMembershipRequestSchema.infer

export const CreateGroupRequestSchema = type({
  GroupName: type(GroupNameSchema).and(
    type('unknown').describe('A name for the group that you want to create.'),
  ),
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('A description for the group that you want to create.'),
  ),
}).describe('The request object for this operation. ')

export type CreateGroupRequestSchema = typeof CreateGroupRequestSchema.infer

export const CreateIAMPolicyAssignmentRequestSchema = type({
  AssignmentName: type(IAMPolicyAssignmentNameSchema).and(
    type('unknown').describe(
      'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
    ),
  ),
  AssignmentStatus: type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
    ),
  ),
})

export type CreateIAMPolicyAssignmentRequestSchema =
  typeof CreateIAMPolicyAssignmentRequestSchema.infer

export const CreateIngestionRequestSchema = type({
  'IngestionType?': type(IngestionTypeSchema).and(
    type('unknown').describe('The type of ingestion that you want to create.'),
  ),
})

export type CreateIngestionRequestSchema = typeof CreateIngestionRequestSchema.infer

export const CreateNamespaceRequestSchema = type({
  Namespace: type(NamespaceSchema).and(
    type('unknown').describe('The name that you want to use to describe the new namespace.'),
  ),
  IdentityStore: type(IdentityStoreSchema).and(
    type('unknown').describe(
      'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      "The tags that you want to associate with the namespace that you're creating.",
    ),
  ),
})

export type CreateNamespaceRequestSchema = typeof CreateNamespaceRequestSchema.infer

export const CreateRefreshScheduleRequestSchema = type({
  Schedule: type(RefreshScheduleSchema).and(type('unknown').describe('The refresh schedule.')),
})

export type CreateRefreshScheduleRequestSchema = typeof CreateRefreshScheduleRequestSchema.infer

export const CreateTemplateAliasRequestSchema = type({
  TemplateVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template.'),
  ),
})

export type CreateTemplateAliasRequestSchema = typeof CreateTemplateAliasRequestSchema.infer

export const TemplateSourceEntitySchema = type({
  'SourceAnalysis?': type(TemplateSourceAnalysisSchema).and(
    type('unknown').describe('The source analysis, if it is based on an analysis.'),
  ),
  'SourceTemplate?': type(TemplateSourceTemplateSchema).and(
    type('unknown').describe('The source template, if it is based on an template.'),
  ),
}).describe('The source entity of the template.')

export type TemplateSourceEntitySchema = typeof TemplateSourceEntitySchema.infer

export const CreateTemplateRequestSchema = type({
  'Name?': type(TemplateNameSchema).and(
    type('unknown').describe('A display name for the template.'),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be set on the template. '),
  ),
  'SourceEntity?': type(TemplateSourceEntitySchema).and(
    type('unknown').describe(
      "<p>The entity that you are using as a source when you create the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
    ),
  ),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
    ),
  ),
})

export type CreateTemplateRequestSchema = typeof CreateTemplateRequestSchema.infer

export const CreateThemeAliasRequestSchema = type({
  ThemeVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme.'),
  ),
})

export type CreateThemeAliasRequestSchema = typeof CreateThemeAliasRequestSchema.infer

export const CreateThemeRequestSchema = type({
  Name: type(ThemeNameSchema).and(type('unknown').describe('A display name for the theme.')),
  BaseThemeId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
    ),
  ),
  Configuration: type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains the theme display properties.',
    ),
  ),
  'Permissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A valid grouping of resource permissions to apply to the new theme. ',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe(
      'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
    ),
  ),
})

export type CreateThemeRequestSchema = typeof CreateThemeRequestSchema.infer

export const DashboardSearchFilterListSchema = type(type(DashboardSearchFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type DashboardSearchFilterListSchema = typeof DashboardSearchFilterListSchema.infer

export const DataSetSearchFilterListSchema = type(type(DataSetSearchFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type DataSetSearchFilterListSchema = typeof DataSetSearchFilterListSchema.infer

export const DataSourceSearchFilterListSchema = type(
  type(DataSourceSearchFilterSchema).array(),
).and(type('unknown[] == 1'))

export type DataSourceSearchFilterListSchema = typeof DataSourceSearchFilterListSchema.infer

export const DeleteAccountCustomizationRequestSchema = type({})

export type DeleteAccountCustomizationRequestSchema =
  typeof DeleteAccountCustomizationRequestSchema.infer

export const DeleteAccountSubscriptionRequestSchema = type({})

export type DeleteAccountSubscriptionRequestSchema =
  typeof DeleteAccountSubscriptionRequestSchema.infer

export const RecoveryWindowInDaysSchema = type('number.integer >= 7 & number.integer <= 30')

export type RecoveryWindowInDaysSchema = typeof RecoveryWindowInDaysSchema.infer

export const DeleteAnalysisRequestSchema = type({})

export type DeleteAnalysisRequestSchema = typeof DeleteAnalysisRequestSchema.infer

export const DeleteDashboardRequestSchema = type({})

export type DeleteDashboardRequestSchema = typeof DeleteDashboardRequestSchema.infer

export const DeleteDataSetRefreshPropertiesRequestSchema = type({})

export type DeleteDataSetRefreshPropertiesRequestSchema =
  typeof DeleteDataSetRefreshPropertiesRequestSchema.infer

export const DeleteDataSetRequestSchema = type({})

export type DeleteDataSetRequestSchema = typeof DeleteDataSetRequestSchema.infer

export const DeleteDataSourceRequestSchema = type({})

export type DeleteDataSourceRequestSchema = typeof DeleteDataSourceRequestSchema.infer

export const DeleteFolderMembershipRequestSchema = type({})

export type DeleteFolderMembershipRequestSchema = typeof DeleteFolderMembershipRequestSchema.infer

export const DeleteFolderRequestSchema = type({})

export type DeleteFolderRequestSchema = typeof DeleteFolderRequestSchema.infer

export const DeleteGroupMembershipRequestSchema = type({})

export type DeleteGroupMembershipRequestSchema = typeof DeleteGroupMembershipRequestSchema.infer

export const DeleteGroupRequestSchema = type({})

export type DeleteGroupRequestSchema = typeof DeleteGroupRequestSchema.infer

export const DeleteIAMPolicyAssignmentRequestSchema = type({})

export type DeleteIAMPolicyAssignmentRequestSchema =
  typeof DeleteIAMPolicyAssignmentRequestSchema.infer

export const DeleteNamespaceRequestSchema = type({})

export type DeleteNamespaceRequestSchema = typeof DeleteNamespaceRequestSchema.infer

export const DeleteRefreshScheduleRequestSchema = type({})

export type DeleteRefreshScheduleRequestSchema = typeof DeleteRefreshScheduleRequestSchema.infer

export const DeleteTemplateAliasRequestSchema = type({})

export type DeleteTemplateAliasRequestSchema = typeof DeleteTemplateAliasRequestSchema.infer

export const DeleteTemplateRequestSchema = type({})

export type DeleteTemplateRequestSchema = typeof DeleteTemplateRequestSchema.infer

export const DeleteThemeAliasRequestSchema = type({})

export type DeleteThemeAliasRequestSchema = typeof DeleteThemeAliasRequestSchema.infer

export const DeleteThemeRequestSchema = type({})

export type DeleteThemeRequestSchema = typeof DeleteThemeRequestSchema.infer

export const DeleteUserByPrincipalIdRequestSchema = type({}).describe('<p/>')

export type DeleteUserByPrincipalIdRequestSchema = typeof DeleteUserByPrincipalIdRequestSchema.infer

export const DeleteUserRequestSchema = type({})

export type DeleteUserRequestSchema = typeof DeleteUserRequestSchema.infer

export const Boolean2Schema = type('boolean')

export type Boolean2Schema = typeof Boolean2Schema.infer

export const DescribeAccountCustomizationRequestSchema = type({})

export type DescribeAccountCustomizationRequestSchema =
  typeof DescribeAccountCustomizationRequestSchema.infer

export const DescribeAccountSettingsRequestSchema = type({})

export type DescribeAccountSettingsRequestSchema = typeof DescribeAccountSettingsRequestSchema.infer

export const DescribeAccountSubscriptionRequestSchema = type({})

export type DescribeAccountSubscriptionRequestSchema =
  typeof DescribeAccountSubscriptionRequestSchema.infer

export const DescribeAnalysisDefinitionRequestSchema = type({})

export type DescribeAnalysisDefinitionRequestSchema =
  typeof DescribeAnalysisDefinitionRequestSchema.infer

export const DescribeAnalysisPermissionsRequestSchema = type({})

export type DescribeAnalysisPermissionsRequestSchema =
  typeof DescribeAnalysisPermissionsRequestSchema.infer

export const DescribeAnalysisRequestSchema = type({})

export type DescribeAnalysisRequestSchema = typeof DescribeAnalysisRequestSchema.infer

export const DescribeDashboardDefinitionRequestSchema = type({})

export type DescribeDashboardDefinitionRequestSchema =
  typeof DescribeDashboardDefinitionRequestSchema.infer

export const DescribeDashboardPermissionsRequestSchema = type({})

export type DescribeDashboardPermissionsRequestSchema =
  typeof DescribeDashboardPermissionsRequestSchema.infer

export const DescribeDashboardRequestSchema = type({})

export type DescribeDashboardRequestSchema = typeof DescribeDashboardRequestSchema.infer

export const DescribeDataSetPermissionsRequestSchema = type({})

export type DescribeDataSetPermissionsRequestSchema =
  typeof DescribeDataSetPermissionsRequestSchema.infer

export const DescribeDataSetRefreshPropertiesRequestSchema = type({})

export type DescribeDataSetRefreshPropertiesRequestSchema =
  typeof DescribeDataSetRefreshPropertiesRequestSchema.infer

export const DescribeDataSetRequestSchema = type({})

export type DescribeDataSetRequestSchema = typeof DescribeDataSetRequestSchema.infer

export const DescribeDataSourcePermissionsRequestSchema = type({})

export type DescribeDataSourcePermissionsRequestSchema =
  typeof DescribeDataSourcePermissionsRequestSchema.infer

export const DescribeDataSourceRequestSchema = type({})

export type DescribeDataSourceRequestSchema = typeof DescribeDataSourceRequestSchema.infer

export const DescribeFolderPermissionsRequestSchema = type({})

export type DescribeFolderPermissionsRequestSchema =
  typeof DescribeFolderPermissionsRequestSchema.infer

export const DescribeFolderRequestSchema = type({})

export type DescribeFolderRequestSchema = typeof DescribeFolderRequestSchema.infer

export const DescribeFolderResolvedPermissionsRequestSchema = type({})

export type DescribeFolderResolvedPermissionsRequestSchema =
  typeof DescribeFolderResolvedPermissionsRequestSchema.infer

export const DescribeGroupMembershipRequestSchema = type({})

export type DescribeGroupMembershipRequestSchema = typeof DescribeGroupMembershipRequestSchema.infer

export const DescribeGroupRequestSchema = type({})

export type DescribeGroupRequestSchema = typeof DescribeGroupRequestSchema.infer

export const DescribeIAMPolicyAssignmentRequestSchema = type({})

export type DescribeIAMPolicyAssignmentRequestSchema =
  typeof DescribeIAMPolicyAssignmentRequestSchema.infer

export const DescribeIngestionRequestSchema = type({})

export type DescribeIngestionRequestSchema = typeof DescribeIngestionRequestSchema.infer

export const DescribeIpRestrictionRequestSchema = type({})

export type DescribeIpRestrictionRequestSchema = typeof DescribeIpRestrictionRequestSchema.infer

export const DescribeNamespaceRequestSchema = type({})

export type DescribeNamespaceRequestSchema = typeof DescribeNamespaceRequestSchema.infer

export const DescribeRefreshScheduleRequestSchema = type({})

export type DescribeRefreshScheduleRequestSchema = typeof DescribeRefreshScheduleRequestSchema.infer

export const DescribeTemplateAliasRequestSchema = type({})

export type DescribeTemplateAliasRequestSchema = typeof DescribeTemplateAliasRequestSchema.infer

export const DescribeTemplateDefinitionRequestSchema = type({})

export type DescribeTemplateDefinitionRequestSchema =
  typeof DescribeTemplateDefinitionRequestSchema.infer

export const DescribeTemplatePermissionsRequestSchema = type({})

export type DescribeTemplatePermissionsRequestSchema =
  typeof DescribeTemplatePermissionsRequestSchema.infer

export const DescribeTemplateRequestSchema = type({})

export type DescribeTemplateRequestSchema = typeof DescribeTemplateRequestSchema.infer

export const DescribeThemeAliasRequestSchema = type({})

export type DescribeThemeAliasRequestSchema = typeof DescribeThemeAliasRequestSchema.infer

export const DescribeThemePermissionsRequestSchema = type({})

export type DescribeThemePermissionsRequestSchema =
  typeof DescribeThemePermissionsRequestSchema.infer

export const DescribeThemeRequestSchema = type({})

export type DescribeThemeRequestSchema = typeof DescribeThemeRequestSchema.infer

export const DescribeUserRequestSchema = type({})

export type DescribeUserRequestSchema = typeof DescribeUserRequestSchema.infer

export const EmbeddingIdentityTypeSchema = type("'IAM' | 'QUICKSIGHT' | 'ANONYMOUS'")

export type EmbeddingIdentityTypeSchema = typeof EmbeddingIdentityTypeSchema.infer

export const EntryPointSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type EntryPointSchema = typeof EntryPointSchema.infer

export const FieldFolderPathSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))

export type FieldFolderPathSchema = typeof FieldFolderPathSchema.infer

export const FolderSearchFilterListSchema = type(type(FolderSearchFilterSchema).array()).and(
  type('unknown[] <= 100'),
)

export type FolderSearchFilterListSchema = typeof FolderSearchFilterListSchema.infer

export const SessionLifetimeInMinutesSchema = type('number.integer >= 15 & number.integer <= 600')

export type SessionLifetimeInMinutesSchema = typeof SessionLifetimeInMinutesSchema.infer

export const SessionTagListSchema = type(type(SessionTagSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type SessionTagListSchema = typeof SessionTagListSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringListSchema = typeof StringListSchema.infer

export const GenerateEmbedUrlForAnonymousUserRequestSchema = type({
  'SessionLifetimeInMinutes?': type(SessionLifetimeInMinutesSchema).and(
    type('unknown').describe(
      'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
    ),
  ),
  Namespace: type(NamespaceSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
    ),
  ),
  'SessionTags?': type(SessionTagListSchema).and(
    type('unknown').describe(
      '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  AuthorizedResourceArns: type(ArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
    ),
  ),
  ExperienceConfiguration: type(AnonymousUserEmbeddingExperienceConfigurationSchema).and(
    type('unknown').describe('The configuration of the experience that you are embedding.'),
  ),
  'AllowedDomains?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
    ),
  ),
})

export type GenerateEmbedUrlForAnonymousUserRequestSchema =
  typeof GenerateEmbedUrlForAnonymousUserRequestSchema.infer

export const RegisteredUserEmbeddingExperienceConfigurationSchema = type({
  'Dashboard?': type(RegisteredUserDashboardEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The configuration details for providing a dashboard embedding experience.',
    ),
  ),
  'QuickSightConsole?': type(RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
    ),
  ),
  'QSearchBar?': type(RegisteredUserQSearchBarEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
    ),
  ),
  'DashboardVisual?': type(RegisteredUserDashboardVisualEmbeddingConfigurationSchema).and(
    type('unknown').describe(
      'The type of embedding experience. In this case, Amazon QuickSight visuals.',
    ),
  ),
}).describe(
  '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
)

export type RegisteredUserEmbeddingExperienceConfigurationSchema =
  typeof RegisteredUserEmbeddingExperienceConfigurationSchema.infer

export const GenerateEmbedUrlForRegisteredUserRequestSchema = type({
  'SessionLifetimeInMinutes?': type(SessionLifetimeInMinutesSchema).and(
    type('unknown').describe(
      'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
    ),
  ),
  UserArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name for the registered user.'),
  ),
  ExperienceConfiguration: type(RegisteredUserEmbeddingExperienceConfigurationSchema).and(
    type('unknown').describe(
      'The experience you are embedding. For registered users, you can embed Amazon QuickSight dashboards, Amazon QuickSight visuals, the Amazon QuickSight Q search bar, or the entire Amazon QuickSight console.',
    ),
  ),
  'AllowedDomains?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
    ),
  ),
})

export type GenerateEmbedUrlForRegisteredUserRequestSchema =
  typeof GenerateEmbedUrlForRegisteredUserRequestSchema.infer

export const GetDashboardEmbedUrlRequestSchema = type({})

export type GetDashboardEmbedUrlRequestSchema = typeof GetDashboardEmbedUrlRequestSchema.infer

export const GetSessionEmbedUrlRequestSchema = type({})

export type GetSessionEmbedUrlRequestSchema = typeof GetSessionEmbedUrlRequestSchema.infer

export const GroupSearchFilterListSchema = type(type(GroupSearchFilterSchema).array()).and(
  type('unknown[] == 1'),
)

export type GroupSearchFilterListSchema = typeof GroupSearchFilterListSchema.infer

export const IngestionMaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type IngestionMaxResultsSchema = typeof IngestionMaxResultsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListAnalysesRequestSchema = type({})

export type ListAnalysesRequestSchema = typeof ListAnalysesRequestSchema.infer

export const ListDashboardVersionsRequestSchema = type({})

export type ListDashboardVersionsRequestSchema = typeof ListDashboardVersionsRequestSchema.infer

export const ListDashboardsRequestSchema = type({})

export type ListDashboardsRequestSchema = typeof ListDashboardsRequestSchema.infer

export const ListDataSetsRequestSchema = type({})

export type ListDataSetsRequestSchema = typeof ListDataSetsRequestSchema.infer

export const ListDataSourcesRequestSchema = type({})

export type ListDataSourcesRequestSchema = typeof ListDataSourcesRequestSchema.infer

export const ListFolderMembersRequestSchema = type({})

export type ListFolderMembersRequestSchema = typeof ListFolderMembersRequestSchema.infer

export const ListFoldersRequestSchema = type({})

export type ListFoldersRequestSchema = typeof ListFoldersRequestSchema.infer

export const ListGroupMembershipsRequestSchema = type({})

export type ListGroupMembershipsRequestSchema = typeof ListGroupMembershipsRequestSchema.infer

export const ListGroupsRequestSchema = type({})

export type ListGroupsRequestSchema = typeof ListGroupsRequestSchema.infer

export const ListIAMPolicyAssignmentsForUserRequestSchema = type({})

export type ListIAMPolicyAssignmentsForUserRequestSchema =
  typeof ListIAMPolicyAssignmentsForUserRequestSchema.infer

export const ListIAMPolicyAssignmentsRequestSchema = type({
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe('The status of the assignments.'),
  ),
})

export type ListIAMPolicyAssignmentsRequestSchema =
  typeof ListIAMPolicyAssignmentsRequestSchema.infer

export const ListIngestionsRequestSchema = type({})

export type ListIngestionsRequestSchema = typeof ListIngestionsRequestSchema.infer

export const ListNamespacesRequestSchema = type({})

export type ListNamespacesRequestSchema = typeof ListNamespacesRequestSchema.infer

export const ListRefreshSchedulesRequestSchema = type({})

export type ListRefreshSchedulesRequestSchema = typeof ListRefreshSchedulesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const ListTemplateAliasesRequestSchema = type({})

export type ListTemplateAliasesRequestSchema = typeof ListTemplateAliasesRequestSchema.infer

export const ListTemplateVersionsRequestSchema = type({})

export type ListTemplateVersionsRequestSchema = typeof ListTemplateVersionsRequestSchema.infer

export const ListTemplatesRequestSchema = type({})

export type ListTemplatesRequestSchema = typeof ListTemplatesRequestSchema.infer

export const ListThemeAliasesRequestSchema = type({})

export type ListThemeAliasesRequestSchema = typeof ListThemeAliasesRequestSchema.infer

export const ListThemeVersionsRequestSchema = type({})

export type ListThemeVersionsRequestSchema = typeof ListThemeVersionsRequestSchema.infer

export const ListThemesRequestSchema = type({})

export type ListThemesRequestSchema = typeof ListThemesRequestSchema.infer

export const ListUserGroupsRequestSchema = type({})

export type ListUserGroupsRequestSchema = typeof ListUserGroupsRequestSchema.infer

export const ListUsersRequestSchema = type({})

export type ListUsersRequestSchema = typeof ListUsersRequestSchema.infer

export const PutDataSetRefreshPropertiesRequestSchema = type({
  DataSetRefreshProperties: type(DataSetRefreshPropertiesSchema).and(
    type('unknown').describe('The dataset refresh properties.'),
  ),
})

export type PutDataSetRefreshPropertiesRequestSchema =
  typeof PutDataSetRefreshPropertiesRequestSchema.infer

export const RoleSessionNameSchema = type('string')
  .and(/[\w+=.@-]*/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RoleSessionNameSchema = typeof RoleSessionNameSchema.infer

export const RegisterUserRequestSchema = type({
  IdentityType: type(IdentityTypeSchema).and(
    type('unknown').describe(
      '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
    ),
  ),
  Email: type(StringSchema).and(
    type('unknown').describe('The email address of the user that you want to register.'),
  ),
  UserRole: type(UserRoleSchema).and(
    type('unknown').describe(
      "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
    ),
  ),
  'IamArn?': type(StringSchema).and(
    type('unknown').describe(
      'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
    ),
  ),
  'SessionName?': type(RoleSessionNameSchema).and(
    type('unknown').describe(
      'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight user name that you want to create for the user you are registering.',
    ),
  ),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe(
      '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
    ),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
    ),
  ),
  'CustomFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
    ),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for a user in the external login provider.'),
  ),
})

export type RegisterUserRequestSchema = typeof RegisterUserRequestSchema.infer

export const RestoreAnalysisRequestSchema = type({})

export type RestoreAnalysisRequestSchema = typeof RestoreAnalysisRequestSchema.infer

export const SearchAnalysesRequestSchema = type({
  Filters: type(AnalysisSearchFilterListSchema).and(
    type('unknown').describe(
      'The structure for the search filters that you want to apply to your search. ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to return.'),
  ),
})

export type SearchAnalysesRequestSchema = typeof SearchAnalysesRequestSchema.infer

export const SearchDashboardsRequestSchema = type({
  Filters: type(DashboardSearchFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
})

export type SearchDashboardsRequestSchema = typeof SearchDashboardsRequestSchema.infer

export const SearchDataSetsRequestSchema = type({
  Filters: type(DataSetSearchFilterListSchema).and(
    type('unknown').describe('The filters to apply to the search.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
})

export type SearchDataSetsRequestSchema = typeof SearchDataSetsRequestSchema.infer

export const SearchDataSourcesRequestSchema = type({
  Filters: type(DataSourceSearchFilterListSchema).and(
    type('unknown').describe('The filters to apply to the search.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('A pagination token that can be used in a subsequent request.'),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
})

export type SearchDataSourcesRequestSchema = typeof SearchDataSourcesRequestSchema.infer

export const SearchFoldersRequestSchema = type({
  Filters: type(FolderSearchFilterListSchema).and(
    type('unknown').describe(
      'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe(
      'The token for the next set of results, or null if there are no more results.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be returned per request.'),
  ),
})

export type SearchFoldersRequestSchema = typeof SearchFoldersRequestSchema.infer

export const SearchGroupsRequestSchema = type({
  Filters: type(GroupSearchFilterListSchema).and(
    type('unknown').describe(
      'The structure for the search filters that you want to apply to your search.',
    ),
  ),
})

export type SearchGroupsRequestSchema = typeof SearchGroupsRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAccountCustomizationRequestSchema = type({
  AccountCustomization: type(AccountCustomizationSchema).and(
    type('unknown').describe(
      "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
    ),
  ),
})

export type UpdateAccountCustomizationRequestSchema =
  typeof UpdateAccountCustomizationRequestSchema.infer

export const UpdateAccountSettingsRequestSchema = type({
  DefaultNamespace: type(NamespaceSchema).and(
    type('unknown').describe(
      'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
    ),
  ),
  'NotificationEmail?': type(StringSchema).and(
    type('unknown').describe(
      'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
    ),
  ),
  'TerminationProtectionEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
    ),
  ),
})

export type UpdateAccountSettingsRequestSchema = typeof UpdateAccountSettingsRequestSchema.infer

export const UpdateResourcePermissionListSchema = type(type(ResourcePermissionSchema).array()).and(
  type('unknown[] <= 100'),
)

export type UpdateResourcePermissionListSchema = typeof UpdateResourcePermissionListSchema.infer

export const UpdateAnalysisPermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the permissions to add and the principal to add them to.',
    ),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe(
      'A structure that describes the permissions to remove and the principal to remove them from.',
    ),
  ),
})

export type UpdateAnalysisPermissionsRequestSchema =
  typeof UpdateAnalysisPermissionsRequestSchema.infer

export const UpdateAnalysisRequestSchema = type({
  Name: type(AnalysisNameSchema).and(
    type('unknown').describe(
      "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
    ),
  ),
  'SourceEntity?': type(AnalysisSourceEntitySchema).and(
    type('unknown').describe(
      "A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template and one or more datasets.",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
    ),
  ),
  'Definition?': type(AnalysisDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
})

export type UpdateAnalysisRequestSchema = typeof UpdateAnalysisRequestSchema.infer

export const UpdateLinkPermissionListSchema = type(type(ResourcePermissionSchema).array()).and(
  type('unknown[] <= 2'),
)

export type UpdateLinkPermissionListSchema = typeof UpdateLinkPermissionListSchema.infer

export const UpdateDashboardPermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to grant on this resource.'),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to revoke from this resource.'),
  ),
  'GrantLinkPermissions?': type(UpdateLinkPermissionListSchema).and(
    type('unknown').describe('Grants link permissions to all users in a defined namespace.'),
  ),
  'RevokeLinkPermissions?': type(UpdateLinkPermissionListSchema).and(
    type('unknown').describe('Revokes link permissions from all users in a defined namespace.'),
  ),
})

export type UpdateDashboardPermissionsRequestSchema =
  typeof UpdateDashboardPermissionsRequestSchema.infer

export const UpdateDashboardPublishedVersionRequestSchema = type({})

export type UpdateDashboardPublishedVersionRequestSchema =
  typeof UpdateDashboardPublishedVersionRequestSchema.infer

export const UpdateDashboardRequestSchema = type({
  Name: type(DashboardNameSchema).and(
    type('unknown').describe('The display name of the dashboard.'),
  ),
  'SourceEntity?': type(DashboardSourceEntitySchema).and(
    type('unknown').describe(
      '<p>The entity that you are using as a source when you update the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only update a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to update a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>',
    ),
  ),
  'Parameters?': type(ParametersSchema).and(
    type('unknown').describe(
      'A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type of parameters, and some parameters might accept multiple values.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe('A description for the first version of the dashboard being created.'),
  ),
  'DashboardPublishOptions?': type(DashboardPublishOptionsSchema).and(
    type('unknown').describe(
      "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
    ),
  ),
  'ThemeArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
    ),
  ),
  'Definition?': type(DashboardVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
})

export type UpdateDashboardRequestSchema = typeof UpdateDashboardRequestSchema.infer

export const UpdateDataSetPermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resource permissions that you want to grant to the dataset.'),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The resource permissions that you want to revoke from the dataset.'),
  ),
})

export type UpdateDataSetPermissionsRequestSchema =
  typeof UpdateDataSetPermissionsRequestSchema.infer

export const UpdateDataSetRequestSchema = type({
  Name: type(ResourceNameSchema).and(type('unknown').describe('The display name for the dataset.')),
  PhysicalTableMap: type(PhysicalTableMapSchema).and(
    type('unknown').describe(
      'Declares the physical tables that are available in the underlying data sources.',
    ),
  ),
  'LogicalTableMap?': type(LogicalTableMapSchema).and(
    type('unknown').describe(
      'Configures the combination and transformation of the data from the physical tables.',
    ),
  ),
  ImportMode: type(DataSetImportModeSchema).and(
    type('unknown').describe('Indicates whether you want to import the data into SPICE.'),
  ),
  'ColumnGroups?': type(ColumnGroupListSchema).and(
    type('unknown').describe(
      'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
    ),
  ),
  'FieldFolders?': type(FieldFolderMapSchema).and(
    type('unknown').describe(
      'The folder that contains fields and nested subfolders for your dataset.',
    ),
  ),
  'RowLevelPermissionDataSet?': type(RowLevelPermissionDataSetSchema).and(
    type('unknown').describe(
      'The row-level security configuration for the data you want to create.',
    ),
  ),
  'RowLevelPermissionTagConfiguration?': type(RowLevelPermissionTagConfigurationSchema).and(
    type('unknown').describe(
      'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
    ),
  ),
  'ColumnLevelPermissionRules?': type(ColumnLevelPermissionRuleListSchema).and(
    type('unknown').describe(
      'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
    ),
  ),
  'DataSetUsageConfiguration?': DataSetUsageConfigurationSchema,
})

export type UpdateDataSetRequestSchema = typeof UpdateDataSetRequestSchema.infer

export const UpdateDataSourcePermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A list of resource permissions that you want to grant on the data source.',
    ),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe(
      'A list of resource permissions that you want to revoke on the data source.',
    ),
  ),
})

export type UpdateDataSourcePermissionsRequestSchema =
  typeof UpdateDataSourcePermissionsRequestSchema.infer

export const UpdateDataSourceRequestSchema = type({
  Name: type(ResourceNameSchema).and(
    type('unknown').describe('A display name for the data source.'),
  ),
  'DataSourceParameters?': type(DataSourceParametersSchema).and(
    type('unknown').describe(
      'The parameters that Amazon QuickSight uses to connect to your underlying source.',
    ),
  ),
  'Credentials?': type(DataSourceCredentialsSchema).and(
    type('unknown').describe(
      'The credentials that Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
    ),
  ),
  'VpcConnectionProperties?': type(VpcConnectionPropertiesSchema).and(
    type('unknown').describe(
      'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
    ),
  ),
  'SslProperties?': type(SslPropertiesSchema).and(
    type('unknown').describe(
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
    ),
  ),
})

export type UpdateDataSourceRequestSchema = typeof UpdateDataSourceRequestSchema.infer

export const UpdateFolderPermissionsRequestSchema = type({
  'GrantPermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to grant on a resource.'),
  ),
  'RevokePermissions?': type(ResourcePermissionListSchema).and(
    type('unknown').describe('The permissions that you want to revoke from a resource.'),
  ),
})

export type UpdateFolderPermissionsRequestSchema = typeof UpdateFolderPermissionsRequestSchema.infer

export const UpdateFolderRequestSchema = type({
  Name: type(FolderNameSchema).and(type('unknown').describe('The name of the folder.')),
})

export type UpdateFolderRequestSchema = typeof UpdateFolderRequestSchema.infer

export const UpdateGroupRequestSchema = type({
  'Description?': type(GroupDescriptionSchema).and(
    type('unknown').describe('The description for the group that you want to update.'),
  ),
})

export type UpdateGroupRequestSchema = typeof UpdateGroupRequestSchema.infer

export const UpdateIAMPolicyAssignmentRequestSchema = type({
  'AssignmentStatus?': type(AssignmentStatusSchema).and(
    type('unknown').describe(
      "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
    ),
  ),
  'PolicyArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
    ),
  ),
  'Identities?': type(IdentityMapSchema).and(
    type('unknown').describe(
      'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
    ),
  ),
})

export type UpdateIAMPolicyAssignmentRequestSchema =
  typeof UpdateIAMPolicyAssignmentRequestSchema.infer

export const UpdateIpRestrictionRequestSchema = type({
  'IpRestrictionRuleMap?': type(IpRestrictionRuleMapSchema).and(
    type('unknown').describe(
      'A map that describes the updated IP rules with CIDR ranges and descriptions.',
    ),
  ),
  'Enabled?': type(NullableBooleanSchema).and(
    type('unknown').describe('A value that specifies whether IP rules are turned on.'),
  ),
})

export type UpdateIpRestrictionRequestSchema = typeof UpdateIpRestrictionRequestSchema.infer

export const UpdatePublicSharingSettingsRequestSchema = type({
  'PublicSharingEnabled?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
    ),
  ),
})

export type UpdatePublicSharingSettingsRequestSchema =
  typeof UpdatePublicSharingSettingsRequestSchema.infer

export const UpdateRefreshScheduleRequestSchema = type({
  Schedule: type(RefreshScheduleSchema).and(type('unknown').describe('The refresh schedule.')),
})

export type UpdateRefreshScheduleRequestSchema = typeof UpdateRefreshScheduleRequestSchema.infer

export const UpdateTemplateAliasRequestSchema = type({
  TemplateVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the template.'),
  ),
})

export type UpdateTemplateAliasRequestSchema = typeof UpdateTemplateAliasRequestSchema.infer

export const UpdateTemplatePermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be granted on the template. '),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be revoked from the template. '),
  ),
})

export type UpdateTemplatePermissionsRequestSchema =
  typeof UpdateTemplatePermissionsRequestSchema.infer

export const UpdateTemplateRequestSchema = type({
  'SourceEntity?': type(TemplateSourceEntitySchema).and(
    type('unknown').describe(
      "<p>The entity that you are using as a source when you update the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region;. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>",
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
    ),
  ),
  'Name?': type(TemplateNameSchema).and(type('unknown').describe('The name for the template.')),
  'Definition?': type(TemplateVersionDefinitionSchema).and(
    type('unknown').describe(
      '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
    ),
  ),
})

export type UpdateTemplateRequestSchema = typeof UpdateTemplateRequestSchema.infer

export const UpdateThemeAliasRequestSchema = type({
  ThemeVersionNumber: type(VersionNumberSchema).and(
    type('unknown').describe('The version number of the theme that the alias should reference.'),
  ),
})

export type UpdateThemeAliasRequestSchema = typeof UpdateThemeAliasRequestSchema.infer

export const UpdateThemePermissionsRequestSchema = type({
  'GrantPermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be granted for the theme.'),
  ),
  'RevokePermissions?': type(UpdateResourcePermissionListSchema).and(
    type('unknown').describe('A list of resource permissions to be revoked from the theme.'),
  ),
})

export type UpdateThemePermissionsRequestSchema = typeof UpdateThemePermissionsRequestSchema.infer

export const UpdateThemeRequestSchema = type({
  'Name?': type(ThemeNameSchema).and(type('unknown').describe('The name for the theme.')),
  BaseThemeId: type(ShortRestrictiveResourceIdSchema).and(
    type('unknown').describe(
      'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
    ),
  ),
  'VersionDescription?': type(VersionDescriptionSchema).and(
    type('unknown').describe(
      "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
    ),
  ),
  'Configuration?': type(ThemeConfigurationSchema).and(
    type('unknown').describe(
      'The theme configuration, which contains the theme display properties.',
    ),
  ),
})

export type UpdateThemeRequestSchema = typeof UpdateThemeRequestSchema.infer

export const UpdateUserRequestSchema = type({
  Email: type(StringSchema).and(
    type('unknown').describe('The email address of the user that you want to update.'),
  ),
  Role: type(UserRoleSchema).and(
    type('unknown').describe(
      '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
    ),
  ),
  'CustomPermissionsName?': type(RoleNameSchema).and(
    type('unknown').describe(
      "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
    ),
  ),
  'UnapplyCustomPermissions?': type(BooleanSchema).and(
    type('unknown').describe(
      "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
    ),
  ),
  'ExternalLoginFederationProviderType?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
    ),
  ),
  'CustomFederationProviderUrl?': type(StringSchema).and(
    type('unknown').describe(
      'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
    ),
  ),
  'ExternalLoginId?': type(StringSchema).and(
    type('unknown').describe('The identity ID for a user in the external login provider.'),
  ),
})

export type UpdateUserRequestSchema = typeof UpdateUserRequestSchema.infer
