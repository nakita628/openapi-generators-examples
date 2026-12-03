import * as v from 'valibot'

export const ArnSchema = v.string()

export type ArnSchema = v.InferOutput<typeof ArnSchema>

export const IngestionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9-_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IngestionIdSchema = v.InferOutput<typeof IngestionIdSchema>

export const StringSchema = v.string()

export type StringSchema = v.InferOutput<typeof StringSchema>

export const StatusCodeSchema = v.pipe(v.number(), v.integer())

export type StatusCodeSchema = v.InferOutput<typeof StatusCodeSchema>

export const CancelIngestionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the data ingestion.')),
    ]),
    IngestionId: v.intersect([
      IngestionIdSchema,
      v.pipe(v.any(), v.description('An ID for the ingestion.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CancelIngestionResponseSchema = v.InferOutput<typeof CancelIngestionResponseSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedExceptionSchema = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueExceptionSchema = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundExceptionSchema = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingExceptionSchema = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ResourceExistsExceptionSchema = v.any()

export type ResourceExistsExceptionSchema = v.InferOutput<typeof ResourceExistsExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureExceptionSchema = v.InferOutput<typeof InternalFailureExceptionSchema>

export const AwsAccountIdSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))

export type AwsAccountIdSchema = v.InferOutput<typeof AwsAccountIdSchema>

export const NamespaceSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9._-]*$/), v.maxCodePoints(64))

export type NamespaceSchema = v.InferOutput<typeof NamespaceSchema>

export const AccountCustomizationSchema = v.pipe(
  v.partial(
    v.object({
      DefaultTheme: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The default theme for this Amazon QuickSight subscription.'),
        ),
      ]),
      DefaultEmailCustomizationTemplate: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The default email customization template.')),
      ]),
    }),
  ),
  v.description(
    'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
  ),
)

export type AccountCustomizationSchema = v.InferOutput<typeof AccountCustomizationSchema>

export const CreateAccountCustomizationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the customization that you created for this Amazon Web Services account.',
        ),
      ),
    ]),
    AwsAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the Amazon Web Services account that you want to customize Amazon QuickSight for.',
        ),
      ),
    ]),
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description("The namespace associated with the customization you're creating. "),
      ),
    ]),
    AccountCustomization: v.intersect([
      AccountCustomizationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon QuickSight customizations you're adding in the current Amazon Web Services Region. ",
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateAccountCustomizationResponseSchema = v.InferOutput<
  typeof CreateAccountCustomizationResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKeySchema = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValueSchema = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description('Tag key.'))]),
    Value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('Tag value.'))]),
  }),
  v.description(
    'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictExceptionSchema = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceUnavailableExceptionSchema = v.any()

export type ResourceUnavailableExceptionSchema = v.InferOutput<
  typeof ResourceUnavailableExceptionSchema
>

export const BooleanSchema = v.boolean()

export type BooleanSchema = v.InferOutput<typeof BooleanSchema>

export const SignupResponseSchema = v.pipe(
  v.partial(
    v.object({
      IAMUser: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that is <code>TRUE</code> if the Amazon QuickSight uses IAM as an authentication method.',
          ),
        ),
      ]),
      userLoginName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The user login name for your Amazon QuickSight account.')),
      ]),
      accountName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of your Amazon QuickSight account.')),
      ]),
      directoryType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of Active Directory that is being used to authenticate the Amazon QuickSight account. Valid values are <code>SIMPLE_AD</code>, <code>AD_CONNECTOR</code>, and <code>MICROSOFT_AD</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
  ),
)

export type SignupResponseSchema = v.InferOutput<typeof SignupResponseSchema>

export const CreateAccountSubscriptionResponseSchema = v.partial(
  v.object({
    SignupResponse: v.intersect([
      SignupResponseSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>SignupResponse</code> object that returns information about a newly created Amazon QuickSight account.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateAccountSubscriptionResponseSchema = v.InferOutput<
  typeof CreateAccountSubscriptionResponseSchema
>

export const PreconditionNotMetExceptionSchema = v.any()

export type PreconditionNotMetExceptionSchema = v.InferOutput<
  typeof PreconditionNotMetExceptionSchema
>

export const ShortRestrictiveResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type ShortRestrictiveResourceIdSchema = v.InferOutput<
  typeof ShortRestrictiveResourceIdSchema
>

export const ResourceStatusSchema = v.picklist([
  'CREATION_IN_PROGRESS',
  'CREATION_SUCCESSFUL',
  'CREATION_FAILED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_FAILED',
  'DELETED',
])

export type ResourceStatusSchema = v.InferOutput<typeof ResourceStatusSchema>

export const CreateAnalysisResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the analysis.'))]),
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the analysis.')),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The status of the creation of the analysis. ')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateAnalysisResponseSchema = v.InferOutput<typeof CreateAnalysisResponseSchema>

export const NonEmptyStringSchema = v.pipe(v.string(), v.regex(/.*\S.*/))

export type NonEmptyStringSchema = v.InferOutput<typeof NonEmptyStringSchema>

export const SensitiveStringSchema = v.string()

export type SensitiveStringSchema = v.InferOutput<typeof SensitiveStringSchema>

export const SensitiveStringListSchema = v.array(SensitiveStringSchema)

export type SensitiveStringListSchema = v.InferOutput<typeof SensitiveStringListSchema>

export const StringParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('A display name for a string parameter.')),
    ]),
    Values: v.intersect([
      SensitiveStringListSchema,
      v.pipe(v.any(), v.description('The values of a string parameter.')),
    ]),
  }),
  v.description('A string parameter.'),
)

export type StringParameterSchema = v.InferOutput<typeof StringParameterSchema>

export const StringParameterListSchema = v.pipe(v.array(StringParameterSchema), v.maxLength(100))

export type StringParameterListSchema = v.InferOutput<typeof StringParameterListSchema>

export const SensitiveLongSchema = v.pipe(v.number(), v.integer())

export type SensitiveLongSchema = v.InferOutput<typeof SensitiveLongSchema>

export const SensitiveLongListSchema = v.array(SensitiveLongSchema)

export type SensitiveLongListSchema = v.InferOutput<typeof SensitiveLongListSchema>

export const IntegerParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The name of the integer parameter.')),
    ]),
    Values: v.intersect([
      SensitiveLongListSchema,
      v.pipe(v.any(), v.description('The values for the integer parameter.')),
    ]),
  }),
  v.description('An integer parameter.'),
)

export type IntegerParameterSchema = v.InferOutput<typeof IntegerParameterSchema>

export const IntegerParameterListSchema = v.pipe(v.array(IntegerParameterSchema), v.maxLength(100))

export type IntegerParameterListSchema = v.InferOutput<typeof IntegerParameterListSchema>

export const SensitiveDoubleSchema = v.number()

export type SensitiveDoubleSchema = v.InferOutput<typeof SensitiveDoubleSchema>

export const SensitiveDoubleListSchema = v.array(SensitiveDoubleSchema)

export type SensitiveDoubleListSchema = v.InferOutput<typeof SensitiveDoubleListSchema>

export const DecimalParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('A display name for the decimal parameter.')),
    ]),
    Values: v.intersect([
      SensitiveDoubleListSchema,
      v.pipe(v.any(), v.description('The values for the decimal parameter.')),
    ]),
  }),
  v.description('A decimal parameter.'),
)

export type DecimalParameterSchema = v.InferOutput<typeof DecimalParameterSchema>

export const DecimalParameterListSchema = v.pipe(v.array(DecimalParameterSchema), v.maxLength(100))

export type DecimalParameterListSchema = v.InferOutput<typeof DecimalParameterListSchema>

export const SensitiveTimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type SensitiveTimestampSchema = v.InferOutput<typeof SensitiveTimestampSchema>

export const SensitiveTimestampListSchema = v.array(SensitiveTimestampSchema)

export type SensitiveTimestampListSchema = v.InferOutput<typeof SensitiveTimestampListSchema>

export const DateTimeParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('A display name for the date-time parameter.')),
    ]),
    Values: v.intersect([
      SensitiveTimestampListSchema,
      v.pipe(v.any(), v.description('The values for the date-time parameter.')),
    ]),
  }),
  v.description('A date-time parameter.'),
)

export type DateTimeParameterSchema = v.InferOutput<typeof DateTimeParameterSchema>

export const DateTimeParameterListSchema = v.pipe(
  v.array(DateTimeParameterSchema),
  v.maxLength(100),
)

export type DateTimeParameterListSchema = v.InferOutput<typeof DateTimeParameterListSchema>

export const PrincipalSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type PrincipalSchema = v.InferOutput<typeof PrincipalSchema>

export const ActionListSchema = v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(16))

export type ActionListSchema = v.InferOutput<typeof ActionListSchema>

export const ResourcePermissionSchema = v.pipe(
  v.object({
    Principal: v.intersect([
      PrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the principal. This can be one of the following:</p> <ul> <li> <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p> </li> <li> <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p> </li> <li> <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.) </p> </li> </ul>',
        ),
      ),
    ]),
    Actions: v.intersect([
      ActionListSchema,
      v.pipe(v.any(), v.description('The IAM action to grant or revoke permissions on.')),
    ]),
  }),
  v.description('Permission for the resource.'),
)

export type ResourcePermissionSchema = v.InferOutput<typeof ResourcePermissionSchema>

export const DataSetReferenceSchema = v.pipe(
  v.object({
    DataSetPlaceholder: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('Dataset placeholder.')),
    ]),
    DataSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('Dataset Amazon Resource Name (ARN).')),
    ]),
  }),
  v.description('Dataset reference.'),
)

export type DataSetReferenceSchema = v.InferOutput<typeof DataSetReferenceSchema>

export const DataSetReferenceListSchema = v.pipe(v.array(DataSetReferenceSchema), v.minLength(1))

export type DataSetReferenceListSchema = v.InferOutput<typeof DataSetReferenceListSchema>

export const AnalysisSourceTemplateSchema = v.pipe(
  v.object({
    DataSetReferences: v.intersect([
      DataSetReferenceListSchema,
      v.pipe(
        v.any(),
        v.description('The dataset references of the source template of an analysis.'),
      ),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the source template of an analysis.'),
      ),
    ]),
  }),
  v.description('The source template of an analysis.'),
)

export type AnalysisSourceTemplateSchema = v.InferOutput<typeof AnalysisSourceTemplateSchema>

export const DataSetIdentifierSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type DataSetIdentifierSchema = v.InferOutput<typeof DataSetIdentifierSchema>

export const DataSetIdentifierDeclarationSchema = v.pipe(
  v.object({
    Identifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(
        v.any(),
        v.description("The identifier of the data set, typically the data set's name."),
      ),
    ]),
    DataSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data set.')),
    ]),
  }),
  v.description('A data set.'),
)

export type DataSetIdentifierDeclarationSchema = v.InferOutput<
  typeof DataSetIdentifierDeclarationSchema
>

export const DataSetIdentifierDeclarationListSchema = v.pipe(
  v.array(DataSetIdentifierDeclarationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataSetIdentifierDeclarationListSchema = v.InferOutput<
  typeof DataSetIdentifierDeclarationListSchema
>

export const SheetTitleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type SheetTitleSchema = v.InferOutput<typeof SheetTitleSchema>

export const SheetDescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type SheetDescriptionSchema = v.InferOutput<typeof SheetDescriptionSchema>

export const SheetNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type SheetNameSchema = v.InferOutput<typeof SheetNameSchema>

export const SheetControlTitleSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type SheetControlTitleSchema = v.InferOutput<typeof SheetControlTitleSchema>

export const ParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type ParameterNameSchema = v.InferOutput<typeof ParameterNameSchema>

export const VisibilitySchema = v.picklist(['HIDDEN', 'VISIBLE'])

export type VisibilitySchema = v.InferOutput<typeof VisibilitySchema>

export const RelativeFontSizeSchema = v.picklist([
  'EXTRA_SMALL',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'EXTRA_LARGE',
])

export type RelativeFontSizeSchema = v.InferOutput<typeof RelativeFontSizeSchema>

export const FontSizeSchema = v.pipe(
  v.partial(
    v.object({
      Relative: v.intersect([
        RelativeFontSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The lexical name for the text size, proportional to its surrounding context.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The option that determines the text display size.'),
)

export type FontSizeSchema = v.InferOutput<typeof FontSizeSchema>

export const FontDecorationSchema = v.picklist(['UNDERLINE', 'NONE'])

export type FontDecorationSchema = v.InferOutput<typeof FontDecorationSchema>

export const HexColorSchema = v.pipe(v.string(), v.regex(/^#[A-F0-9]{6}$/))

export type HexColorSchema = v.InferOutput<typeof HexColorSchema>

export const FontWeightNameSchema = v.picklist(['NORMAL', 'BOLD'])

export type FontWeightNameSchema = v.InferOutput<typeof FontWeightNameSchema>

export const FontWeightSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FontWeightNameSchema,
        v.pipe(
          v.any(),
          v.description('The lexical name for the level of boldness of the text display.'),
        ),
      ]),
    }),
  ),
  v.description('The option that determines the text display weight, or boldness.'),
)

export type FontWeightSchema = v.InferOutput<typeof FontWeightSchema>

export const FontStyleSchema = v.picklist(['NORMAL', 'ITALIC'])

export type FontStyleSchema = v.InferOutput<typeof FontStyleSchema>

export const FontConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FontSize: v.intersect([
        FontSizeSchema,
        v.pipe(v.any(), v.description('The option that determines the text display size.')),
      ]),
      FontDecoration: v.intersect([
        FontDecorationSchema,
        v.pipe(
          v.any(),
          v.description('Determines the appearance of decorative lines on the text.'),
        ),
      ]),
      FontColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('Determines the color of the text.')),
      ]),
      FontWeight: v.intersect([
        FontWeightSchema,
        v.pipe(
          v.any(),
          v.description('The option that determines the text display weight, or boldness.'),
        ),
      ]),
      FontStyle: v.intersect([
        FontStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the text display face that is inherited by the given font family.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configures the display properties of the given text.'),
)

export type FontConfigurationSchema = v.InferOutput<typeof FontConfigurationSchema>

export const LabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not the label is visible.')),
      ]),
      FontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(v.any(), v.description('The font configuration of the label.')),
      ]),
      CustomLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text for the label.')),
      ]),
    }),
  ),
  v.description('The share label options for the labels.'),
)

export type LabelOptionsSchema = v.InferOutput<typeof LabelOptionsSchema>

export const DateTimeFormatSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type DateTimeFormatSchema = v.InferOutput<typeof DateTimeFormatSchema>

export const DateTimePickerControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
      DateTimeFormat: v.intersect([
        DateTimeFormatSchema,
        v.pipe(v.any(), v.description('Customize how dates are formatted in controls.')),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type DateTimePickerControlDisplayOptionsSchema = v.InferOutput<
  typeof DateTimePickerControlDisplayOptionsSchema
>

export const ParameterDateTimePickerControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterDateTimePickerControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(
        v.any(),
        v.description('The title of the <code>ParameterDateTimePickerControl</code>.'),
      ),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the <code>ParameterDateTimePickerControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        DateTimePickerControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control from a date parameter that specifies date and time.'),
)

export type ParameterDateTimePickerControlSchema = v.InferOutput<
  typeof ParameterDateTimePickerControlSchema
>

export const ListControlSearchOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility configuration of the search options in a list control.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of the search options in a list control.'),
)

export type ListControlSearchOptionsSchema = v.InferOutput<typeof ListControlSearchOptionsSchema>

export const ListControlSelectAllOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The visibility configuration of the <code>Select all</code> options in a list control.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of the <code>Select all</code> options in a list control.'),
)

export type ListControlSelectAllOptionsSchema = v.InferOutput<
  typeof ListControlSelectAllOptionsSchema
>

export const ListControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SearchOptions: v.intersect([
        ListControlSearchOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the search options in a list control.'),
        ),
      ]),
      SelectAllOptions: v.intersect([
        ListControlSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the <code>Select all</code> options in a list control.',
          ),
        ),
      ]),
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type ListControlDisplayOptionsSchema = v.InferOutput<typeof ListControlDisplayOptionsSchema>

export const SheetControlListTypeSchema = v.picklist(['MULTI_SELECT', 'SINGLE_SELECT'])

export type SheetControlListTypeSchema = v.InferOutput<typeof SheetControlListTypeSchema>

export const ParameterSelectableValueListSchema = v.pipe(v.array(StringSchema), v.maxLength(50000))

export type ParameterSelectableValueListSchema = v.InferOutput<
  typeof ParameterSelectableValueListSchema
>

export const ColumnNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ColumnNameSchema = v.InferOutput<typeof ColumnNameSchema>

export const ColumnIdentifierSchema = v.pipe(
  v.object({
    DataSetIdentifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(v.any(), v.description('The data set that the column belongs to.')),
    ]),
    ColumnName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the column.')),
    ]),
  }),
  v.description('A column of a data set.'),
)

export type ColumnIdentifierSchema = v.InferOutput<typeof ColumnIdentifierSchema>

export const ParameterSelectableValuesSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ParameterSelectableValueListSchema,
        v.pipe(
          v.any(),
          v.description('The values that are used in <code>ParameterSelectableValues</code>.'),
        ),
      ]),
      LinkToDataSetColumn: v.intersect([
        ColumnIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The column identifier that fetches values from the data set.'),
        ),
      ]),
    }),
  ),
  v.description('A list of selectable values that are used in a control.'),
)

export type ParameterSelectableValuesSchema = v.InferOutput<typeof ParameterSelectableValuesSchema>

export const CascadingControlSourceSchema = v.pipe(
  v.partial(
    v.object({
      SourceSheetControlId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The source sheet control ID of a <code>CascadingControlSource</code>.'),
        ),
      ]),
      ColumnToMatch: v.intersect([
        ColumnIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column identifier that determines which column to look up for the source sheet control.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The source controls that are used in a <code>CascadingControlConfiguration</code>.',
  ),
)

export type CascadingControlSourceSchema = v.InferOutput<typeof CascadingControlSourceSchema>

export const CascadingControlSourceListSchema = v.pipe(
  v.array(CascadingControlSourceSchema),
  v.maxLength(200),
)

export type CascadingControlSourceListSchema = v.InferOutput<
  typeof CascadingControlSourceListSchema
>

export const CascadingControlConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SourceControls: v.intersect([
        CascadingControlSourceListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of source controls that determine the values that are used in the current control.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
  ),
)

export type CascadingControlConfigurationSchema = v.InferOutput<
  typeof CascadingControlConfigurationSchema
>

export const ParameterListControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterListControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>ParameterListControl</code>.')),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The source parameter name of the <code>ParameterListControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        ListControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlListTypeSchema,
        v.pipe(v.any(), v.description('The type of <code>ParameterListControl</code>.')),
      ]),
    ),
    SelectableValues: v.optional(
      v.intersect([
        ParameterSelectableValuesSchema,
        v.pipe(v.any(), v.description('A list of selectable values that are used in a control.')),
      ]),
    ),
    CascadingControlConfiguration: v.optional(
      v.intersect([
        CascadingControlConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
  ),
)

export type ParameterListControlSchema = v.InferOutput<typeof ParameterListControlSchema>

export const DropDownControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SelectAllOptions: v.intersect([
        ListControlSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the <code>Select all</code> options in a dropdown control.',
          ),
        ),
      ]),
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type DropDownControlDisplayOptionsSchema = v.InferOutput<
  typeof DropDownControlDisplayOptionsSchema
>

export const ParameterDropDownControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterDropDownControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>ParameterDropDownControl</code>.')),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The source parameter name of the <code>ParameterDropDownControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        DropDownControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlListTypeSchema,
        v.pipe(
          v.any(),
          v.description('The type parameter name of the <code>ParameterDropDownControl</code>.'),
        ),
      ]),
    ),
    SelectableValues: v.optional(
      v.intersect([
        ParameterSelectableValuesSchema,
        v.pipe(v.any(), v.description('A list of selectable values that are used in a control.')),
      ]),
    ),
    CascadingControlConfiguration: v.optional(
      v.intersect([
        CascadingControlConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A control to display a dropdown list with buttons that are used to select a single value.',
  ),
)

export type ParameterDropDownControlSchema = v.InferOutput<typeof ParameterDropDownControlSchema>

export const TextControlPlaceholderOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The visibility configuration of the placeholder options in a text control.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of the placeholder options in a text control.'),
)

export type TextControlPlaceholderOptionsSchema = v.InferOutput<
  typeof TextControlPlaceholderOptionsSchema
>

export const TextFieldControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
      PlaceholderOptions: v.intersect([
        TextControlPlaceholderOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the placeholder options in a text field control.'),
        ),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type TextFieldControlDisplayOptionsSchema = v.InferOutput<
  typeof TextFieldControlDisplayOptionsSchema
>

export const ParameterTextFieldControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterTextFieldControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>ParameterTextFieldControl</code>.')),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The source parameter name of the <code>ParameterTextFieldControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        TextFieldControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control to display a text box that is used to enter a single entry.'),
)

export type ParameterTextFieldControlSchema = v.InferOutput<typeof ParameterTextFieldControlSchema>

export const TextAreaControlDelimiterSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type TextAreaControlDelimiterSchema = v.InferOutput<typeof TextAreaControlDelimiterSchema>

export const TextAreaControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
      PlaceholderOptions: v.intersect([
        TextControlPlaceholderOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The configuration of the placeholder options in a text area control.'),
        ),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type TextAreaControlDisplayOptionsSchema = v.InferOutput<
  typeof TextAreaControlDisplayOptionsSchema
>

export const ParameterTextAreaControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterTextAreaControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>ParameterTextAreaControl</code>.')),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The source parameter name of the <code>ParameterTextAreaControl</code>.'),
      ),
    ]),
    Delimiter: v.optional(
      v.intersect([
        TextAreaControlDelimiterSchema,
        v.pipe(v.any(), v.description('The delimiter that is used to separate the lines in text.')),
      ]),
    ),
    DisplayOptions: v.optional(
      v.intersect([
        TextAreaControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control to display a text box that is used to enter multiple entries.'),
)

export type ParameterTextAreaControlSchema = v.InferOutput<typeof ParameterTextAreaControlSchema>

export const SliderControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type SliderControlDisplayOptionsSchema = v.InferOutput<
  typeof SliderControlDisplayOptionsSchema
>

export const DoubleSchema = v.number()

export type DoubleSchema = v.InferOutput<typeof DoubleSchema>

export const ParameterSliderControlSchema = v.pipe(
  v.object({
    ParameterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>ParameterSliderControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>ParameterSliderControl</code>.')),
    ]),
    SourceParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description('The source parameter name of the <code>ParameterSliderControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        SliderControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    MaximumValue: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The smaller value that is displayed at the left of the slider.'),
      ),
    ]),
    MinimumValue: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The larger value that is displayed at the right of the slider.'),
      ),
    ]),
    StepSize: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The number of increments that the slider bar is divided into.'),
      ),
    ]),
  }),
  v.description(
    'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  ),
)

export type ParameterSliderControlSchema = v.InferOutput<typeof ParameterSliderControlSchema>

export const ParameterControlSchema = v.pipe(
  v.partial(
    v.object({
      DateTimePicker: v.intersect([
        ParameterDateTimePickerControlSchema,
        v.pipe(
          v.any(),
          v.description('A control from a date parameter that specifies date and time.'),
        ),
      ]),
      List: v.intersect([
        ParameterListControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
          ),
        ),
      ]),
      Dropdown: v.intersect([
        ParameterDropDownControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a dropdown list with buttons that are used to select a single value.',
          ),
        ),
      ]),
      TextField: v.intersect([
        ParameterTextFieldControlSchema,
        v.pipe(
          v.any(),
          v.description('A control to display a text box that is used to enter a single entry.'),
        ),
      ]),
      TextArea: v.intersect([
        ParameterTextAreaControlSchema,
        v.pipe(
          v.any(),
          v.description('A control to display a text box that is used to enter multiple entries.'),
        ),
      ]),
      Slider: v.intersect([
        ParameterSliderControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ParameterControlSchema = v.InferOutput<typeof ParameterControlSchema>

export const ParameterControlListSchema = v.pipe(v.array(ParameterControlSchema), v.maxLength(200))

export type ParameterControlListSchema = v.InferOutput<typeof ParameterControlListSchema>

export const SheetControlDateTimePickerTypeSchema = v.picklist(['SINGLE_VALUED', 'DATE_RANGE'])

export type SheetControlDateTimePickerTypeSchema = v.InferOutput<
  typeof SheetControlDateTimePickerTypeSchema
>

export const FilterDateTimePickerControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterDateTimePickerControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterDateTimePickerControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterDateTimePickerControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        DateTimePickerControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlDateTimePickerTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date time picker type of a <code>FilterDateTimePickerControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_VALUED</code>: The filter condition is a fixed date.</p> </li> <li> <p> <code>DATE_RANGE</code>: The filter condition is a date time range.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A control from a date filter that is used to specify date and time.'),
)

export type FilterDateTimePickerControlSchema = v.InferOutput<
  typeof FilterDateTimePickerControlSchema
>

export const FilterSelectableValuesSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        ParameterSelectableValueListSchema,
        v.pipe(
          v.any(),
          v.description('The values that are used in the <code>FilterSelectableValues</code>.'),
        ),
      ]),
    }),
  ),
  v.description('A list of selectable values that are used in a control.'),
)

export type FilterSelectableValuesSchema = v.InferOutput<typeof FilterSelectableValuesSchema>

export const FilterListControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterListControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterListControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The source filter ID of the <code>FilterListControl</code>.')),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        ListControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of <code>FilterListControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from the list.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from the list.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SelectableValues: v.optional(
      v.intersect([
        FilterSelectableValuesSchema,
        v.pipe(v.any(), v.description('A list of selectable values that are used in a control.')),
      ]),
    ),
    CascadingControlConfiguration: v.optional(
      v.intersect([
        CascadingControlConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
  ),
)

export type FilterListControlSchema = v.InferOutput<typeof FilterListControlSchema>

export const FilterDropDownControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterDropDownControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterDropDownControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterDropDownControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        DropDownControlDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The display options of the <code>FilterDropDownControl</code>.'),
        ),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlListTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the <code>FilterDropDownControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from a dropdown menu.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from a dropdown menu.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    SelectableValues: v.optional(
      v.intersect([
        FilterSelectableValuesSchema,
        v.pipe(v.any(), v.description('A list of selectable values that are used in a control.')),
      ]),
    ),
    CascadingControlConfiguration: v.optional(
      v.intersect([
        CascadingControlConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A control to display a dropdown list with buttons that are used to select a single value.',
  ),
)

export type FilterDropDownControlSchema = v.InferOutput<typeof FilterDropDownControlSchema>

export const FilterTextFieldControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterTextFieldControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterTextFieldControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterTextFieldControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        TextFieldControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control to display a text box that is used to enter a single entry.'),
)

export type FilterTextFieldControlSchema = v.InferOutput<typeof FilterTextFieldControlSchema>

export const FilterTextAreaControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterTextAreaControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterTextAreaControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterTextAreaControl</code>.'),
      ),
    ]),
    Delimiter: v.optional(
      v.intersect([
        TextAreaControlDelimiterSchema,
        v.pipe(v.any(), v.description('The delimiter that is used to separate the lines in text.')),
      ]),
    ),
    DisplayOptions: v.optional(
      v.intersect([
        TextAreaControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control to display a text box that is used to enter multiple entries.'),
)

export type FilterTextAreaControlSchema = v.InferOutput<typeof FilterTextAreaControlSchema>

export const SheetControlSliderTypeSchema = v.picklist(['SINGLE_POINT', 'RANGE'])

export type SheetControlSliderTypeSchema = v.InferOutput<typeof SheetControlSliderTypeSchema>

export const FilterSliderControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterSliderControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterSliderControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterSliderControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        SliderControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        SheetControlSliderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of <code>FilterSliderControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_POINT</code>: Filter against(equals) a single data point.</p> </li> <li> <p> <code>RANGE</code>: Filter data that is in a specified range.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MaximumValue: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The smaller value that is displayed at the left of the slider.'),
      ),
    ]),
    MinimumValue: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The larger value that is displayed at the right of the slider.'),
      ),
    ]),
    StepSize: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The number of increments that the slider bar is divided into.'),
      ),
    ]),
  }),
  v.description(
    'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  ),
)

export type FilterSliderControlSchema = v.InferOutput<typeof FilterSliderControlSchema>

export const RelativeDateTimeControlDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TitleOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options to configure the title visibility, name, and font size.'),
        ),
      ]),
      DateTimeFormat: v.intersect([
        DateTimeFormatSchema,
        v.pipe(v.any(), v.description('Customize how dates are formatted in controls.')),
      ]),
    }),
  ),
  v.description('The display options of a control.'),
)

export type RelativeDateTimeControlDisplayOptionsSchema = v.InferOutput<
  typeof RelativeDateTimeControlDisplayOptionsSchema
>

export const FilterRelativeDateTimeControlSchema = v.pipe(
  v.object({
    FilterControlId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>FilterTextAreaControl</code>.')),
    ]),
    Title: v.intersect([
      SheetControlTitleSchema,
      v.pipe(v.any(), v.description('The title of the <code>FilterTextAreaControl</code>.')),
    ]),
    SourceFilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The source filter ID of the <code>FilterTextAreaControl</code>.'),
      ),
    ]),
    DisplayOptions: v.optional(
      v.intersect([
        RelativeDateTimeControlDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The display options of a control.')),
      ]),
    ),
  }),
  v.description('A control from a date filter that is used to specify the relative date.'),
)

export type FilterRelativeDateTimeControlSchema = v.InferOutput<
  typeof FilterRelativeDateTimeControlSchema
>

export const FilterControlSchema = v.pipe(
  v.partial(
    v.object({
      DateTimePicker: v.intersect([
        FilterDateTimePickerControlSchema,
        v.pipe(
          v.any(),
          v.description('A control from a date filter that is used to specify date and time.'),
        ),
      ]),
      List: v.intersect([
        FilterListControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
          ),
        ),
      ]),
      Dropdown: v.intersect([
        FilterDropDownControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a dropdown list with buttons that are used to select a single value.',
          ),
        ),
      ]),
      TextField: v.intersect([
        FilterTextFieldControlSchema,
        v.pipe(
          v.any(),
          v.description('A control to display a text box that is used to enter a single entry.'),
        ),
      ]),
      TextArea: v.intersect([
        FilterTextAreaControlSchema,
        v.pipe(
          v.any(),
          v.description('A control to display a text box that is used to enter multiple entries.'),
        ),
      ]),
      Slider: v.intersect([
        FilterSliderControlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
          ),
        ),
      ]),
      RelativeDateTime: v.intersect([
        FilterRelativeDateTimeControlSchema,
        v.pipe(
          v.any(),
          v.description('A control from a date filter that is used to specify the relative date.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilterControlSchema = v.InferOutput<typeof FilterControlSchema>

export const FilterControlListSchema = v.pipe(v.array(FilterControlSchema), v.maxLength(200))

export type FilterControlListSchema = v.InferOutput<typeof FilterControlListSchema>

export const ShortPlainTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type ShortPlainTextSchema = v.InferOutput<typeof ShortPlainTextSchema>

export const ShortRichTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ShortRichTextSchema = v.InferOutput<typeof ShortRichTextSchema>

export const ShortFormatTextSchema = v.pipe(
  v.partial(
    v.object({
      PlainText: v.intersect([
        ShortPlainTextSchema,
        v.pipe(v.any(), v.description('Plain text format.')),
      ]),
      RichText: v.intersect([
        ShortRichTextSchema,
        v.pipe(
          v.any(),
          v.description('Rich text. Examples of rich text include bold, underline, and italics.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ShortFormatTextSchema = v.InferOutput<typeof ShortFormatTextSchema>

export const VisualTitleLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the title label.')),
      ]),
      FormatText: v.intersect([
        ShortFormatTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The short text format of the title label, such as plain text or rich text.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The title label options for a visual.'),
)

export type VisualTitleLabelOptionsSchema = v.InferOutput<typeof VisualTitleLabelOptionsSchema>

export const LongPlainTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type LongPlainTextSchema = v.InferOutput<typeof LongPlainTextSchema>

export const LongRichTextSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type LongRichTextSchema = v.InferOutput<typeof LongRichTextSchema>

export const LongFormatTextSchema = v.pipe(
  v.partial(
    v.object({
      PlainText: v.intersect([
        LongPlainTextSchema,
        v.pipe(v.any(), v.description('Plain text format.')),
      ]),
      RichText: v.intersect([
        LongRichTextSchema,
        v.pipe(
          v.any(),
          v.description('Rich text. Examples of rich text include bold, underline, and italics.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type LongFormatTextSchema = v.InferOutput<typeof LongFormatTextSchema>

export const VisualSubtitleLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the subtitle label.')),
      ]),
      FormatText: v.intersect([
        LongFormatTextSchema,
        v.pipe(
          v.any(),
          v.description(
            'The long text format of the subtitle label, such as plain text or rich text.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The subtitle label options for a visual.'),
)

export type VisualSubtitleLabelOptionsSchema = v.InferOutput<
  typeof VisualSubtitleLabelOptionsSchema
>

export const FieldIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type FieldIdSchema = v.InferOutput<typeof FieldIdSchema>

export const HierarchyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type HierarchyIdSchema = v.InferOutput<typeof HierarchyIdSchema>

export const PrefixSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type PrefixSchema = v.InferOutput<typeof PrefixSchema>

export const SuffixSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type SuffixSchema = v.InferOutput<typeof SuffixSchema>

export const NumericSeparatorSymbolSchema = v.picklist(['COMMA', 'DOT', 'SPACE'])

export type NumericSeparatorSymbolSchema = v.InferOutput<typeof NumericSeparatorSymbolSchema>

export const ThousandSeparatorOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Symbol: v.intersect([
        NumericSeparatorSymbolSchema,
        v.pipe(v.any(), v.description('Determines the thousands separator symbol.')),
      ]),
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the thousands separator.')),
      ]),
    }),
  ),
  v.description('The options that determine the thousands separator configuration.'),
)

export type ThousandSeparatorOptionsSchema = v.InferOutput<typeof ThousandSeparatorOptionsSchema>

export const NumericSeparatorConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DecimalSeparator: v.intersect([
        NumericSeparatorSymbolSchema,
        v.pipe(v.any(), v.description('Determines the decimal separator.')),
      ]),
      ThousandsSeparator: v.intersect([
        ThousandSeparatorOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the thousands separator configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the numeric separator configuration.'),
)

export type NumericSeparatorConfigurationSchema = v.InferOutput<
  typeof NumericSeparatorConfigurationSchema
>

export const DecimalPlacesSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20))

export type DecimalPlacesSchema = v.InferOutput<typeof DecimalPlacesSchema>

export const DecimalPlacesConfigurationSchema = v.pipe(
  v.object({
    DecimalPlaces: v.intersect([
      DecimalPlacesSchema,
      v.pipe(v.any(), v.description('The values of the decimal places.')),
    ]),
  }),
  v.description('The option that determines the decimal places configuration.'),
)

export type DecimalPlacesConfigurationSchema = v.InferOutput<
  typeof DecimalPlacesConfigurationSchema
>

export const NumberScaleSchema = v.picklist([
  'NONE',
  'AUTO',
  'THOUSANDS',
  'MILLIONS',
  'BILLIONS',
  'TRILLIONS',
])

export type NumberScaleSchema = v.InferOutput<typeof NumberScaleSchema>

export const NegativeValueDisplayModeSchema = v.picklist(['POSITIVE', 'NEGATIVE'])

export type NegativeValueDisplayModeSchema = v.InferOutput<typeof NegativeValueDisplayModeSchema>

export const NegativeValueConfigurationSchema = v.pipe(
  v.object({
    DisplayMode: v.intersect([
      NegativeValueDisplayModeSchema,
      v.pipe(
        v.any(),
        v.description('Determines the display mode of the negative value configuration.'),
      ),
    ]),
  }),
  v.description('The options that determine the negative value configuration.'),
)

export type NegativeValueConfigurationSchema = v.InferOutput<
  typeof NegativeValueConfigurationSchema
>

export const NullStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type NullStringSchema = v.InferOutput<typeof NullStringSchema>

export const NullValueFormatConfigurationSchema = v.pipe(
  v.object({
    NullString: v.intersect([
      NullStringSchema,
      v.pipe(v.any(), v.description('Determines the null string of null values.')),
    ]),
  }),
  v.description('The options that determine the null value format configuration.'),
)

export type NullValueFormatConfigurationSchema = v.InferOutput<
  typeof NullValueFormatConfigurationSchema
>

export const NumberDisplayFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('Determines the prefix value of the number format.')),
      ]),
      Suffix: v.intersect([
        SuffixSchema,
        v.pipe(v.any(), v.description('Determines the suffix value of the number format.')),
      ]),
      SeparatorConfiguration: v.intersect([
        NumericSeparatorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the numeric separator configuration.'),
        ),
      ]),
      DecimalPlacesConfiguration: v.intersect([
        DecimalPlacesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The option that determines the decimal places configuration.'),
        ),
      ]),
      NumberScale: v.intersect([
        NumberScaleSchema,
        v.pipe(v.any(), v.description('Determines the number scale value of the number format.')),
      ]),
      NegativeValueConfiguration: v.intersect([
        NegativeValueConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the negative value configuration.'),
        ),
      ]),
      NullValueFormatConfiguration: v.intersect([
        NullValueFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the null value format configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the number display format configuration.'),
)

export type NumberDisplayFormatConfigurationSchema = v.InferOutput<
  typeof NumberDisplayFormatConfigurationSchema
>

export const CurrencyCodeSchema = v.pipe(v.string(), v.regex(/[A-Z]{3}/))

export type CurrencyCodeSchema = v.InferOutput<typeof CurrencyCodeSchema>

export const CurrencyDisplayFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('Determines the prefix value of the currency format.')),
      ]),
      Suffix: v.intersect([
        SuffixSchema,
        v.pipe(v.any(), v.description('Determines the suffix value of the currency format.')),
      ]),
      SeparatorConfiguration: v.intersect([
        NumericSeparatorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the numeric separator configuration.'),
        ),
      ]),
      Symbol: v.intersect([
        CurrencyCodeSchema,
        v.pipe(v.any(), v.description('Determines the symbol for the currency format.')),
      ]),
      DecimalPlacesConfiguration: v.intersect([
        DecimalPlacesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The option that determines the decimal places configuration.'),
        ),
      ]),
      NumberScale: v.intersect([
        NumberScaleSchema,
        v.pipe(
          v.any(),
          v.description('Determines the number scale value for the currency format.'),
        ),
      ]),
      NegativeValueConfiguration: v.intersect([
        NegativeValueConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the negative value configuration.'),
        ),
      ]),
      NullValueFormatConfiguration: v.intersect([
        NullValueFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the null value format configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the currency display format configuration.'),
)

export type CurrencyDisplayFormatConfigurationSchema = v.InferOutput<
  typeof CurrencyDisplayFormatConfigurationSchema
>

export const PercentageDisplayFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Prefix: v.intersect([
        PrefixSchema,
        v.pipe(v.any(), v.description('Determines the prefix value of the percentage format.')),
      ]),
      Suffix: v.intersect([
        SuffixSchema,
        v.pipe(v.any(), v.description('Determines the suffix value of the percentage format.')),
      ]),
      SeparatorConfiguration: v.intersect([
        NumericSeparatorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the numeric separator configuration.'),
        ),
      ]),
      DecimalPlacesConfiguration: v.intersect([
        DecimalPlacesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The option that determines the decimal places configuration.'),
        ),
      ]),
      NegativeValueConfiguration: v.intersect([
        NegativeValueConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the negative value configuration.'),
        ),
      ]),
      NullValueFormatConfiguration: v.intersect([
        NullValueFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the null value format configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the percentage display format configuration.'),
)

export type PercentageDisplayFormatConfigurationSchema = v.InferOutput<
  typeof PercentageDisplayFormatConfigurationSchema
>

export const NumericFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      NumberDisplayFormatConfiguration: v.intersect([
        NumberDisplayFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the number display format configuration.'),
        ),
      ]),
      CurrencyDisplayFormatConfiguration: v.intersect([
        CurrencyDisplayFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the currency display format configuration.'),
        ),
      ]),
      PercentageDisplayFormatConfiguration: v.intersect([
        PercentageDisplayFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the percentage display format configuration.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type NumericFormatConfigurationSchema = v.InferOutput<
  typeof NumericFormatConfigurationSchema
>

export const NumberFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FormatConfiguration: v.intersect([
        NumericFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the numeric format configuration.'),
        ),
      ]),
    }),
  ),
  v.description('Formatting configuration for number fields.'),
)

export type NumberFormatConfigurationSchema = v.InferOutput<typeof NumberFormatConfigurationSchema>

export const NumericalDimensionFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>NumericalDimensionField</code>.'),
      ),
    ]),
    HierarchyId: v.optional(
      v.intersect([HierarchyIdSchema, v.pipe(v.any(), v.description('The custom hierarchy ID.'))]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        NumberFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The dimension type field with numerical type columns.'),
)

export type NumericalDimensionFieldSchema = v.InferOutput<typeof NumericalDimensionFieldSchema>

export const StringFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      NullValueFormatConfiguration: v.intersect([
        NullValueFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the null value format configuration.'),
        ),
      ]),
      NumericFormatConfiguration: v.intersect([
        NumericFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The formatting configuration for numeric strings.')),
      ]),
    }),
  ),
  v.description('Formatting configuration for string fields.'),
)

export type StringFormatConfigurationSchema = v.InferOutput<typeof StringFormatConfigurationSchema>

export const CategoricalDimensionFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>CategoricalDimensionField</code>.'),
      ),
    ]),
    HierarchyId: v.optional(
      v.intersect([HierarchyIdSchema, v.pipe(v.any(), v.description('The custom hierarchy ID.'))]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        StringFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The dimension type field with categorical type columns..'),
)

export type CategoricalDimensionFieldSchema = v.InferOutput<typeof CategoricalDimensionFieldSchema>

export const TimeGranularitySchema = v.picklist([
  'YEAR',
  'QUARTER',
  'MONTH',
  'WEEK',
  'DAY',
  'HOUR',
  'MINUTE',
  'SECOND',
  'MILLISECOND',
])

export type TimeGranularitySchema = v.InferOutput<typeof TimeGranularitySchema>

export const DateTimeFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DateTimeFormat: v.intersect([
        DateTimeFormatSchema,
        v.pipe(v.any(), v.description('Determines the <code>DateTime</code> format.')),
      ]),
      NullValueFormatConfiguration: v.intersect([
        NullValueFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the null value format configuration.'),
        ),
      ]),
      NumericFormatConfiguration: v.intersect([
        NumericFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The formatting configuration for numeric <code>DateTime</code> fields.'),
        ),
      ]),
    }),
  ),
  v.description('Formatting configuration for <code>DateTime</code> fields.'),
)

export type DateTimeFormatConfigurationSchema = v.InferOutput<
  typeof DateTimeFormatConfigurationSchema
>

export const DateDimensionFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>DateDimensionField</code>.'),
      ),
    ]),
    DateGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The date granularity of the <code>DateDimensionField</code>. Choose one of the following options:</p> <ul> <li> <p> <code>YEAR</code> </p> </li> <li> <p> <code>QUARTER</code> </p> </li> <li> <p> <code>MONTH</code> </p> </li> <li> <p> <code>WEEK</code> </p> </li> <li> <p> <code>DAY</code> </p> </li> <li> <p> <code>HOUR</code> </p> </li> <li> <p> <code>MINUTE</code> </p> </li> <li> <p> <code>SECOND</code> </p> </li> <li> <p> <code>MILLISECOND</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    HierarchyId: v.optional(
      v.intersect([HierarchyIdSchema, v.pipe(v.any(), v.description('The custom hierarchy ID.'))]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        DateTimeFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The dimension type field with date type columns.'),
)

export type DateDimensionFieldSchema = v.InferOutput<typeof DateDimensionFieldSchema>

export const DimensionFieldSchema = v.pipe(
  v.partial(
    v.object({
      NumericalDimensionField: v.intersect([
        NumericalDimensionFieldSchema,
        v.pipe(v.any(), v.description('The dimension type field with numerical type columns.')),
      ]),
      CategoricalDimensionField: v.intersect([
        CategoricalDimensionFieldSchema,
        v.pipe(v.any(), v.description('The dimension type field with categorical type columns.')),
      ]),
      DateDimensionField: v.intersect([
        DateDimensionFieldSchema,
        v.pipe(v.any(), v.description('The dimension type field with date type columns.')),
      ]),
    }),
  ),
  v.description('The dimension type field.'),
)

export type DimensionFieldSchema = v.InferOutput<typeof DimensionFieldSchema>

export const DimensionFieldListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(200))

export type DimensionFieldListSchema = v.InferOutput<typeof DimensionFieldListSchema>

export const SimpleNumericalAggregationFunctionSchema = v.picklist([
  'SUM',
  'AVERAGE',
  'MIN',
  'MAX',
  'COUNT',
  'DISTINCT_COUNT',
  'VAR',
  'VARP',
  'STDEV',
  'STDEVP',
  'MEDIAN',
])

export type SimpleNumericalAggregationFunctionSchema = v.InferOutput<
  typeof SimpleNumericalAggregationFunctionSchema
>

export const PercentileValueSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type PercentileValueSchema = v.InferOutput<typeof PercentileValueSchema>

export const PercentileAggregationSchema = v.pipe(
  v.partial(
    v.object({
      PercentileValue: v.intersect([
        PercentileValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentile value. This value can be any numeric constant 0–100. A percentile value of 50 computes the median value of the measure.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An aggregation based on the percentile of values in a dimension or measure.'),
)

export type PercentileAggregationSchema = v.InferOutput<typeof PercentileAggregationSchema>

export const NumericalAggregationFunctionSchema = v.pipe(
  v.partial(
    v.object({
      SimpleNumericalAggregation: v.intersect([
        SimpleNumericalAggregationFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Built-in aggregation functions for numerical values.</p> <ul> <li> <p> <code>SUM</code>: The sum of a dimension or measure. </p> </li> <li> <p> <code>AVERAGE</code>: The average of a dimension or measure.</p> </li> <li> <p> <code>MIN</code>: The minimum value of a dimension or measure.</p> </li> <li> <p> <code>MAX</code>: The maximum value of a dimension or measure.</p> </li> <li> <p> <code>COUNT</code>: The count of a dimension or measure.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: The count of distinct values in a dimension or measure.</p> </li> <li> <p> <code>VAR</code>: The variance of a dimension or measure.</p> </li> <li> <p> <code>VARP</code>: The partitioned variance of a dimension or measure.</p> </li> <li> <p> <code>STDEV</code>: The standard deviation of a dimension or measure.</p> </li> <li> <p> <code>STDEVP</code>: The partitioned standard deviation of a dimension or measure.</p> </li> <li> <p> <code>MEDIAN</code>: The median value of a dimension or measure.</p> </li> </ul>',
          ),
        ),
      ]),
      PercentileAggregation: v.intersect([
        PercentileAggregationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An aggregation based on the percentile of values in a dimension or measure.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Aggregation for numerical values.'),
)

export type NumericalAggregationFunctionSchema = v.InferOutput<
  typeof NumericalAggregationFunctionSchema
>

export const NumericalMeasureFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>NumericalMeasureField</code>.'),
      ),
    ]),
    AggregationFunction: v.optional(
      v.intersect([
        NumericalAggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the measure field.')),
      ]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        NumberFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The measure type field with numerical type columns.'),
)

export type NumericalMeasureFieldSchema = v.InferOutput<typeof NumericalMeasureFieldSchema>

export const CategoricalAggregationFunctionSchema = v.picklist(['COUNT', 'DISTINCT_COUNT'])

export type CategoricalAggregationFunctionSchema = v.InferOutput<
  typeof CategoricalAggregationFunctionSchema
>

export const CategoricalMeasureFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>CategoricalMeasureField</code>.'),
      ),
    ]),
    AggregationFunction: v.optional(
      v.intersect([
        CategoricalAggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the measure field.')),
      ]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        StringFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The measure type field with categorical type columns.'),
)

export type CategoricalMeasureFieldSchema = v.InferOutput<typeof CategoricalMeasureFieldSchema>

export const DateAggregationFunctionSchema = v.picklist(['COUNT', 'DISTINCT_COUNT', 'MIN', 'MAX'])

export type DateAggregationFunctionSchema = v.InferOutput<typeof DateAggregationFunctionSchema>

export const DateMeasureFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>DateMeasureField</code>.'),
      ),
    ]),
    AggregationFunction: v.optional(
      v.intersect([
        DateAggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the measure field.')),
      ]),
    ),
    FormatConfiguration: v.optional(
      v.intersect([
        DateTimeFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The measure type field with date type columns.'),
)

export type DateMeasureFieldSchema = v.InferOutput<typeof DateMeasureFieldSchema>

export const ExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type ExpressionSchema = v.InferOutput<typeof ExpressionSchema>

export const CalculatedMeasureFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression in the table calculation.')),
    ]),
  }),
  v.description('The table calculation measure field for pivot tables.'),
)

export type CalculatedMeasureFieldSchema = v.InferOutput<typeof CalculatedMeasureFieldSchema>

export const MeasureFieldSchema = v.pipe(
  v.partial(
    v.object({
      NumericalMeasureField: v.intersect([
        NumericalMeasureFieldSchema,
        v.pipe(v.any(), v.description('The measure type field with numerical type columns.')),
      ]),
      CategoricalMeasureField: v.intersect([
        CategoricalMeasureFieldSchema,
        v.pipe(v.any(), v.description('The measure type field with categorical type columns.')),
      ]),
      DateMeasureField: v.intersect([
        DateMeasureFieldSchema,
        v.pipe(v.any(), v.description('The measure type field with date type columns.')),
      ]),
      CalculatedMeasureField: v.intersect([
        CalculatedMeasureFieldSchema,
        v.pipe(v.any(), v.description('The calculated measure field only used in pivot tables.')),
      ]),
    }),
  ),
  v.description('The measure (metric) type field.'),
)

export type MeasureFieldSchema = v.InferOutput<typeof MeasureFieldSchema>

export const MeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(200))

export type MeasureFieldListSchema = v.InferOutput<typeof MeasureFieldListSchema>

export const TableAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      GroupBy: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The group by field well for a pivot table. Values are grouped by group by fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values field well for a pivot table. Values are aggregated based on group by fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field well for the table.'),
)

export type TableAggregatedFieldWellsSchema = v.InferOutput<typeof TableAggregatedFieldWellsSchema>

export const FormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      StringFormatConfiguration: v.intersect([
        StringFormatConfigurationSchema,
        v.pipe(v.any(), v.description('Formatting configuration for string fields.')),
      ]),
      NumberFormatConfiguration: v.intersect([
        NumberFormatConfigurationSchema,
        v.pipe(v.any(), v.description('Formatting configuration for number fields.')),
      ]),
      DateTimeFormatConfiguration: v.intersect([
        DateTimeFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Formatting configuration for <code>DateTime</code> fields.'),
        ),
      ]),
    }),
  ),
  v.description('The formatting configuration for all types of field.'),
)

export type FormatConfigurationSchema = v.InferOutput<typeof FormatConfigurationSchema>

export const UnaggregatedFieldSchema = v.pipe(
  v.object({
    FieldId: v.intersect([FieldIdSchema, v.pipe(v.any(), v.description('The custom field ID.'))]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that is used in the <code>UnaggregatedField</code>.'),
      ),
    ]),
    FormatConfiguration: v.optional(
      v.intersect([
        FormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the field.')),
      ]),
    ),
  }),
  v.description('The unaggregated field for a table.'),
)

export type UnaggregatedFieldSchema = v.InferOutput<typeof UnaggregatedFieldSchema>

export const UnaggregatedFieldListSchema = v.pipe(
  v.array(UnaggregatedFieldSchema),
  v.maxLength(200),
)

export type UnaggregatedFieldListSchema = v.InferOutput<typeof UnaggregatedFieldListSchema>

export const TableUnaggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        UnaggregatedFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values field well for a pivot table. Values are unaggregated for an unaggregated table.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The unaggregated field well for the table.'),
)

export type TableUnaggregatedFieldWellsSchema = v.InferOutput<
  typeof TableUnaggregatedFieldWellsSchema
>

export const TableFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      TableAggregatedFieldWells: v.intersect([
        TableAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field well for the table.')),
      ]),
      TableUnaggregatedFieldWells: v.intersect([
        TableUnaggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The unaggregated field well for the table.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type TableFieldWellsSchema = v.InferOutput<typeof TableFieldWellsSchema>

export const SortDirectionSchema = v.picklist(['ASC', 'DESC'])

export type SortDirectionSchema = v.InferOutput<typeof SortDirectionSchema>

export const FieldSortSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The sort configuration target field.')),
    ]),
    Direction: v.intersect([
      SortDirectionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The sort direction. Choose one of the following options:</p> <ul> <li> <p> <code>ASC</code>: Ascending</p> </li> <li> <p> <code>DESC</code>: Descending</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The sort configuration for a field in a field well.'),
)

export type FieldSortSchema = v.InferOutput<typeof FieldSortSchema>

export const AggregationFunctionSchema = v.pipe(
  v.partial(
    v.object({
      NumericalAggregationFunction: v.intersect([
        NumericalAggregationFunctionSchema,
        v.pipe(v.any(), v.description('Aggregation for numerical values.')),
      ]),
      CategoricalAggregationFunction: v.intersect([
        CategoricalAggregationFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Aggregation for categorical values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> </ul>',
          ),
        ),
      ]),
      DateAggregationFunction: v.intersect([
        DateAggregationFunctionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Aggregation for date values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> <li> <p> <code>MIN</code>: Select the smallest date value.</p> </li> <li> <p> <code>MAX</code>: Select the largest date value.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type AggregationFunctionSchema = v.InferOutput<typeof AggregationFunctionSchema>

export const ColumnSortSchema = v.pipe(
  v.object({
    SortBy: ColumnIdentifierSchema,
    Direction: v.intersect([
      SortDirectionSchema,
      v.pipe(v.any(), v.description('The sort direction.')),
    ]),
    AggregationFunction: v.optional(
      v.intersect([
        AggregationFunctionSchema,
        v.pipe(
          v.any(),
          v.description('The aggregation function that is defined in the column sort.'),
        ),
      ]),
    ),
  }),
  v.description('The sort configuration for a column that is not used in a field well.'),
)

export type ColumnSortSchema = v.InferOutput<typeof ColumnSortSchema>

export const FieldSortOptionsSchema = v.pipe(
  v.partial(
    v.object({
      FieldSort: v.intersect([
        FieldSortSchema,
        v.pipe(v.any(), v.description('The sort configuration for a field in a field well.')),
      ]),
      ColumnSort: v.intersect([
        ColumnSortSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration for a column that is not used in a field well.'),
        ),
      ]),
    }),
  ),
  v.description('The field sort options in a chart configuration.'),
)

export type FieldSortOptionsSchema = v.InferOutput<typeof FieldSortOptionsSchema>

export const RowSortListSchema = v.pipe(v.array(FieldSortOptionsSchema), v.maxLength(100))

export type RowSortListSchema = v.InferOutput<typeof RowSortListSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type LongSchema = v.InferOutput<typeof LongSchema>

export const PageNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type PageNumberSchema = v.InferOutput<typeof PageNumberSchema>

export const PaginationConfigurationSchema = v.pipe(
  v.object({
    PageSize: v.intersect([
      LongSchema,
      v.pipe(v.any(), v.description('Indicates how many items render in one page.')),
    ]),
    PageNumber: v.intersect([
      PageNumberSchema,
      v.pipe(v.any(), v.description('Indicates the page number.')),
    ]),
  }),
  v.description('The pagination configuration for a table visual or boxplot.'),
)

export type PaginationConfigurationSchema = v.InferOutput<typeof PaginationConfigurationSchema>

export const TableSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RowSort: v.intersect([
        RowSortListSchema,
        v.pipe(v.any(), v.description('The field sort options for rows in the table.')),
      ]),
      PaginationConfiguration: v.intersect([
        PaginationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The pagination configuration (page size, page number) for the table.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration for a <code>TableVisual</code>.'),
)

export type TableSortConfigurationSchema = v.InferOutput<typeof TableSortConfigurationSchema>

export const TableOrientationSchema = v.picklist(['VERTICAL', 'HORIZONTAL'])

export type TableOrientationSchema = v.InferOutput<typeof TableOrientationSchema>

export const TextWrapSchema = v.picklist(['NONE', 'WRAP'])

export type TextWrapSchema = v.InferOutput<typeof TextWrapSchema>

export const HorizontalTextAlignmentSchema = v.picklist(['LEFT', 'CENTER', 'RIGHT', 'AUTO'])

export type HorizontalTextAlignmentSchema = v.InferOutput<typeof HorizontalTextAlignmentSchema>

export const VerticalTextAlignmentSchema = v.picklist(['TOP', 'MIDDLE', 'BOTTOM'])

export type VerticalTextAlignmentSchema = v.InferOutput<typeof VerticalTextAlignmentSchema>

export const TableFieldHeightSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(8),
  v.maxValue(500),
)

export type TableFieldHeightSchema = v.InferOutput<typeof TableFieldHeightSchema>

export const TableBorderThicknessSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(4),
)

export type TableBorderThicknessSchema = v.InferOutput<typeof TableBorderThicknessSchema>

export const TableBorderStyleSchema = v.picklist(['NONE', 'SOLID'])

export type TableBorderStyleSchema = v.InferOutput<typeof TableBorderStyleSchema>

export const TableBorderOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Color: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color of a table border.')),
      ]),
      Thickness: v.intersect([
        TableBorderThicknessSchema,
        v.pipe(v.any(), v.description('The thickness of a table border.')),
      ]),
      Style: v.intersect([
        TableBorderStyleSchema,
        v.pipe(v.any(), v.description('The style (none, solid) of a table border.')),
      ]),
    }),
  ),
  v.description('The border options for a table border.'),
)

export type TableBorderOptionsSchema = v.InferOutput<typeof TableBorderOptionsSchema>

export const TableSideBorderOptionsSchema = v.pipe(
  v.partial(
    v.object({
      InnerVertical: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the inner vertical border.')),
      ]),
      InnerHorizontal: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the inner horizontal border.')),
      ]),
      Left: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the left border.')),
      ]),
      Right: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the right border.')),
      ]),
      Top: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the top border.')),
      ]),
      Bottom: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The table border options of the bottom border.')),
      ]),
    }),
  ),
  v.description('The side border options for a table.'),
)

export type TableSideBorderOptionsSchema = v.InferOutput<typeof TableSideBorderOptionsSchema>

export const GlobalTableBorderOptionsSchema = v.pipe(
  v.partial(
    v.object({
      UniformBorder: v.intersect([
        TableBorderOptionsSchema,
        v.pipe(v.any(), v.description('Determines the options for uniform border.')),
      ]),
      SideSpecificBorder: v.intersect([
        TableSideBorderOptionsSchema,
        v.pipe(v.any(), v.description('Determines the options for side specific border.')),
      ]),
    }),
  ),
  v.description('Determines the border options for a table visual.'),
)

export type GlobalTableBorderOptionsSchema = v.InferOutput<typeof GlobalTableBorderOptionsSchema>

export const TableCellStyleSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the table cells.')),
      ]),
      FontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(v.any(), v.description('The font configuration of the table cells.')),
      ]),
      TextWrap: v.intersect([
        TextWrapSchema,
        v.pipe(v.any(), v.description('The text wrap (none, wrap) for the table cells.')),
      ]),
      HorizontalTextAlignment: v.intersect([
        HorizontalTextAlignmentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The horizontal text alignment (left, center, right, auto) for the table cells.',
          ),
        ),
      ]),
      VerticalTextAlignment: v.intersect([
        VerticalTextAlignmentSchema,
        v.pipe(
          v.any(),
          v.description('The vertical text alignment (top, middle, bottom) for the table cells.'),
        ),
      ]),
      BackgroundColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The background color for the table cells.')),
      ]),
      Height: v.intersect([
        TableFieldHeightSchema,
        v.pipe(v.any(), v.description('The height color for the table cells.')),
      ]),
      Border: v.intersect([
        GlobalTableBorderOptionsSchema,
        v.pipe(v.any(), v.description('The borders for the table cells.')),
      ]),
    }),
  ),
  v.description('The table cell style for a cell in pivot table or table visual.'),
)

export type TableCellStyleSchema = v.InferOutput<typeof TableCellStyleSchema>

export const WidgetStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type WidgetStatusSchema = v.InferOutput<typeof WidgetStatusSchema>

export const RowAlternateColorListSchema = v.pipe(v.array(HexColorSchema), v.maxLength(1))

export type RowAlternateColorListSchema = v.InferOutput<typeof RowAlternateColorListSchema>

export const RowAlternateColorOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        WidgetStatusSchema,
        v.pipe(v.any(), v.description('Determines the widget status.')),
      ]),
      RowAlternateColors: v.intersect([
        RowAlternateColorListSchema,
        v.pipe(v.any(), v.description('Determines the list of row alternate colors.')),
      ]),
    }),
  ),
  v.description('Determines the row alternate color options.'),
)

export type RowAlternateColorOptionsSchema = v.InferOutput<typeof RowAlternateColorOptionsSchema>

export const TableOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Orientation: v.intersect([
        TableOrientationSchema,
        v.pipe(v.any(), v.description('The orientation (vertical, horizontal) for a table.')),
      ]),
      HeaderStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of a table header.')),
      ]),
      CellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of table cells.')),
      ]),
      RowAlternateColorOptions: v.intersect([
        RowAlternateColorOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The row alternate color options (widget status, row alternate colors) for a table.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The table options for a table visual.'),
)

export type TableOptionsSchema = v.InferOutput<typeof TableOptionsSchema>

export const TableTotalsPlacementSchema = v.picklist(['START', 'END'])

export type TableTotalsPlacementSchema = v.InferOutput<typeof TableTotalsPlacementSchema>

export const TableTotalsScrollStatusSchema = v.picklist(['PINNED', 'SCROLLED'])

export type TableTotalsScrollStatusSchema = v.InferOutput<typeof TableTotalsScrollStatusSchema>

export const TotalOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TotalsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility configuration for the total cells.')),
      ]),
      Placement: v.intersect([
        TableTotalsPlacementSchema,
        v.pipe(v.any(), v.description('The placement (start, end) for the total cells.')),
      ]),
      ScrollStatus: v.intersect([
        TableTotalsScrollStatusSchema,
        v.pipe(v.any(), v.description('The scroll status (pinned, scrolled) for the total cells.')),
      ]),
      CustomLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom label string for the total cells.')),
      ]),
      TotalCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('Cell styling options for the total cells.')),
      ]),
    }),
  ),
  v.description('The total options for a table visual.'),
)

export type TotalOptionsSchema = v.InferOutput<typeof TotalOptionsSchema>

export const PixelLengthSchema = v.pipe(
  v.string(),
  v.description('String based length that is composed of value and unit in px'),
)

export type PixelLengthSchema = v.InferOutput<typeof PixelLengthSchema>

export const CustomLabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type CustomLabelSchema = v.InferOutput<typeof CustomLabelSchema>

export const URLTargetConfigurationSchema = v.picklist(['NEW_TAB', 'NEW_WINDOW', 'SAME_TAB'])

export type URLTargetConfigurationSchema = v.InferOutput<typeof URLTargetConfigurationSchema>

export const TableFieldCustomTextContentSchema = v.pipe(
  v.object({
    Value: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The string value of the custom text content for the table URL link content.',
          ),
        ),
      ]),
    ),
    FontConfiguration: v.intersect([
      FontConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The font configuration of the custom text content for the table URL link content.',
        ),
      ),
    ]),
  }),
  v.description(
    'The custom text content (value, font configuration) for the table link content configuration.',
  ),
)

export type TableFieldCustomTextContentSchema = v.InferOutput<
  typeof TableFieldCustomTextContentSchema
>

export const TableFieldIconSetTypeSchema = v.literal('LINK')

export type TableFieldIconSetTypeSchema = v.InferOutput<typeof TableFieldIconSetTypeSchema>

export const TableFieldCustomIconContentSchema = v.pipe(
  v.partial(
    v.object({
      Icon: v.intersect([
        TableFieldIconSetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The icon set type (link) of the custom icon content for table URL link content.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The custom icon content for the table link content configuration.'),
)

export type TableFieldCustomIconContentSchema = v.InferOutput<
  typeof TableFieldCustomIconContentSchema
>

export const TableFieldLinkContentConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CustomTextContent: v.intersect([
        TableFieldCustomTextContentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The custom text content (value, font configuration) for the table link content configuration.',
          ),
        ),
      ]),
      CustomIconContent: v.intersect([
        TableFieldCustomIconContentSchema,
        v.pipe(
          v.any(),
          v.description('The custom icon content for the table link content configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The URL content (text, icon) for the table link configuration.'),
)

export type TableFieldLinkContentConfigurationSchema = v.InferOutput<
  typeof TableFieldLinkContentConfigurationSchema
>

export const TableFieldLinkConfigurationSchema = v.pipe(
  v.object({
    Target: v.intersect([
      URLTargetConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL target (new tab, new window, same tab) for the table link configuration.',
        ),
      ),
    ]),
    Content: v.intersect([
      TableFieldLinkContentConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The URL content (text, icon) for the table link configuration.'),
      ),
    ]),
  }),
  v.description('The link configuration of a table field URL.'),
)

export type TableFieldLinkConfigurationSchema = v.InferOutput<
  typeof TableFieldLinkConfigurationSchema
>

export const TableCellImageScalingConfigurationSchema = v.picklist([
  'FIT_TO_CELL_HEIGHT',
  'FIT_TO_CELL_WIDTH',
  'DO_NOT_SCALE',
])

export type TableCellImageScalingConfigurationSchema = v.InferOutput<
  typeof TableCellImageScalingConfigurationSchema
>

export const TableCellImageSizingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TableCellImageScalingConfiguration: v.intersect([
        TableCellImageScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cell scaling configuration of the sizing options for the table image configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The sizing options for the table image configuration.'),
)

export type TableCellImageSizingConfigurationSchema = v.InferOutput<
  typeof TableCellImageSizingConfigurationSchema
>

export const TableFieldImageConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SizingOptions: v.intersect([
        TableCellImageSizingConfigurationSchema,
        v.pipe(v.any(), v.description('The sizing options for the table image configuration.')),
      ]),
    }),
  ),
  v.description('The image configuration of a table field URL.'),
)

export type TableFieldImageConfigurationSchema = v.InferOutput<
  typeof TableFieldImageConfigurationSchema
>

export const TableFieldURLConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LinkConfiguration: v.intersect([
        TableFieldLinkConfigurationSchema,
        v.pipe(v.any(), v.description('The link configuration of a table field URL.')),
      ]),
      ImageConfiguration: v.intersect([
        TableFieldImageConfigurationSchema,
        v.pipe(v.any(), v.description('The image configuration of a table field URL.')),
      ]),
    }),
  ),
  v.description('The URL configuration for a table field.'),
)

export type TableFieldURLConfigurationSchema = v.InferOutput<
  typeof TableFieldURLConfigurationSchema
>

export const TableFieldOptionSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID for a table field.')),
    ]),
    Width: v.optional(
      v.intersect([
        PixelLengthSchema,
        v.pipe(v.any(), v.description('The width for a table field.')),
      ]),
    ),
    CustomLabel: v.optional(
      v.intersect([
        CustomLabelSchema,
        v.pipe(v.any(), v.description('The custom label for a table field.')),
      ]),
    ),
    Visibility: v.optional(
      v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of a table field.')),
      ]),
    ),
    URLStyling: v.optional(
      v.intersect([
        TableFieldURLConfigurationSchema,
        v.pipe(v.any(), v.description('The URL configuration for a table field.')),
      ]),
    ),
  }),
  v.description('The options for a table field.'),
)

export type TableFieldOptionSchema = v.InferOutput<typeof TableFieldOptionSchema>

export const TableFieldOptionListSchema = v.pipe(v.array(TableFieldOptionSchema), v.maxLength(100))

export type TableFieldOptionListSchema = v.InferOutput<typeof TableFieldOptionListSchema>

export const FieldOrderListSchema = v.pipe(v.array(FieldIdSchema), v.maxLength(100))

export type FieldOrderListSchema = v.InferOutput<typeof FieldOrderListSchema>

export const TableFieldOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SelectedFieldOptions: v.intersect([
        TableFieldOptionListSchema,
        v.pipe(v.any(), v.description('The selected field options for the table field options.')),
      ]),
      Order: v.intersect([
        FieldOrderListSchema,
        v.pipe(
          v.any(),
          v.description('The order of field IDs of the field options for a table visual.'),
        ),
      ]),
    }),
  ),
  v.description('The field options for a table visual.'),
)

export type TableFieldOptionsSchema = v.InferOutput<typeof TableFieldOptionsSchema>

export const TablePaginatedReportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      VerticalOverflowVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of printing table overflow across pages.')),
      ]),
      OverflowColumnHeaderVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of repeating header rows on each page.')),
      ]),
    }),
  ),
  v.description('The paginated report options for a table visual.'),
)

export type TablePaginatedReportOptionsSchema = v.InferOutput<
  typeof TablePaginatedReportOptionsSchema
>

export const DataBarsOptionsSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID for the data bars options.')),
    ]),
    PositiveColor: v.optional(
      v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color of the positive data bar.')),
      ]),
    ),
    NegativeColor: v.optional(
      v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color of the negative data bar.')),
      ]),
    ),
  }),
  v.description('The options for data bars.'),
)

export type DataBarsOptionsSchema = v.InferOutput<typeof DataBarsOptionsSchema>

export const TableInlineVisualizationSchema = v.pipe(
  v.partial(
    v.object({
      DataBars: v.intersect([
        DataBarsOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the inline visualization of the data bars within a chart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The inline visualization of a specific type to display within a chart.'),
)

export type TableInlineVisualizationSchema = v.InferOutput<typeof TableInlineVisualizationSchema>

export const TableInlineVisualizationListSchema = v.pipe(
  v.array(TableInlineVisualizationSchema),
  v.maxLength(200),
)

export type TableInlineVisualizationListSchema = v.InferOutput<
  typeof TableInlineVisualizationListSchema
>

export const TableConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        TableFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        TableSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration for a <code>TableVisual</code>.')),
      ]),
      TableOptions: v.intersect([
        TableOptionsSchema,
        v.pipe(v.any(), v.description('The table options for a table visual.')),
      ]),
      TotalOptions: v.intersect([
        TotalOptionsSchema,
        v.pipe(v.any(), v.description('The total options for a table visual.')),
      ]),
      FieldOptions: v.intersect([
        TableFieldOptionsSchema,
        v.pipe(v.any(), v.description('The field options for a table visual.')),
      ]),
      PaginatedReportOptions: v.intersect([
        TablePaginatedReportOptionsSchema,
        v.pipe(v.any(), v.description('The paginated report options for a table visual.')),
      ]),
      TableInlineVisualizations: v.intersect([
        TableInlineVisualizationListSchema,
        v.pipe(
          v.any(),
          v.description('A collection of inline visualizations to display within a chart.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration for a <code>TableVisual</code>.'),
)

export type TableConfigurationSchema = v.InferOutput<typeof TableConfigurationSchema>

export const ConditionalFormattingSolidColorSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expression that determines the formatting configuration for solid color.',
        ),
      ),
    ]),
    Color: v.optional(
      v.intersect([HexColorSchema, v.pipe(v.any(), v.description('Determines the color.'))]),
    ),
  }),
  v.description('Formatting configuration for solid color.'),
)

export type ConditionalFormattingSolidColorSchema = v.InferOutput<
  typeof ConditionalFormattingSolidColorSchema
>

export const GradientStopSchema = v.pipe(
  v.object({
    GradientOffset: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('Determines gradient offset value.')),
    ]),
    DataValue: v.optional(
      v.intersect([DoubleSchema, v.pipe(v.any(), v.description('Determines the data value.'))]),
    ),
    Color: v.optional(
      v.intersect([HexColorSchema, v.pipe(v.any(), v.description('Determines the color.'))]),
    ),
  }),
  v.description('Determines the gradient stop configuration.'),
)

export type GradientStopSchema = v.InferOutput<typeof GradientStopSchema>

export const GradientStopListSchema = v.pipe(v.array(GradientStopSchema), v.maxLength(100))

export type GradientStopListSchema = v.InferOutput<typeof GradientStopListSchema>

export const GradientColorSchema = v.pipe(
  v.partial(
    v.object({
      Stops: v.intersect([
        GradientStopListSchema,
        v.pipe(v.any(), v.description('The list of gradient color stops.')),
      ]),
    }),
  ),
  v.description('Determines the gradient color settings.'),
)

export type GradientColorSchema = v.InferOutput<typeof GradientColorSchema>

export const ConditionalFormattingGradientColorSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expression that determines the formatting configuration for gradient color.',
        ),
      ),
    ]),
    Color: v.intersect([
      GradientColorSchema,
      v.pipe(v.any(), v.description('Determines the color.')),
    ]),
  }),
  v.description('Formatting configuration for gradient color.'),
)

export type ConditionalFormattingGradientColorSchema = v.InferOutput<
  typeof ConditionalFormattingGradientColorSchema
>

export const ConditionalFormattingColorSchema = v.pipe(
  v.partial(
    v.object({
      Solid: v.intersect([
        ConditionalFormattingSolidColorSchema,
        v.pipe(v.any(), v.description('Formatting configuration for solid color.')),
      ]),
      Gradient: v.intersect([
        ConditionalFormattingGradientColorSchema,
        v.pipe(v.any(), v.description('Formatting configuration for gradient color.')),
      ]),
    }),
  ),
  v.description('The formatting configuration for the color.'),
)

export type ConditionalFormattingColorSchema = v.InferOutput<
  typeof ConditionalFormattingColorSchema
>

export const ConditionalFormattingIconSetTypeSchema = v.picklist([
  'PLUS_MINUS',
  'CHECK_X',
  'THREE_COLOR_ARROW',
  'THREE_GRAY_ARROW',
  'CARET_UP_MINUS_DOWN',
  'THREE_SHAPE',
  'THREE_CIRCLE',
  'FLAGS',
  'BARS',
  'FOUR_COLOR_ARROW',
  'FOUR_GRAY_ARROW',
])

export type ConditionalFormattingIconSetTypeSchema = v.InferOutput<
  typeof ConditionalFormattingIconSetTypeSchema
>

export const ConditionalFormattingIconSetSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expression that determines the formatting configuration for the icon set.',
        ),
      ),
    ]),
    IconSetType: v.optional(
      v.intersect([
        ConditionalFormattingIconSetTypeSchema,
        v.pipe(v.any(), v.description('Determines the icon set type.')),
      ]),
    ),
  }),
  v.description('Formatting configuration for icon set.'),
)

export type ConditionalFormattingIconSetSchema = v.InferOutput<
  typeof ConditionalFormattingIconSetSchema
>

export const IconSchema = v.picklist([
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
])

export type IconSchema = v.InferOutput<typeof IconSchema>

export const UnicodeIconSchema = v.pipe(v.string(), v.regex(/^[^\u0000-\u00FF]$/))

export type UnicodeIconSchema = v.InferOutput<typeof UnicodeIconSchema>

export const ConditionalFormattingCustomIconOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Icon: v.intersect([
        IconSchema,
        v.pipe(v.any(), v.description('Determines the type of icon.')),
      ]),
      UnicodeIcon: v.intersect([
        UnicodeIconSchema,
        v.pipe(v.any(), v.description('Determines the Unicode icon type.')),
      ]),
    }),
  ),
  v.description('Custom icon options for an icon set.'),
)

export type ConditionalFormattingCustomIconOptionsSchema = v.InferOutput<
  typeof ConditionalFormattingCustomIconOptionsSchema
>

export const ConditionalFormattingIconDisplayOptionSchema = v.literal('ICON_ONLY')

export type ConditionalFormattingIconDisplayOptionSchema = v.InferOutput<
  typeof ConditionalFormattingIconDisplayOptionSchema
>

export const ConditionalFormattingIconDisplayConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      IconDisplayOption: v.intersect([
        ConditionalFormattingIconDisplayOptionSchema,
        v.pipe(v.any(), v.description('Determines the icon display configuration.')),
      ]),
    }),
  ),
  v.description('Determines the icon display configuration.'),
)

export type ConditionalFormattingIconDisplayConfigurationSchema = v.InferOutput<
  typeof ConditionalFormattingIconDisplayConfigurationSchema
>

export const ConditionalFormattingCustomIconConditionSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description('The expression that determines the condition of the icon set.'),
      ),
    ]),
    IconOptions: v.intersect([
      ConditionalFormattingCustomIconOptionsSchema,
      v.pipe(v.any(), v.description('Custom icon options for an icon set.')),
    ]),
    Color: v.optional(
      v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('Determines the color of the icon.')),
      ]),
    ),
    DisplayConfiguration: v.optional(
      v.intersect([
        ConditionalFormattingIconDisplayConfigurationSchema,
        v.pipe(v.any(), v.description('Determines the icon display configuration.')),
      ]),
    ),
  }),
  v.description('Determines the custom condition for an icon set.'),
)

export type ConditionalFormattingCustomIconConditionSchema = v.InferOutput<
  typeof ConditionalFormattingCustomIconConditionSchema
>

export const ConditionalFormattingIconSchema = v.pipe(
  v.partial(
    v.object({
      IconSet: v.intersect([
        ConditionalFormattingIconSetSchema,
        v.pipe(v.any(), v.description('Formatting configuration for icon set.')),
      ]),
      CustomCondition: v.intersect([
        ConditionalFormattingCustomIconConditionSchema,
        v.pipe(v.any(), v.description('Determines the custom condition for an icon set.')),
      ]),
    }),
  ),
  v.description('The formatting configuration for the icon.'),
)

export type ConditionalFormattingIconSchema = v.InferOutput<typeof ConditionalFormattingIconSchema>

export const TextConditionalFormatSchema = v.pipe(
  v.partial(
    v.object({
      BackgroundColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(v.any(), v.description('The conditional formatting for the text background color.')),
      ]),
      TextColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(v.any(), v.description('The conditional formatting for the text color.')),
      ]),
      Icon: v.intersect([
        ConditionalFormattingIconSchema,
        v.pipe(v.any(), v.description('The conditional formatting for the icon.')),
      ]),
    }),
  ),
  v.description('The conditional formatting for the text.'),
)

export type TextConditionalFormatSchema = v.InferOutput<typeof TextConditionalFormatSchema>

export const TableCellConditionalFormattingSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID of the cell for conditional formatting.')),
    ]),
    TextFormat: v.optional(
      v.intersect([
        TextConditionalFormatSchema,
        v.pipe(v.any(), v.description('The text format of the cell for conditional formatting.')),
      ]),
    ),
  }),
  v.description('The cell conditional formatting option for a table.'),
)

export type TableCellConditionalFormattingSchema = v.InferOutput<
  typeof TableCellConditionalFormattingSchema
>

export const TableRowConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      BackgroundColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditional formatting color (solid, gradient) of the background for a table row.',
          ),
        ),
      ]),
      TextColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditional formatting color (solid, gradient) of the text for a table row.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting of a table row.'),
)

export type TableRowConditionalFormattingSchema = v.InferOutput<
  typeof TableRowConditionalFormattingSchema
>

export const TableConditionalFormattingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Cell: v.intersect([
        TableCellConditionalFormattingSchema,
        v.pipe(v.any(), v.description('The cell conditional formatting option for a table.')),
      ]),
      Row: v.intersect([
        TableRowConditionalFormattingSchema,
        v.pipe(v.any(), v.description('The row conditional formatting option for a table.')),
      ]),
    }),
  ),
  v.description('Conditional formatting options for a <code>PivotTableVisual</code>.'),
)

export type TableConditionalFormattingOptionSchema = v.InferOutput<
  typeof TableConditionalFormattingOptionSchema
>

export const TableConditionalFormattingOptionListSchema = v.pipe(
  v.array(TableConditionalFormattingOptionSchema),
  v.maxLength(100),
)

export type TableConditionalFormattingOptionListSchema = v.InferOutput<
  typeof TableConditionalFormattingOptionListSchema
>

export const TableConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ConditionalFormattingOptions: v.intersect([
        TableConditionalFormattingOptionListSchema,
        v.pipe(
          v.any(),
          v.description('Conditional formatting options for a <code>PivotTableVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting for a <code>PivotTableVisual</code>.'),
)

export type TableConditionalFormattingSchema = v.InferOutput<
  typeof TableConditionalFormattingSchema
>

export const VisualCustomActionNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type VisualCustomActionNameSchema = v.InferOutput<typeof VisualCustomActionNameSchema>

export const VisualCustomActionTriggerSchema = v.picklist(['DATA_POINT_CLICK', 'DATA_POINT_MENU'])

export type VisualCustomActionTriggerSchema = v.InferOutput<typeof VisualCustomActionTriggerSchema>

export const SelectedFieldListSchema = v.pipe(
  v.array(FieldIdSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type SelectedFieldListSchema = v.InferOutput<typeof SelectedFieldListSchema>

export const SelectedFieldOptionsSchema = v.literal('ALL_FIELDS')

export type SelectedFieldOptionsSchema = v.InferOutput<typeof SelectedFieldOptionsSchema>

export const FilterOperationSelectedFieldsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SelectedFields: v.intersect([
        SelectedFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Chooses the fields that are filtered in <code>CustomActionFilterOperation</code>.',
          ),
        ),
      ]),
      SelectedFieldOptions: v.intersect([
        SelectedFieldOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A structure that contains the options that choose which fields are filtered in the <code>CustomActionFilterOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_FIELDS</code>: Applies the filter operation to all fields.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilterOperationSelectedFieldsConfigurationSchema = v.InferOutput<
  typeof FilterOperationSelectedFieldsConfigurationSchema
>

export const TargetVisualListSchema = v.pipe(
  v.array(ShortRestrictiveResourceIdSchema),
  v.minLength(1),
  v.maxLength(30),
)

export type TargetVisualListSchema = v.InferOutput<typeof TargetVisualListSchema>

export const TargetVisualOptionsSchema = v.literal('ALL_VISUALS')

export type TargetVisualOptionsSchema = v.InferOutput<typeof TargetVisualOptionsSchema>

export const SameSheetTargetVisualConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TargetVisuals: v.intersect([
        TargetVisualListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the target visual IDs that are located in the same sheet of the analysis.',
          ),
        ),
      ]),
      TargetVisualOptions: v.intersect([
        TargetVisualOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The options that choose the target visual in the same sheet.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_VISUALS</code>: Applies the filter operation to all visuals in the same sheet.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type SameSheetTargetVisualConfigurationSchema = v.InferOutput<
  typeof SameSheetTargetVisualConfigurationSchema
>

export const FilterOperationTargetVisualsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SameSheetTargetVisualConfiguration: v.intersect([
        SameSheetTargetVisualConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of the same-sheet target visuals that you want to be filtered.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilterOperationTargetVisualsConfigurationSchema = v.InferOutput<
  typeof FilterOperationTargetVisualsConfigurationSchema
>

export const CustomActionFilterOperationSchema = v.pipe(
  v.object({
    SelectedFieldsConfiguration: v.intersect([
      FilterOperationSelectedFieldsConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration that chooses the fields to be filtered.')),
    ]),
    TargetVisualsConfiguration: v.intersect([
      FilterOperationTargetVisualsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration that chooses the target visuals to be filtered.'),
      ),
    ]),
  }),
  v.description(
    'The filter operation that filters data included in a visual or in an entire sheet.',
  ),
)

export type CustomActionFilterOperationSchema = v.InferOutput<
  typeof CustomActionFilterOperationSchema
>

export const LocalNavigationConfigurationSchema = v.pipe(
  v.object({
    TargetSheetId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The sheet that is targeted for navigation in the same analysis.'),
      ),
    ]),
  }),
  v.description('The navigation configuration for <code>CustomActionNavigationOperation</code>.'),
)

export type LocalNavigationConfigurationSchema = v.InferOutput<
  typeof LocalNavigationConfigurationSchema
>

export const CustomActionNavigationOperationSchema = v.pipe(
  v.partial(
    v.object({
      LocalNavigationConfiguration: v.intersect([
        LocalNavigationConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration that chooses the navigation target.')),
      ]),
    }),
  ),
  v.description(
    '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type CustomActionNavigationOperationSchema = v.InferOutput<
  typeof CustomActionNavigationOperationSchema
>

export const URLOperationTemplateSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type URLOperationTemplateSchema = v.InferOutput<typeof URLOperationTemplateSchema>

export const CustomActionURLOperationSchema = v.pipe(
  v.object({
    URLTemplate: v.intersect([
      URLOperationTemplateSchema,
      v.pipe(v.any(), v.description('THe URL link of the <code>CustomActionURLOperation</code>.')),
    ]),
    URLTarget: v.intersect([
      URLTargetConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The target of the <code>CustomActionURLOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>NEW_TAB</code>: Opens the target URL in a new browser tab.</p> </li> <li> <p> <code>NEW_WINDOW</code>: Opens the target URL in a new browser window.</p> </li> <li> <p> <code>SAME_TAB</code>: Opens the target URL in the same browser tab.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The URL operation that opens a link to another webpage.'),
)

export type CustomActionURLOperationSchema = v.InferOutput<typeof CustomActionURLOperationSchema>

export const BooleanObjectSchema = v.boolean()

export type BooleanObjectSchema = v.InferOutput<typeof BooleanObjectSchema>

export const SensitiveStringObjectSchema = v.string()

export type SensitiveStringObjectSchema = v.InferOutput<typeof SensitiveStringObjectSchema>

export const StringDefaultValueListSchema = v.pipe(
  v.array(SensitiveStringObjectSchema),
  v.maxLength(50000),
)

export type StringDefaultValueListSchema = v.InferOutput<typeof StringDefaultValueListSchema>

export const SensitiveLongObjectSchema = v.pipe(v.number(), v.integer())

export type SensitiveLongObjectSchema = v.InferOutput<typeof SensitiveLongObjectSchema>

export const IntegerDefaultValueListSchema = v.pipe(
  v.array(SensitiveLongObjectSchema),
  v.maxLength(50000),
)

export type IntegerDefaultValueListSchema = v.InferOutput<typeof IntegerDefaultValueListSchema>

export const SensitiveDoubleObjectSchema = v.number()

export type SensitiveDoubleObjectSchema = v.InferOutput<typeof SensitiveDoubleObjectSchema>

export const DecimalDefaultValueListSchema = v.pipe(
  v.array(SensitiveDoubleObjectSchema),
  v.maxLength(50000),
)

export type DecimalDefaultValueListSchema = v.InferOutput<typeof DecimalDefaultValueListSchema>

export const DateTimeDefaultValueListSchema = v.pipe(
  v.array(SensitiveTimestampSchema),
  v.maxLength(50000),
)

export type DateTimeDefaultValueListSchema = v.InferOutput<typeof DateTimeDefaultValueListSchema>

export const CustomParameterValuesSchema = v.pipe(
  v.partial(
    v.object({
      StringValues: v.intersect([
        StringDefaultValueListSchema,
        v.pipe(v.any(), v.description('A list of string-type parameter values.')),
      ]),
      IntegerValues: v.intersect([
        IntegerDefaultValueListSchema,
        v.pipe(v.any(), v.description('A list of integer-type parameter values.')),
      ]),
      DecimalValues: v.intersect([
        DecimalDefaultValueListSchema,
        v.pipe(v.any(), v.description('A list of decimal-type parameter values.')),
      ]),
      DateTimeValues: v.intersect([
        DateTimeDefaultValueListSchema,
        v.pipe(v.any(), v.description('A list of datetime-type parameter values.')),
      ]),
    }),
  ),
  v.description(
    '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type CustomParameterValuesSchema = v.InferOutput<typeof CustomParameterValuesSchema>

export const CustomValuesConfigurationSchema = v.pipe(
  v.object({
    IncludeNullValue: v.optional(
      v.intersect([
        BooleanObjectSchema,
        v.pipe(
          v.any(),
          v.description('Includes the null value in custom action parameter values.'),
        ),
      ]),
    ),
    CustomValues: CustomParameterValuesSchema,
  }),
  v.description(
    'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
  ),
)

export type CustomValuesConfigurationSchema = v.InferOutput<typeof CustomValuesConfigurationSchema>

export const SelectAllValueOptionsSchema = v.literal('ALL_VALUES')

export type SelectAllValueOptionsSchema = v.InferOutput<typeof SelectAllValueOptionsSchema>

export const DestinationParameterValueConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CustomValuesConfiguration: v.intersect([
        CustomValuesConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration of custom values for destination parameter in <code>DestinationParameterValueConfiguration</code>.',
          ),
        ),
      ]),
      SelectAllValueOptions: v.intersect([
        SelectAllValueOptionsSchema,
        v.pipe(v.any(), v.description('The configuration that selects all options.')),
      ]),
      SourceParameterName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The source parameter name of the destination parameter.')),
      ]),
      SourceField: v.intersect([
        FieldIdSchema,
        v.pipe(v.any(), v.description('The source field ID of the destination parameter.')),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type DestinationParameterValueConfigurationSchema = v.InferOutput<
  typeof DestinationParameterValueConfigurationSchema
>

export const SetParameterValueConfigurationSchema = v.pipe(
  v.object({
    DestinationParameterName: v.intersect([
      ParameterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The destination parameter name of the <code>SetParameterValueConfiguration</code>.',
        ),
      ),
    ]),
    Value: DestinationParameterValueConfigurationSchema,
  }),
  v.description('The configuration of adding parameters in action.'),
)

export type SetParameterValueConfigurationSchema = v.InferOutput<
  typeof SetParameterValueConfigurationSchema
>

export const SetParameterValueConfigurationListSchema = v.pipe(
  v.array(SetParameterValueConfigurationSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type SetParameterValueConfigurationListSchema = v.InferOutput<
  typeof SetParameterValueConfigurationListSchema
>

export const CustomActionSetParametersOperationSchema = v.pipe(
  v.object({
    ParameterValueConfigurations: v.intersect([
      SetParameterValueConfigurationListSchema,
      v.pipe(v.any(), v.description('The parameter that determines the value configuration.')),
    ]),
  }),
  v.description('The set parameter operation that sets parameters in custom action.'),
)

export type CustomActionSetParametersOperationSchema = v.InferOutput<
  typeof CustomActionSetParametersOperationSchema
>

export const VisualCustomActionOperationSchema = v.pipe(
  v.partial(
    v.object({
      FilterOperation: v.intersect([
        CustomActionFilterOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The filter operation that filters data included in a visual or in an entire sheet.',
          ),
        ),
      ]),
      NavigationOperation: v.intersect([
        CustomActionNavigationOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The navigation operation that navigates between different sheets in the same analysis.',
          ),
        ),
      ]),
      URLOperation: v.intersect([
        CustomActionURLOperationSchema,
        v.pipe(v.any(), v.description('The URL operation that opens a link to another webpage.')),
      ]),
      SetParametersOperation: v.intersect([
        CustomActionSetParametersOperationSchema,
        v.pipe(
          v.any(),
          v.description('The set parameter operation that sets parameters in custom action.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type VisualCustomActionOperationSchema = v.InferOutput<
  typeof VisualCustomActionOperationSchema
>

export const VisualCustomActionOperationListSchema = v.pipe(
  v.array(VisualCustomActionOperationSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type VisualCustomActionOperationListSchema = v.InferOutput<
  typeof VisualCustomActionOperationListSchema
>

export const VisualCustomActionSchema = v.pipe(
  v.object({
    CustomActionId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the <code>VisualCustomAction</code>.')),
    ]),
    Name: v.intersect([
      VisualCustomActionNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>VisualCustomAction</code>.')),
    ]),
    Status: v.optional(
      v.intersect([
        WidgetStatusSchema,
        v.pipe(v.any(), v.description('The status of the <code>VisualCustomAction</code>.')),
      ]),
    ),
    Trigger: v.intersect([
      VisualCustomActionTriggerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The trigger of the <code>VisualCustomAction</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DATA_POINT_CLICK</code>: Initiates a custom action by a left pointer click on a data point.</p> </li> <li> <p> <code>DATA_POINT_MENU</code>: Initiates a custom action by right pointer click from the menu.</p> </li> </ul>',
        ),
      ),
    ]),
    ActionOperations: v.intersect([
      VisualCustomActionOperationListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of <code>VisualCustomActionOperations</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
        ),
      ),
    ]),
  }),
  v.description('A custom action defined on a visual.'),
)

export type VisualCustomActionSchema = v.InferOutput<typeof VisualCustomActionSchema>

export const VisualCustomActionListSchema = v.pipe(
  v.array(VisualCustomActionSchema),
  v.maxLength(10),
)

export type VisualCustomActionListSchema = v.InferOutput<typeof VisualCustomActionListSchema>

export const TableVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        TableConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    ConditionalFormatting: v.optional(
      v.intersect([
        TableConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting for a <code>PivotTableVisual</code>.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type TableVisualSchema = v.InferOutput<typeof TableVisualSchema>

export const PivotTableDimensionListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(40))

export type PivotTableDimensionListSchema = v.InferOutput<typeof PivotTableDimensionListSchema>

export const PivotMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(40))

export type PivotMeasureFieldListSchema = v.InferOutput<typeof PivotMeasureFieldListSchema>

export const PivotTableAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Rows: v.intersect([
        PivotTableDimensionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rows field well for a pivot table. Values are grouped by rows fields.',
          ),
        ),
      ]),
      Columns: v.intersect([
        PivotTableDimensionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The columns field well for a pivot table. Values are grouped by columns fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        PivotMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values field well for a pivot table. Values are aggregated based on rows and columns fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field well for the pivot table.'),
)

export type PivotTableAggregatedFieldWellsSchema = v.InferOutput<
  typeof PivotTableAggregatedFieldWellsSchema
>

export const PivotTableFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      PivotTableAggregatedFieldWells: v.intersect([
        PivotTableAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field well for the pivot table.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type PivotTableFieldWellsSchema = v.InferOutput<typeof PivotTableFieldWellsSchema>

export const FieldValueSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type FieldValueSchema = v.InferOutput<typeof FieldValueSchema>

export const DataPathValueSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID of the field that needs to be sorted.')),
    ]),
    FieldValue: v.intersect([
      FieldValueSchema,
      v.pipe(v.any(), v.description('The actual value of the field that needs to be sorted.')),
    ]),
  }),
  v.description('The data path that needs to be sorted.'),
)

export type DataPathValueSchema = v.InferOutput<typeof DataPathValueSchema>

export const DataPathValueListSchema = v.pipe(v.array(DataPathValueSchema), v.maxLength(20))

export type DataPathValueListSchema = v.InferOutput<typeof DataPathValueListSchema>

export const DataPathSortSchema = v.pipe(
  v.object({
    Direction: v.intersect([
      SortDirectionSchema,
      v.pipe(v.any(), v.description('Determines the sort direction.')),
    ]),
    SortPaths: v.intersect([
      DataPathValueListSchema,
      v.pipe(v.any(), v.description('The list of data paths that need to be sorted.')),
    ]),
  }),
  v.description('Allows data paths to be sorted by a specific data value.'),
)

export type DataPathSortSchema = v.InferOutput<typeof DataPathSortSchema>

export const PivotTableSortBySchema = v.pipe(
  v.partial(
    v.object({
      Field: v.intersect([
        FieldSortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The field sort (field id, direction) for the pivot table sort by options.',
          ),
        ),
      ]),
      Column: v.intersect([
        ColumnSortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The column sort (field id, direction) for the pivot table sort by options.',
          ),
        ),
      ]),
      DataPath: v.intersect([
        DataPathSortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data path sort (data path value, direction) for the pivot table sort by options.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The sort by field for the field sort options.'),
)

export type PivotTableSortBySchema = v.InferOutput<typeof PivotTableSortBySchema>

export const PivotFieldSortOptionsSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID for the field sort options.')),
    ]),
    SortBy: v.intersect([
      PivotTableSortBySchema,
      v.pipe(v.any(), v.description('The sort by field for the field sort options.')),
    ]),
  }),
  v.description('The field sort options for a pivot table sort configuration.'),
)

export type PivotFieldSortOptionsSchema = v.InferOutput<typeof PivotFieldSortOptionsSchema>

export const PivotFieldSortOptionsListSchema = v.pipe(
  v.array(PivotFieldSortOptionsSchema),
  v.maxLength(200),
)

export type PivotFieldSortOptionsListSchema = v.InferOutput<typeof PivotFieldSortOptionsListSchema>

export const PivotTableSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldSortOptions: v.intersect([
        PivotFieldSortOptionsListSchema,
        v.pipe(
          v.any(),
          v.description('The field sort options for a pivot table sort configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration for a <code>PivotTableVisual</code>.'),
)

export type PivotTableSortConfigurationSchema = v.InferOutput<
  typeof PivotTableSortConfigurationSchema
>

export const PivotTableMetricPlacementSchema = v.picklist(['ROW', 'COLUMN'])

export type PivotTableMetricPlacementSchema = v.InferOutput<typeof PivotTableMetricPlacementSchema>

export const PivotTableOptionsSchema = v.pipe(
  v.partial(
    v.object({
      MetricPlacement: v.intersect([
        PivotTableMetricPlacementSchema,
        v.pipe(v.any(), v.description('The metric placement (row, column) options.')),
      ]),
      SingleMetricVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the single metric options.')),
      ]),
      ColumnNamesVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the column names.')),
      ]),
      ToggleButtonsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the pivot table.')),
      ]),
      ColumnHeaderStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of the column header.')),
      ]),
      RowHeaderStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of the row headers.')),
      ]),
      CellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of cells.')),
      ]),
      RowFieldNamesStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The table cell style of row field names.')),
      ]),
      RowAlternateColorOptions: v.intersect([
        RowAlternateColorOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The row alternate color options (widget status, row alternate colors).'),
        ),
      ]),
      CollapsedRowDimensionsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            "The visibility setting of a pivot table's collapsed row dimension fields. If the value of this structure is <code>HIDDEN</code>, all collapsed columns in a pivot table are automatically hidden. The default value is <code>VISIBLE</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The table options for a pivot table visual.'),
)

export type PivotTableOptionsSchema = v.InferOutput<typeof PivotTableOptionsSchema>

export const PivotTableSubtotalLevelSchema = v.picklist(['ALL', 'CUSTOM', 'LAST'])

export type PivotTableSubtotalLevelSchema = v.InferOutput<typeof PivotTableSubtotalLevelSchema>

export const PivotTableFieldSubtotalOptionsSchema = v.pipe(
  v.partial(
    v.object({
      FieldId: v.intersect([
        FieldIdSchema,
        v.pipe(v.any(), v.description('The field ID of the subtotal options.')),
      ]),
    }),
  ),
  v.description('The optional configuration of subtotals cells.'),
)

export type PivotTableFieldSubtotalOptionsSchema = v.InferOutput<
  typeof PivotTableFieldSubtotalOptionsSchema
>

export const PivotTableFieldSubtotalOptionsListSchema = v.pipe(
  v.array(PivotTableFieldSubtotalOptionsSchema),
  v.maxLength(100),
)

export type PivotTableFieldSubtotalOptionsListSchema = v.InferOutput<
  typeof PivotTableFieldSubtotalOptionsListSchema
>

export const SubtotalOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TotalsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility configuration for the subtotal cells.')),
      ]),
      CustomLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom label string for the subtotal cells.')),
      ]),
      FieldLevel: v.intersect([
        PivotTableSubtotalLevelSchema,
        v.pipe(
          v.any(),
          v.description('The field level (all, custom, last) for the subtotal cells.'),
        ),
      ]),
      FieldLevelOptions: v.intersect([
        PivotTableFieldSubtotalOptionsListSchema,
        v.pipe(v.any(), v.description('The optional configuration of subtotal cells.')),
      ]),
      TotalCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The cell styling options for the subtotal cells.')),
      ]),
      ValueCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(
          v.any(),
          v.description('The cell styling options for the subtotals of value cells.'),
        ),
      ]),
      MetricHeaderCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(
          v.any(),
          v.description('The cell styling options for the subtotals of header cells.'),
        ),
      ]),
    }),
  ),
  v.description('The subtotal options.'),
)

export type SubtotalOptionsSchema = v.InferOutput<typeof SubtotalOptionsSchema>

export const PivotTotalOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TotalsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility configuration for the total cells.')),
      ]),
      Placement: v.intersect([
        TableTotalsPlacementSchema,
        v.pipe(v.any(), v.description('The placement (start, end) for the total cells.')),
      ]),
      ScrollStatus: v.intersect([
        TableTotalsScrollStatusSchema,
        v.pipe(v.any(), v.description('The scroll status (pinned, scrolled) for the total cells.')),
      ]),
      CustomLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The custom label string for the total cells.')),
      ]),
      TotalCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The cell styling options for the total cells.')),
      ]),
      ValueCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The cell styling options for the totals of value cells.')),
      ]),
      MetricHeaderCellStyle: v.intersect([
        TableCellStyleSchema,
        v.pipe(v.any(), v.description('The cell styling options for the total of header cells.')),
      ]),
    }),
  ),
  v.description('The optional configuration of totals cells in a <code>PivotTableVisual</code>.'),
)

export type PivotTotalOptionsSchema = v.InferOutput<typeof PivotTotalOptionsSchema>

export const PivotTableTotalOptionsSchema = v.pipe(
  v.partial(
    v.object({
      RowSubtotalOptions: v.intersect([
        SubtotalOptionsSchema,
        v.pipe(v.any(), v.description('The row subtotal options.')),
      ]),
      ColumnSubtotalOptions: v.intersect([
        SubtotalOptionsSchema,
        v.pipe(v.any(), v.description('The column subtotal options.')),
      ]),
      RowTotalOptions: v.intersect([
        PivotTotalOptionsSchema,
        v.pipe(v.any(), v.description('The row total options.')),
      ]),
      ColumnTotalOptions: v.intersect([
        PivotTotalOptionsSchema,
        v.pipe(v.any(), v.description('The column total options.')),
      ]),
    }),
  ),
  v.description('The total options for a pivot table visual.'),
)

export type PivotTableTotalOptionsSchema = v.InferOutput<typeof PivotTableTotalOptionsSchema>

export const PivotTableFieldOptionSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID of the pivot table field.')),
    ]),
    CustomLabel: v.optional(
      v.intersect([
        CustomLabelSchema,
        v.pipe(v.any(), v.description('The custom label of the pivot table field.')),
      ]),
    ),
    Visibility: v.optional(
      v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the pivot table field.')),
      ]),
    ),
  }),
  v.description('The selected field options for the pivot table field options.'),
)

export type PivotTableFieldOptionSchema = v.InferOutput<typeof PivotTableFieldOptionSchema>

export const PivotTableFieldOptionListSchema = v.pipe(
  v.array(PivotTableFieldOptionSchema),
  v.maxLength(100),
)

export type PivotTableFieldOptionListSchema = v.InferOutput<typeof PivotTableFieldOptionListSchema>

export const PivotTableDataPathOptionSchema = v.pipe(
  v.object({
    DataPathList: v.intersect([
      DataPathValueListSchema,
      v.pipe(v.any(), v.description('The list of data path values for the data path options.')),
    ]),
    Width: v.optional(
      v.intersect([
        PixelLengthSchema,
        v.pipe(v.any(), v.description('The width of the data path option.')),
      ]),
    ),
  }),
  v.description('The data path options for the pivot table field options.'),
)

export type PivotTableDataPathOptionSchema = v.InferOutput<typeof PivotTableDataPathOptionSchema>

export const PivotTableDataPathOptionListSchema = v.pipe(
  v.array(PivotTableDataPathOptionSchema),
  v.maxLength(100),
)

export type PivotTableDataPathOptionListSchema = v.InferOutput<
  typeof PivotTableDataPathOptionListSchema
>

export const PivotTableFieldOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SelectedFieldOptions: v.intersect([
        PivotTableFieldOptionListSchema,
        v.pipe(
          v.any(),
          v.description('The selected field options for the pivot table field options.'),
        ),
      ]),
      DataPathOptions: v.intersect([
        PivotTableDataPathOptionListSchema,
        v.pipe(v.any(), v.description('The data path options for the pivot table field options.')),
      ]),
    }),
  ),
  v.description('The field options for a pivot table visual.'),
)

export type PivotTableFieldOptionsSchema = v.InferOutput<typeof PivotTableFieldOptionsSchema>

export const PivotTablePaginatedReportOptionsSchema = v.pipe(
  v.partial(
    v.object({
      VerticalOverflowVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility of the printing table overflow across pages.'),
        ),
      ]),
      OverflowColumnHeaderVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the repeating header rows on each page.')),
      ]),
    }),
  ),
  v.description('The paginated report options for a pivot table visual.'),
)

export type PivotTablePaginatedReportOptionsSchema = v.InferOutput<
  typeof PivotTablePaginatedReportOptionsSchema
>

export const PivotTableConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        PivotTableFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        PivotTableSortConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration for a <code>PivotTableVisual</code>.'),
        ),
      ]),
      TableOptions: v.intersect([
        PivotTableOptionsSchema,
        v.pipe(v.any(), v.description('The table options for a pivot table visual.')),
      ]),
      TotalOptions: v.intersect([
        PivotTableTotalOptionsSchema,
        v.pipe(v.any(), v.description('The total options for a pivot table visual.')),
      ]),
      FieldOptions: v.intersect([
        PivotTableFieldOptionsSchema,
        v.pipe(v.any(), v.description('The field options for a pivot table visual.')),
      ]),
      PaginatedReportOptions: v.intersect([
        PivotTablePaginatedReportOptionsSchema,
        v.pipe(v.any(), v.description('The paginated report options for a pivot table visual.')),
      ]),
    }),
  ),
  v.description('The configuration for a <code>PivotTableVisual</code>.'),
)

export type PivotTableConfigurationSchema = v.InferOutput<typeof PivotTableConfigurationSchema>

export const PivotTableConditionalFormattingScopeRoleSchema = v.picklist([
  'FIELD',
  'FIELD_TOTAL',
  'GRAND_TOTAL',
])

export type PivotTableConditionalFormattingScopeRoleSchema = v.InferOutput<
  typeof PivotTableConditionalFormattingScopeRoleSchema
>

export const PivotTableConditionalFormattingScopeSchema = v.pipe(
  v.partial(
    v.object({
      Role: v.intersect([
        PivotTableConditionalFormattingScopeRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The role (field, field total, grand total) of the cell for conditional formatting.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The scope of the cell for conditional formatting.'),
)

export type PivotTableConditionalFormattingScopeSchema = v.InferOutput<
  typeof PivotTableConditionalFormattingScopeSchema
>

export const PivotTableCellConditionalFormattingSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID of the cell for conditional formatting.')),
    ]),
    TextFormat: v.optional(
      v.intersect([
        TextConditionalFormatSchema,
        v.pipe(v.any(), v.description('The text format of the cell for conditional formatting.')),
      ]),
    ),
    Scope: v.optional(
      v.intersect([
        PivotTableConditionalFormattingScopeSchema,
        v.pipe(v.any(), v.description('The scope of the cell for conditional formatting.')),
      ]),
    ),
  }),
  v.description('The cell conditional formatting option for a pivot table.'),
)

export type PivotTableCellConditionalFormattingSchema = v.InferOutput<
  typeof PivotTableCellConditionalFormattingSchema
>

export const PivotTableConditionalFormattingOptionSchema = v.pipe(
  v.partial(
    v.object({
      Cell: v.intersect([
        PivotTableCellConditionalFormattingSchema,
        v.pipe(v.any(), v.description('The cell conditional formatting option for a pivot table.')),
      ]),
    }),
  ),
  v.description('Conditional formatting options for a <code>PivotTableVisual</code>.'),
)

export type PivotTableConditionalFormattingOptionSchema = v.InferOutput<
  typeof PivotTableConditionalFormattingOptionSchema
>

export const PivotTableConditionalFormattingOptionListSchema = v.pipe(
  v.array(PivotTableConditionalFormattingOptionSchema),
  v.maxLength(100),
)

export type PivotTableConditionalFormattingOptionListSchema = v.InferOutput<
  typeof PivotTableConditionalFormattingOptionListSchema
>

export const PivotTableConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ConditionalFormattingOptions: v.intersect([
        PivotTableConditionalFormattingOptionListSchema,
        v.pipe(
          v.any(),
          v.description('Conditional formatting options for a <code>PivotTableVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting for a <code>PivotTableVisual</code>.'),
)

export type PivotTableConditionalFormattingSchema = v.InferOutput<
  typeof PivotTableConditionalFormattingSchema
>

export const PivotTableVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        PivotTableConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    ConditionalFormatting: v.optional(
      v.intersect([
        PivotTableConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting for a <code>PivotTableVisual</code>.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type PivotTableVisualSchema = v.InferOutput<typeof PivotTableVisualSchema>

export const SmallMultiplesDimensionFieldListSchema = v.pipe(
  v.array(DimensionFieldSchema),
  v.maxLength(1),
)

export type SmallMultiplesDimensionFieldListSchema = v.InferOutput<
  typeof SmallMultiplesDimensionFieldListSchema
>

export const BarChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The category (y-axis) field well of a bar chart.')),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description('The value field wells of a bar chart. Values are aggregated by category.'),
        ),
      ]),
      Colors: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The color (group/color) field well of a bar chart.')),
      ]),
      SmallMultiples: v.intersect([
        SmallMultiplesDimensionFieldListSchema,
        v.pipe(v.any(), v.description('The small multiples field well of a bar chart.')),
      ]),
    }),
  ),
  v.description('The aggregated field wells of a bar chart.'),
)

export type BarChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof BarChartAggregatedFieldWellsSchema
>

export const BarChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      BarChartAggregatedFieldWells: v.intersect([
        BarChartAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a bar chart.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type BarChartFieldWellsSchema = v.InferOutput<typeof BarChartFieldWellsSchema>

export const FieldSortOptionsListSchema = v.pipe(v.array(FieldSortOptionsSchema), v.maxLength(100))

export type FieldSortOptionsListSchema = v.InferOutput<typeof FieldSortOptionsListSchema>

export const OtherCategoriesSchema = v.picklist(['INCLUDE', 'EXCLUDE'])

export type OtherCategoriesSchema = v.InferOutput<typeof OtherCategoriesSchema>

export const ItemsLimitConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ItemsLimit: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on how many items of a field are showed in the chart. For example, the number of slices that are displayed in a pie chart.',
          ),
        ),
      ]),
      OtherCategories: v.intersect([
        OtherCategoriesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>Show other</code> of an axis in the chart. Choose one of the following options:</p> <ul> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>EXCLUDE</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The limit configuration of the visual display for an axis.'),
)

export type ItemsLimitConfigurationSchema = v.InferOutput<typeof ItemsLimitConfigurationSchema>

export const BarChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of category fields.')),
      ]),
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of categories displayed in a bar chart.'),
        ),
      ]),
      ColorSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of color fields in a bar chart.')),
      ]),
      ColorItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of values displayed in a bar chart.'),
        ),
      ]),
      SmallMultiplesSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the small multiples field.')),
      ]),
      SmallMultiplesLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of small multiples panels that are displayed.'),
        ),
      ]),
    }),
  ),
  v.description('sort-configuration-description'),
)

export type BarChartSortConfigurationSchema = v.InferOutput<typeof BarChartSortConfigurationSchema>

export const BarChartOrientationSchema = v.picklist(['HORIZONTAL', 'VERTICAL'])

export type BarChartOrientationSchema = v.InferOutput<typeof BarChartOrientationSchema>

export const BarsArrangementSchema = v.picklist(['CLUSTERED', 'STACKED', 'STACKED_PERCENT'])

export type BarsArrangementSchema = v.InferOutput<typeof BarsArrangementSchema>

export const DataPathColorSchema = v.pipe(
  v.object({
    Element: v.intersect([
      DataPathValueSchema,
      v.pipe(v.any(), v.description('The element that the color needs to be applied to.')),
    ]),
    Color: v.intersect([
      HexColorSchema,
      v.pipe(v.any(), v.description('The color that needs to be applied to the element.')),
    ]),
    TimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description('The time granularity of the field that the color needs to be applied to.'),
        ),
      ]),
    ),
  }),
  v.description('The color map that determines the color options for a particular element.'),
)

export type DataPathColorSchema = v.InferOutput<typeof DataPathColorSchema>

export const DataPathColorListSchema = v.pipe(v.array(DataPathColorSchema), v.maxLength(5000))

export type DataPathColorListSchema = v.InferOutput<typeof DataPathColorListSchema>

export const VisualPaletteSchema = v.pipe(
  v.partial(
    v.object({
      ChartColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The chart color options for the visual palette.')),
      ]),
      ColorMap: v.intersect([
        DataPathColorListSchema,
        v.pipe(v.any(), v.description('The color map options for the visual palette.')),
      ]),
    }),
  ),
  v.description('The visual display options for the visual palette.'),
)

export type VisualPaletteSchema = v.InferOutput<typeof VisualPaletteSchema>

export const VisiblePanelRowsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type VisiblePanelRowsSchema = v.InferOutput<typeof VisiblePanelRowsSchema>

export const VisiblePanelColumnsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(10),
)

export type VisiblePanelColumnsSchema = v.InferOutput<typeof VisiblePanelColumnsSchema>

export const PanelTitleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not panel titles are displayed.')),
      ]),
      FontConfiguration: FontConfigurationSchema,
      HorizontalTextAlignment: v.intersect([
        HorizontalTextAlignmentSchema,
        v.pipe(
          v.any(),
          v.description('Sets the horizontal text alignment of the title within each panel.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the title styles for each small multiples panel.'),
)

export type PanelTitleOptionsSchema = v.InferOutput<typeof PanelTitleOptionsSchema>

export const PanelBorderStyleSchema = v.picklist(['SOLID', 'DASHED', 'DOTTED'])

export type PanelBorderStyleSchema = v.InferOutput<typeof PanelBorderStyleSchema>

export const HexColorWithTransparencySchema = v.pipe(
  v.string(),
  v.regex(/^#[A-F0-9]{6}(?:[A-F0-9]{2})?$/),
)

export type HexColorWithTransparencySchema = v.InferOutput<typeof HexColorWithTransparencySchema>

export const PanelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Title: v.intersect([
        PanelTitleOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Configures the title display within each small multiples panel.'),
        ),
      ]),
      BorderVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not each panel displays a border.')),
      ]),
      BorderThickness: v.intersect([
        PixelLengthSchema,
        v.pipe(v.any(), v.description('Sets the line thickness of panel borders.')),
      ]),
      BorderStyle: v.intersect([
        PanelBorderStyleSchema,
        v.pipe(v.any(), v.description('Sets the line style of panel borders.')),
      ]),
      BorderColor: v.intersect([
        HexColorWithTransparencySchema,
        v.pipe(v.any(), v.description('Sets the line color of panel borders.')),
      ]),
      GutterVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether or not negative space between sibling panels is rendered.',
          ),
        ),
      ]),
      GutterSpacing: v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'Sets the total amount of negative space to display between sibling panels.',
          ),
        ),
      ]),
      BackgroundVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether or not a background for each small multiples panel is rendered.',
          ),
        ),
      ]),
      BackgroundColor: v.intersect([
        HexColorWithTransparencySchema,
        v.pipe(v.any(), v.description('Sets the background color for each panel.')),
      ]),
    }),
  ),
  v.description(
    'A collection of options that configure how each panel displays in a small multiples chart.',
  ),
)

export type PanelConfigurationSchema = v.InferOutput<typeof PanelConfigurationSchema>

export const SmallMultiplesOptionsSchema = v.pipe(
  v.partial(
    v.object({
      MaxVisibleRows: v.intersect([
        VisiblePanelRowsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets the maximum number of visible rows to display in the grid of small multiples panels.</p> <p>The default value is <code>Auto</code>, which automatically adjusts the rows in the grid to fit the overall layout and size of the given chart.</p>',
          ),
        ),
      ]),
      MaxVisibleColumns: v.intersect([
        VisiblePanelColumnsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Sets the maximum number of visible columns to display in the grid of small multiples panels.</p> <p>The default is <code>Auto</code>, which automatically adjusts the columns in the grid to fit the overall layout and size of the given chart.</p>',
          ),
        ),
      ]),
      PanelConfiguration: v.intersect([
        PanelConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configures the display options for each small multiples panel.'),
        ),
      ]),
    }),
  ),
  v.description(
    "Options that determine the layout and display options of a chart's small multiples.",
  ),
)

export type SmallMultiplesOptionsSchema = v.InferOutput<typeof SmallMultiplesOptionsSchema>

export const AxisTickLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      LabelOptions: v.intersect([
        LabelOptionsSchema,
        v.pipe(v.any(), v.description('Determines whether or not the axis ticks are visible.')),
      ]),
      RotationAngle: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The rotation angle of the axis tick labels.')),
      ]),
    }),
  ),
  v.description('The tick label options of an axis.'),
)

export type AxisTickLabelOptionsSchema = v.InferOutput<typeof AxisTickLabelOptionsSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type IntegerSchema = v.InferOutput<typeof IntegerSchema>

export const AxisLinearScaleSchema = v.pipe(
  v.partial(
    v.object({
      StepCount: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The step count setup of a linear axis.')),
      ]),
      StepSize: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The step size setup of a linear axis.')),
      ]),
    }),
  ),
  v.description(
    '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type AxisLinearScaleSchema = v.InferOutput<typeof AxisLinearScaleSchema>

export const AxisLogarithmicScaleSchema = v.pipe(
  v.partial(
    v.object({
      Base: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The base setup of a logarithmic axis scale.')),
      ]),
    }),
  ),
  v.description('The logarithmic axis scale setup.'),
)

export type AxisLogarithmicScaleSchema = v.InferOutput<typeof AxisLogarithmicScaleSchema>

export const AxisScaleSchema = v.pipe(
  v.partial(
    v.object({
      Linear: v.intersect([
        AxisLinearScaleSchema,
        v.pipe(v.any(), v.description('The linear axis scale setup.')),
      ]),
      Logarithmic: v.intersect([
        AxisLogarithmicScaleSchema,
        v.pipe(v.any(), v.description('The logarithmic axis scale setup.')),
      ]),
    }),
  ),
  v.description(
    '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type AxisScaleSchema = v.InferOutput<typeof AxisScaleSchema>

export const AxisDisplayMinMaxRangeSchema = v.pipe(
  v.partial(
    v.object({
      Minimum: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The minimum setup for an axis display range.')),
      ]),
      Maximum: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The maximum setup for an axis display range.')),
      ]),
    }),
  ),
  v.description('The minimum and maximum setup for an axis display range.'),
)

export type AxisDisplayMinMaxRangeSchema = v.InferOutput<typeof AxisDisplayMinMaxRangeSchema>

export const AxisDisplayDataDrivenRangeSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The options that are saved for future extension.'),
)

export type AxisDisplayDataDrivenRangeSchema = v.InferOutput<
  typeof AxisDisplayDataDrivenRangeSchema
>

export const AxisDisplayRangeSchema = v.pipe(
  v.partial(
    v.object({
      MinMax: v.intersect([
        AxisDisplayMinMaxRangeSchema,
        v.pipe(v.any(), v.description('The minimum and maximum setup of an axis display range.')),
      ]),
      DataDriven: v.intersect([
        AxisDisplayDataDrivenRangeSchema,
        v.pipe(v.any(), v.description('The data-driven setup of an axis display range.')),
      ]),
    }),
  ),
  v.description(
    '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type AxisDisplayRangeSchema = v.InferOutput<typeof AxisDisplayRangeSchema>

export const NumericAxisOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Scale: v.intersect([
        AxisScaleSchema,
        v.pipe(v.any(), v.description('The scale setup of a numeric axis.')),
      ]),
      Range: v.intersect([
        AxisDisplayRangeSchema,
        v.pipe(v.any(), v.description('The range setup of a numeric axis.')),
      ]),
    }),
  ),
  v.description('The options for an axis with a numeric field.'),
)

export type NumericAxisOptionsSchema = v.InferOutput<typeof NumericAxisOptionsSchema>

export const DateAxisOptionsSchema = v.pipe(
  v.partial(
    v.object({
      MissingDateVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not missing dates are displayed.')),
      ]),
    }),
  ),
  v.description('The options that determine how a date axis is displayed.'),
)

export type DateAxisOptionsSchema = v.InferOutput<typeof DateAxisOptionsSchema>

export const AxisDataOptionsSchema = v.pipe(
  v.partial(
    v.object({
      NumericAxisOptions: v.intersect([
        NumericAxisOptionsSchema,
        v.pipe(v.any(), v.description('The options for an axis with a numeric field.')),
      ]),
      DateAxisOptions: v.intersect([
        DateAxisOptionsSchema,
        v.pipe(v.any(), v.description('The options for an axis with a date field.')),
      ]),
    }),
  ),
  v.description(
    '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type AxisDataOptionsSchema = v.InferOutput<typeof AxisDataOptionsSchema>

export const PercentNumberSchema = v.pipe(v.number(), v.minValue(0), v.maxValue(100))

export type PercentNumberSchema = v.InferOutput<typeof PercentNumberSchema>

export const PercentVisibleRangeSchema = v.pipe(
  v.partial(
    v.object({
      From: v.intersect([
        PercentNumberSchema,
        v.pipe(v.any(), v.description('The lower bound of the range.')),
      ]),
      To: v.intersect([
        PercentNumberSchema,
        v.pipe(v.any(), v.description('The top bound of the range.')),
      ]),
    }),
  ),
  v.description('The percent range in the visible range.'),
)

export type PercentVisibleRangeSchema = v.InferOutput<typeof PercentVisibleRangeSchema>

export const VisibleRangeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      PercentRange: v.intersect([
        PercentVisibleRangeSchema,
        v.pipe(v.any(), v.description('The percent range in the visible range.')),
      ]),
    }),
  ),
  v.description('The range options for the data zoom scroll bar.'),
)

export type VisibleRangeOptionsSchema = v.InferOutput<typeof VisibleRangeOptionsSchema>

export const ScrollBarOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the data zoom scroll bar.')),
      ]),
      VisibleRange: v.intersect([
        VisibleRangeOptionsSchema,
        v.pipe(v.any(), v.description('The visibility range for the data zoom scroll bar.')),
      ]),
    }),
  ),
  v.description('The visual display options for a data zoom scroll bar.'),
)

export type ScrollBarOptionsSchema = v.InferOutput<typeof ScrollBarOptionsSchema>

export const AxisDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TickLabelOptions: v.intersect([
        AxisTickLabelOptionsSchema,
        v.pipe(v.any(), v.description('The tick label options of an axis.')),
      ]),
      AxisLineVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not the axis line is visible.')),
      ]),
      GridLineVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not the grid line is visible.')),
      ]),
      DataOptions: v.intersect([
        AxisDataOptionsSchema,
        v.pipe(v.any(), v.description('The data options for an axis.')),
      ]),
      ScrollbarOptions: v.intersect([
        ScrollBarOptionsSchema,
        v.pipe(v.any(), v.description('The scroll bar options for an axis.')),
      ]),
      AxisOffset: v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            "The offset value that determines the starting placement of the axis within a visual's bounds.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The display options for the axis label.'),
)

export type AxisDisplayOptionsSchema = v.InferOutput<typeof AxisDisplayOptionsSchema>

export const AxisLabelReferenceOptionsSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field that the axis label is targeted to.')),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the axis label is targeted to.')),
    ]),
  }),
  v.description('The reference that specifies where the axis label is applied to.'),
)

export type AxisLabelReferenceOptionsSchema = v.InferOutput<typeof AxisLabelReferenceOptionsSchema>

export const AxisLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      FontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(v.any(), v.description('The font configuration of the axis label.')),
      ]),
      CustomLabel: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The text for the axis label.')),
      ]),
      ApplyTo: v.intersect([
        AxisLabelReferenceOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that indicate which field the label belongs to.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The label options for a chart axis. You must specify the field that the label is targeted to.',
  ),
)

export type AxisLabelOptionsSchema = v.InferOutput<typeof AxisLabelOptionsSchema>

export const AxisLabelOptionsListSchema = v.pipe(v.array(AxisLabelOptionsSchema), v.maxLength(100))

export type AxisLabelOptionsListSchema = v.InferOutput<typeof AxisLabelOptionsListSchema>

export const ChartAxisLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The visibility of an axis label on a chart. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code>: Shows the axis.</p> </li> <li> <p> <code>HIDDEN</code>: Hides the axis.</p> </li> </ul>',
          ),
        ),
      ]),
      SortIconVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description("The visibility configuration of the sort icon on a chart's axis label."),
        ),
      ]),
      AxisLabelOptions: v.intersect([
        AxisLabelOptionsListSchema,
        v.pipe(v.any(), v.description('The label options for a chart axis.')),
      ]),
    }),
  ),
  v.description('The label options for an axis on a chart.'),
)

export type ChartAxisLabelOptionsSchema = v.InferOutput<typeof ChartAxisLabelOptionsSchema>

export const LegendPositionSchema = v.picklist(['AUTO', 'RIGHT', 'BOTTOM', 'TOP'])

export type LegendPositionSchema = v.InferOutput<typeof LegendPositionSchema>

export const LegendOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not the legend is visible.')),
      ]),
      Title: v.intersect([
        LabelOptionsSchema,
        v.pipe(v.any(), v.description('The custom title for the legend.')),
      ]),
      Position: v.intersect([
        LegendPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The positions for the legend. Choose one of the following options:</p> <ul> <li> <p> <code>AUTO</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> <li> <p> <code>BOTTOM</code> </p> </li> <li> <p> <code>LEFT</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Width: v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The width of the legend. If this value is omitted, a default width is used when rendering.',
          ),
        ),
      ]),
      Height: v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The height of the legend. If this value is omitted, a default height is used when rendering.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The options for the legend setup of a visual.'),
)

export type LegendOptionsSchema = v.InferOutput<typeof LegendOptionsSchema>

export const FieldLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      FieldId: v.intersect([
        FieldIdSchema,
        v.pipe(v.any(), v.description('Indicates the field that is targeted by the field label.')),
      ]),
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the field label.')),
      ]),
    }),
  ),
  v.description('The field label type.'),
)

export type FieldLabelTypeSchema = v.InferOutput<typeof FieldLabelTypeSchema>

export const DataPathLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      FieldId: v.intersect([
        FieldIdSchema,
        v.pipe(
          v.any(),
          v.description('The field ID of the field that the data label needs to be applied to.'),
        ),
      ]),
      FieldValue: v.intersect([
        FieldValueSchema,
        v.pipe(v.any(), v.description('The actual value of the field that is labeled.')),
      ]),
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the data label.')),
      ]),
    }),
  ),
  v.description('The option that specifies individual data values for labels.'),
)

export type DataPathLabelTypeSchema = v.InferOutput<typeof DataPathLabelTypeSchema>

export const RangeEndsLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the range ends label.')),
      ]),
    }),
  ),
  v.description('The range ends label type of a data path label.'),
)

export type RangeEndsLabelTypeSchema = v.InferOutput<typeof RangeEndsLabelTypeSchema>

export const MinimumLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the minimum label.')),
      ]),
    }),
  ),
  v.description('The minimum label of a data path label.'),
)

export type MinimumLabelTypeSchema = v.InferOutput<typeof MinimumLabelTypeSchema>

export const MaximumLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the maximum label.')),
      ]),
    }),
  ),
  v.description('The maximum label of a data path label.'),
)

export type MaximumLabelTypeSchema = v.InferOutput<typeof MaximumLabelTypeSchema>

export const DataLabelTypeSchema = v.pipe(
  v.partial(
    v.object({
      FieldLabelType: v.intersect([
        FieldLabelTypeSchema,
        v.pipe(v.any(), v.description('Determines the label configuration for the entire field.')),
      ]),
      DataPathLabelType: v.intersect([
        DataPathLabelTypeSchema,
        v.pipe(
          v.any(),
          v.description('The option that specifies individual data values for labels.'),
        ),
      ]),
      RangeEndsLabelType: v.intersect([
        RangeEndsLabelTypeSchema,
        v.pipe(
          v.any(),
          v.description('Determines the label configuration for range end value in a visual.'),
        ),
      ]),
      MinimumLabelType: v.intersect([
        MinimumLabelTypeSchema,
        v.pipe(
          v.any(),
          v.description('Determines the label configuration for the minimum value in a visual.'),
        ),
      ]),
      MaximumLabelType: v.intersect([
        MaximumLabelTypeSchema,
        v.pipe(
          v.any(),
          v.description('Determines the label configuration for the maximum value in a visual.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type DataLabelTypeSchema = v.InferOutput<typeof DataLabelTypeSchema>

export const DataLabelTypesSchema = v.pipe(v.array(DataLabelTypeSchema), v.maxLength(100))

export type DataLabelTypesSchema = v.InferOutput<typeof DataLabelTypesSchema>

export const DataLabelPositionSchema = v.picklist([
  'INSIDE',
  'OUTSIDE',
  'LEFT',
  'TOP',
  'BOTTOM',
  'RIGHT',
])

export type DataLabelPositionSchema = v.InferOutput<typeof DataLabelPositionSchema>

export const DataLabelContentSchema = v.picklist(['VALUE', 'PERCENT', 'VALUE_AND_PERCENT'])

export type DataLabelContentSchema = v.InferOutput<typeof DataLabelContentSchema>

export const DataLabelOverlapSchema = v.picklist(['DISABLE_OVERLAP', 'ENABLE_OVERLAP'])

export type DataLabelOverlapSchema = v.InferOutput<typeof DataLabelOverlapSchema>

export const DataLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the data labels.')),
      ]),
      CategoryLabelVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the category field labels.')),
      ]),
      MeasureLabelVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the measure field labels.')),
      ]),
      DataLabelTypes: v.intersect([
        DataLabelTypesSchema,
        v.pipe(v.any(), v.description('The option that determines the data label type.')),
      ]),
      Position: v.intersect([
        DataLabelPositionSchema,
        v.pipe(v.any(), v.description('Determines the position of the data labels.')),
      ]),
      LabelContent: v.intersect([
        DataLabelContentSchema,
        v.pipe(v.any(), v.description('Determines the content of the data labels.')),
      ]),
      LabelFontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(v.any(), v.description('Determines the font configuration of the data labels.')),
      ]),
      LabelColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('Determines the color of the data labels.')),
      ]),
      Overlap: v.intersect([
        DataLabelOverlapSchema,
        v.pipe(
          v.any(),
          v.description('Determines whether overlap is enabled or disabled for the data labels.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of the data labels.'),
)

export type DataLabelOptionsSchema = v.InferOutput<typeof DataLabelOptionsSchema>

export const SelectedTooltipTypeSchema = v.picklist(['BASIC', 'DETAILED'])

export type SelectedTooltipTypeSchema = v.InferOutput<typeof SelectedTooltipTypeSchema>

export const TooltipTitleTypeSchema = v.picklist(['NONE', 'PRIMARY_VALUE'])

export type TooltipTitleTypeSchema = v.InferOutput<typeof TooltipTitleTypeSchema>

export const FieldTooltipItemSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The unique ID of the field that is targeted by the tooltip.')),
    ]),
    Label: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The label of the tooltip item.'))]),
    ),
    Visibility: v.optional(
      v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the tooltip item.')),
      ]),
    ),
  }),
  v.description('The tooltip item for the fields.'),
)

export type FieldTooltipItemSchema = v.InferOutput<typeof FieldTooltipItemSchema>

export const ColumnTooltipItemSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The target column of the tooltip item.')),
    ]),
    Label: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The label of the tooltip item.'))]),
    ),
    Visibility: v.optional(
      v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the tooltip item.')),
      ]),
    ),
    Aggregation: v.optional(
      v.intersect([
        AggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the column tooltip item.')),
      ]),
    ),
  }),
  v.description('The tooltip item for the columns that are not part of a field well.'),
)

export type ColumnTooltipItemSchema = v.InferOutput<typeof ColumnTooltipItemSchema>

export const TooltipItemSchema = v.pipe(
  v.partial(
    v.object({
      FieldTooltipItem: v.intersect([
        FieldTooltipItemSchema,
        v.pipe(v.any(), v.description('The tooltip item for the fields.')),
      ]),
      ColumnTooltipItem: v.intersect([
        ColumnTooltipItemSchema,
        v.pipe(
          v.any(),
          v.description('The tooltip item for the columns that are not part of a field well.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type TooltipItemSchema = v.InferOutput<typeof TooltipItemSchema>

export const TooltipItemListSchema = v.pipe(v.array(TooltipItemSchema), v.maxLength(100))

export type TooltipItemListSchema = v.InferOutput<typeof TooltipItemListSchema>

export const FieldBasedTooltipSchema = v.pipe(
  v.partial(
    v.object({
      AggregationVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of <code>Show aggregations</code>.')),
      ]),
      TooltipTitleType: v.intersect([
        TooltipTitleTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The type for the &gt;tooltip title. Choose one of the following options:</p> <ul> <li> <p> <code>NONE</code>: Doesn't use the primary value as the title.</p> </li> <li> <p> <code>PRIMARY_VALUE</code>: Uses primary value as the title.</p> </li> </ul>",
          ),
        ),
      ]),
      TooltipFields: v.intersect([
        TooltipItemListSchema,
        v.pipe(v.any(), v.description('The fields configuration in the tooltip.')),
      ]),
    }),
  ),
  v.description('The setup for the detailed tooltip.'),
)

export type FieldBasedTooltipSchema = v.InferOutput<typeof FieldBasedTooltipSchema>

export const TooltipOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TooltipVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines whether or not the tooltip is visible.')),
      ]),
      SelectedTooltipType: v.intersect([
        SelectedTooltipTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The selected type for the tooltip. Choose one of the following options:</p> <ul> <li> <p> <code>BASIC</code>: A basic tooltip.</p> </li> <li> <p> <code>DETAILED</code>: A detailed tooltip.</p> </li> </ul>',
          ),
        ),
      ]),
      FieldBasedTooltip: v.intersect([
        FieldBasedTooltipSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setup for the detailed tooltip. The tooltip setup is always saved. The display type is decided based on the tooltip type.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The display options for the visual tooltip.'),
)

export type TooltipOptionsSchema = v.InferOutput<typeof TooltipOptionsSchema>

export const ReferenceLineStaticDataConfigurationSchema = v.pipe(
  v.object({
    Value: v.intersect([
      SensitiveDoubleSchema,
      v.pipe(v.any(), v.description('The double input of the static data.')),
    ]),
  }),
  v.description('The static data configuration of the reference line data configuration.'),
)

export type ReferenceLineStaticDataConfigurationSchema = v.InferOutput<
  typeof ReferenceLineStaticDataConfigurationSchema
>

export const ReferenceLineDynamicDataConfigurationSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the dynamic data targets.')),
    ]),
    MeasureAggregationFunction: v.intersect([
      AggregationFunctionSchema,
      v.pipe(v.any(), v.description('The aggregation function that is used in the dynamic data.')),
    ]),
    Calculation: v.intersect([
      NumericalAggregationFunctionSchema,
      v.pipe(v.any(), v.description('The calculation that is used in the dynamic data.')),
    ]),
  }),
  v.description('The dynamic configuration of the reference line data configuration.'),
)

export type ReferenceLineDynamicDataConfigurationSchema = v.InferOutput<
  typeof ReferenceLineDynamicDataConfigurationSchema
>

export const AxisBindingSchema = v.picklist(['PRIMARY_YAXIS', 'SECONDARY_YAXIS'])

export type AxisBindingSchema = v.InferOutput<typeof AxisBindingSchema>

export const ReferenceLineDataConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      StaticConfiguration: v.intersect([
        ReferenceLineStaticDataConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The static data configuration of the reference line data configuration.'),
        ),
      ]),
      DynamicConfiguration: v.intersect([
        ReferenceLineDynamicDataConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The dynamic configuration of the reference line data configuration.'),
        ),
      ]),
      AxisBinding: v.intersect([
        AxisBindingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The axis binding type of the reference line. Choose one of the following options:</p> <ul> <li> <p>PrimaryY</p> </li> <li> <p>SecondaryY</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The data configuration of the reference line.'),
)

export type ReferenceLineDataConfigurationSchema = v.InferOutput<
  typeof ReferenceLineDataConfigurationSchema
>

export const ReferenceLinePatternTypeSchema = v.picklist(['SOLID', 'DASHED', 'DOTTED'])

export type ReferenceLinePatternTypeSchema = v.InferOutput<typeof ReferenceLinePatternTypeSchema>

export const ReferenceLineStyleConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Pattern: v.intersect([
        ReferenceLinePatternTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The pattern type of the line style. Choose one of the following options:</p> <ul> <li> <p> <code>SOLID</code> </p> </li> <li> <p> <code>DASHED</code> </p> </li> <li> <p> <code>DOTTED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      Color: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The hex color of the reference line.')),
      ]),
    }),
  ),
  v.description('The style configuration of the reference line.'),
)

export type ReferenceLineStyleConfigurationSchema = v.InferOutput<
  typeof ReferenceLineStyleConfigurationSchema
>

export const ReferenceLineValueLabelRelativePositionSchema = v.picklist([
  'BEFORE_CUSTOM_LABEL',
  'AFTER_CUSTOM_LABEL',
])

export type ReferenceLineValueLabelRelativePositionSchema = v.InferOutput<
  typeof ReferenceLineValueLabelRelativePositionSchema
>

export const ReferenceLineValueLabelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RelativePosition: v.intersect([
        ReferenceLineValueLabelRelativePositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The relative position of the value label. Choose one of the following options:</p> <ul> <li> <p> <code>BEFORE_CUSTOM_LABEL</code> </p> </li> <li> <p> <code>AFTER_CUSTOM_LABEL</code> </p> </li> </ul>',
          ),
        ),
      ]),
      FormatConfiguration: v.intersect([
        NumericFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of the value label.')),
      ]),
    }),
  ),
  v.description('The value label configuration of the label in a reference line.'),
)

export type ReferenceLineValueLabelConfigurationSchema = v.InferOutput<
  typeof ReferenceLineValueLabelConfigurationSchema
>

export const ReferenceLineCustomLabelConfigurationSchema = v.pipe(
  v.object({
    CustomLabel: v.intersect([
      NonEmptyStringSchema,
      v.pipe(v.any(), v.description('The string text of the custom label.')),
    ]),
  }),
  v.description('The configuration for a custom label on a <code>ReferenceLine</code>.'),
)

export type ReferenceLineCustomLabelConfigurationSchema = v.InferOutput<
  typeof ReferenceLineCustomLabelConfigurationSchema
>

export const ReferenceLineLabelHorizontalPositionSchema = v.picklist(['LEFT', 'CENTER', 'RIGHT'])

export type ReferenceLineLabelHorizontalPositionSchema = v.InferOutput<
  typeof ReferenceLineLabelHorizontalPositionSchema
>

export const ReferenceLineLabelVerticalPositionSchema = v.picklist(['ABOVE', 'BELOW'])

export type ReferenceLineLabelVerticalPositionSchema = v.InferOutput<
  typeof ReferenceLineLabelVerticalPositionSchema
>

export const ReferenceLineLabelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ValueLabelConfiguration: v.intersect([
        ReferenceLineValueLabelConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The value label configuration of the label in a reference line.'),
        ),
      ]),
      CustomLabelConfiguration: v.intersect([
        ReferenceLineCustomLabelConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The custom label configuration of the label in a reference line.'),
        ),
      ]),
      FontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(v.any(), v.description('The font configuration of the label in a reference line.')),
      ]),
      FontColor: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('The font color configuration of the label in a reference line.'),
        ),
      ]),
      HorizontalPosition: v.intersect([
        ReferenceLineLabelHorizontalPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The horizontal position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>LEFT</code> </p> </li> <li> <p> <code>CENTER</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> </ul>',
          ),
        ),
      ]),
      VerticalPosition: v.intersect([
        ReferenceLineLabelVerticalPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The vertical position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ABOVE</code> </p> </li> <li> <p> <code>BELOW</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The label configuration of a reference line.'),
)

export type ReferenceLineLabelConfigurationSchema = v.InferOutput<
  typeof ReferenceLineLabelConfigurationSchema
>

export const ReferenceLineSchema = v.pipe(
  v.object({
    Status: v.optional(
      v.intersect([
        WidgetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DataConfiguration: v.intersect([
      ReferenceLineDataConfigurationSchema,
      v.pipe(v.any(), v.description('The data configuration of the reference line.')),
    ]),
    StyleConfiguration: v.optional(
      v.intersect([
        ReferenceLineStyleConfigurationSchema,
        v.pipe(v.any(), v.description('The style configuration of the reference line.')),
      ]),
    ),
    LabelConfiguration: v.optional(
      v.intersect([
        ReferenceLineLabelConfigurationSchema,
        v.pipe(v.any(), v.description('The label configuration of the reference line.')),
      ]),
    ),
  }),
  v.description('The reference line visual display options.'),
)

export type ReferenceLineSchema = v.InferOutput<typeof ReferenceLineSchema>

export const ReferenceLineListSchema = v.pipe(v.array(ReferenceLineSchema), v.maxLength(20))

export type ReferenceLineListSchema = v.InferOutput<typeof ReferenceLineListSchema>

export const ContributorDimensionListSchema = v.pipe(
  v.array(ColumnIdentifierSchema),
  v.minLength(1),
  v.maxLength(4),
)

export type ContributorDimensionListSchema = v.InferOutput<typeof ContributorDimensionListSchema>

export const ContributionAnalysisDefaultSchema = v.pipe(
  v.object({
    MeasureFieldId: v.intersect([
      FieldIdSchema,
      v.pipe(
        v.any(),
        v.description('The measure field that is used in the contribution analysis.'),
      ),
    ]),
    ContributorDimensions: v.intersect([
      ContributorDimensionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The dimensions columns that are used in the contribution analysis, usually a list of <code>ColumnIdentifiers</code>.',
        ),
      ),
    ]),
  }),
  v.description('The contribution analysis visual display for a line, pie, or bar chart.'),
)

export type ContributionAnalysisDefaultSchema = v.InferOutput<
  typeof ContributionAnalysisDefaultSchema
>

export const ContributionAnalysisDefaultListSchema = v.pipe(
  v.array(ContributionAnalysisDefaultSchema),
  v.minLength(1),
  v.maxLength(200),
)

export type ContributionAnalysisDefaultListSchema = v.InferOutput<
  typeof ContributionAnalysisDefaultListSchema
>

export const BarChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        BarChartFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        BarChartSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a <code>BarChartVisual</code>.')),
      ]),
      Orientation: v.intersect([
        BarChartOrientationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The orientation of the bars in a bar chart visual. There are two valid values in this structure:</p> <ul> <li> <p> <code>HORIZONTAL</code>: Used for charts that have horizontal bars. Visuals that use this value are horizontal bar charts, horizontal stacked bar charts, and horizontal stacked 100% bar charts.</p> </li> <li> <p> <code>VERTICAL</code>: Used for charts that have vertical bars. Visuals that use this value are vertical bar charts, vertical stacked bar charts, and vertical stacked 100% bar charts.</p> </li> </ul>',
          ),
        ),
      ]),
      BarsArrangement: v.intersect([
        BarsArrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the arrangement of the bars. The orientation and arrangement of bars determine the type of bar that is used in the visual.',
          ),
        ),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
      SmallMultiplesOptions: v.intersect([
        SmallMultiplesOptionsSchema,
        v.pipe(v.any(), v.description('The small multiples setup for the visual.')),
      ]),
      CategoryAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label display options (grid line, range, scale, axis step) for bar chart category.',
          ),
        ),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility and sort icon visibility) for a bar chart.',
          ),
        ),
      ]),
      ValueAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label display options (grid line, range, scale, axis step) for a bar chart value.',
          ),
        ),
      ]),
      ValueLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility and sort icon visibility) for a bar chart value.',
          ),
        ),
      ]),
      ColorLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility and sort icon visibility) for a color that is used in a bar chart.',
          ),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine if visual data labels are displayed.'),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
      ReferenceLines: v.intersect([
        ReferenceLineListSchema,
        v.pipe(v.any(), v.description('The reference line setup of the visual.')),
      ]),
      ContributionAnalysisDefaults: v.intersect([
        ContributionAnalysisDefaultListSchema,
        v.pipe(
          v.any(),
          v.description('The contribution analysis (anomaly configuration) setup of the visual.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a <code>BarChartVisual</code>.'),
)

export type BarChartConfigurationSchema = v.InferOutput<typeof BarChartConfigurationSchema>

export const ExplicitHierarchyColumnListSchema = v.pipe(
  v.array(ColumnIdentifierSchema),
  v.minLength(2),
  v.maxLength(10),
)

export type ExplicitHierarchyColumnListSchema = v.InferOutput<
  typeof ExplicitHierarchyColumnListSchema
>

export const NumericEqualityDrillDownFilterSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    Value: v.intersect([
      DoubleSchema,
      v.pipe(v.any(), v.description('The value of the double input numeric drill down filter.')),
    ]),
  }),
  v.description('The category drill down filter.'),
)

export type NumericEqualityDrillDownFilterSchema = v.InferOutput<
  typeof NumericEqualityDrillDownFilterSchema
>

export const CategoryValueSchema = v.pipe(v.string(), v.maxCodePoints(512))

export type CategoryValueSchema = v.InferOutput<typeof CategoryValueSchema>

export const CategoryValueListSchema = v.pipe(v.array(CategoryValueSchema), v.maxLength(100000))

export type CategoryValueListSchema = v.InferOutput<typeof CategoryValueListSchema>

export const CategoryDrillDownFilterSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    CategoryValues: v.intersect([
      CategoryValueListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of the string inputs that are the values of the category drill down filter.',
        ),
      ),
    ]),
  }),
  v.description('The numeric equality type drill down filter.'),
)

export type CategoryDrillDownFilterSchema = v.InferOutput<typeof CategoryDrillDownFilterSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const TimeRangeDrillDownFilterSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    RangeMinimum: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The minimum value for the filter value range.')),
    ]),
    RangeMaximum: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The maximum value for the filter value range.')),
    ]),
    TimeGranularity: v.intersect([
      TimeGranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        ),
      ),
    ]),
  }),
  v.description('The time range drill down filter.'),
)

export type TimeRangeDrillDownFilterSchema = v.InferOutput<typeof TimeRangeDrillDownFilterSchema>

export const DrillDownFilterSchema = v.pipe(
  v.partial(
    v.object({
      NumericEqualityFilter: v.intersect([
        NumericEqualityDrillDownFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The numeric equality type drill down filter. This filter is used for number type columns.',
          ),
        ),
      ]),
      CategoryFilter: v.intersect([
        CategoryDrillDownFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category type drill down filter. This filter is used for string type columns.',
          ),
        ),
      ]),
      TimeRangeFilter: v.intersect([
        TimeRangeDrillDownFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time range drill down filter. This filter is used for date time columns.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type DrillDownFilterSchema = v.InferOutput<typeof DrillDownFilterSchema>

export const DrillDownFilterListSchema = v.pipe(v.array(DrillDownFilterSchema), v.maxLength(10))

export type DrillDownFilterListSchema = v.InferOutput<typeof DrillDownFilterListSchema>

export const ExplicitHierarchySchema = v.pipe(
  v.object({
    HierarchyId: v.intersect([
      HierarchyIdSchema,
      v.pipe(v.any(), v.description('The hierarchy ID of the explicit hierarchy.')),
    ]),
    Columns: v.intersect([
      ExplicitHierarchyColumnListSchema,
      v.pipe(v.any(), v.description('The list of columns that define the explicit hierarchy.')),
    ]),
    DrillDownFilters: v.optional(
      v.intersect([
        DrillDownFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the drill down filters for the explicit hierarchy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
  ),
)

export type ExplicitHierarchySchema = v.InferOutput<typeof ExplicitHierarchySchema>

export const DateTimeHierarchySchema = v.pipe(
  v.object({
    HierarchyId: v.intersect([
      HierarchyIdSchema,
      v.pipe(v.any(), v.description('The hierarchy ID of the <code>DateTime</code> hierarchy.')),
    ]),
    DrillDownFilters: v.optional(
      v.intersect([
        DrillDownFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the drill down filters for the <code>DateTime</code> hierarchy.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The option that determines the hierarchy of any <code>DateTime</code> fields.'),
)

export type DateTimeHierarchySchema = v.InferOutput<typeof DateTimeHierarchySchema>

export const PredefinedHierarchyColumnListSchema = v.pipe(
  v.array(ColumnIdentifierSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type PredefinedHierarchyColumnListSchema = v.InferOutput<
  typeof PredefinedHierarchyColumnListSchema
>

export const PredefinedHierarchySchema = v.pipe(
  v.object({
    HierarchyId: v.intersect([
      HierarchyIdSchema,
      v.pipe(v.any(), v.description('The hierarchy ID of the predefined hierarchy.')),
    ]),
    Columns: v.intersect([
      PredefinedHierarchyColumnListSchema,
      v.pipe(v.any(), v.description('The list of columns that define the predefined hierarchy.')),
    ]),
    DrillDownFilters: v.optional(
      v.intersect([
        DrillDownFilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the drill down filters for the predefined hierarchy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
  ),
)

export type PredefinedHierarchySchema = v.InferOutput<typeof PredefinedHierarchySchema>

export const ColumnHierarchySchema = v.pipe(
  v.partial(
    v.object({
      ExplicitHierarchy: v.intersect([
        ExplicitHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
          ),
        ),
      ]),
      DateTimeHierarchy: v.intersect([
        DateTimeHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the hierarchy of any <code>DateTime</code> fields.',
          ),
        ),
      ]),
      PredefinedHierarchy: v.intersect([
        PredefinedHierarchySchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The option that determines the hierarchy of the fields for a visual element.'),
)

export type ColumnHierarchySchema = v.InferOutput<typeof ColumnHierarchySchema>

export const ColumnHierarchyListSchema = v.pipe(v.array(ColumnHierarchySchema), v.maxLength(2))

export type ColumnHierarchyListSchema = v.InferOutput<typeof ColumnHierarchyListSchema>

export const BarChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        BarChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type BarChartVisualSchema = v.InferOutput<typeof BarChartVisualSchema>

export const KPIFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The value field wells of a KPI visual.')),
      ]),
      TargetValues: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The target value field wells of a KPI visual.')),
      ]),
      TrendGroups: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The trend group field wells of a KPI visual.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a KPI visual.'),
)

export type KPIFieldWellsSchema = v.InferOutput<typeof KPIFieldWellsSchema>

export const KPISortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TrendGroupSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the trend group fields.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a KPI visual.'),
)

export type KPISortConfigurationSchema = v.InferOutput<typeof KPISortConfigurationSchema>

export const ProgressBarOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the progress bar.')),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of the progress bar of a KPI visual.'),
)

export type ProgressBarOptionsSchema = v.InferOutput<typeof ProgressBarOptionsSchema>

export const TrendArrowOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of the trend arrows.')),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of trend arrows in a KPI visual.'),
)

export type TrendArrowOptionsSchema = v.InferOutput<typeof TrendArrowOptionsSchema>

export const SecondaryValueOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the secondary value.')),
      ]),
    }),
  ),
  v.description(
    'The options that determine the presentation of the secondary value of a KPI visual.',
  ),
)

export type SecondaryValueOptionsSchema = v.InferOutput<typeof SecondaryValueOptionsSchema>

export const ComparisonMethodSchema = v.picklist(['DIFFERENCE', 'PERCENT_DIFFERENCE', 'PERCENT'])

export type ComparisonMethodSchema = v.InferOutput<typeof ComparisonMethodSchema>

export const ComparisonFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      NumberDisplayFormatConfiguration: v.intersect([
        NumberDisplayFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The number display format.')),
      ]),
      PercentageDisplayFormatConfiguration: v.intersect([
        PercentageDisplayFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The percentage display format.')),
      ]),
    }),
  ),
  v.description(
    '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ComparisonFormatConfigurationSchema = v.InferOutput<
  typeof ComparisonFormatConfigurationSchema
>

export const ComparisonConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ComparisonMethod: v.intersect([
        ComparisonMethodSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The method of the comparison. Choose from the following options:</p> <ul> <li> <p> <code>DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT_DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ComparisonFormat: v.intersect([
        ComparisonFormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format of the comparison.')),
      ]),
    }),
  ),
  v.description('The comparison display configuration of a KPI or gauge chart.'),
)

export type ComparisonConfigurationSchema = v.InferOutput<typeof ComparisonConfigurationSchema>

export const PrimaryValueDisplayTypeSchema = v.picklist(['HIDDEN', 'COMPARISON', 'ACTUAL'])

export type PrimaryValueDisplayTypeSchema = v.InferOutput<typeof PrimaryValueDisplayTypeSchema>

export const KPIOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ProgressBar: v.intersect([
        ProgressBarOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of the progress bar of a KPI visual.',
          ),
        ),
      ]),
      TrendArrows: v.intersect([
        TrendArrowOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of trend arrows in a KPI visual.',
          ),
        ),
      ]),
      SecondaryValue: v.intersect([
        SecondaryValueOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of the secondary value of a KPI visual.',
          ),
        ),
      ]),
      Comparison: v.intersect([
        ComparisonConfigurationSchema,
        v.pipe(v.any(), v.description('The comparison configuration of a KPI visual.')),
      ]),
      PrimaryValueDisplayType: v.intersect([
        PrimaryValueDisplayTypeSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the primary value display type.'),
        ),
      ]),
      PrimaryValueFontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the primary value font configuration.'),
        ),
      ]),
      SecondaryValueFontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the secondary value font configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of a KPI visual.'),
)

export type KPIOptionsSchema = v.InferOutput<typeof KPIOptionsSchema>

export const KPIConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        KPIFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a KPI visual.')),
      ]),
      SortConfiguration: v.intersect([
        KPISortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a KPI visual.')),
      ]),
      KPIOptions: v.intersect([
        KPIOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of a KPI visual.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a KPI visual.'),
)

export type KPIConfigurationSchema = v.InferOutput<typeof KPIConfigurationSchema>

export const KPIPrimaryValueConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      TextColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(
          v.any(),
          v.description("The conditional formatting of the primary value's text color."),
        ),
      ]),
      Icon: v.intersect([
        ConditionalFormattingIconSchema,
        v.pipe(v.any(), v.description("The conditional formatting of the primary value's icon.")),
      ]),
    }),
  ),
  v.description('The conditional formatting for the primary value of a KPI visual.'),
)

export type KPIPrimaryValueConditionalFormattingSchema = v.InferOutput<
  typeof KPIPrimaryValueConditionalFormattingSchema
>

export const KPIProgressBarConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ForegroundColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(
          v.any(),
          v.description("The conditional formatting of the progress bar's foreground color."),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting for the progress bar of a KPI visual.'),
)

export type KPIProgressBarConditionalFormattingSchema = v.InferOutput<
  typeof KPIProgressBarConditionalFormattingSchema
>

export const KPIConditionalFormattingOptionSchema = v.pipe(
  v.partial(
    v.object({
      PrimaryValue: v.intersect([
        KPIPrimaryValueConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting for the primary value of a KPI visual.'),
        ),
      ]),
      ProgressBar: v.intersect([
        KPIProgressBarConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting for the progress bar of a KPI visual.'),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting options of a KPI visual.'),
)

export type KPIConditionalFormattingOptionSchema = v.InferOutput<
  typeof KPIConditionalFormattingOptionSchema
>

export const KPIConditionalFormattingOptionListSchema = v.pipe(
  v.array(KPIConditionalFormattingOptionSchema),
  v.maxLength(100),
)

export type KPIConditionalFormattingOptionListSchema = v.InferOutput<
  typeof KPIConditionalFormattingOptionListSchema
>

export const KPIConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ConditionalFormattingOptions: v.intersect([
        KPIConditionalFormattingOptionListSchema,
        v.pipe(v.any(), v.description('The conditional formatting options of a KPI visual.')),
      ]),
    }),
  ),
  v.description('The conditional formatting of a KPI visual.'),
)

export type KPIConditionalFormattingSchema = v.InferOutput<typeof KPIConditionalFormattingSchema>

export const KPIVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        KPIConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a KPI visual.')),
      ]),
    ),
    ConditionalFormatting: v.optional(
      v.intersect([
        KPIConditionalFormattingSchema,
        v.pipe(v.any(), v.description('The conditional formatting of a KPI visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type KPIVisualSchema = v.InferOutput<typeof KPIVisualSchema>

export const PieChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The category (group/color) field wells of a pie chart.')),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value field wells of a pie chart. Values are aggregated based on categories.',
          ),
        ),
      ]),
      SmallMultiples: v.intersect([
        SmallMultiplesDimensionFieldListSchema,
        v.pipe(v.any(), v.description('The small multiples field well of a pie chart.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a pie chart.'),
)

export type PieChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof PieChartAggregatedFieldWellsSchema
>

export const PieChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      PieChartAggregatedFieldWells: v.intersect([
        PieChartAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a pie chart.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type PieChartFieldWellsSchema = v.InferOutput<typeof PieChartFieldWellsSchema>

export const PieChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the category fields.')),
      ]),
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of categories that are displayed in a pie chart.'),
        ),
      ]),
      SmallMultiplesSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the small multiples field.')),
      ]),
      SmallMultiplesLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of small multiples panels that are displayed.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a pie chart.'),
)

export type PieChartSortConfigurationSchema = v.InferOutput<typeof PieChartSortConfigurationSchema>

export const ArcThicknessSchema = v.picklist(['SMALL', 'MEDIUM', 'LARGE', 'WHOLE'])

export type ArcThicknessSchema = v.InferOutput<typeof ArcThicknessSchema>

export const ArcOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ArcThickness: v.intersect([
        ArcThicknessSchema,
        v.pipe(v.any(), v.description('The arc thickness of a <code>GaugeChartVisual</code>.')),
      ]),
    }),
  ),
  v.description('The options that determine the arc thickness of a <code>GaugeChartVisual</code>.'),
)

export type ArcOptionsSchema = v.InferOutput<typeof ArcOptionsSchema>

export const DonutCenterOptionsSchema = v.pipe(
  v.partial(
    v.object({
      LabelVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            "Determines the visibility of the label in a donut chart. In the Amazon QuickSight console, this option is called <code>'Show total'</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
  ),
)

export type DonutCenterOptionsSchema = v.InferOutput<typeof DonutCenterOptionsSchema>

export const DonutOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ArcOptions: v.intersect([
        ArcOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The option for define the arc of the chart shape. Valid values are as follows:</p> <ul> <li> <p> <code>WHOLE</code> - A pie chart</p> </li> <li> <p> <code>SMALL</code>- A small-sized donut chart</p> </li> <li> <p> <code>MEDIUM</code>- A medium-sized donut chart</p> </li> <li> <p> <code>LARGE</code>- A large-sized donut chart</p> </li> </ul>',
          ),
        ),
      ]),
      DonutCenterOptions: v.intersect([
        DonutCenterOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The options for configuring a donut chart or pie chart.'),
)

export type DonutOptionsSchema = v.InferOutput<typeof DonutOptionsSchema>

export const PieChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        PieChartFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        PieChartSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a pie chart.')),
      ]),
      DonutOptions: v.intersect([
        DonutOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the shape of the chart. This option determines whether the chart is a pie chart or a donut chart.',
          ),
        ),
      ]),
      SmallMultiplesOptions: v.intersect([
        SmallMultiplesOptionsSchema,
        v.pipe(v.any(), v.description('The small multiples setup for the visual.')),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The label options of the group/color that is displayed in a pie chart.'),
        ),
      ]),
      ValueLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The label options for the value that is displayed in a pie chart.'),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine if visual data labels are displayed.'),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
      ContributionAnalysisDefaults: v.intersect([
        ContributionAnalysisDefaultListSchema,
        v.pipe(
          v.any(),
          v.description('The contribution analysis (anomaly configuration) setup of the visual.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a pie chart.'),
)

export type PieChartConfigurationSchema = v.InferOutput<typeof PieChartConfigurationSchema>

export const PieChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        PieChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a pie chart.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type PieChartVisualSchema = v.InferOutput<typeof PieChartVisualSchema>

export const GaugeChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The value field wells of a <code>GaugeChartVisual</code>.')),
      ]),
      TargetValues: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description('The target value field wells of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The field well configuration of a <code>GaugeChartVisual</code>.'),
)

export type GaugeChartFieldWellsSchema = v.InferOutput<typeof GaugeChartFieldWellsSchema>

export const ArcAxisDisplayRangeSchema = v.pipe(
  v.partial(
    v.object({
      Min: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The minimum value of the arc axis range.')),
      ]),
      Max: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The maximum value of the arc axis range.')),
      ]),
    }),
  ),
  v.description('The arc axis range of a <code>GaugeChartVisual</code>.'),
)

export type ArcAxisDisplayRangeSchema = v.InferOutput<typeof ArcAxisDisplayRangeSchema>

export const ArcAxisConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Range: v.intersect([
        ArcAxisDisplayRangeSchema,
        v.pipe(v.any(), v.description('The arc axis range of a <code>GaugeChartVisual</code>.')),
      ]),
      ReserveRange: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The reserved range of the arc axis.')),
      ]),
    }),
  ),
  v.description('The arc axis configuration of a <code>GaugeChartVisual</code>.'),
)

export type ArcAxisConfigurationSchema = v.InferOutput<typeof ArcAxisConfigurationSchema>

export const ArcThicknessOptionsSchema = v.picklist(['SMALL', 'MEDIUM', 'LARGE'])

export type ArcThicknessOptionsSchema = v.InferOutput<typeof ArcThicknessOptionsSchema>

export const ArcConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ArcAngle: v.intersect([
        DoubleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that determines the arc angle of a <code>GaugeChartVisual</code>.',
          ),
        ),
      ]),
      ArcThickness: v.intersect([
        ArcThicknessOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The arc configuration of a <code>GaugeChartVisual</code>.'),
)

export type ArcConfigurationSchema = v.InferOutput<typeof ArcConfigurationSchema>

export const GaugeChartOptionsSchema = v.pipe(
  v.partial(
    v.object({
      PrimaryValueDisplayType: v.intersect([
        PrimaryValueDisplayTypeSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the primary value display type.'),
        ),
      ]),
      Comparison: v.intersect([
        ComparisonConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The comparison configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
      ArcAxis: v.intersect([
        ArcAxisConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The arc axis configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
      Arc: v.intersect([
        ArcConfigurationSchema,
        v.pipe(v.any(), v.description('The arc configuration of a <code>GaugeChartVisual</code>.')),
      ]),
      PrimaryValueFontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the primary value font configuration.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
  ),
)

export type GaugeChartOptionsSchema = v.InferOutput<typeof GaugeChartOptionsSchema>

export const GaugeChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        GaugeChartFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description('The field well configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
      GaugeChartOptions: v.intersect([
        GaugeChartOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
          ),
        ),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The data label configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
      TooltipOptions: v.intersect([
        TooltipOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The tooltip configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(
          v.any(),
          v.description('The visual palette configuration of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a <code>GaugeChartVisual</code>.'),
)

export type GaugeChartConfigurationSchema = v.InferOutput<typeof GaugeChartConfigurationSchema>

export const GaugeChartPrimaryValueConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      TextColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting of the primary value text color.'),
        ),
      ]),
      Icon: v.intersect([
        ConditionalFormattingIconSchema,
        v.pipe(v.any(), v.description('The conditional formatting of the primary value icon.')),
      ]),
    }),
  ),
  v.description(
    'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
  ),
)

export type GaugeChartPrimaryValueConditionalFormattingSchema = v.InferOutput<
  typeof GaugeChartPrimaryValueConditionalFormattingSchema
>

export const GaugeChartArcConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ForegroundColor: v.intersect([
        ConditionalFormattingColorSchema,
        v.pipe(v.any(), v.description('The conditional formatting of the arc foreground color.')),
      ]),
    }),
  ),
  v.description(
    'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
  ),
)

export type GaugeChartArcConditionalFormattingSchema = v.InferOutput<
  typeof GaugeChartArcConditionalFormattingSchema
>

export const GaugeChartConditionalFormattingOptionSchema = v.pipe(
  v.partial(
    v.object({
      PrimaryValue: v.intersect([
        GaugeChartPrimaryValueConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
          ),
        ),
      ]),
      Arc: v.intersect([
        GaugeChartArcConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Conditional formatting options of a <code>GaugeChartVisual</code>.'),
)

export type GaugeChartConditionalFormattingOptionSchema = v.InferOutput<
  typeof GaugeChartConditionalFormattingOptionSchema
>

export const GaugeChartConditionalFormattingOptionListSchema = v.pipe(
  v.array(GaugeChartConditionalFormattingOptionSchema),
  v.maxLength(100),
)

export type GaugeChartConditionalFormattingOptionListSchema = v.InferOutput<
  typeof GaugeChartConditionalFormattingOptionListSchema
>

export const GaugeChartConditionalFormattingSchema = v.pipe(
  v.partial(
    v.object({
      ConditionalFormattingOptions: v.intersect([
        GaugeChartConditionalFormattingOptionListSchema,
        v.pipe(
          v.any(),
          v.description('Conditional formatting options of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The conditional formatting of a <code>GaugeChartVisual</code>.'),
)

export type GaugeChartConditionalFormattingSchema = v.InferOutput<
  typeof GaugeChartConditionalFormattingSchema
>

export const GaugeChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        GaugeChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a <code>GaugeChartVisual</code>.')),
      ]),
    ),
    ConditionalFormatting: v.optional(
      v.intersect([
        GaugeChartConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting of a <code>GaugeChartVisual</code>.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type GaugeChartVisualSchema = v.InferOutput<typeof GaugeChartVisualSchema>

export const LineChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category field wells of a line chart. Values are grouped by category fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value field wells of a line chart. Values are aggregated based on categories.',
          ),
        ),
      ]),
      Colors: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color field wells of a line chart. Values are grouped by category fields.',
          ),
        ),
      ]),
      SmallMultiples: v.intersect([
        SmallMultiplesDimensionFieldListSchema,
        v.pipe(v.any(), v.description('The small multiples field well of a line chart.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a line chart.'),
)

export type LineChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof LineChartAggregatedFieldWellsSchema
>

export const LineChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      LineChartAggregatedFieldWells: v.intersect([
        LineChartAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a line chart.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a line chart.'),
)

export type LineChartFieldWellsSchema = v.InferOutput<typeof LineChartFieldWellsSchema>

export const LineChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the category fields.')),
      ]),
      CategoryItemsLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on the number of categories that are displayed in a line chart.',
          ),
        ),
      ]),
      ColorItemsLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of lines that are displayed in a line chart.'),
        ),
      ]),
      SmallMultiplesSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the small multiples field.')),
      ]),
      SmallMultiplesLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of small multiples panels that are displayed.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a line chart.'),
)

export type LineChartSortConfigurationSchema = v.InferOutput<
  typeof LineChartSortConfigurationSchema
>

export const PeriodsForwardSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type PeriodsForwardSchema = v.InferOutput<typeof PeriodsForwardSchema>

export const PeriodsBackwardSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(1000),
)

export type PeriodsBackwardSchema = v.InferOutput<typeof PeriodsBackwardSchema>

export const PredictionIntervalSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(50),
  v.maxValue(95),
)

export type PredictionIntervalSchema = v.InferOutput<typeof PredictionIntervalSchema>

export const SeasonalitySchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180))

export type SeasonalitySchema = v.InferOutput<typeof SeasonalitySchema>

export const TimeBasedForecastPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      PeriodsForward: v.intersect([
        PeriodsForwardSchema,
        v.pipe(v.any(), v.description('The periods forward setup of a forecast computation.')),
      ]),
      PeriodsBackward: v.intersect([
        PeriodsBackwardSchema,
        v.pipe(v.any(), v.description('The periods backward setup of a forecast computation.')),
      ]),
      UpperBoundary: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The upper boundary setup of a forecast computation.')),
      ]),
      LowerBoundary: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The lower boundary setup of a forecast computation.')),
      ]),
      PredictionInterval: v.intersect([
        PredictionIntervalSchema,
        v.pipe(v.any(), v.description('The prediction interval setup of a forecast computation.')),
      ]),
      Seasonality: v.intersect([
        SeasonalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>NULL</code>: The input is set to <code>NULL</code>.</p> </li> <li> <p> <code>NON_NULL</code>: The input is set to a custom value.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The forecast properties setup of a forecast in the line chart.'),
)

export type TimeBasedForecastPropertiesSchema = v.InferOutput<
  typeof TimeBasedForecastPropertiesSchema
>

export const WhatIfPointScenarioSchema = v.pipe(
  v.object({
    Date: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The date that you need the forecast results for.')),
    ]),
    Value: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The target value that you want to meet for the provided date.'),
      ),
    ]),
  }),
  v.description('Provides the forecast to meet the target for a particular date.'),
)

export type WhatIfPointScenarioSchema = v.InferOutput<typeof WhatIfPointScenarioSchema>

export const WhatIfRangeScenarioSchema = v.pipe(
  v.object({
    StartDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The start date in the date range that you need the forecast results for.'),
      ),
    ]),
    EndDate: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The end date in the date range that you need the forecast results for.'),
      ),
    ]),
    Value: v.intersect([
      DoubleSchema,
      v.pipe(
        v.any(),
        v.description('The target value that you want to meet for the provided date range.'),
      ),
    ]),
  }),
  v.description('Provides the forecast to meet the target for a particular date range.'),
)

export type WhatIfRangeScenarioSchema = v.InferOutput<typeof WhatIfRangeScenarioSchema>

export const ForecastScenarioSchema = v.pipe(
  v.partial(
    v.object({
      WhatIfPointScenario: v.intersect([
        WhatIfPointScenarioSchema,
        v.pipe(v.any(), v.description('The what-if analysis forecast setup with the target date.')),
      ]),
      WhatIfRangeScenario: v.intersect([
        WhatIfRangeScenarioSchema,
        v.pipe(v.any(), v.description('The what-if analysis forecast setup with the date range.')),
      ]),
    }),
  ),
  v.description('The forecast scenario of a forecast in the line chart.'),
)

export type ForecastScenarioSchema = v.InferOutput<typeof ForecastScenarioSchema>

export const ForecastConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ForecastProperties: v.intersect([
        TimeBasedForecastPropertiesSchema,
        v.pipe(
          v.any(),
          v.description('The forecast properties setup of a forecast in the line chart.'),
        ),
      ]),
      Scenario: v.intersect([
        ForecastScenarioSchema,
        v.pipe(v.any(), v.description('The forecast scenario of a forecast in the line chart.')),
      ]),
    }),
  ),
  v.description("The forecast configuration that is used in a line chart's display properties."),
)

export type ForecastConfigurationSchema = v.InferOutput<typeof ForecastConfigurationSchema>

export const ForecastConfigurationListSchema = v.pipe(
  v.array(ForecastConfigurationSchema),
  v.maxLength(10),
)

export type ForecastConfigurationListSchema = v.InferOutput<typeof ForecastConfigurationListSchema>

export const LineChartTypeSchema = v.picklist(['LINE', 'AREA', 'STACKED_AREA'])

export type LineChartTypeSchema = v.InferOutput<typeof LineChartTypeSchema>

export const MissingDataTreatmentOptionSchema = v.picklist([
  'INTERPOLATE',
  'SHOW_AS_ZERO',
  'SHOW_AS_BLANK',
])

export type MissingDataTreatmentOptionSchema = v.InferOutput<
  typeof MissingDataTreatmentOptionSchema
>

export const MissingDataConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TreatmentOption: v.intersect([
        MissingDataTreatmentOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The treatment option that determines how missing data should be rendered. Choose from the following options:</p> <ul> <li> <p> <code>INTERPOLATE</code>: Interpolate missing values between the prior and the next known value.</p> </li> <li> <p> <code>SHOW_AS_ZERO</code>: Show missing values as the value <code>0</code>.</p> </li> <li> <p> <code>SHOW_AS_BLANK</code>: Display a blank space when rendering missing data.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration options that determine how missing data is treated during the rendering of a line chart.',
  ),
)

export type MissingDataConfigurationSchema = v.InferOutput<typeof MissingDataConfigurationSchema>

export const MissingDataConfigurationListSchema = v.pipe(
  v.array(MissingDataConfigurationSchema),
  v.maxLength(100),
)

export type MissingDataConfigurationListSchema = v.InferOutput<
  typeof MissingDataConfigurationListSchema
>

export const LineSeriesAxisDisplayOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AxisOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the line series axis.'),
        ),
      ]),
      MissingDataConfigurations: v.intersect([
        MissingDataConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration options that determine how missing data is treated during the rendering of a line chart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The series axis configuration of a line chart.'),
)

export type LineSeriesAxisDisplayOptionsSchema = v.InferOutput<
  typeof LineSeriesAxisDisplayOptionsSchema
>

export const LineInterpolationSchema = v.picklist(['LINEAR', 'SMOOTH', 'STEPPED'])

export type LineInterpolationSchema = v.InferOutput<typeof LineInterpolationSchema>

export const LineChartLineStyleSchema = v.picklist(['SOLID', 'DOTTED', 'DASHED'])

export type LineChartLineStyleSchema = v.InferOutput<typeof LineChartLineStyleSchema>

export const LineChartLineStyleSettingsSchema = v.pipe(
  v.partial(
    v.object({
      LineVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration option that determines whether to show the line for the series.',
          ),
        ),
      ]),
      LineInterpolation: v.intersect([
        LineInterpolationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Interpolation style for line series.</p> <ul> <li> <p> <code>LINEAR</code>: Show as default, linear style.</p> </li> <li> <p> <code>SMOOTH</code>: Show as a smooth curve.</p> </li> <li> <p> <code>STEPPED</code>: Show steps in line.</p> </li> </ul>',
          ),
        ),
      ]),
      LineStyle: v.intersect([
        LineChartLineStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Line style for line series.</p> <ul> <li> <p> <code>SOLID</code>: Show as a solid line.</p> </li> <li> <p> <code>DOTTED</code>: Show as a dotted line.</p> </li> <li> <p> <code>DASHED</code>: Show as a dashed line.</p> </li> </ul>',
          ),
        ),
      ]),
      LineWidth: v.intersect([
        PixelLengthSchema,
        v.pipe(v.any(), v.description('Width that determines the line thickness.')),
      ]),
    }),
  ),
  v.description('Line styles options for a line series in <code>LineChartVisual</code>.'),
)

export type LineChartLineStyleSettingsSchema = v.InferOutput<
  typeof LineChartLineStyleSettingsSchema
>

export const LineChartMarkerShapeSchema = v.picklist([
  'CIRCLE',
  'TRIANGLE',
  'SQUARE',
  'DIAMOND',
  'ROUNDED_SQUARE',
])

export type LineChartMarkerShapeSchema = v.InferOutput<typeof LineChartMarkerShapeSchema>

export const LineChartMarkerStyleSettingsSchema = v.pipe(
  v.partial(
    v.object({
      MarkerVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration option that determines whether to show the markers in the series.',
          ),
        ),
      ]),
      MarkerShape: v.intersect([
        LineChartMarkerShapeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Shape option for markers in the series.</p> <ul> <li> <p> <code>CIRCLE</code>: Show marker as a circle.</p> </li> <li> <p> <code>TRIANGLE</code>: Show marker as a triangle.</p> </li> <li> <p> <code>SQUARE</code>: Show marker as a square.</p> </li> <li> <p> <code>DIAMOND</code>: Show marker as a diamond.</p> </li> <li> <p> <code>ROUNDED_SQUARE</code>: Show marker as a rounded square.</p> </li> </ul>',
          ),
        ),
      ]),
      MarkerSize: v.intersect([
        PixelLengthSchema,
        v.pipe(v.any(), v.description('Size of marker in the series.')),
      ]),
      MarkerColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('Color of marker in the series.')),
      ]),
    }),
  ),
  v.description('Marker styles options for a line series in <code>LineChartVisual</code>.'),
)

export type LineChartMarkerStyleSettingsSchema = v.InferOutput<
  typeof LineChartMarkerStyleSettingsSchema
>

export const LineChartDefaultSeriesSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AxisBinding: v.intersect([
        AxisBindingSchema,
        v.pipe(v.any(), v.description('The axis to which you are binding all line series to.')),
      ]),
      LineStyleSettings: v.intersect([
        LineChartLineStyleSettingsSchema,
        v.pipe(v.any(), v.description('Line styles options for all line series in the visual.')),
      ]),
      MarkerStyleSettings: v.intersect([
        LineChartMarkerStyleSettingsSchema,
        v.pipe(v.any(), v.description('Marker styles options for all line series in the visual.')),
      ]),
    }),
  ),
  v.description(
    'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
  ),
)

export type LineChartDefaultSeriesSettingsSchema = v.InferOutput<
  typeof LineChartDefaultSeriesSettingsSchema
>

export const LineChartSeriesSettingsSchema = v.pipe(
  v.partial(
    v.object({
      LineStyleSettings: v.intersect([
        LineChartLineStyleSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Line styles options for a line series in <code>LineChartVisual</code>.'),
        ),
      ]),
      MarkerStyleSettings: v.intersect([
        LineChartMarkerStyleSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Marker styles options for a line series in <code>LineChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of a line series in the visual'),
)

export type LineChartSeriesSettingsSchema = v.InferOutput<typeof LineChartSeriesSettingsSchema>

export const FieldSeriesItemSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(
        v.any(),
        v.description('The field ID of the field for which you are setting the axis binding.'),
      ),
    ]),
    AxisBinding: v.intersect([
      AxisBindingSchema,
      v.pipe(v.any(), v.description('The axis that you are binding the field to.')),
    ]),
    Settings: v.optional(
      v.intersect([
        LineChartSeriesSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of line series associated to the field.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The field series item configuration of a line chart.'),
)

export type FieldSeriesItemSchema = v.InferOutput<typeof FieldSeriesItemSchema>

export const DataFieldSeriesItemSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(
        v.any(),
        v.description('The field ID of the field that you are setting the axis binding to.'),
      ),
    ]),
    FieldValue: v.optional(
      v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description('The field value of the field that you are setting the axis binding to.'),
        ),
      ]),
    ),
    AxisBinding: v.intersect([
      AxisBindingSchema,
      v.pipe(v.any(), v.description('The axis that you are binding the field to.')),
    ]),
    Settings: v.optional(
      v.intersect([
        LineChartSeriesSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of line series associated to the field.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The data field series item configuration of a line chart.'),
)

export type DataFieldSeriesItemSchema = v.InferOutput<typeof DataFieldSeriesItemSchema>

export const SeriesItemSchema = v.pipe(
  v.partial(
    v.object({
      FieldSeriesItem: v.intersect([
        FieldSeriesItemSchema,
        v.pipe(v.any(), v.description('The field series item configuration of a line chart.')),
      ]),
      DataFieldSeriesItem: v.intersect([
        DataFieldSeriesItemSchema,
        v.pipe(v.any(), v.description('The data field series item configuration of a line chart.')),
      ]),
    }),
  ),
  v.description(
    '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type SeriesItemSchema = v.InferOutput<typeof SeriesItemSchema>

export const SeriesItemListSchema = v.pipe(v.array(SeriesItemSchema), v.maxLength(10))

export type SeriesItemListSchema = v.InferOutput<typeof SeriesItemListSchema>

export const LineChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        LineChartFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a line chart.')),
      ]),
      SortConfiguration: v.intersect([
        LineChartSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a line chart.')),
      ]),
      ForecastConfigurations: v.intersect([
        ForecastConfigurationListSchema,
        v.pipe(v.any(), v.description('The forecast configuration of a line chart.')),
      ]),
      Type: v.intersect([
        LineChartTypeSchema,
        v.pipe(v.any(), v.description('Determines the type of the line chart.')),
      ]),
      SmallMultiplesOptions: v.intersect([
        SmallMultiplesOptionsSchema,
        v.pipe(v.any(), v.description('The small multiples setup for the visual.')),
      ]),
      XAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the x-axis.'),
        ),
      ]),
      XAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the x-axis label.'),
        ),
      ]),
      PrimaryYAxisDisplayOptions: v.intersect([
        LineSeriesAxisDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The series axis configuration of a line chart.')),
      ]),
      PrimaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the y-axis label.'),
        ),
      ]),
      SecondaryYAxisDisplayOptions: v.intersect([
        LineSeriesAxisDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The series axis configuration of a line chart.')),
      ]),
      SecondaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the presentation of the secondary y-axis label.',
          ),
        ),
      ]),
      DefaultSeriesSettings: v.intersect([
        LineChartDefaultSeriesSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
          ),
        ),
      ]),
      Series: v.intersect([
        SeriesItemListSchema,
        v.pipe(v.any(), v.description('The series item configuration of a line chart.')),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend configuration of a line chart.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(v.any(), v.description('The data label configuration of a line chart.')),
      ]),
      ReferenceLines: v.intersect([
        ReferenceLineListSchema,
        v.pipe(v.any(), v.description('The reference lines configuration of a line chart.')),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip configuration of a line chart.')),
      ]),
      ContributionAnalysisDefaults: v.intersect([
        ContributionAnalysisDefaultListSchema,
        v.pipe(
          v.any(),
          v.description("The default configuration of a line chart's contribution analysis."),
        ),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The visual palette configuration of a line chart.')),
      ]),
    }),
  ),
  v.description('The configuration of a line chart.'),
)

export type LineChartConfigurationSchema = v.InferOutput<typeof LineChartConfigurationSchema>

export const LineChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        LineChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a line chart.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type LineChartVisualSchema = v.InferOutput<typeof LineChartVisualSchema>

export const HeatMapDimensionFieldListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(1))

export type HeatMapDimensionFieldListSchema = v.InferOutput<typeof HeatMapDimensionFieldListSchema>

export const HeatMapMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type HeatMapMeasureFieldListSchema = v.InferOutput<typeof HeatMapMeasureFieldListSchema>

export const HeatMapAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Rows: v.intersect([
        HeatMapDimensionFieldListSchema,
        v.pipe(v.any(), v.description('The rows field well of a heat map.')),
      ]),
      Columns: v.intersect([
        HeatMapDimensionFieldListSchema,
        v.pipe(v.any(), v.description('The columns field well of a heat map.')),
      ]),
      Values: v.intersect([
        HeatMapMeasureFieldListSchema,
        v.pipe(v.any(), v.description('The values field well of a heat map.')),
      ]),
    }),
  ),
  v.description('The aggregated field wells of a heat map.'),
)

export type HeatMapAggregatedFieldWellsSchema = v.InferOutput<
  typeof HeatMapAggregatedFieldWellsSchema
>

export const HeatMapFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      HeatMapAggregatedFieldWells: v.intersect([
        HeatMapAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a heat map.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type HeatMapFieldWellsSchema = v.InferOutput<typeof HeatMapFieldWellsSchema>

export const HeatMapSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      HeatMapRowSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The field sort configuration of the rows fields.')),
      ]),
      HeatMapColumnSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            "The column sort configuration for heat map for columns that aren't a part of a field well.",
          ),
        ),
      ]),
      HeatMapRowItemsLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of rows that are displayed in a heat map.'),
        ),
      ]),
      HeatMapColumnItemsLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of columns that are displayed in a heat map.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a heat map.'),
)

export type HeatMapSortConfigurationSchema = v.InferOutput<typeof HeatMapSortConfigurationSchema>

export const DataColorSchema = v.pipe(
  v.partial(
    v.object({
      Color: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color that is applied to the data value.')),
      ]),
      DataValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The data value that the color is applied to.')),
      ]),
    }),
  ),
  v.description('Determines the color that is applied to a particular data value.'),
)

export type DataColorSchema = v.InferOutput<typeof DataColorSchema>

export const ColorScaleColorListSchema = v.pipe(
  v.array(DataColorSchema),
  v.minLength(2),
  v.maxLength(3),
)

export type ColorScaleColorListSchema = v.InferOutput<typeof ColorScaleColorListSchema>

export const ColorFillTypeSchema = v.picklist(['DISCRETE', 'GRADIENT'])

export type ColorFillTypeSchema = v.InferOutput<typeof ColorFillTypeSchema>

export const ColorScaleSchema = v.pipe(
  v.object({
    Colors: v.intersect([
      ColorScaleColorListSchema,
      v.pipe(
        v.any(),
        v.description('Determines the list of colors that are applied to the visual.'),
      ),
    ]),
    ColorFillType: v.intersect([
      ColorFillTypeSchema,
      v.pipe(v.any(), v.description('Determines the color fill type.')),
    ]),
    NullValueColor: v.optional(
      v.intersect([
        DataColorSchema,
        v.pipe(v.any(), v.description('Determines the color that is applied to null values.')),
      ]),
    ),
  }),
  v.description('Determines the color scale that is applied to the visual.'),
)

export type ColorScaleSchema = v.InferOutput<typeof ColorScaleSchema>

export const HeatMapConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        HeatMapFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        HeatMapSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a heat map.')),
      ]),
      RowLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options of the row that is displayed in a <code>heat map</code>.',
          ),
        ),
      ]),
      ColumnLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The label options of the column that is displayed in a heat map.'),
        ),
      ]),
      ColorScale: v.intersect([
        ColorScaleSchema,
        v.pipe(
          v.any(),
          v.description('The color options (gradient color, point of divergence) in a heat map.'),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine if visual data labels are displayed.'),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a heat map.'),
)

export type HeatMapConfigurationSchema = v.InferOutput<typeof HeatMapConfigurationSchema>

export const HeatMapVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        HeatMapConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a heat map.')),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type HeatMapVisualSchema = v.InferOutput<typeof HeatMapVisualSchema>

export const TreeMapDimensionFieldListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(1))

export type TreeMapDimensionFieldListSchema = v.InferOutput<typeof TreeMapDimensionFieldListSchema>

export const TreeMapMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type TreeMapMeasureFieldListSchema = v.InferOutput<typeof TreeMapMeasureFieldListSchema>

export const TreeMapAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Groups: v.intersect([
        TreeMapDimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The group by field well of a tree map. Values are grouped based on group by fields.',
          ),
        ),
      ]),
      Sizes: v.intersect([
        TreeMapMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size field well of a tree map. Values are aggregated based on group by fields.',
          ),
        ),
      ]),
      Colors: v.intersect([
        TreeMapMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color field well of a tree map. Values are grouped by aggregations based on group by fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Aggregated field wells of a tree map.'),
)

export type TreeMapAggregatedFieldWellsSchema = v.InferOutput<
  typeof TreeMapAggregatedFieldWellsSchema
>

export const TreeMapFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      TreeMapAggregatedFieldWells: v.intersect([
        TreeMapAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a tree map.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type TreeMapFieldWellsSchema = v.InferOutput<typeof TreeMapFieldWellsSchema>

export const TreeMapSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      TreeMapSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of group by fields.')),
      ]),
      TreeMapGroupItemsLimitConfiguration: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(v.any(), v.description('The limit on the number of groups that are displayed.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a tree map.'),
)

export type TreeMapSortConfigurationSchema = v.InferOutput<typeof TreeMapSortConfigurationSchema>

export const TreeMapConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        TreeMapFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        TreeMapSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a tree map.')),
      ]),
      GroupLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility) of the groups that are displayed in a tree map.',
          ),
        ),
      ]),
      SizeLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility) of the sizes that are displayed in a tree map.',
          ),
        ),
      ]),
      ColorLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility) for the colors displayed in a tree map.',
          ),
        ),
      ]),
      ColorScale: v.intersect([
        ColorScaleSchema,
        v.pipe(
          v.any(),
          v.description('The color options (gradient color, point of divergence) of a tree map.'),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine if visual data labels are displayed.'),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a tree map.'),
)

export type TreeMapConfigurationSchema = v.InferOutput<typeof TreeMapConfigurationSchema>

export const TreeMapVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        TreeMapConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type TreeMapVisualSchema = v.InferOutput<typeof TreeMapVisualSchema>

export const GeospatialMapAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Geospatial: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The geospatial field wells of a geospatial map. Values are grouped by geospatial fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size field wells of a geospatial map. Values are aggregated based on geospatial fields.',
          ),
        ),
      ]),
      Colors: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The color field wells of a geospatial map.')),
      ]),
    }),
  ),
  v.description('The aggregated field wells for a geospatial map.'),
)

export type GeospatialMapAggregatedFieldWellsSchema = v.InferOutput<
  typeof GeospatialMapAggregatedFieldWellsSchema
>

export const GeospatialMapFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      GeospatialMapAggregatedFieldWells: v.intersect([
        GeospatialMapAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field well for a geospatial map.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type GeospatialMapFieldWellsSchema = v.InferOutput<typeof GeospatialMapFieldWellsSchema>

export const LatitudeSchema = v.pipe(v.number(), v.minValue(-90), v.maxValue(90))

export type LatitudeSchema = v.InferOutput<typeof LatitudeSchema>

export const LongitudeSchema = v.pipe(v.number(), v.minValue(-1800), v.maxValue(1800))

export type LongitudeSchema = v.InferOutput<typeof LongitudeSchema>

export const GeospatialCoordinateBoundsSchema = v.pipe(
  v.object({
    North: v.intersect([
      LatitudeSchema,
      v.pipe(
        v.any(),
        v.description('The latitude of the north bound of the geospatial coordinate bounds.'),
      ),
    ]),
    South: v.intersect([
      LatitudeSchema,
      v.pipe(
        v.any(),
        v.description('The latitude of the south bound of the geospatial coordinate bounds.'),
      ),
    ]),
    West: v.intersect([
      LongitudeSchema,
      v.pipe(
        v.any(),
        v.description('The longitude of the west bound of the geospatial coordinate bounds.'),
      ),
    ]),
    East: v.intersect([
      LongitudeSchema,
      v.pipe(
        v.any(),
        v.description('The longitude of the east bound of the geospatial coordinate bounds.'),
      ),
    ]),
  }),
  v.description('The bound options (north, south, west, east) of the geospatial window options.'),
)

export type GeospatialCoordinateBoundsSchema = v.InferOutput<
  typeof GeospatialCoordinateBoundsSchema
>

export const MapZoomModeSchema = v.picklist(['AUTO', 'MANUAL'])

export type MapZoomModeSchema = v.InferOutput<typeof MapZoomModeSchema>

export const GeospatialWindowOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Bounds: v.intersect([
        GeospatialCoordinateBoundsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The bounds options (north, south, west, east) of the geospatial window options.',
          ),
        ),
      ]),
      MapZoomMode: v.intersect([
        MapZoomModeSchema,
        v.pipe(
          v.any(),
          v.description('The map zoom modes (manual, auto) of the geospatial window options.'),
        ),
      ]),
    }),
  ),
  v.description('The window options of the geospatial map visual.'),
)

export type GeospatialWindowOptionsSchema = v.InferOutput<typeof GeospatialWindowOptionsSchema>

export const BaseMapStyleTypeSchema = v.picklist(['LIGHT_GRAY', 'DARK_GRAY', 'STREET', 'IMAGERY'])

export type BaseMapStyleTypeSchema = v.InferOutput<typeof BaseMapStyleTypeSchema>

export const GeospatialMapStyleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      BaseMapStyle: v.intersect([
        BaseMapStyleTypeSchema,
        v.pipe(v.any(), v.description('The base map style of the geospatial map.')),
      ]),
    }),
  ),
  v.description('The map style options of the geospatial map.'),
)

export type GeospatialMapStyleOptionsSchema = v.InferOutput<typeof GeospatialMapStyleOptionsSchema>

export const GeospatialSelectedPointStyleSchema = v.picklist(['POINT', 'CLUSTER'])

export type GeospatialSelectedPointStyleSchema = v.InferOutput<
  typeof GeospatialSelectedPointStyleSchema
>

export const SimpleClusterMarkerSchema = v.pipe(
  v.partial(
    v.object({
      Color: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color of the simple cluster marker.')),
      ]),
    }),
  ),
  v.description('The simple cluster marker of the cluster marker.'),
)

export type SimpleClusterMarkerSchema = v.InferOutput<typeof SimpleClusterMarkerSchema>

export const ClusterMarkerSchema = v.pipe(
  v.partial(
    v.object({
      SimpleClusterMarker: v.intersect([
        SimpleClusterMarkerSchema,
        v.pipe(v.any(), v.description('The simple cluster marker of the cluster marker.')),
      ]),
    }),
  ),
  v.description('The cluster marker that is a part of the cluster marker configuration.'),
)

export type ClusterMarkerSchema = v.InferOutput<typeof ClusterMarkerSchema>

export const ClusterMarkerConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ClusterMarker: v.intersect([
        ClusterMarkerSchema,
        v.pipe(
          v.any(),
          v.description('The cluster marker that is a part of the cluster marker configuration'),
        ),
      ]),
    }),
  ),
  v.description('The cluster marker configuration of the geospatial map selected point style.'),
)

export type ClusterMarkerConfigurationSchema = v.InferOutput<
  typeof ClusterMarkerConfigurationSchema
>

export const GeospatialPointStyleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SelectedPointStyle: v.intersect([
        GeospatialSelectedPointStyleSchema,
        v.pipe(
          v.any(),
          v.description('The selected point styles (point, cluster) of the geospatial map.'),
        ),
      ]),
      ClusterMarkerConfiguration: v.intersect([
        ClusterMarkerConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The cluster marker configuration of the geospatial point style.'),
        ),
      ]),
    }),
  ),
  v.description('The point style of the geospatial map.'),
)

export type GeospatialPointStyleOptionsSchema = v.InferOutput<
  typeof GeospatialPointStyleOptionsSchema
>

export const GeospatialMapConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        GeospatialMapFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
      WindowOptions: v.intersect([
        GeospatialWindowOptionsSchema,
        v.pipe(v.any(), v.description('The window options of the geospatial map.')),
      ]),
      MapStyleOptions: v.intersect([
        GeospatialMapStyleOptionsSchema,
        v.pipe(v.any(), v.description('The map style options of the geospatial map.')),
      ]),
      PointStyleOptions: v.intersect([
        GeospatialPointStyleOptionsSchema,
        v.pipe(v.any(), v.description('The point style options of the geospatial map.')),
      ]),
      VisualPalette: VisualPaletteSchema,
    }),
  ),
  v.description('The configuration of a <code>GeospatialMapVisual</code>.'),
)

export type GeospatialMapConfigurationSchema = v.InferOutput<
  typeof GeospatialMapConfigurationSchema
>

export const GeospatialMapVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        GeospatialMapConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type GeospatialMapVisualSchema = v.InferOutput<typeof GeospatialMapVisualSchema>

export const FilledMapDimensionFieldListSchema = v.pipe(
  v.array(DimensionFieldSchema),
  v.maxLength(1),
)

export type FilledMapDimensionFieldListSchema = v.InferOutput<
  typeof FilledMapDimensionFieldListSchema
>

export const FilledMapMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type FilledMapMeasureFieldListSchema = v.InferOutput<typeof FilledMapMeasureFieldListSchema>

export const FilledMapAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Geospatial: v.intersect([
        FilledMapDimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated location field well of the filled map. Values are grouped by location fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        FilledMapMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated color field well of a filled map. Values are aggregated based on location fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field well of the filled map.'),
)

export type FilledMapAggregatedFieldWellsSchema = v.InferOutput<
  typeof FilledMapAggregatedFieldWellsSchema
>

export const FilledMapFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      FilledMapAggregatedFieldWells: v.intersect([
        FilledMapAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field well of the filled map.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilledMapFieldWellsSchema = v.InferOutput<typeof FilledMapFieldWellsSchema>

export const FilledMapSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the location fields.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a <code>FilledMapVisual</code>.'),
)

export type FilledMapSortConfigurationSchema = v.InferOutput<
  typeof FilledMapSortConfigurationSchema
>

export const FilledMapConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        FilledMapFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        FilledMapSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a <code>FilledMapVisual</code>.')),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
      WindowOptions: v.intersect([
        GeospatialWindowOptionsSchema,
        v.pipe(v.any(), v.description('The window options of the filled map visual.')),
      ]),
      MapStyleOptions: v.intersect([
        GeospatialMapStyleOptionsSchema,
        v.pipe(v.any(), v.description('The map style options of the filled map visual.')),
      ]),
    }),
  ),
  v.description('The configuration for a <code>FilledMapVisual</code>.'),
)

export type FilledMapConfigurationSchema = v.InferOutput<typeof FilledMapConfigurationSchema>

export const ShapeConditionalFormatSchema = v.pipe(
  v.object({
    BackgroundColor: v.intersect([
      ConditionalFormattingColorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The conditional formatting for the shape background color of a filled map visual.',
        ),
      ),
    ]),
  }),
  v.description('The shape conditional formatting of a filled map visual.'),
)

export type ShapeConditionalFormatSchema = v.InferOutput<typeof ShapeConditionalFormatSchema>

export const FilledMapShapeConditionalFormattingSchema = v.pipe(
  v.object({
    FieldId: v.intersect([
      FieldIdSchema,
      v.pipe(v.any(), v.description('The field ID of the filled map shape.')),
    ]),
    Format: v.optional(
      v.intersect([
        ShapeConditionalFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            "The conditional formatting that determines the background color of a filled map's shape.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The conditional formatting that determines the shape of the filled map.'),
)

export type FilledMapShapeConditionalFormattingSchema = v.InferOutput<
  typeof FilledMapShapeConditionalFormattingSchema
>

export const FilledMapConditionalFormattingOptionSchema = v.pipe(
  v.object({
    Shape: v.intersect([
      FilledMapShapeConditionalFormattingSchema,
      v.pipe(
        v.any(),
        v.description('The conditional formatting that determines the shape of the filled map.'),
      ),
    ]),
  }),
  v.description('Conditional formatting options of a <code>FilledMapVisual</code>.'),
)

export type FilledMapConditionalFormattingOptionSchema = v.InferOutput<
  typeof FilledMapConditionalFormattingOptionSchema
>

export const FilledMapConditionalFormattingOptionListSchema = v.pipe(
  v.array(FilledMapConditionalFormattingOptionSchema),
  v.maxLength(200),
)

export type FilledMapConditionalFormattingOptionListSchema = v.InferOutput<
  typeof FilledMapConditionalFormattingOptionListSchema
>

export const FilledMapConditionalFormattingSchema = v.pipe(
  v.object({
    ConditionalFormattingOptions: v.intersect([
      FilledMapConditionalFormattingOptionListSchema,
      v.pipe(
        v.any(),
        v.description('Conditional formatting options of a <code>FilledMapVisual</code>.'),
      ),
    ]),
  }),
  v.description('The conditional formatting of a <code>FilledMapVisual</code>.'),
)

export type FilledMapConditionalFormattingSchema = v.InferOutput<
  typeof FilledMapConditionalFormattingSchema
>

export const FilledMapVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        FilledMapConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    ConditionalFormatting: v.optional(
      v.intersect([
        FilledMapConditionalFormattingSchema,
        v.pipe(
          v.any(),
          v.description('The conditional formatting of a <code>FilledMapVisual</code>.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type FilledMapVisualSchema = v.InferOutput<typeof FilledMapVisualSchema>

export const FunnelChartDimensionFieldListSchema = v.pipe(
  v.array(DimensionFieldSchema),
  v.maxLength(1),
)

export type FunnelChartDimensionFieldListSchema = v.InferOutput<
  typeof FunnelChartDimensionFieldListSchema
>

export const FunnelChartMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type FunnelChartMeasureFieldListSchema = v.InferOutput<
  typeof FunnelChartMeasureFieldListSchema
>

export const FunnelChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        FunnelChartDimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category field wells of a funnel chart. Values are grouped by category fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        FunnelChartMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value field wells of a funnel chart. Values are aggregated based on categories.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The field well configuration of a <code>FunnelChartVisual</code>.'),
)

export type FunnelChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof FunnelChartAggregatedFieldWellsSchema
>

export const FunnelChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      FunnelChartAggregatedFieldWells: v.intersect([
        FunnelChartAggregatedFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description('The field well configuration of a <code>FunnelChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FunnelChartFieldWellsSchema = v.InferOutput<typeof FunnelChartFieldWellsSchema>

export const FunnelChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the category fields.')),
      ]),
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(v.any(), v.description('The limit on the number of categories displayed.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a <code>FunnelChartVisual</code>.'),
)

export type FunnelChartSortConfigurationSchema = v.InferOutput<
  typeof FunnelChartSortConfigurationSchema
>

export const FunnelChartMeasureDataLabelStyleSchema = v.picklist([
  'VALUE_ONLY',
  'PERCENTAGE_BY_FIRST_STAGE',
  'PERCENTAGE_BY_PREVIOUS_STAGE',
  'VALUE_AND_PERCENTAGE_BY_FIRST_STAGE',
  'VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE',
])

export type FunnelChartMeasureDataLabelStyleSchema = v.InferOutput<
  typeof FunnelChartMeasureDataLabelStyleSchema
>

export const FunnelChartDataLabelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility option that determines if data labels are displayed.'),
        ),
      ]),
      CategoryLabelVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility of the category labels within the data labels.'),
        ),
      ]),
      MeasureLabelVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility of the measure labels within the data labels.'),
        ),
      ]),
      Position: v.intersect([
        DataLabelPositionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the positioning of the data label relative to a section of the funnel.',
          ),
        ),
      ]),
      LabelFontConfiguration: v.intersect([
        FontConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The font configuration for the data labels.</p> <p>Only the <code>FontSize</code> attribute of the font configuration is used for data labels.</p>',
          ),
        ),
      ]),
      LabelColor: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color of the data label text.')),
      ]),
      MeasureDataLabelStyle: v.intersect([
        FunnelChartMeasureDataLabelStyleSchema,
        v.pipe(v.any(), v.description('Determines the style of the metric labels.')),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of the data labels.'),
)

export type FunnelChartDataLabelOptionsSchema = v.InferOutput<
  typeof FunnelChartDataLabelOptionsSchema
>

export const FunnelChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        FunnelChartFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description('The field well configuration of a <code>FunnelChartVisual</code>.'),
        ),
      ]),
      SortConfiguration: v.intersect([
        FunnelChartSortConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration of a <code>FunnelChartVisual</code>.'),
        ),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options of the categories that are displayed in a <code>FunnelChartVisual</code>.',
          ),
        ),
      ]),
      ValueLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options for the values that are displayed in a <code>FunnelChartVisual</code>.',
          ),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The tooltip configuration of a <code>FunnelChartVisual</code>.'),
        ),
      ]),
      DataLabelOptions: v.intersect([
        FunnelChartDataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the data labels.'),
        ),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(
          v.any(),
          v.description('The visual palette configuration of a <code>FunnelChartVisual</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a <code>FunnelChartVisual</code>.'),
)

export type FunnelChartConfigurationSchema = v.InferOutput<typeof FunnelChartConfigurationSchema>

export const FunnelChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        FunnelChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a <code>FunnelChartVisual</code>.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type FunnelChartVisualSchema = v.InferOutput<typeof FunnelChartVisualSchema>

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      XAxis: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is aggregated by category.</p>',
          ),
        ),
      ]),
      YAxis: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is aggregated by category.</p>',
          ),
        ),
      ]),
      Category: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The category field well of a scatter plot.')),
      ]),
      Size: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The size field well of a scatter plot.')),
      ]),
    }),
  ),
  v.description('The aggregated field well of a scatter plot.'),
)

export type ScatterPlotCategoricallyAggregatedFieldWellsSchema = v.InferOutput<
  typeof ScatterPlotCategoricallyAggregatedFieldWellsSchema
>

export const ScatterPlotUnaggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      XAxis: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is a dimension field and cannot be aggregated.</p>',
          ),
        ),
      ]),
      YAxis: v.intersect([
        DimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is a dimension field and cannot be aggregated.</p>',
          ),
        ),
      ]),
      Size: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The size field well of a scatter plot.')),
      ]),
    }),
  ),
  v.description('The unaggregated field wells of a scatter plot.'),
)

export type ScatterPlotUnaggregatedFieldWellsSchema = v.InferOutput<
  typeof ScatterPlotUnaggregatedFieldWellsSchema
>

export const ScatterPlotFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      ScatterPlotCategoricallyAggregatedFieldWells: v.intersect([
        ScatterPlotCategoricallyAggregatedFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated field wells of a scatter plot. Scatter plots that have a field in the category (group/color) field will have aggregated field wells. The x and y-axes of these scatter plots are aggregated by category.',
          ),
        ),
      ]),
      ScatterPlotUnaggregatedFieldWells: v.intersect([
        ScatterPlotUnaggregatedFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unaggregated field wells of a scatter plot. Scatter plots without a category field well have unaggregated field wells. The x and y-axes of these scatter plots are unaggregated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ScatterPlotFieldWellsSchema = v.InferOutput<typeof ScatterPlotFieldWellsSchema>

export const ScatterPlotConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        ScatterPlotFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      XAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's x-axis.",
          ),
        ),
      ]),
      XAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label display options (grid line, range, scale, and axis step) of the scatter plot's x-axis.",
          ),
        ),
      ]),
      YAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's y-axis.",
          ),
        ),
      ]),
      YAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label display options (grid line, range, scale, and axis step) of the scatter plot's y-axis.",
          ),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine if visual data labels are displayed.'),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a scatter plot.'),
)

export type ScatterPlotConfigurationSchema = v.InferOutput<typeof ScatterPlotConfigurationSchema>

export const ScatterPlotVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        ScatterPlotConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type ScatterPlotVisualSchema = v.InferOutput<typeof ScatterPlotVisualSchema>

export const ComboChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The aggregated category field wells of a combo chart.')),
      ]),
      BarValues: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description('The aggregated <code>BarValues</code> field well of a combo chart.'),
        ),
      ]),
      Colors: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The aggregated colors field well of a combo chart.')),
      ]),
      LineValues: v.intersect([
        MeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description('The aggregated <code>LineValues</code> field well of a combo chart.'),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field wells of a combo chart.'),
)

export type ComboChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof ComboChartAggregatedFieldWellsSchema
>

export const ComboChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      ComboChartAggregatedFieldWells: v.intersect([
        ComboChartAggregatedFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The aggregated field wells of a combo chart. Combo charts only have aggregated field wells. Columns in a combo chart are aggregated by category.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ComboChartFieldWellsSchema = v.InferOutput<typeof ComboChartFieldWellsSchema>

export const ComboChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration of the category field well in a combo chart.'),
        ),
      ]),
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The item limit configuration for the category field well of a combo chart.',
          ),
        ),
      ]),
      ColorSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration of the color field well in a combo chart.'),
        ),
      ]),
      ColorItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The item limit configuration of the color field well in a combo chart.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a <code>ComboChartVisual</code>.'),
)

export type ComboChartSortConfigurationSchema = v.InferOutput<
  typeof ComboChartSortConfigurationSchema
>

export const ComboChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        ComboChartFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        ComboChartSortConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration of a <code>ComboChartVisual</code>.'),
        ),
      ]),
      BarsArrangement: v.intersect([
        BarsArrangementSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines the bar arrangement in a combo chart. The following are valid values in this structure:</p> <ul> <li> <p> <code>CLUSTERED</code>: For clustered bar combo charts.</p> </li> <li> <p> <code>STACKED</code>: For stacked bar combo charts.</p> </li> <li> <p> <code>STACKED_PERCENT</code>: Do not use. If you use this value, the operation returns a validation error.</p> </li> </ul>',
          ),
        ),
      ]),
      CategoryAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The category axis of a combo chart.')),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility, and sort icon visibility) of a combo chart category (group/color) field well.',
          ),
        ),
      ]),
      PrimaryYAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label display options (grid line, range, scale, and axis step) of a combo chart's primary y-axis (bar) field well.",
          ),
        ),
      ]),
      PrimaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's primary y-axis (bar) field well.",
          ),
        ),
      ]),
      SecondaryYAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label display options (grid line, range, scale, axis step) of a combo chart's secondary y-axis (line) field well.",
          ),
        ),
      ]),
      SecondaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's secondary y-axis(line) field well.",
          ),
        ),
      ]),
      ColorLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The label options (label text, label visibility, and sort icon visibility) of a combo chart's color field well.",
          ),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      BarDataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a bar in a combo chart.</p>',
          ),
        ),
      ]),
      LineDataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a line in a combo chart.</p>',
          ),
        ),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
      ReferenceLines: v.intersect([
        ReferenceLineListSchema,
        v.pipe(v.any(), v.description('The reference line setup of the visual.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a <code>ComboChartVisual</code>.'),
)

export type ComboChartConfigurationSchema = v.InferOutput<typeof ComboChartConfigurationSchema>

export const ComboChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        ComboChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type ComboChartVisualSchema = v.InferOutput<typeof ComboChartVisualSchema>

export const BoxPlotDimensionFieldListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(1))

export type BoxPlotDimensionFieldListSchema = v.InferOutput<typeof BoxPlotDimensionFieldListSchema>

export const BoxPlotMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(5))

export type BoxPlotMeasureFieldListSchema = v.InferOutput<typeof BoxPlotMeasureFieldListSchema>

export const BoxPlotAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      GroupBy: v.intersect([
        BoxPlotDimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The group by field well of a box plot chart. Values are grouped based on group by fields.',
          ),
        ),
      ]),
      Values: v.intersect([
        BoxPlotMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value field well of a box plot chart. Values are aggregated based on group by fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field well for a box plot.'),
)

export type BoxPlotAggregatedFieldWellsSchema = v.InferOutput<
  typeof BoxPlotAggregatedFieldWellsSchema
>

export const BoxPlotFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      BoxPlotAggregatedFieldWells: v.intersect([
        BoxPlotAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a box plot.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type BoxPlotFieldWellsSchema = v.InferOutput<typeof BoxPlotFieldWellsSchema>

export const BoxPlotSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of a group by fields.')),
      ]),
      PaginationConfiguration: v.intersect([
        PaginationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The pagination configuration of a table visual or box plot.'),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a <code>BoxPlotVisual</code>.'),
)

export type BoxPlotSortConfigurationSchema = v.InferOutput<typeof BoxPlotSortConfigurationSchema>

export const BoxPlotFillStyleSchema = v.picklist(['SOLID', 'TRANSPARENT'])

export type BoxPlotFillStyleSchema = v.InferOutput<typeof BoxPlotFillStyleSchema>

export const BoxPlotStyleOptionsSchema = v.pipe(
  v.partial(
    v.object({
      FillStyle: v.intersect([
        BoxPlotFillStyleSchema,
        v.pipe(v.any(), v.description('The fill styles (solid, transparent) of the box plot.')),
      ]),
    }),
  ),
  v.description('The style options of the box plot.'),
)

export type BoxPlotStyleOptionsSchema = v.InferOutput<typeof BoxPlotStyleOptionsSchema>

export const BoxPlotOptionsSchema = v.pipe(
  v.partial(
    v.object({
      StyleOptions: v.intersect([
        BoxPlotStyleOptionsSchema,
        v.pipe(v.any(), v.description('The style options of the box plot.')),
      ]),
      OutlierVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('Determines the visibility of the outlier in a box plot.')),
      ]),
      AllDataPointsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('Determines the visibility of all data points of the box plot.'),
        ),
      ]),
    }),
  ),
  v.description('The options of a box plot visual.'),
)

export type BoxPlotOptionsSchema = v.InferOutput<typeof BoxPlotOptionsSchema>

export const BoxPlotChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        BoxPlotFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        BoxPlotSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a <code>BoxPlotVisual</code>.')),
      ]),
      BoxPlotOptions: v.intersect([
        BoxPlotOptionsSchema,
        v.pipe(v.any(), v.description('The box plot chart options for a box plot visual')),
      ]),
      CategoryAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label display options (grid line, range, scale, axis step) of a box plot category.',
          ),
        ),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility and sort Icon visibility) of a box plot category.',
          ),
        ),
      ]),
      PrimaryYAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label display options (grid line, range, scale, axis step) of a box plot category.',
          ),
        ),
      ]),
      PrimaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility and sort icon visibility) of a box plot value.',
          ),
        ),
      ]),
      Legend: LegendOptionsSchema,
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip display setup of the visual.')),
      ]),
      ReferenceLines: v.intersect([
        ReferenceLineListSchema,
        v.pipe(v.any(), v.description('The reference line setup of the visual.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a <code>BoxPlotVisual</code>.'),
)

export type BoxPlotChartConfigurationSchema = v.InferOutput<typeof BoxPlotChartConfigurationSchema>

export const BoxPlotVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        BoxPlotChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type BoxPlotVisualSchema = v.InferOutput<typeof BoxPlotVisualSchema>

export const WaterfallChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Categories: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The category field wells of a waterfall visual.')),
      ]),
      Values: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The value field wells of a waterfall visual.')),
      ]),
      Breakdowns: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The breakdown field wells of a waterfall visual.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a waterfall visual.'),
)

export type WaterfallChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof WaterfallChartAggregatedFieldWellsSchema
>

export const WaterfallChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      WaterfallChartAggregatedFieldWells: v.intersect([
        WaterfallChartAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a waterfall visual.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a waterfall visual.'),
)

export type WaterfallChartFieldWellsSchema = v.InferOutput<typeof WaterfallChartFieldWellsSchema>

export const WaterfallChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the category fields.')),
      ]),
      BreakdownItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(v.any(), v.description('The limit on the number of bar groups that are displayed.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a waterfall visual.'),
)

export type WaterfallChartSortConfigurationSchema = v.InferOutput<
  typeof WaterfallChartSortConfigurationSchema
>

export const WaterfallChartOptionsSchema = v.pipe(
  v.partial(
    v.object({
      TotalBarLabel: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('This option determines the total bar label of a waterfall visual.'),
        ),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of a waterfall visual.'),
)

export type WaterfallChartOptionsSchema = v.InferOutput<typeof WaterfallChartOptionsSchema>

export const WaterfallChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        WaterfallChartFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a waterfall visual.')),
      ]),
      SortConfiguration: v.intersect([
        WaterfallChartSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a waterfall visual.')),
      ]),
      WaterfallChartOptions: v.intersect([
        WaterfallChartOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of a waterfall visual.'),
        ),
      ]),
      CategoryAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the category axis label.'),
        ),
      ]),
      CategoryAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the category axis.'),
        ),
      ]),
      PrimaryYAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the y-axis label.'),
        ),
      ]),
      PrimaryYAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the y-axis.'),
        ),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend configuration of a waterfall visual.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(v.any(), v.description('The data label configuration of a waterfall visual.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The visual palette configuration of a waterfall visual.')),
      ]),
    }),
  ),
  v.description('The configuration for a waterfall visual.'),
)

export type WaterfallChartConfigurationSchema = v.InferOutput<
  typeof WaterfallChartConfigurationSchema
>

export const WaterfallVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        WaterfallChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for a waterfall visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type WaterfallVisualSchema = v.InferOutput<typeof WaterfallVisualSchema>

export const HistogramMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type HistogramMeasureFieldListSchema = v.InferOutput<typeof HistogramMeasureFieldListSchema>

export const HistogramAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Values: v.intersect([
        HistogramMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value field wells of a histogram. Values are aggregated by <code>COUNT</code> or <code>DISTINCT_COUNT</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The field well configuration of a histogram.'),
)

export type HistogramAggregatedFieldWellsSchema = v.InferOutput<
  typeof HistogramAggregatedFieldWellsSchema
>

export const HistogramFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      HistogramAggregatedFieldWells: v.intersect([
        HistogramAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a histogram.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a histogram.'),
)

export type HistogramFieldWellsSchema = v.InferOutput<typeof HistogramFieldWellsSchema>

export const HistogramBinTypeSchema = v.picklist(['BIN_COUNT', 'BIN_WIDTH'])

export type HistogramBinTypeSchema = v.InferOutput<typeof HistogramBinTypeSchema>

export const BinCountValueSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type BinCountValueSchema = v.InferOutput<typeof BinCountValueSchema>

export const BinCountOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        BinCountValueSchema,
        v.pipe(v.any(), v.description('The options that determine the bin count value.')),
      ]),
    }),
  ),
  v.description('The options that determine the bin count of a histogram.'),
)

export type BinCountOptionsSchema = v.InferOutput<typeof BinCountOptionsSchema>

export const BinWidthValueSchema = v.pipe(v.number(), v.minValue(0))

export type BinWidthValueSchema = v.InferOutput<typeof BinWidthValueSchema>

export const BinCountLimitSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type BinCountLimitSchema = v.InferOutput<typeof BinCountLimitSchema>

export const BinWidthOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Value: v.intersect([
        BinWidthValueSchema,
        v.pipe(v.any(), v.description('The options that determine the bin width value.')),
      ]),
      BinCountLimit: v.intersect([
        BinCountLimitSchema,
        v.pipe(v.any(), v.description('The options that determine the bin count limit.')),
      ]),
    }),
  ),
  v.description('The options that determine the bin width of a histogram.'),
)

export type BinWidthOptionsSchema = v.InferOutput<typeof BinWidthOptionsSchema>

export const HistogramBinOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SelectedBinType: v.intersect([
        HistogramBinTypeSchema,
        v.pipe(v.any(), v.description('The options that determine the selected bin type.')),
      ]),
      BinCount: v.intersect([
        BinCountOptionsSchema,
        v.pipe(v.any(), v.description('The options that determine the bin count of a histogram.')),
      ]),
      BinWidth: v.intersect([
        BinWidthOptionsSchema,
        v.pipe(v.any(), v.description('The options that determine the bin width of a histogram.')),
      ]),
      StartValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The options that determine the bin start value.')),
      ]),
    }),
  ),
  v.description('The options that determine the presentation of histogram bins.'),
)

export type HistogramBinOptionsSchema = v.InferOutput<typeof HistogramBinOptionsSchema>

export const HistogramConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        HistogramFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a histogram.')),
      ]),
      XAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the x-axis.'),
        ),
      ]),
      XAxisLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the x-axis label.'),
        ),
      ]),
      YAxisDisplayOptions: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of the y-axis.'),
        ),
      ]),
      BinOptions: v.intersect([
        HistogramBinOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The options that determine the presentation of histogram bins.'),
        ),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(v.any(), v.description('The data label configuration of a histogram.')),
      ]),
      Tooltip: v.intersect([
        TooltipOptionsSchema,
        v.pipe(v.any(), v.description('The tooltip configuration of a histogram.')),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The visual palette configuration of a histogram.')),
      ]),
    }),
  ),
  v.description('The configuration for a <code>HistogramVisual</code>.'),
)

export type HistogramConfigurationSchema = v.InferOutput<typeof HistogramConfigurationSchema>

export const HistogramVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        HistogramConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for a <code>HistogramVisual</code>.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type HistogramVisualSchema = v.InferOutput<typeof HistogramVisualSchema>

export const WordCloudDimensionFieldListSchema = v.pipe(
  v.array(DimensionFieldSchema),
  v.maxLength(10),
)

export type WordCloudDimensionFieldListSchema = v.InferOutput<
  typeof WordCloudDimensionFieldListSchema
>

export const WordCloudMeasureFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(1))

export type WordCloudMeasureFieldListSchema = v.InferOutput<typeof WordCloudMeasureFieldListSchema>

export const WordCloudAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      GroupBy: v.intersect([
        WordCloudDimensionFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The group by field well of a word cloud. Values are grouped by group by fields.',
          ),
        ),
      ]),
      Size: v.intersect([
        WordCloudMeasureFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The size field well of a word cloud. Values are aggregated based on group by fields.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field wells of a word cloud.'),
)

export type WordCloudAggregatedFieldWellsSchema = v.InferOutput<
  typeof WordCloudAggregatedFieldWellsSchema
>

export const WordCloudFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      WordCloudAggregatedFieldWells: v.intersect([
        WordCloudAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a word cloud.')),
      ]),
    }),
  ),
  v.description(
    '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type WordCloudFieldWellsSchema = v.InferOutput<typeof WordCloudFieldWellsSchema>

export const WordCloudSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The limit on the number of groups that are displayed in a word cloud.'),
        ),
      ]),
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of group by fields.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a word cloud visual.'),
)

export type WordCloudSortConfigurationSchema = v.InferOutput<
  typeof WordCloudSortConfigurationSchema
>

export const WordCloudWordOrientationSchema = v.picklist(['HORIZONTAL', 'HORIZONTAL_AND_VERTICAL'])

export type WordCloudWordOrientationSchema = v.InferOutput<typeof WordCloudWordOrientationSchema>

export const WordCloudWordScalingSchema = v.picklist(['EMPHASIZE', 'NORMAL'])

export type WordCloudWordScalingSchema = v.InferOutput<typeof WordCloudWordScalingSchema>

export const WordCloudCloudLayoutSchema = v.picklist(['FLUID', 'NORMAL'])

export type WordCloudCloudLayoutSchema = v.InferOutput<typeof WordCloudCloudLayoutSchema>

export const WordCloudWordCasingSchema = v.picklist(['LOWER_CASE', 'EXISTING_CASE'])

export type WordCloudWordCasingSchema = v.InferOutput<typeof WordCloudWordCasingSchema>

export const WordCloudWordPaddingSchema = v.picklist(['NONE', 'SMALL', 'MEDIUM', 'LARGE'])

export type WordCloudWordPaddingSchema = v.InferOutput<typeof WordCloudWordPaddingSchema>

export const WordCloudMaximumStringLengthSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type WordCloudMaximumStringLengthSchema = v.InferOutput<
  typeof WordCloudMaximumStringLengthSchema
>

export const WordCloudOptionsSchema = v.pipe(
  v.partial(
    v.object({
      WordOrientation: v.intersect([
        WordCloudWordOrientationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The word orientation options (horizontal, horizontal_and_vertical) for the words in a word cloud.',
          ),
        ),
      ]),
      WordScaling: v.intersect([
        WordCloudWordScalingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The word scaling options (emphasize, normal) for the words in a word cloud.',
          ),
        ),
      ]),
      CloudLayout: v.intersect([
        WordCloudCloudLayoutSchema,
        v.pipe(v.any(), v.description('The cloud layout options (fluid, normal) of a word cloud.')),
      ]),
      WordCasing: v.intersect([
        WordCloudWordCasingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The word casing options (lower_case, existing_case) for the words in a word cloud.',
          ),
        ),
      ]),
      WordPadding: v.intersect([
        WordCloudWordPaddingSchema,
        v.pipe(
          v.any(),
          v.description(
            'The word padding options (none, small, medium, large) for the words in a word cloud.',
          ),
        ),
      ]),
      MaximumStringLength: v.intersect([
        WordCloudMaximumStringLengthSchema,
        v.pipe(v.any(), v.description('The length limit of each word from 1-100.')),
      ]),
    }),
  ),
  v.description('The word cloud options for a word cloud visual.'),
)

export type WordCloudOptionsSchema = v.InferOutput<typeof WordCloudOptionsSchema>

export const WordCloudChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        WordCloudFieldWellsSchema,
        v.pipe(v.any(), v.description('The field wells of the visual.')),
      ]),
      SortConfiguration: v.intersect([
        WordCloudSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a word cloud visual.')),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The label options (label text, label visibility, and sort icon visibility) for the word cloud category.',
          ),
        ),
      ]),
      WordCloudOptions: v.intersect([
        WordCloudOptionsSchema,
        v.pipe(v.any(), v.description('The options for a word cloud visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a word cloud visual.'),
)

export type WordCloudChartConfigurationSchema = v.InferOutput<
  typeof WordCloudChartConfigurationSchema
>

export const WordCloudVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        WordCloudChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type WordCloudVisualSchema = v.InferOutput<typeof WordCloudVisualSchema>

export const TopBottomRankedComputationResultSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type TopBottomRankedComputationResultSizeSchema = v.InferOutput<
  typeof TopBottomRankedComputationResultSizeSchema
>

export const TopBottomComputationTypeSchema = v.picklist(['TOP', 'BOTTOM'])

export type TopBottomComputationTypeSchema = v.InferOutput<typeof TopBottomComputationTypeSchema>

export const TopBottomRankedComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Category: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The category field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    ResultSize: v.optional(
      v.intersect([
        TopBottomRankedComputationResultSizeSchema,
        v.pipe(v.any(), v.description('The result size of a top and bottom ranked computation.')),
      ]),
    ),
    Type: v.intersect([
      TopBottomComputationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The computation type. Choose one of the following options:</p> <ul> <li> <p>TOP: A top ranked computation.</p> </li> <li> <p>BOTTOM: A bottom ranked computation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The top ranked and bottom ranked computation configuration.'),
)

export type TopBottomRankedComputationSchema = v.InferOutput<
  typeof TopBottomRankedComputationSchema
>

export const TopBottomMoversComputationMoverSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20),
)

export type TopBottomMoversComputationMoverSizeSchema = v.InferOutput<
  typeof TopBottomMoversComputationMoverSizeSchema
>

export const TopBottomSortOrderSchema = v.picklist(['PERCENT_DIFFERENCE', 'ABSOLUTE_DIFFERENCE'])

export type TopBottomSortOrderSchema = v.InferOutput<typeof TopBottomSortOrderSchema>

export const TopBottomMoversComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Category: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The category field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    MoverSize: v.optional(
      v.intersect([
        TopBottomMoversComputationMoverSizeSchema,
        v.pipe(
          v.any(),
          v.description('The mover size setup of the top and bottom movers computation.'),
        ),
      ]),
    ),
    SortOrder: v.optional(
      v.intersect([
        TopBottomSortOrderSchema,
        v.pipe(
          v.any(),
          v.description('The sort order setup of the top and bottom movers computation.'),
        ),
      ]),
    ),
    Type: v.intersect([
      TopBottomComputationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The computation type. Choose from the following options:</p> <ul> <li> <p>TOP: Top movers computation.</p> </li> <li> <p>BOTTOM: Bottom movers computation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The top movers and bottom movers computation setup.'),
)

export type TopBottomMoversComputationSchema = v.InferOutput<
  typeof TopBottomMoversComputationSchema
>

export const TotalAggregationComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Value: v.intersect([
      MeasureFieldSchema,
      v.pipe(v.any(), v.description('The value field that is used in a computation.')),
    ]),
  }),
  v.description('The total aggregation computation configuration.'),
)

export type TotalAggregationComputationSchema = v.InferOutput<
  typeof TotalAggregationComputationSchema
>

export const MaximumMinimumComputationTypeSchema = v.picklist(['MAXIMUM', 'MINIMUM'])

export type MaximumMinimumComputationTypeSchema = v.InferOutput<
  typeof MaximumMinimumComputationTypeSchema
>

export const MaximumMinimumComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    Type: v.intersect([
      MaximumMinimumComputationTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of computation. Choose one of the following options:</p> <ul> <li> <p>MAXIMUM: A maximum computation.</p> </li> <li> <p>MINIMUM: A minimum computation.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('The maximum and minimum computation configuration.'),
)

export type MaximumMinimumComputationSchema = v.InferOutput<typeof MaximumMinimumComputationSchema>

export const MetricComparisonComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    FromValue: v.intersect([
      MeasureFieldSchema,
      v.pipe(
        v.any(),
        v.description('The field that is used in a metric comparison from value setup.'),
      ),
    ]),
    TargetValue: v.intersect([
      MeasureFieldSchema,
      v.pipe(
        v.any(),
        v.description('The field that is used in a metric comparison to value setup.'),
      ),
    ]),
  }),
  v.description('The metric comparison computation configuration.'),
)

export type MetricComparisonComputationSchema = v.InferOutput<
  typeof MetricComparisonComputationSchema
>

export const PeriodOverPeriodComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
  }),
  v.description('The period over period computation configuration.'),
)

export type PeriodOverPeriodComputationSchema = v.InferOutput<
  typeof PeriodOverPeriodComputationSchema
>

export const PeriodToDateComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    PeriodTimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time granularity setup of period to date computation. Choose from the following options:</p> <ul> <li> <p>YEAR: Year to date.</p> </li> <li> <p>MONTH: Month to date.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The period to date computation configuration.'),
)

export type PeriodToDateComputationSchema = v.InferOutput<typeof PeriodToDateComputationSchema>

export const GrowthRatePeriodSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(2),
  v.maxValue(52),
)

export type GrowthRatePeriodSizeSchema = v.InferOutput<typeof GrowthRatePeriodSizeSchema>

export const GrowthRateComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    PeriodSize: v.optional(
      v.intersect([
        GrowthRatePeriodSizeSchema,
        v.pipe(v.any(), v.description('The period size setup of a growth rate computation.')),
      ]),
    ),
  }),
  v.description('The growth rate computation configuration.'),
)

export type GrowthRateComputationSchema = v.InferOutput<typeof GrowthRateComputationSchema>

export const UniqueValuesComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Category: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The category field that is used in a computation.')),
    ]),
  }),
  v.description('The unique values computation configuration.'),
)

export type UniqueValuesComputationSchema = v.InferOutput<typeof UniqueValuesComputationSchema>

export const ForecastComputationSeasonalitySchema = v.picklist(['AUTOMATIC', 'CUSTOM'])

export type ForecastComputationSeasonalitySchema = v.InferOutput<
  typeof ForecastComputationSeasonalitySchema
>

export const ForecastComputationCustomSeasonalityValueSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(180),
)

export type ForecastComputationCustomSeasonalityValueSchema = v.InferOutput<
  typeof ForecastComputationCustomSeasonalityValueSchema
>

export const ForecastComputationSchema = v.pipe(
  v.object({
    ComputationId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for a computation.')),
    ]),
    Name: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('The name of a computation.'))]),
    ),
    Time: v.intersect([
      DimensionFieldSchema,
      v.pipe(v.any(), v.description('The time field that is used in a computation.')),
    ]),
    Value: v.optional(
      v.intersect([
        MeasureFieldSchema,
        v.pipe(v.any(), v.description('The value field that is used in a computation.')),
      ]),
    ),
    PeriodsForward: v.optional(
      v.intersect([
        PeriodsForwardSchema,
        v.pipe(v.any(), v.description('The periods forward setup of a forecast computation.')),
      ]),
    ),
    PeriodsBackward: v.optional(
      v.intersect([
        PeriodsBackwardSchema,
        v.pipe(v.any(), v.description('The periods backward setup of a forecast computation.')),
      ]),
    ),
    UpperBoundary: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The upper boundary setup of a forecast computation.')),
      ]),
    ),
    LowerBoundary: v.optional(
      v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The lower boundary setup of a forecast computation.')),
      ]),
    ),
    PredictionInterval: v.optional(
      v.intersect([
        PredictionIntervalSchema,
        v.pipe(v.any(), v.description('The prediction interval setup of a forecast computation.')),
      ]),
    ),
    Seasonality: v.optional(
      v.intersect([
        ForecastComputationSeasonalitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> </p> </li> <li> <p> <code>CUSTOM</code>: Checks the custom seasonality value.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    CustomSeasonalityValue: v.optional(
      v.intersect([
        ForecastComputationCustomSeasonalityValueSchema,
        v.pipe(
          v.any(),
          v.description('The custom seasonality value setup of a forecast computation.'),
        ),
      ]),
    ),
  }),
  v.description('The forecast computation configuration.'),
)

export type ForecastComputationSchema = v.InferOutput<typeof ForecastComputationSchema>

export const ComputationSchema = v.pipe(
  v.partial(
    v.object({
      TopBottomRanked: v.intersect([
        TopBottomRankedComputationSchema,
        v.pipe(
          v.any(),
          v.description('The top ranked and bottom ranked computation configuration.'),
        ),
      ]),
      TopBottomMovers: v.intersect([
        TopBottomMoversComputationSchema,
        v.pipe(
          v.any(),
          v.description('The top movers and bottom movers computation configuration.'),
        ),
      ]),
      TotalAggregation: v.intersect([
        TotalAggregationComputationSchema,
        v.pipe(v.any(), v.description('The total aggregation computation configuration.')),
      ]),
      MaximumMinimum: v.intersect([
        MaximumMinimumComputationSchema,
        v.pipe(v.any(), v.description('The maximum and minimum computation configuration.')),
      ]),
      MetricComparison: v.intersect([
        MetricComparisonComputationSchema,
        v.pipe(v.any(), v.description('The metric comparison computation configuration.')),
      ]),
      PeriodOverPeriod: v.intersect([
        PeriodOverPeriodComputationSchema,
        v.pipe(v.any(), v.description('The period over period computation configuration.')),
      ]),
      PeriodToDate: v.intersect([
        PeriodToDateComputationSchema,
        v.pipe(
          v.any(),
          v.description('The period to <code>DataSetIdentifier</code> computation configuration.'),
        ),
      ]),
      GrowthRate: v.intersect([
        GrowthRateComputationSchema,
        v.pipe(v.any(), v.description('The growth rate computation configuration.')),
      ]),
      UniqueValues: v.intersect([
        UniqueValuesComputationSchema,
        v.pipe(v.any(), v.description('The unique values computation configuration.')),
      ]),
      Forecast: v.intersect([
        ForecastComputationSchema,
        v.pipe(v.any(), v.description('The forecast computation configuration.')),
      ]),
    }),
  ),
  v.description(
    '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ComputationSchema = v.InferOutput<typeof ComputationSchema>

export const ComputationListSchema = v.pipe(v.array(ComputationSchema), v.maxLength(100))

export type ComputationListSchema = v.InferOutput<typeof ComputationListSchema>

export const NarrativeStringSchema = v.pipe(v.string(), v.maxCodePoints(150000))

export type NarrativeStringSchema = v.InferOutput<typeof NarrativeStringSchema>

export const CustomNarrativeOptionsSchema = v.pipe(
  v.object({
    Narrative: v.intersect([
      NarrativeStringSchema,
      v.pipe(v.any(), v.description('The string input of custom narrative.')),
    ]),
  }),
  v.description('The custom narrative options.'),
)

export type CustomNarrativeOptionsSchema = v.InferOutput<typeof CustomNarrativeOptionsSchema>

export const InsightConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Computations: v.intersect([
        ComputationListSchema,
        v.pipe(v.any(), v.description('The computations configurations of the insight visual')),
      ]),
      CustomNarrative: v.intersect([
        CustomNarrativeOptionsSchema,
        v.pipe(v.any(), v.description('The custom narrative of the insight visual.')),
      ]),
    }),
  ),
  v.description('The configuration of an insight visual.'),
)

export type InsightConfigurationSchema = v.InferOutput<typeof InsightConfigurationSchema>

export const InsightVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    InsightConfiguration: v.optional(
      v.intersect([
        InsightConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of an insight visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    DataSetIdentifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(v.any(), v.description('The dataset that is used in the insight visual.')),
    ]),
  }),
  v.description(
    '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type InsightVisualSchema = v.InferOutput<typeof InsightVisualSchema>

export const SankeyDiagramAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Source: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The source field wells of a sankey diagram.')),
      ]),
      Destination: v.intersect([
        DimensionFieldListSchema,
        v.pipe(v.any(), v.description('The destination field wells of a sankey diagram.')),
      ]),
      Weight: v.intersect([
        MeasureFieldListSchema,
        v.pipe(v.any(), v.description('The weight field wells of a sankey diagram.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a sankey diagram.'),
)

export type SankeyDiagramAggregatedFieldWellsSchema = v.InferOutput<
  typeof SankeyDiagramAggregatedFieldWellsSchema
>

export const SankeyDiagramFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      SankeyDiagramAggregatedFieldWells: v.intersect([
        SankeyDiagramAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a sankey diagram.')),
      ]),
    }),
  ),
  v.description('The field well configuration of a sankey diagram.'),
)

export type SankeyDiagramFieldWellsSchema = v.InferOutput<typeof SankeyDiagramFieldWellsSchema>

export const SankeyDiagramSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      WeightSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The sort configuration of the weight fields.')),
      ]),
      SourceItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on the number of source nodes that are displayed in a sankey diagram.',
          ),
        ),
      ]),
      DestinationItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The limit on the number of destination nodes that are displayed in a sankey diagram.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The sort configuration of a sankey diagram.'),
)

export type SankeyDiagramSortConfigurationSchema = v.InferOutput<
  typeof SankeyDiagramSortConfigurationSchema
>

export const SankeyDiagramChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        SankeyDiagramFieldWellsSchema,
        v.pipe(v.any(), v.description('The field well configuration of a sankey diagram.')),
      ]),
      SortConfiguration: v.intersect([
        SankeyDiagramSortConfigurationSchema,
        v.pipe(v.any(), v.description('The sort configuration of a sankey diagram.')),
      ]),
      DataLabels: v.intersect([
        DataLabelOptionsSchema,
        v.pipe(v.any(), v.description('The data label configuration of a sankey diagram.')),
      ]),
    }),
  ),
  v.description('The configuration of a sankey diagram.'),
)

export type SankeyDiagramChartConfigurationSchema = v.InferOutput<
  typeof SankeyDiagramChartConfigurationSchema
>

export const SankeyDiagramVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        SankeyDiagramChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a sankey diagram.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type SankeyDiagramVisualSchema = v.InferOutput<typeof SankeyDiagramVisualSchema>

export const CustomContentTypeSchema = v.picklist(['IMAGE', 'OTHER_EMBEDDED_CONTENT'])

export type CustomContentTypeSchema = v.InferOutput<typeof CustomContentTypeSchema>

export const CustomContentImageScalingConfigurationSchema = v.picklist([
  'FIT_TO_HEIGHT',
  'FIT_TO_WIDTH',
  'DO_NOT_SCALE',
  'SCALE_TO_VISUAL',
])

export type CustomContentImageScalingConfigurationSchema = v.InferOutput<
  typeof CustomContentImageScalingConfigurationSchema
>

export const CustomContentConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ContentUrl: v.intersect([
        URLOperationTemplateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The input URL that links to the custom content that you want in the custom visual.',
          ),
        ),
      ]),
      ContentType: v.intersect([
        CustomContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content type of the custom content visual. You can use this to have the visual render as an image.',
          ),
        ),
      ]),
      ImageScaling: v.intersect([
        CustomContentImageScalingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sizing options for the size of the custom content visual. This structure is required when the <code>ContentType</code> of the visual is <code>'IMAGE'</code>.",
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a <code>CustomContentVisual</code>.'),
)

export type CustomContentConfigurationSchema = v.InferOutput<
  typeof CustomContentConfigurationSchema
>

export const CustomContentVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        CustomContentConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a <code>CustomContentVisual</code>.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    DataSetIdentifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          "The dataset that is used to create the custom content visual. You can't create a visual without a dataset.",
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type CustomContentVisualSchema = v.InferOutput<typeof CustomContentVisualSchema>

export const EmptyVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    DataSetIdentifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(
        v.any(),
        v.description(
          'The data set that is used in the empty visual. Every visual requires a dataset to render.',
        ),
      ),
    ]),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
  ),
)

export type EmptyVisualSchema = v.InferOutput<typeof EmptyVisualSchema>

export const RadarChartCategoryFieldListSchema = v.pipe(
  v.array(DimensionFieldSchema),
  v.maxLength(1),
)

export type RadarChartCategoryFieldListSchema = v.InferOutput<
  typeof RadarChartCategoryFieldListSchema
>

export const RadarChartColorFieldListSchema = v.pipe(v.array(DimensionFieldSchema), v.maxLength(1))

export type RadarChartColorFieldListSchema = v.InferOutput<typeof RadarChartColorFieldListSchema>

export const RadarChartValuesFieldListSchema = v.pipe(v.array(MeasureFieldSchema), v.maxLength(20))

export type RadarChartValuesFieldListSchema = v.InferOutput<typeof RadarChartValuesFieldListSchema>

export const RadarChartAggregatedFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      Category: v.intersect([
        RadarChartCategoryFieldListSchema,
        v.pipe(v.any(), v.description('The aggregated field well categories of a radar chart.')),
      ]),
      Color: v.intersect([
        RadarChartColorFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color that are assigned to the aggregated field wells of a radar chart.',
          ),
        ),
      ]),
      Values: v.intersect([
        RadarChartValuesFieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values that are assigned to the aggregated field wells of a radar chart.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The aggregated field well configuration of a <code>RadarChartVisual</code>.'),
)

export type RadarChartAggregatedFieldWellsSchema = v.InferOutput<
  typeof RadarChartAggregatedFieldWellsSchema
>

export const RadarChartFieldWellsSchema = v.pipe(
  v.partial(
    v.object({
      RadarChartAggregatedFieldWells: v.intersect([
        RadarChartAggregatedFieldWellsSchema,
        v.pipe(v.any(), v.description('The aggregated field wells of a radar chart visual.')),
      ]),
    }),
  ),
  v.description('The field wells of a radar chart visual.'),
)

export type RadarChartFieldWellsSchema = v.InferOutput<typeof RadarChartFieldWellsSchema>

export const RadarChartSortConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      CategorySort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The category sort options of a radar chart.')),
      ]),
      CategoryItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(v.any(), v.description('The category items limit for a radar chart.')),
      ]),
      ColorSort: v.intersect([
        FieldSortOptionsListSchema,
        v.pipe(v.any(), v.description('The color sort configuration of a radar chart.')),
      ]),
      ColorItemsLimit: v.intersect([
        ItemsLimitConfigurationSchema,
        v.pipe(v.any(), v.description('The color items limit of a radar chart.')),
      ]),
    }),
  ),
  v.description('The sort configuration of a <code>RadarChartVisual</code>.'),
)

export type RadarChartSortConfigurationSchema = v.InferOutput<
  typeof RadarChartSortConfigurationSchema
>

export const RadarChartShapeSchema = v.picklist(['CIRCLE', 'POLYGON'])

export type RadarChartShapeSchema = v.InferOutput<typeof RadarChartShapeSchema>

export const RadarChartAreaStyleSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility settings of a radar chart.')),
      ]),
    }),
  ),
  v.description('The configured style settings of a radar chart.'),
)

export type RadarChartAreaStyleSettingsSchema = v.InferOutput<
  typeof RadarChartAreaStyleSettingsSchema
>

export const RadarChartSeriesSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AreaStyleSettings: v.intersect([
        RadarChartAreaStyleSettingsSchema,
        v.pipe(v.any(), v.description('The area style settings of a radar chart.')),
      ]),
    }),
  ),
  v.description('The series settings of a radar chart.'),
)

export type RadarChartSeriesSettingsSchema = v.InferOutput<typeof RadarChartSeriesSettingsSchema>

export const RadarChartStartAngleSchema = v.pipe(v.number(), v.minValue(-360), v.maxValue(360))

export type RadarChartStartAngleSchema = v.InferOutput<typeof RadarChartStartAngleSchema>

export const RadarChartConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FieldWells: v.intersect([
        RadarChartFieldWellsSchema,
        v.pipe(
          v.any(),
          v.description('The field well configuration of a <code>RadarChartVisual</code>.'),
        ),
      ]),
      SortConfiguration: v.intersect([
        RadarChartSortConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The sort configuration of a <code>RadarChartVisual</code>.'),
        ),
      ]),
      Shape: v.intersect([
        RadarChartShapeSchema,
        v.pipe(v.any(), v.description('The shape of the radar chart.')),
      ]),
      BaseSeriesSettings: v.intersect([
        RadarChartSeriesSettingsSchema,
        v.pipe(v.any(), v.description('The base sreies settings of a radar chart.')),
      ]),
      StartAngle: v.intersect([
        RadarChartStartAngleSchema,
        v.pipe(v.any(), v.description("The start angle of a radar chart's axis.")),
      ]),
      VisualPalette: v.intersect([
        VisualPaletteSchema,
        v.pipe(v.any(), v.description('The palette (chart color) display setup of the visual.')),
      ]),
      AlternateBandColorsVisibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines the visibility of the colors of alternatign bands in a radar chart.',
          ),
        ),
      ]),
      AlternateBandEvenColor: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('The color of the even-numbered alternate bands of a radar chart.'),
        ),
      ]),
      AlternateBandOddColor: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('The color of the odd-numbered alternate bands of a radar chart.'),
        ),
      ]),
      CategoryAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The category axis of a radar chart.')),
      ]),
      CategoryLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(v.any(), v.description('The category label options of a radar chart.')),
      ]),
      ColorAxis: v.intersect([
        AxisDisplayOptionsSchema,
        v.pipe(v.any(), v.description('The color axis of a radar chart.')),
      ]),
      ColorLabelOptions: v.intersect([
        ChartAxisLabelOptionsSchema,
        v.pipe(v.any(), v.description('The color label options of a radar chart.')),
      ]),
      Legend: v.intersect([
        LegendOptionsSchema,
        v.pipe(v.any(), v.description('The legend display setup of the visual.')),
      ]),
    }),
  ),
  v.description('The configuration of a <code>RadarChartVisual</code>.'),
)

export type RadarChartConfigurationSchema = v.InferOutput<typeof RadarChartConfigurationSchema>

export const RadarChartVisualSchema = v.pipe(
  v.object({
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        ),
      ),
    ]),
    Title: v.optional(
      v.intersect([
        VisualTitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The title that is displayed on the visual.')),
      ]),
    ),
    Subtitle: v.optional(
      v.intersect([
        VisualSubtitleLabelOptionsSchema,
        v.pipe(v.any(), v.description('The subtitle that is displayed on the visual.')),
      ]),
    ),
    ChartConfiguration: v.optional(
      v.intersect([
        RadarChartConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration settings of the visual.')),
      ]),
    ),
    Actions: v.optional(
      v.intersect([
        VisualCustomActionListSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom actions that are configured for a visual.'),
        ),
      ]),
    ),
    ColumnHierarchies: v.optional(
      v.intersect([
        ColumnHierarchyListSchema,
        v.pipe(
          v.any(),
          v.description('The column hierarchy that is used during drill-downs and drill-ups.'),
        ),
      ]),
    ),
  }),
  v.description('A radar chart visual.'),
)

export type RadarChartVisualSchema = v.InferOutput<typeof RadarChartVisualSchema>

export const VisualSchema = v.pipe(
  v.partial(
    v.object({
      TableVisual: v.intersect([
        TableVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      PivotTableVisual: v.intersect([
        PivotTableVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      BarChartVisual: v.intersect([
        BarChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A bar chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      KPIVisual: v.intersect([
        KPIVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      PieChartVisual: v.intersect([
        PieChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A pie or donut chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      GaugeChartVisual: v.intersect([
        GaugeChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      LineChartVisual: v.intersect([
        LineChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      HeatMapVisual: v.intersect([
        HeatMapVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      TreeMapVisual: v.intersect([
        TreeMapVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      GeospatialMapVisual: v.intersect([
        GeospatialMapVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      FilledMapVisual: v.intersect([
        FilledMapVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      FunnelChartVisual: v.intersect([
        FunnelChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      ScatterPlotVisual: v.intersect([
        ScatterPlotVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      ComboChartVisual: v.intersect([
        ComboChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A combo chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      BoxPlotVisual: v.intersect([
        BoxPlotVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      WaterfallVisual: v.intersect([
        WaterfallVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      HistogramVisual: v.intersect([
        HistogramVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      WordCloudVisual: v.intersect([
        WordCloudVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      InsightVisual: v.intersect([
        InsightVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      SankeyDiagramVisual: v.intersect([
        SankeyDiagramVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      CustomContentVisual: v.intersect([
        CustomContentVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      EmptyVisual: v.intersect([
        EmptyVisualSchema,
        v.pipe(v.any(), v.description('An empty visual.')),
      ]),
      RadarChartVisual: v.intersect([
        RadarChartVisualSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A radar chart visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/radar-chart.html">Using radar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type VisualSchema = v.InferOutput<typeof VisualSchema>

export const VisualListSchema = v.pipe(v.array(VisualSchema), v.maxLength(30))

export type VisualListSchema = v.InferOutput<typeof VisualListSchema>

export const SheetTextBoxContentSchema = v.pipe(v.string(), v.maxCodePoints(150000))

export type SheetTextBoxContentSchema = v.InferOutput<typeof SheetTextBoxContentSchema>

export const SheetTextBoxSchema = v.pipe(
  v.object({
    SheetTextBoxId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for a text box. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have text boxes that share identifiers.',
        ),
      ),
    ]),
    Content: v.optional(
      v.intersect([
        SheetTextBoxContentSchema,
        v.pipe(v.any(), v.description('The content that is displayed in the text box.')),
      ]),
    ),
  }),
  v.description('A text box.'),
)

export type SheetTextBoxSchema = v.InferOutput<typeof SheetTextBoxSchema>

export const SheetTextBoxListSchema = v.pipe(v.array(SheetTextBoxSchema), v.maxLength(100))

export type SheetTextBoxListSchema = v.InferOutput<typeof SheetTextBoxListSchema>

export const LayoutElementTypeSchema = v.picklist([
  'VISUAL',
  'FILTER_CONTROL',
  'PARAMETER_CONTROL',
  'TEXT_BOX',
])

export type LayoutElementTypeSchema = v.InferOutput<typeof LayoutElementTypeSchema>

export const GridLayoutElementColumnIndexSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(35),
)

export type GridLayoutElementColumnIndexSchema = v.InferOutput<
  typeof GridLayoutElementColumnIndexSchema
>

export const GridLayoutElementColumnSpanSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(36),
)

export type GridLayoutElementColumnSpanSchema = v.InferOutput<
  typeof GridLayoutElementColumnSpanSchema
>

export const GridLayoutElementRowIndexSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(9009),
)

export type GridLayoutElementRowIndexSchema = v.InferOutput<typeof GridLayoutElementRowIndexSchema>

export const GridLayoutElementRowSpanSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(21),
)

export type GridLayoutElementRowSpanSchema = v.InferOutput<typeof GridLayoutElementRowSpanSchema>

export const GridLayoutElementSchema = v.pipe(
  v.object({
    ElementId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for an element within a grid layout.')),
    ]),
    ElementType: v.intersect([
      LayoutElementTypeSchema,
      v.pipe(v.any(), v.description('The type of element.')),
    ]),
    ColumnIndex: v.optional(
      v.intersect([
        GridLayoutElementColumnIndexSchema,
        v.pipe(v.any(), v.description('The column index for the upper left corner of an element.')),
      ]),
    ),
    ColumnSpan: v.intersect([
      GridLayoutElementColumnSpanSchema,
      v.pipe(
        v.any(),
        v.description('The width of a grid element expressed as a number of grid columns.'),
      ),
    ]),
    RowIndex: v.optional(
      v.intersect([
        GridLayoutElementRowIndexSchema,
        v.pipe(v.any(), v.description('The row index for the upper left corner of an element.')),
      ]),
    ),
    RowSpan: v.intersect([
      GridLayoutElementRowSpanSchema,
      v.pipe(
        v.any(),
        v.description('The height of a grid element expressed as a number of grid rows.'),
      ),
    ]),
  }),
  v.description('An element within a grid layout.'),
)

export type GridLayoutElementSchema = v.InferOutput<typeof GridLayoutElementSchema>

export const GridLayoutElementListSchema = v.pipe(
  v.array(GridLayoutElementSchema),
  v.maxLength(430),
)

export type GridLayoutElementListSchema = v.InferOutput<typeof GridLayoutElementListSchema>

export const ResizeOptionSchema = v.picklist(['FIXED', 'RESPONSIVE'])

export type ResizeOptionSchema = v.InferOutput<typeof ResizeOptionSchema>

export const GridLayoutScreenCanvasSizeOptionsSchema = v.pipe(
  v.object({
    ResizeOption: v.intersect([
      ResizeOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This value determines the layout behavior when the viewport is resized.</p> <ul> <li> <p> <code>FIXED</code>: A fixed width will be used when optimizing the layout. In the Amazon QuickSight console, this option is called <code>Classic</code>.</p> </li> <li> <p> <code>RESPONSIVE</code>: The width of the canvas will be responsive and optimized to the view port. In the Amazon QuickSight console, this option is called <code>Tiled</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    OptimizedViewPortWidth: v.optional(
      v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            'The width that the view port will be optimized for when the layout renders.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The options that determine the sizing of the canvas used in a grid layout.'),
)

export type GridLayoutScreenCanvasSizeOptionsSchema = v.InferOutput<
  typeof GridLayoutScreenCanvasSizeOptionsSchema
>

export const GridLayoutCanvasSizeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ScreenCanvasSizeOptions: v.intersect([
        GridLayoutScreenCanvasSizeOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the sizing of the canvas used in a grid layout.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration options for the canvas of a grid layout.'),
)

export type GridLayoutCanvasSizeOptionsSchema = v.InferOutput<
  typeof GridLayoutCanvasSizeOptionsSchema
>

export const GridLayoutConfigurationSchema = v.pipe(
  v.object({
    Elements: v.intersect([
      GridLayoutElementListSchema,
      v.pipe(v.any(), v.description('The elements that are included in a grid layout.')),
    ]),
    CanvasSizeOptions: v.optional(GridLayoutCanvasSizeOptionsSchema),
  }),
  v.description(
    '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
  ),
)

export type GridLayoutConfigurationSchema = v.InferOutput<typeof GridLayoutConfigurationSchema>

export const UnlimitedPixelLengthSchema = v.pipe(
  v.string(),
  v.description(
    'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
  ),
)

export type UnlimitedPixelLengthSchema = v.InferOutput<typeof UnlimitedPixelLengthSchema>

export const SheetElementConfigurationOverridesSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether or not the overrides are visible. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code> </p> </li> <li> <p> <code>HIDDEN</code> </p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The override configuration of the rendering rules of a sheet.'),
)

export type SheetElementConfigurationOverridesSchema = v.InferOutput<
  typeof SheetElementConfigurationOverridesSchema
>

export const SheetElementRenderingRuleSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression of the rendering rules of a sheet.')),
    ]),
    ConfigurationOverrides: v.intersect([
      SheetElementConfigurationOverridesSchema,
      v.pipe(
        v.any(),
        v.description('The override configuration of the rendering rules of a sheet.'),
      ),
    ]),
  }),
  v.description('The rendering rules of a sheet that uses a free-form layout.'),
)

export type SheetElementRenderingRuleSchema = v.InferOutput<typeof SheetElementRenderingRuleSchema>

export const SheetElementRenderingRuleListSchema = v.pipe(
  v.array(SheetElementRenderingRuleSchema),
  v.maxLength(10000),
)

export type SheetElementRenderingRuleListSchema = v.InferOutput<
  typeof SheetElementRenderingRuleListSchema
>

export const FreeFormLayoutElementBorderStyleSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The border visibility of a free-form layout element.')),
      ]),
      Color: v.intersect([
        HexColorWithTransparencySchema,
        v.pipe(v.any(), v.description('The border color of a free-form layout element.')),
      ]),
    }),
  ),
  v.description('The background style configuration of a free-form layout element.'),
)

export type FreeFormLayoutElementBorderStyleSchema = v.InferOutput<
  typeof FreeFormLayoutElementBorderStyleSchema
>

export const FreeFormLayoutElementBackgroundStyleSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The background visibility of a free-form layout element.')),
      ]),
      Color: v.intersect([
        HexColorWithTransparencySchema,
        v.pipe(v.any(), v.description('The background color of a free-form layout element.')),
      ]),
    }),
  ),
  v.description('The background style configuration of a free-form layout element.'),
)

export type FreeFormLayoutElementBackgroundStyleSchema = v.InferOutput<
  typeof FreeFormLayoutElementBackgroundStyleSchema
>

export const LoadingAnimationSchema = v.pipe(
  v.partial(
    v.object({
      Visibility: v.intersect([
        VisibilitySchema,
        v.pipe(
          v.any(),
          v.description('The visibility configuration of <code>LoadingAnimation</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The configuration of loading animation in free-form layout. '),
)

export type LoadingAnimationSchema = v.InferOutput<typeof LoadingAnimationSchema>

export const FreeFormLayoutElementSchema = v.pipe(
  v.object({
    ElementId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('A unique identifier for an element within a free-form layout.'),
      ),
    ]),
    ElementType: v.intersect([
      LayoutElementTypeSchema,
      v.pipe(v.any(), v.description('The type of element.')),
    ]),
    XAxisLocation: v.intersect([
      PixelLengthSchema,
      v.pipe(v.any(), v.description('The x-axis coordinate of the element.')),
    ]),
    YAxisLocation: v.intersect([
      UnlimitedPixelLengthSchema,
      v.pipe(v.any(), v.description('The y-axis coordinate of the element.')),
    ]),
    Width: v.intersect([
      PixelLengthSchema,
      v.pipe(v.any(), v.description('The width of an element within a free-form layout.')),
    ]),
    Height: v.intersect([
      PixelLengthSchema,
      v.pipe(v.any(), v.description('The height of an element within a free-form layout.')),
    ]),
    Visibility: v.optional(
      v.intersect([
        VisibilitySchema,
        v.pipe(v.any(), v.description('The visibility of an element within a free-form layout.')),
      ]),
    ),
    RenderingRules: v.optional(
      v.intersect([
        SheetElementRenderingRuleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rendering rules that determine when an element should be displayed within a free-form layout.',
          ),
        ),
      ]),
    ),
    BorderStyle: v.optional(
      v.intersect([
        FreeFormLayoutElementBorderStyleSchema,
        v.pipe(
          v.any(),
          v.description('The border style configuration of a free-form layout element.'),
        ),
      ]),
    ),
    SelectedBorderStyle: v.optional(
      v.intersect([
        FreeFormLayoutElementBorderStyleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The border style configuration of a free-form layout element. This border style is used when the element is selected.',
          ),
        ),
      ]),
    ),
    BackgroundStyle: v.optional(
      v.intersect([
        FreeFormLayoutElementBackgroundStyleSchema,
        v.pipe(
          v.any(),
          v.description('The background style configuration of a free-form layout element.'),
        ),
      ]),
    ),
    LoadingAnimation: v.optional(
      v.intersect([
        LoadingAnimationSchema,
        v.pipe(
          v.any(),
          v.description('The loading animation configuration of a free-form layout element.'),
        ),
      ]),
    ),
  }),
  v.description('An element within a free-form layout.'),
)

export type FreeFormLayoutElementSchema = v.InferOutput<typeof FreeFormLayoutElementSchema>

export const FreeFromLayoutElementListSchema = v.pipe(
  v.array(FreeFormLayoutElementSchema),
  v.maxLength(430),
)

export type FreeFromLayoutElementListSchema = v.InferOutput<typeof FreeFromLayoutElementListSchema>

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = v.pipe(
  v.object({
    OptimizedViewPortWidth: v.intersect([
      PixelLengthSchema,
      v.pipe(
        v.any(),
        v.description(
          'The width that the view port will be optimized for when the layout renders.',
        ),
      ),
    ]),
  }),
  v.description('The options that determine the sizing of the canvas used in a free-form layout.'),
)

export type FreeFormLayoutScreenCanvasSizeOptionsSchema = v.InferOutput<
  typeof FreeFormLayoutScreenCanvasSizeOptionsSchema
>

export const FreeFormLayoutCanvasSizeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ScreenCanvasSizeOptions: v.intersect([
        FreeFormLayoutScreenCanvasSizeOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the sizing of the canvas used in a free-form layout.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Configuration options for the canvas of a free-form layout.'),
)

export type FreeFormLayoutCanvasSizeOptionsSchema = v.InferOutput<
  typeof FreeFormLayoutCanvasSizeOptionsSchema
>

export const FreeFormLayoutConfigurationSchema = v.pipe(
  v.object({
    Elements: v.intersect([
      FreeFromLayoutElementListSchema,
      v.pipe(v.any(), v.description('The elements that are included in a free-form layout.')),
    ]),
    CanvasSizeOptions: v.optional(FreeFormLayoutCanvasSizeOptionsSchema),
  }),
  v.description('The configuration of a free-form layout.'),
)

export type FreeFormLayoutConfigurationSchema = v.InferOutput<
  typeof FreeFormLayoutConfigurationSchema
>

export const FreeFormSectionLayoutConfigurationSchema = v.pipe(
  v.object({
    Elements: v.intersect([
      FreeFromLayoutElementListSchema,
      v.pipe(v.any(), v.description('The elements that are included in the free-form layout.')),
    ]),
  }),
  v.description('The free-form layout configuration of a section.'),
)

export type FreeFormSectionLayoutConfigurationSchema = v.InferOutput<
  typeof FreeFormSectionLayoutConfigurationSchema
>

export const SectionLayoutConfigurationSchema = v.pipe(
  v.object({
    FreeFormLayout: v.intersect([
      FreeFormSectionLayoutConfigurationSchema,
      v.pipe(v.any(), v.description('The free-form layout configuration of a section.')),
    ]),
  }),
  v.description('The layout configuration of a section.'),
)

export type SectionLayoutConfigurationSchema = v.InferOutput<
  typeof SectionLayoutConfigurationSchema
>

export const LengthSchema = v.pipe(
  v.string(),
  v.description('String based length that is composed of value and unit'),
)

export type LengthSchema = v.InferOutput<typeof LengthSchema>

export const SpacingSchema = v.pipe(
  v.partial(
    v.object({
      Top: v.intersect([LengthSchema, v.pipe(v.any(), v.description('Define the top spacing.'))]),
      Bottom: v.intersect([
        LengthSchema,
        v.pipe(v.any(), v.description('Define the bottom spacing.')),
      ]),
      Left: v.intersect([LengthSchema, v.pipe(v.any(), v.description('Define the left spacing.'))]),
      Right: v.intersect([
        LengthSchema,
        v.pipe(v.any(), v.description('Define the right spacing.')),
      ]),
    }),
  ),
  v.description('The configuration of spacing (often a margin or padding).'),
)

export type SpacingSchema = v.InferOutput<typeof SpacingSchema>

export const SectionStyleSchema = v.pipe(
  v.partial(
    v.object({
      Height: v.intersect([
        PixelLengthSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The height of a section.</p> <p>Heights can only be defined for header and footer sections. The default height margin is 0.5 inches. </p>',
          ),
        ),
      ]),
      Padding: v.intersect([
        SpacingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The spacing between section content and its top, bottom, left, and right edges.</p> <p>There is no padding by default.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The options that style a section.'),
)

export type SectionStyleSchema = v.InferOutput<typeof SectionStyleSchema>

export const HeaderFooterSectionConfigurationSchema = v.pipe(
  v.object({
    SectionId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the header or footer section.')),
    ]),
    Layout: v.intersect([
      SectionLayoutConfigurationSchema,
      v.pipe(v.any(), v.description('The layout configuration of the header or footer section.')),
    ]),
    Style: v.optional(
      v.intersect([
        SectionStyleSchema,
        v.pipe(v.any(), v.description('The style options of a header or footer section.')),
      ]),
    ),
  }),
  v.description('The configuration of a header or footer section.'),
)

export type HeaderFooterSectionConfigurationSchema = v.InferOutput<
  typeof HeaderFooterSectionConfigurationSchema
>

export const HeaderFooterSectionConfigurationListSchema = v.pipe(
  v.array(HeaderFooterSectionConfigurationSchema),
  v.maxLength(1),
)

export type HeaderFooterSectionConfigurationListSchema = v.InferOutput<
  typeof HeaderFooterSectionConfigurationListSchema
>

export const BodySectionContentSchema = v.pipe(
  v.partial(
    v.object({
      Layout: v.intersect([
        SectionLayoutConfigurationSchema,
        v.pipe(v.any(), v.description('The layout configuration of a body section.')),
      ]),
    }),
  ),
  v.description('The configuration of content in a body section.'),
)

export type BodySectionContentSchema = v.InferOutput<typeof BodySectionContentSchema>

export const SectionPageBreakStatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type SectionPageBreakStatusSchema = v.InferOutput<typeof SectionPageBreakStatusSchema>

export const SectionAfterPageBreakSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        SectionPageBreakStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The option that enables or disables a page break at the end of a section.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The configuration of a page break after a section.'),
)

export type SectionAfterPageBreakSchema = v.InferOutput<typeof SectionAfterPageBreakSchema>

export const SectionPageBreakConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      After: v.intersect([
        SectionAfterPageBreakSchema,
        v.pipe(v.any(), v.description('The configuration of a page break after a section.')),
      ]),
    }),
  ),
  v.description('The configuration of a page break for a section.'),
)

export type SectionPageBreakConfigurationSchema = v.InferOutput<
  typeof SectionPageBreakConfigurationSchema
>

export const BodySectionConfigurationSchema = v.pipe(
  v.object({
    SectionId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of a body section.')),
    ]),
    Content: v.intersect([
      BodySectionContentSchema,
      v.pipe(v.any(), v.description('The configuration of content in a body section.')),
    ]),
    Style: v.optional(
      v.intersect([
        SectionStyleSchema,
        v.pipe(v.any(), v.description('The style options of a body section.')),
      ]),
    ),
    PageBreakConfiguration: v.optional(
      v.intersect([
        SectionPageBreakConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration of a page break for a section.')),
      ]),
    ),
  }),
  v.description('The configuration of a body section.'),
)

export type BodySectionConfigurationSchema = v.InferOutput<typeof BodySectionConfigurationSchema>

export const BodySectionConfigurationListSchema = v.pipe(
  v.array(BodySectionConfigurationSchema),
  v.maxLength(28),
)

export type BodySectionConfigurationListSchema = v.InferOutput<
  typeof BodySectionConfigurationListSchema
>

export const PaperSizeSchema = v.picklist([
  'US_LETTER',
  'US_LEGAL',
  'US_TABLOID_LEDGER',
  'A0',
  'A1',
  'A2',
  'A3',
  'A4',
  'A5',
  'JIS_B4',
  'JIS_B5',
])

export type PaperSizeSchema = v.InferOutput<typeof PaperSizeSchema>

export const PaperOrientationSchema = v.picklist(['PORTRAIT', 'LANDSCAPE'])

export type PaperOrientationSchema = v.InferOutput<typeof PaperOrientationSchema>

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      PaperSize: v.intersect([
        PaperSizeSchema,
        v.pipe(v.any(), v.description('The paper size that is used to define canvas dimensions.')),
      ]),
      PaperOrientation: v.intersect([
        PaperOrientationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The paper orientation that is used to define canvas dimensions. Choose one of the following options:</p> <ul> <li> <p>PORTRAIT</p> </li> <li> <p>LANDSCAPE</p> </li> </ul>',
          ),
        ),
      ]),
      PaperMargin: v.intersect([
        SpacingSchema,
        v.pipe(
          v.any(),
          v.description(
            'Defines the spacing between the canvas content and the top, bottom, left, and right edges.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The options for a paper canvas of a section-based layout.'),
)

export type SectionBasedLayoutPaperCanvasSizeOptionsSchema = v.InferOutput<
  typeof SectionBasedLayoutPaperCanvasSizeOptionsSchema
>

export const SectionBasedLayoutCanvasSizeOptionsSchema = v.pipe(
  v.partial(
    v.object({
      PaperCanvasSizeOptions: v.intersect([
        SectionBasedLayoutPaperCanvasSizeOptionsSchema,
        v.pipe(v.any(), v.description('The options for a paper canvas of a section-based layout.')),
      ]),
    }),
  ),
  v.description('The options for the canvas of a section-based layout.'),
)

export type SectionBasedLayoutCanvasSizeOptionsSchema = v.InferOutput<
  typeof SectionBasedLayoutCanvasSizeOptionsSchema
>

export const SectionBasedLayoutConfigurationSchema = v.pipe(
  v.object({
    HeaderSections: v.intersect([
      HeaderFooterSectionConfigurationListSchema,
      v.pipe(v.any(), v.description('A list of header section configurations.')),
    ]),
    BodySections: v.intersect([
      BodySectionConfigurationListSchema,
      v.pipe(v.any(), v.description('A list of body section configurations.')),
    ]),
    FooterSections: v.intersect([
      HeaderFooterSectionConfigurationListSchema,
      v.pipe(v.any(), v.description('A list of footer section configurations.')),
    ]),
    CanvasSizeOptions: v.intersect([
      SectionBasedLayoutCanvasSizeOptionsSchema,
      v.pipe(v.any(), v.description('The options for the canvas of a section-based layout.')),
    ]),
  }),
  v.description('The configuration for a section-based layout.'),
)

export type SectionBasedLayoutConfigurationSchema = v.InferOutput<
  typeof SectionBasedLayoutConfigurationSchema
>

export const LayoutConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      GridLayout: v.intersect([
        GridLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A type of layout that can be used on a sheet. In a grid layout, visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size. A grid layout can be configured to behave in one of two ways when the viewport is resized: <code>FIXED</code> or <code>RESPONSIVE</code>.',
          ),
        ),
      ]),
      FreeFormLayout: v.intersect([
        FreeFormLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A free-form is optimized for a fixed width and has more control over the exact placement of layout elements.',
          ),
        ),
      ]),
      SectionBasedLayout: v.intersect([
        SectionBasedLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A section based layout organizes visuals into multiple sections and has customized header, footer and page break.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type LayoutConfigurationSchema = v.InferOutput<typeof LayoutConfigurationSchema>

export const LayoutSchema = v.pipe(
  v.object({
    Configuration: v.intersect([
      LayoutConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The configuration that determines what the type of layout for a sheet.'),
      ),
    ]),
  }),
  v.description(
    '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type LayoutSchema = v.InferOutput<typeof LayoutSchema>

export const LayoutListSchema = v.pipe(v.array(LayoutSchema), v.length(1))

export type LayoutListSchema = v.InferOutput<typeof LayoutListSchema>

export const SheetControlLayoutConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      GridLayout: v.intersect([
        GridLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that determines the elements and canvas size options of sheet control.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration that determines the elements and canvas size options of sheet control.',
  ),
)

export type SheetControlLayoutConfigurationSchema = v.InferOutput<
  typeof SheetControlLayoutConfigurationSchema
>

export const SheetControlLayoutSchema = v.pipe(
  v.object({
    Configuration: v.intersect([
      SheetControlLayoutConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration that determines the elements and canvas size options of sheet control.',
        ),
      ),
    ]),
  }),
  v.description('A grid layout to define the placement of sheet control.'),
)

export type SheetControlLayoutSchema = v.InferOutput<typeof SheetControlLayoutSchema>

export const SheetControlLayoutListSchema = v.pipe(
  v.array(SheetControlLayoutSchema),
  v.minLength(0),
  v.maxLength(1),
)

export type SheetControlLayoutListSchema = v.InferOutput<typeof SheetControlLayoutListSchema>

export const SheetContentTypeSchema = v.picklist(['PAGINATED', 'INTERACTIVE'])

export type SheetContentTypeSchema = v.InferOutput<typeof SheetContentTypeSchema>

export const SheetDefinitionSchema = v.pipe(
  v.object({
    SheetId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of a sheet.')),
    ]),
    Title: v.optional(
      v.intersect([SheetTitleSchema, v.pipe(v.any(), v.description('The title of the sheet.'))]),
    ),
    Description: v.optional(
      v.intersect([
        SheetDescriptionSchema,
        v.pipe(v.any(), v.description('A description of the sheet.')),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        SheetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
          ),
        ),
      ]),
    ),
    ParameterControls: v.optional(
      v.intersect([
        ParameterControlListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of parameter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-controls.html">Using a Control with a Parameter in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    FilterControls: v.optional(
      v.intersect([
        FilterControlListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of filter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filter-controls.html">Adding filter controls to analysis sheets</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Visuals: v.optional(
      v.intersect([
        VisualListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the visuals that are on a sheet. Visual placement is determined by the layout of the sheet.',
          ),
        ),
      ]),
    ),
    TextBoxes: v.optional(
      v.intersect([
        SheetTextBoxListSchema,
        v.pipe(v.any(), v.description('The text boxes that are on a sheet.')),
      ]),
    ),
    Layouts: v.optional(
      v.intersect([
        LayoutListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Layouts define how the components of a sheet are arranged.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    SheetControlLayouts: v.optional(
      v.intersect([
        SheetControlLayoutListSchema,
        v.pipe(v.any(), v.description('The control layouts of the sheet.')),
      ]),
    ),
    ContentType: v.optional(
      v.intersect([
        SheetContentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The layout content type of the sheet. Choose one of the following options:</p> <ul> <li> <p> <code>PAGINATED</code>: Creates a sheet for a paginated report.</p> </li> <li> <p> <code>INTERACTIVE</code>: Creates a sheet for an interactive dashboard.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
  ),
)

export type SheetDefinitionSchema = v.InferOutput<typeof SheetDefinitionSchema>

export const SheetDefinitionListSchema = v.pipe(v.array(SheetDefinitionSchema), v.maxLength(20))

export type SheetDefinitionListSchema = v.InferOutput<typeof SheetDefinitionListSchema>

export const CalculatedFieldSchema = v.pipe(
  v.object({
    DataSetIdentifier: v.intersect([
      DataSetIdentifierSchema,
      v.pipe(v.any(), v.description('The data set that is used in this calculated field.')),
    ]),
    Name: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the calculated field.')),
    ]),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression of the calculated field.')),
    ]),
  }),
  v.description('The calculated field of an analysis.'),
)

export type CalculatedFieldSchema = v.InferOutput<typeof CalculatedFieldSchema>

export const CalculatedFieldsSchema = v.pipe(v.array(CalculatedFieldSchema), v.maxLength(100))

export type CalculatedFieldsSchema = v.InferOutput<typeof CalculatedFieldsSchema>

export const ParameterValueTypeSchema = v.picklist(['MULTI_VALUED', 'SINGLE_VALUED'])

export type ParameterValueTypeSchema = v.InferOutput<typeof ParameterValueTypeSchema>

export const DynamicDefaultValueSchema = v.pipe(
  v.object({
    UserNameColumn: v.optional(
      v.intersect([
        ColumnIdentifierSchema,
        v.pipe(v.any(), v.description('The column that contains the username.')),
      ]),
    ),
    GroupNameColumn: v.optional(
      v.intersect([
        ColumnIdentifierSchema,
        v.pipe(v.any(), v.description('The column that contains the group name.')),
      ]),
    ),
    DefaultValueColumn: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that contains the default value of each user or group.'),
      ),
    ]),
  }),
  v.description('Defines different defaults to the users or groups based on mapping.'),
)

export type DynamicDefaultValueSchema = v.InferOutput<typeof DynamicDefaultValueSchema>

export const StringDefaultValuesSchema = v.pipe(
  v.partial(
    v.object({
      DynamicValue: v.intersect([
        DynamicDefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dynamic value of the <code>StringDefaultValues</code>. Different defaults displayed according to users, groups, and values mapping.',
          ),
        ),
      ]),
      StaticValues: v.intersect([
        StringDefaultValueListSchema,
        v.pipe(
          v.any(),
          v.description('The static values of the <code>DecimalDefaultValues</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The default values of the <code>StringParameterDeclaration</code>.'),
)

export type StringDefaultValuesSchema = v.InferOutput<typeof StringDefaultValuesSchema>

export const ValueWhenUnsetOptionSchema = v.picklist(['RECOMMENDED_VALUE', 'NULL'])

export type ValueWhenUnsetOptionSchema = v.InferOutput<typeof ValueWhenUnsetOptionSchema>

export const StringValueWhenUnsetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ValueWhenUnsetOption: v.intersect([
        ValueWhenUnsetOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          ),
        ),
      ]),
      CustomValue: v.intersect([
        SensitiveStringSchema,
        v.pipe(
          v.any(),
          v.description("A custom value that's used when the value of a parameter isn't set."),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
  ),
)

export type StringValueWhenUnsetConfigurationSchema = v.InferOutput<
  typeof StringValueWhenUnsetConfigurationSchema
>

export const StringParameterDeclarationSchema = v.pipe(
  v.object({
    ParameterValueType: v.intersect([
      ParameterValueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
        ),
      ),
    ]),
    Name: v.intersect([
      ParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the parameter that is being declared.')),
    ]),
    DefaultValues: v.optional(
      v.intersect([
        StringDefaultValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          ),
        ),
      ]),
    ),
    ValueWhenUnset: v.optional(
      v.intersect([
        StringValueWhenUnsetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A parameter declaration for the <code>String</code> data type.'),
)

export type StringParameterDeclarationSchema = v.InferOutput<
  typeof StringParameterDeclarationSchema
>

export const DecimalDefaultValuesSchema = v.pipe(
  v.partial(
    v.object({
      DynamicValue: v.intersect([
        DynamicDefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dynamic value of the <code>DecimalDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          ),
        ),
      ]),
      StaticValues: v.intersect([
        DecimalDefaultValueListSchema,
        v.pipe(
          v.any(),
          v.description('The static values of the <code>DecimalDefaultValues</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The default values of the <code>DecimalParameterDeclaration</code>.'),
)

export type DecimalDefaultValuesSchema = v.InferOutput<typeof DecimalDefaultValuesSchema>

export const DecimalValueWhenUnsetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ValueWhenUnsetOption: v.intersect([
        ValueWhenUnsetOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          ),
        ),
      ]),
      CustomValue: v.intersect([
        SensitiveDoubleSchema,
        v.pipe(
          v.any(),
          v.description("A custom value that's used when the value of a parameter isn't set."),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
  ),
)

export type DecimalValueWhenUnsetConfigurationSchema = v.InferOutput<
  typeof DecimalValueWhenUnsetConfigurationSchema
>

export const DecimalParameterDeclarationSchema = v.pipe(
  v.object({
    ParameterValueType: v.intersect([
      ParameterValueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
        ),
      ),
    ]),
    Name: v.intersect([
      ParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the parameter that is being declared.')),
    ]),
    DefaultValues: v.optional(
      v.intersect([
        DecimalDefaultValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          ),
        ),
      ]),
    ),
    ValueWhenUnset: v.optional(
      v.intersect([
        DecimalValueWhenUnsetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A parameter declaration for the <code>Decimal</code> data type.'),
)

export type DecimalParameterDeclarationSchema = v.InferOutput<
  typeof DecimalParameterDeclarationSchema
>

export const IntegerDefaultValuesSchema = v.pipe(
  v.partial(
    v.object({
      DynamicValue: v.intersect([
        DynamicDefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dynamic value of the <code>IntegerDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          ),
        ),
      ]),
      StaticValues: v.intersect([
        IntegerDefaultValueListSchema,
        v.pipe(
          v.any(),
          v.description('The static values of the <code>IntegerDefaultValues</code>.'),
        ),
      ]),
    }),
  ),
  v.description('The default values of the <code>IntegerParameterDeclaration</code>.'),
)

export type IntegerDefaultValuesSchema = v.InferOutput<typeof IntegerDefaultValuesSchema>

export const IntegerValueWhenUnsetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ValueWhenUnsetOption: v.intersect([
        ValueWhenUnsetOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          ),
        ),
      ]),
      CustomValue: v.intersect([
        SensitiveLongSchema,
        v.pipe(
          v.any(),
          v.description("A custom value that's used when the value of a parameter isn't set."),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type IntegerValueWhenUnsetConfigurationSchema = v.InferOutput<
  typeof IntegerValueWhenUnsetConfigurationSchema
>

export const IntegerParameterDeclarationSchema = v.pipe(
  v.object({
    ParameterValueType: v.intersect([
      ParameterValueTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value type determines whether the parameter is a single-value or multi-value parameter.',
        ),
      ),
    ]),
    Name: v.intersect([
      ParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the parameter that is being declared.')),
    ]),
    DefaultValues: v.optional(
      v.intersect([
        IntegerDefaultValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          ),
        ),
      ]),
    ),
    ValueWhenUnset: v.optional(
      v.intersect([
        IntegerValueWhenUnsetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('A parameter declaration for the <code>Integer</code> data type.'),
        ),
      ]),
    ),
  }),
  v.description('A parameter declaration for the <code>Integer</code> data type.'),
)

export type IntegerParameterDeclarationSchema = v.InferOutput<
  typeof IntegerParameterDeclarationSchema
>

export const RollingDateConfigurationSchema = v.pipe(
  v.object({
    DataSetIdentifier: v.optional(
      v.intersect([
        DataSetIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The data set that is used in the rolling date configuration.'),
        ),
      ]),
    ),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('The expression of the rolling date configuration.')),
    ]),
  }),
  v.description('The rolling date configuration of a date time filter.'),
)

export type RollingDateConfigurationSchema = v.InferOutput<typeof RollingDateConfigurationSchema>

export const DateTimeDefaultValuesSchema = v.pipe(
  v.partial(
    v.object({
      DynamicValue: v.intersect([
        DynamicDefaultValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dynamic value of the <code>DataTimeDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          ),
        ),
      ]),
      StaticValues: v.intersect([
        DateTimeDefaultValueListSchema,
        v.pipe(
          v.any(),
          v.description('The static values of the <code>DataTimeDefaultValues</code>.'),
        ),
      ]),
      RollingDate: v.intersect([
        RollingDateConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The rolling date of the <code>DataTimeDefaultValues</code>. The date is determined from the dataset based on input expression.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The default values of the <code>DateTimeParameterDeclaration</code>.'),
)

export type DateTimeDefaultValuesSchema = v.InferOutput<typeof DateTimeDefaultValuesSchema>

export const DateTimeValueWhenUnsetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      ValueWhenUnsetOption: v.intersect([
        ValueWhenUnsetOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          ),
        ),
      ]),
      CustomValue: v.intersect([
        SensitiveTimestampSchema,
        v.pipe(
          v.any(),
          v.description("A custom value that's used when the value of a parameter isn't set."),
        ),
      ]),
    }),
  ),
  v.description(
    'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
  ),
)

export type DateTimeValueWhenUnsetConfigurationSchema = v.InferOutput<
  typeof DateTimeValueWhenUnsetConfigurationSchema
>

export const DateTimeParameterDeclarationSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ParameterNameSchema,
      v.pipe(v.any(), v.description('The name of the parameter that is being declared.')),
    ]),
    DefaultValues: v.optional(
      v.intersect([
        DateTimeDefaultValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          ),
        ),
      ]),
    ),
    TimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          ),
        ),
      ]),
    ),
    ValueWhenUnset: v.optional(
      v.intersect([
        DateTimeValueWhenUnsetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A parameter declaration for the <code>DateTime</code> data type.'),
)

export type DateTimeParameterDeclarationSchema = v.InferOutput<
  typeof DateTimeParameterDeclarationSchema
>

export const ParameterDeclarationSchema = v.pipe(
  v.partial(
    v.object({
      StringParameterDeclaration: v.intersect([
        StringParameterDeclarationSchema,
        v.pipe(
          v.any(),
          v.description('A parameter declaration for the <code>String</code> data type.'),
        ),
      ]),
      DecimalParameterDeclaration: v.intersect([
        DecimalParameterDeclarationSchema,
        v.pipe(
          v.any(),
          v.description('A parameter declaration for the <code>Decimal</code> data type.'),
        ),
      ]),
      IntegerParameterDeclaration: v.intersect([
        IntegerParameterDeclarationSchema,
        v.pipe(
          v.any(),
          v.description('A parameter declaration for the <code>Integer</code> data type.'),
        ),
      ]),
      DateTimeParameterDeclaration: v.intersect([
        DateTimeParameterDeclarationSchema,
        v.pipe(
          v.any(),
          v.description('A parameter declaration for the <code>DateTime</code> data type.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type ParameterDeclarationSchema = v.InferOutput<typeof ParameterDeclarationSchema>

export const ParameterDeclarationListSchema = v.pipe(
  v.array(ParameterDeclarationSchema),
  v.maxLength(200),
)

export type ParameterDeclarationListSchema = v.InferOutput<typeof ParameterDeclarationListSchema>

export const CategoryFilterMatchOperatorSchema = v.picklist([
  'EQUALS',
  'DOES_NOT_EQUAL',
  'CONTAINS',
  'DOES_NOT_CONTAIN',
  'STARTS_WITH',
  'ENDS_WITH',
])

export type CategoryFilterMatchOperatorSchema = v.InferOutput<
  typeof CategoryFilterMatchOperatorSchema
>

export const CategoryFilterSelectAllOptionsSchema = v.literal('FILTER_ALL_VALUES')

export type CategoryFilterSelectAllOptionsSchema = v.InferOutput<
  typeof CategoryFilterSelectAllOptionsSchema
>

export const FilterListConfigurationSchema = v.pipe(
  v.object({
    MatchOperator: v.intersect([
      CategoryFilterMatchOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The match operator that is used to determine if a filter should be applied.',
        ),
      ),
    ]),
    CategoryValues: v.optional(
      v.intersect([
        CategoryValueListSchema,
        v.pipe(v.any(), v.description('The list of category values for the filter.')),
      ]),
    ),
    SelectAllOptions: v.optional(
      v.intersect([
        CategoryFilterSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A list of filter configurations.'),
)

export type FilterListConfigurationSchema = v.InferOutput<typeof FilterListConfigurationSchema>

export const FilterNullOptionSchema = v.picklist(['ALL_VALUES', 'NULLS_ONLY', 'NON_NULLS_ONLY'])

export type FilterNullOptionSchema = v.InferOutput<typeof FilterNullOptionSchema>

export const CustomFilterListConfigurationSchema = v.pipe(
  v.object({
    MatchOperator: v.intersect([
      CategoryFilterMatchOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The match operator that is used to determine if a filter should be applied.',
        ),
      ),
    ]),
    CategoryValues: v.optional(
      v.intersect([
        CategoryValueListSchema,
        v.pipe(v.any(), v.description('The list of category values for the filter.')),
      ]),
    ),
    SelectAllOptions: v.optional(
      v.intersect([
        CategoryFilterSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('A list of custom filter values.'),
)

export type CustomFilterListConfigurationSchema = v.InferOutput<
  typeof CustomFilterListConfigurationSchema
>

export const CustomFilterConfigurationSchema = v.pipe(
  v.object({
    MatchOperator: v.intersect([
      CategoryFilterMatchOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The match operator that is used to determine if a filter should be applied.',
        ),
      ),
    ]),
    CategoryValue: v.optional(
      v.intersect([
        CategoryValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The category value for the filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
          ),
        ),
      ]),
    ),
    SelectAllOptions: v.optional(
      v.intersect([
        CategoryFilterSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ParameterName: v.optional(
      v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>CategoryValue</code>.</p>',
          ),
        ),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'A custom filter that filters based on a single value. This filter can be partially matched.',
  ),
)

export type CustomFilterConfigurationSchema = v.InferOutput<typeof CustomFilterConfigurationSchema>

export const CategoryFilterConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      FilterListConfiguration: v.intersect([
        FilterListConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of filter configurations. In the Amazon QuickSight console, this filter type is called a filter list.',
          ),
        ),
      ]),
      CustomFilterListConfiguration: v.intersect([
        CustomFilterListConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of custom filter values. In the Amazon QuickSight console, this filter type is called a custom filter list.',
          ),
        ),
      ]),
      CustomFilterConfiguration: v.intersect([
        CustomFilterConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A custom filter that filters based on a single value. This filter can be partially matched.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type CategoryFilterConfigurationSchema = v.InferOutput<
  typeof CategoryFilterConfigurationSchema
>

export const CategoryFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    Configuration: v.intersect([
      CategoryFilterConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for a <code>CategoryFilter</code>.')),
    ]),
  }),
  v.description(
    '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type CategoryFilterSchema = v.InferOutput<typeof CategoryFilterSchema>

export const NumericRangeFilterValueSchema = v.pipe(
  v.partial(
    v.object({
      StaticValue: v.intersect([
        DoubleSchema,
        v.pipe(v.any(), v.description('The static value of the numeric range filter.')),
      ]),
      Parameter: v.intersect([
        ParameterNameSchema,
        v.pipe(v.any(), v.description('The parameter that is used in the numeric range.')),
      ]),
    }),
  ),
  v.description('The value input pf the numeric range filter.'),
)

export type NumericRangeFilterValueSchema = v.InferOutput<typeof NumericRangeFilterValueSchema>

export const NumericFilterSelectAllOptionsSchema = v.literal('FILTER_ALL_VALUES')

export type NumericFilterSelectAllOptionsSchema = v.InferOutput<
  typeof NumericFilterSelectAllOptionsSchema
>

export const NumericRangeFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    IncludeMinimum: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the minimum value in the filter value range should be included in the filtered results.',
          ),
        ),
      ]),
    ),
    IncludeMaximum: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the maximum value in the filter value range should be included in the filtered results.',
          ),
        ),
      ]),
    ),
    RangeMinimum: v.optional(
      v.intersect([
        NumericRangeFilterValueSchema,
        v.pipe(v.any(), v.description('The minimum value for the filter value range.')),
      ]),
    ),
    RangeMaximum: v.optional(
      v.intersect([
        NumericRangeFilterValueSchema,
        v.pipe(v.any(), v.description('The maximum value for the filter value range.')),
      ]),
    ),
    SelectAllOptions: v.optional(
      v.intersect([
        NumericFilterSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    AggregationFunction: v.optional(
      v.intersect([
        AggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the filter.')),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'A <code>NumericRangeFilter</code> filters values that are within the value range.',
  ),
)

export type NumericRangeFilterSchema = v.InferOutput<typeof NumericRangeFilterSchema>

export const NumericEqualityMatchOperatorSchema = v.picklist(['EQUALS', 'DOES_NOT_EQUAL'])

export type NumericEqualityMatchOperatorSchema = v.InferOutput<
  typeof NumericEqualityMatchOperatorSchema
>

export const NumericEqualityFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    Value: v.optional(
      v.intersect([DoubleSchema, v.pipe(v.any(), v.description('The input value.'))]),
    ),
    SelectAllOptions: v.optional(
      v.intersect([
        NumericFilterSelectAllOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MatchOperator: v.intersect([
      NumericEqualityMatchOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The match operator that is used to determine if a filter should be applied.',
        ),
      ),
    ]),
    AggregationFunction: v.optional(
      v.intersect([
        AggregationFunctionSchema,
        v.pipe(v.any(), v.description('The aggregation function of the filter.')),
      ]),
    ),
    ParameterName: v.optional(
      v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description('The parameter whose value should be used for the filter value.'),
        ),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
  ),
)

export type NumericEqualityFilterSchema = v.InferOutput<typeof NumericEqualityFilterSchema>

export const TimeEqualityFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    Value: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of a <code>TimeEquality</code> filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
          ),
        ),
      ]),
    ),
    ParameterName: v.optional(
      v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>Value</code>.</p>',
          ),
        ),
      ]),
    ),
    TimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A <code>TimeEqualityFilter</code> filters values that are equal to a given value.',
  ),
)

export type TimeEqualityFilterSchema = v.InferOutput<typeof TimeEqualityFilterSchema>

export const TimeRangeFilterValueSchema = v.pipe(
  v.partial(
    v.object({
      StaticValue: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The static input value.')),
      ]),
      RollingDate: v.intersect([
        RollingDateConfigurationSchema,
        v.pipe(v.any(), v.description('The rolling date input value.')),
      ]),
      Parameter: v.intersect([
        ParameterNameSchema,
        v.pipe(v.any(), v.description('The parameter type input value.')),
      ]),
    }),
  ),
  v.description(
    '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type TimeRangeFilterValueSchema = v.InferOutput<typeof TimeRangeFilterValueSchema>

export const ExcludePeriodConfigurationSchema = v.pipe(
  v.object({
    Amount: v.intersect([
      IntegerSchema,
      v.pipe(v.any(), v.description('The amount or number of the exclude period.')),
    ]),
    Granularity: v.intersect([
      TimeGranularitySchema,
      v.pipe(
        v.any(),
        v.description('The granularity or unit (day, month, year) of the exclude period.'),
      ),
    ]),
    Status: v.optional(
      v.intersect([
        WidgetStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the exclude period. Choose from the following options:</p> <ul> <li> <p> <code>ENABLED</code> </p> </li> <li> <p> <code>DISABLED</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
  ),
)

export type ExcludePeriodConfigurationSchema = v.InferOutput<
  typeof ExcludePeriodConfigurationSchema
>

export const TimeRangeFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    IncludeMinimum: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the minimum value in the filter value range should be included in the filtered results.',
          ),
        ),
      ]),
    ),
    IncludeMaximum: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Determines whether the maximum value in the filter value range should be included in the filtered results.',
          ),
        ),
      ]),
    ),
    RangeMinimumValue: v.optional(
      v.intersect([
        TimeRangeFilterValueSchema,
        v.pipe(v.any(), v.description('The minimum value for the filter value range.')),
      ]),
    ),
    RangeMaximumValue: v.optional(
      v.intersect([
        TimeRangeFilterValueSchema,
        v.pipe(v.any(), v.description('The maximum value for the filter value range.')),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
    ExcludePeriodConfiguration: v.optional(
      v.intersect([
        ExcludePeriodConfigurationSchema,
        v.pipe(v.any(), v.description('The exclude period of the time range filter.')),
      ]),
    ),
    TimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A <code>TimeRangeFilter</code> filters values that are between two specified values.',
  ),
)

export type TimeRangeFilterSchema = v.InferOutput<typeof TimeRangeFilterSchema>

export const AnchorOptionSchema = v.literal('NOW')

export type AnchorOptionSchema = v.InferOutput<typeof AnchorOptionSchema>

export const AnchorDateConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      AnchorOption: v.intersect([
        AnchorOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The options for the date configuration. Choose one of the options below:</p> <ul> <li> <p> <code>NOW</code> </p> </li> </ul>',
          ),
        ),
      ]),
      ParameterName: v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the parameter that is used for the anchor date configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The date configuration of the filter.'),
)

export type AnchorDateConfigurationSchema = v.InferOutput<typeof AnchorDateConfigurationSchema>

export const RelativeDateTypeSchema = v.picklist(['PREVIOUS', 'THIS', 'LAST', 'NOW', 'NEXT'])

export type RelativeDateTypeSchema = v.InferOutput<typeof RelativeDateTypeSchema>

export const RelativeDatesFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    AnchorDateConfiguration: v.intersect([
      AnchorDateConfigurationSchema,
      v.pipe(v.any(), v.description('The date configuration of the filter.')),
    ]),
    MinimumGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum granularity (period granularity) of the relative dates filter.',
          ),
        ),
      ]),
    ),
    TimeGranularity: v.intersect([
      TimeGranularitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        ),
      ),
    ]),
    RelativeDateType: v.intersect([
      RelativeDateTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The range date type of the filter. Choose one of the options below:</p> <ul> <li> <p> <code>PREVIOUS</code> </p> </li> <li> <p> <code>THIS</code> </p> </li> <li> <p> <code>LAST</code> </p> </li> <li> <p> <code>NOW</code> </p> </li> <li> <p> <code>NEXT</code> </p> </li> </ul>',
        ),
      ),
    ]),
    RelativeDateValue: v.optional(
      v.intersect([IntegerSchema, v.pipe(v.any(), v.description('The date value of the filter.'))]),
    ),
    ParameterName: v.optional(
      v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description('The parameter whose value should be used for the filter value.'),
        ),
      ]),
    ),
    NullOption: v.intersect([
      FilterNullOptionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        ),
      ),
    ]),
    ExcludePeriodConfiguration: v.optional(
      v.intersect([
        ExcludePeriodConfigurationSchema,
        v.pipe(v.any(), v.description('The configuration for the exclude period of the filter.')),
      ]),
    ),
  }),
  v.description('A <code>RelativeDatesFilter</code> filters relative dates values.'),
)

export type RelativeDatesFilterSchema = v.InferOutput<typeof RelativeDatesFilterSchema>

export const AggregationSortConfigurationSchema = v.pipe(
  v.object({
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(
        v.any(),
        v.description('The column that determines the sort order of aggregated values.'),
      ),
    ]),
    SortDirection: v.intersect([
      SortDirectionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The sort direction of values.</p> <ul> <li> <p> <code>ASC</code>: Sort in ascending order.</p> </li> <li> <p> <code>DESC</code>: Sort in descending order.</p> </li> </ul>',
        ),
      ),
    ]),
    AggregationFunction: v.intersect([
      AggregationFunctionSchema,
      v.pipe(
        v.any(),
        v.description('The function that aggregates the values in <code>Column</code>.'),
      ),
    ]),
  }),
  v.description('The configuration options to sort aggregated values.'),
)

export type AggregationSortConfigurationSchema = v.InferOutput<
  typeof AggregationSortConfigurationSchema
>

export const AggregationSortConfigurationListSchema = v.pipe(
  v.array(AggregationSortConfigurationSchema),
  v.maxLength(100),
)

export type AggregationSortConfigurationListSchema = v.InferOutput<
  typeof AggregationSortConfigurationListSchema
>

export const TopBottomFilterSchema = v.pipe(
  v.object({
    FilterId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        ),
      ),
    ]),
    Column: v.intersect([
      ColumnIdentifierSchema,
      v.pipe(v.any(), v.description('The column that the filter is applied to.')),
    ]),
    Limit: v.optional(
      v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of items to include in the top bottom filter results.'),
        ),
      ]),
    ),
    AggregationSortConfigurations: v.intersect([
      AggregationSortConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('The aggregation and sort configuration of the top bottom filter.'),
      ),
    ]),
    TimeGranularity: v.optional(
      v.intersect([
        TimeGranularitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          ),
        ),
      ]),
    ),
    ParameterName: v.optional(
      v.intersect([
        ParameterNameSchema,
        v.pipe(
          v.any(),
          v.description('The parameter whose value should be used for the filter value.'),
        ),
      ]),
    ),
  }),
  v.description('A <code>TopBottomFilter</code> filters values that are at the top or the bottom.'),
)

export type TopBottomFilterSchema = v.InferOutput<typeof TopBottomFilterSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      CategoryFilter: v.intersect([
        CategoryFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      NumericRangeFilter: v.intersect([
        NumericRangeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>NumericRangeFilter</code> filters numeric values that are either inside or outside a given numeric range.',
          ),
        ),
      ]),
      NumericEqualityFilter: v.intersect([
        NumericEqualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>NumericEqualityFilter</code> filters numeric values that equal or do not equal a given numeric value.',
          ),
        ),
      ]),
      TimeEqualityFilter: v.intersect([
        TimeEqualityFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TimeEqualityFilter</code> filters date-time values that equal or do not equal a given date/time value.',
          ),
        ),
      ]),
      TimeRangeFilter: v.intersect([
        TimeRangeFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TimeRangeFilter</code> filters date-time values that are either inside or outside a given date/time range.',
          ),
        ),
      ]),
      RelativeDatesFilter: v.intersect([
        RelativeDatesFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>RelativeDatesFilter</code> filters date values that are relative to a given date.',
          ),
        ),
      ]),
      TopBottomFilter: v.intersect([
        TopBottomFilterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A <code>TopBottomFilter</code> filters data to the top or bottom values for a given column.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilterSchema = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.maxLength(20))

export type FilterListSchema = v.InferOutput<typeof FilterListSchema>

export const FilterVisualScopeSchema = v.picklist(['ALL_VISUALS', 'SELECTED_VISUALS'])

export type FilterVisualScopeSchema = v.InferOutput<typeof FilterVisualScopeSchema>

export const FilteredVisualsListSchema = v.pipe(
  v.array(ShortRestrictiveResourceIdSchema),
  v.maxLength(50),
)

export type FilteredVisualsListSchema = v.InferOutput<typeof FilteredVisualsListSchema>

export const SheetVisualScopingConfigurationSchema = v.pipe(
  v.object({
    SheetId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The selected sheet that the filter is applied to.')),
    ]),
    Scope: v.intersect([
      FilterVisualScopeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The scope of the applied entities. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_VISUALS</code> </p> </li> <li> <p> <code>SELECTED_VISUALS</code> </p> </li> </ul>',
        ),
      ),
    ]),
    VisualIds: v.optional(
      v.intersect([
        FilteredVisualsListSchema,
        v.pipe(v.any(), v.description('The selected visuals that the filter is applied to.')),
      ]),
    ),
  }),
  v.description('The filter that is applied to the options.'),
)

export type SheetVisualScopingConfigurationSchema = v.InferOutput<
  typeof SheetVisualScopingConfigurationSchema
>

export const SheetVisualScopingConfigurationsSchema = v.pipe(
  v.array(SheetVisualScopingConfigurationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type SheetVisualScopingConfigurationsSchema = v.InferOutput<
  typeof SheetVisualScopingConfigurationsSchema
>

export const SelectedSheetsFilterScopeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SheetVisualScopingConfigurations: v.intersect([
        SheetVisualScopingConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sheet ID and visual IDs of the sheet and visuals that the filter is applied to.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type SelectedSheetsFilterScopeConfigurationSchema = v.InferOutput<
  typeof SelectedSheetsFilterScopeConfigurationSchema
>

export const FilterScopeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SelectedSheets: v.intersect([
        SelectedSheetsFilterScopeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The configuration for applying a filter to specific sheets.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  ),
)

export type FilterScopeConfigurationSchema = v.InferOutput<typeof FilterScopeConfigurationSchema>

export const CrossDatasetTypesSchema = v.picklist(['ALL_DATASETS', 'SINGLE_DATASET'])

export type CrossDatasetTypesSchema = v.InferOutput<typeof CrossDatasetTypesSchema>

export const FilterGroupSchema = v.pipe(
  v.object({
    FilterGroupId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that uniquely identifies a <code>FilterGroup</code> within a dashboard, template, or analysis.',
        ),
      ),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description('The list of filters that are present in a <code>FilterGroup</code>.'),
      ),
    ]),
    ScopeConfiguration: v.intersect([
      FilterScopeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The configuration that specifies what scope to apply to a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
        ),
      ),
    ]),
    Status: v.optional(
      v.intersect([
        WidgetStatusSchema,
        v.pipe(v.any(), v.description('The status of the <code>FilterGroup</code>.')),
      ]),
    ),
    CrossDataset: v.intersect([
      CrossDatasetTypesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The filter new feature which can apply filter group to all data sets. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_DATASETS</code> </p> </li> <li> <p> <code>SINGLE_DATASET</code> </p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  ),
)

export type FilterGroupSchema = v.InferOutput<typeof FilterGroupSchema>

export const FilterGroupListSchema = v.pipe(v.array(FilterGroupSchema), v.maxLength(2000))

export type FilterGroupListSchema = v.InferOutput<typeof FilterGroupListSchema>

export const ColumnRoleSchema = v.picklist(['DIMENSION', 'MEASURE'])

export type ColumnRoleSchema = v.InferOutput<typeof ColumnRoleSchema>

export const ColumnConfigurationSchema = v.pipe(
  v.object({
    Column: v.intersect([ColumnIdentifierSchema, v.pipe(v.any(), v.description('The column.'))]),
    FormatConfiguration: v.optional(
      v.intersect([
        FormatConfigurationSchema,
        v.pipe(v.any(), v.description('The format configuration of a column.')),
      ]),
    ),
    Role: v.optional(
      v.intersect([ColumnRoleSchema, v.pipe(v.any(), v.description('The role of the column.'))]),
    ),
  }),
  v.description('The general configuration of a column.'),
)

export type ColumnConfigurationSchema = v.InferOutput<typeof ColumnConfigurationSchema>

export const ColumnConfigurationListSchema = v.pipe(
  v.array(ColumnConfigurationSchema),
  v.maxLength(200),
)

export type ColumnConfigurationListSchema = v.InferOutput<typeof ColumnConfigurationListSchema>

export const DefaultGridLayoutConfigurationSchema = v.pipe(
  v.object({
    CanvasSizeOptions: v.intersect([
      GridLayoutCanvasSizeOptionsSchema,
      v.pipe(
        v.any(),
        v.description('Determines the screen canvas size options for a grid layout.'),
      ),
    ]),
  }),
  v.description('The options that determine the default settings for a grid layout configuration.'),
)

export type DefaultGridLayoutConfigurationSchema = v.InferOutput<
  typeof DefaultGridLayoutConfigurationSchema
>

export const DefaultFreeFormLayoutConfigurationSchema = v.pipe(
  v.object({
    CanvasSizeOptions: v.intersect([
      FreeFormLayoutCanvasSizeOptionsSchema,
      v.pipe(
        v.any(),
        v.description('Determines the screen canvas size options for a free-form layout.'),
      ),
    ]),
  }),
  v.description(
    'The options that determine the default settings of a free-form layout configuration.',
  ),
)

export type DefaultFreeFormLayoutConfigurationSchema = v.InferOutput<
  typeof DefaultFreeFormLayoutConfigurationSchema
>

export const DefaultInteractiveLayoutConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Grid: v.intersect([
        DefaultGridLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default settings for a grid layout configuration.',
          ),
        ),
      ]),
      FreeForm: v.intersect([
        DefaultFreeFormLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default settings of a free-form layout configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The options that determine the default settings for interactive layout configuration.',
  ),
)

export type DefaultInteractiveLayoutConfigurationSchema = v.InferOutput<
  typeof DefaultInteractiveLayoutConfigurationSchema
>

export const DefaultSectionBasedLayoutConfigurationSchema = v.pipe(
  v.object({
    CanvasSizeOptions: v.intersect([
      SectionBasedLayoutCanvasSizeOptionsSchema,
      v.pipe(
        v.any(),
        v.description('Determines the screen canvas size options for a section-based layout.'),
      ),
    ]),
  }),
  v.description(
    'The options that determine the default settings for a section-based layout configuration.',
  ),
)

export type DefaultSectionBasedLayoutConfigurationSchema = v.InferOutput<
  typeof DefaultSectionBasedLayoutConfigurationSchema
>

export const DefaultPaginatedLayoutConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      SectionBased: v.intersect([
        DefaultSectionBasedLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default settings for a section-based layout configuration.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The options that determine the default settings for a paginated layout configuration.',
  ),
)

export type DefaultPaginatedLayoutConfigurationSchema = v.InferOutput<
  typeof DefaultPaginatedLayoutConfigurationSchema
>

export const DefaultNewSheetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InteractiveLayoutConfiguration: v.intersect([
        DefaultInteractiveLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default settings for interactive layout configuration.',
          ),
        ),
      ]),
      PaginatedLayoutConfiguration: v.intersect([
        DefaultPaginatedLayoutConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that determine the default settings for a paginated layout configuration.',
          ),
        ),
      ]),
      SheetContentType: v.intersect([
        SheetContentTypeSchema,
        v.pipe(v.any(), v.description('The option that determines the sheet content type.')),
      ]),
    }),
  ),
  v.description('The configuration for default new sheet settings.'),
)

export type DefaultNewSheetConfigurationSchema = v.InferOutput<
  typeof DefaultNewSheetConfigurationSchema
>

export const AnalysisDefaultsSchema = v.pipe(
  v.object({
    DefaultNewSheetConfiguration: v.intersect([
      DefaultNewSheetConfigurationSchema,
      v.pipe(v.any(), v.description('The configuration for default new sheet settings.')),
    ]),
  }),
  v.description('The configuration for default analysis settings.'),
)

export type AnalysisDefaultsSchema = v.InferOutput<typeof AnalysisDefaultsSchema>

export const UnsupportedUserEditionExceptionSchema = v.any()

export type UnsupportedUserEditionExceptionSchema = v.InferOutput<
  typeof UnsupportedUserEditionExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededExceptionSchema = v.InferOutput<typeof LimitExceededExceptionSchema>

export const CreateDashboardResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the dashboard.'))]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the dashboard, including the version number of the first version that is created.',
        ),
      ),
    ]),
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the dashboard.')),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The status of the dashboard creation request.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateDashboardResponseSchema = v.InferOutput<typeof CreateDashboardResponseSchema>

export const DashboardSourceTemplateSchema = v.pipe(
  v.object({
    DataSetReferences: v.intersect([
      DataSetReferenceListSchema,
      v.pipe(v.any(), v.description('Dataset references.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.description('Dashboard source template.'),
)

export type DashboardSourceTemplateSchema = v.InferOutput<typeof DashboardSourceTemplateSchema>

export const DashboardBehaviorSchema = v.picklist(['ENABLED', 'DISABLED'])

export type DashboardBehaviorSchema = v.InferOutput<typeof DashboardBehaviorSchema>

export const AdHocFilteringOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('Availability status.')),
      ]),
    }),
  ),
  v.description('An ad hoc (one-time) filtering option.'),
)

export type AdHocFilteringOptionSchema = v.InferOutput<typeof AdHocFilteringOptionSchema>

export const ExportToCSVOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('Availability status.')),
      ]),
    }),
  ),
  v.description('Export to .csv option.'),
)

export type ExportToCSVOptionSchema = v.InferOutput<typeof ExportToCSVOptionSchema>

export const DashboardUIStateSchema = v.picklist(['EXPANDED', 'COLLAPSED'])

export type DashboardUIStateSchema = v.InferOutput<typeof DashboardUIStateSchema>

export const SheetControlsOptionSchema = v.pipe(
  v.partial(
    v.object({
      VisibilityState: v.intersect([
        DashboardUIStateSchema,
        v.pipe(v.any(), v.description('Visibility state.')),
      ]),
    }),
  ),
  v.description('Sheet controls option.'),
)

export type SheetControlsOptionSchema = v.InferOutput<typeof SheetControlsOptionSchema>

export const ExportHiddenFieldsOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(
          v.any(),
          v.description('The status of the export hidden fields options of a dashbaord.'),
        ),
      ]),
    }),
  ),
  v.description('Determines if hidden fields are included in an exported dashboard.'),
)

export type ExportHiddenFieldsOptionSchema = v.InferOutput<typeof ExportHiddenFieldsOptionSchema>

export const DashboardVisualPublishOptionsSchema = v.pipe(
  v.partial(
    v.object({
      ExportHiddenFieldsOption: v.intersect([
        ExportHiddenFieldsOptionSchema,
        v.pipe(
          v.any(),
          v.description('Determines if hidden fields are included in an exported dashboard.'),
        ),
      ]),
    }),
  ),
  v.description('The visual publish options of a visual in a dashboard'),
)

export type DashboardVisualPublishOptionsSchema = v.InferOutput<
  typeof DashboardVisualPublishOptionsSchema
>

export const SheetLayoutElementMaximizationOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(
          v.any(),
          v.description('The status of the sheet layout maximization options of a dashbaord.'),
        ),
      ]),
    }),
  ),
  v.description('The sheet layout maximization options of a dashbaord.'),
)

export type SheetLayoutElementMaximizationOptionSchema = v.InferOutput<
  typeof SheetLayoutElementMaximizationOptionSchema
>

export const VisualMenuOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description("The availaiblity status of a visual's menu options.")),
      ]),
    }),
  ),
  v.description('The menu options for a visual.'),
)

export type VisualMenuOptionSchema = v.InferOutput<typeof VisualMenuOptionSchema>

export const VisualAxisSortOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description("The availaiblity status of a visual's axis sort options.")),
      ]),
    }),
  ),
  v.description('The axis sort options for a visual.'),
)

export type VisualAxisSortOptionSchema = v.InferOutput<typeof VisualAxisSortOptionSchema>

export const ExportWithHiddenFieldsOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('The status of the export with hidden fields options.')),
      ]),
    }),
  ),
  v.description('Determines whether or not hidden fields are visible on exported dashbaords.'),
)

export type ExportWithHiddenFieldsOptionSchema = v.InferOutput<
  typeof ExportWithHiddenFieldsOptionSchema
>

export const DataPointDrillUpDownOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('The status of the drill down options of data points.')),
      ]),
    }),
  ),
  v.description('The drill down options for data points in a dashbaord.'),
)

export type DataPointDrillUpDownOptionSchema = v.InferOutput<
  typeof DataPointDrillUpDownOptionSchema
>

export const DataPointMenuLabelOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('The status of the data point menu options.')),
      ]),
    }),
  ),
  v.description('The data point menu options of a dashboard.'),
)

export type DataPointMenuLabelOptionSchema = v.InferOutput<typeof DataPointMenuLabelOptionSchema>

export const DataPointTooltipOptionSchema = v.pipe(
  v.partial(
    v.object({
      AvailabilityStatus: v.intersect([
        DashboardBehaviorSchema,
        v.pipe(v.any(), v.description('The status of the data point tool tip options.')),
      ]),
    }),
  ),
  v.description('The data point tooltip options.'),
)

export type DataPointTooltipOptionSchema = v.InferOutput<typeof DataPointTooltipOptionSchema>

export const ResourceIdSchema = v.string()

export type ResourceIdSchema = v.InferOutput<typeof ResourceIdSchema>

export const CreateDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
    DataSetId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    IngestionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        ),
      ),
    ]),
    IngestionId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateDataSetResponseSchema = v.InferOutput<typeof CreateDataSetResponseSchema>

export const RelationalTableCatalogSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type RelationalTableCatalogSchema = v.InferOutput<typeof RelationalTableCatalogSchema>

export const RelationalTableSchemaSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type RelationalTableSchemaSchema = v.InferOutput<typeof RelationalTableSchemaSchema>

export const RelationalTableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type RelationalTableNameSchema = v.InferOutput<typeof RelationalTableNameSchema>

export const InputColumnDataTypeSchema = v.picklist([
  'STRING',
  'INTEGER',
  'DECIMAL',
  'DATETIME',
  'BIT',
  'BOOLEAN',
  'JSON',
])

export type InputColumnDataTypeSchema = v.InferOutput<typeof InputColumnDataTypeSchema>

export const InputColumnSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of this column in the underlying data source.')),
    ]),
    Type: v.intersect([
      InputColumnDataTypeSchema,
      v.pipe(v.any(), v.description('The data type of the column.')),
    ]),
  }),
  v.description('Metadata for a column that is used as the input of a transform operation.'),
)

export type InputColumnSchema = v.InferOutput<typeof InputColumnSchema>

export const InputColumnListSchema = v.pipe(
  v.array(InputColumnSchema),
  v.minLength(1),
  v.maxLength(2048),
)

export type InputColumnListSchema = v.InferOutput<typeof InputColumnListSchema>

export const RelationalTableSchema = v.pipe(
  v.object({
    DataSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the data source.')),
    ]),
    Catalog: v.optional(
      v.intersect([
        RelationalTableCatalogSchema,
        v.pipe(v.any(), v.description('The catalog associated with a table.')),
      ]),
    ),
    Schema: v.optional(
      v.intersect([
        RelationalTableSchemaSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schema name. This name applies to certain relational database engines.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      RelationalTableNameSchema,
      v.pipe(v.any(), v.description('The name of the relational table.')),
    ]),
    InputColumns: v.intersect([
      InputColumnListSchema,
      v.pipe(v.any(), v.description('The column schema of the table.')),
    ]),
  }),
  v.description('A physical table type for relational data sources.'),
)

export type RelationalTableSchema = v.InferOutput<typeof RelationalTableSchema>

export const CustomSqlNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type CustomSqlNameSchema = v.InferOutput<typeof CustomSqlNameSchema>

export const SqlQuerySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(65536))

export type SqlQuerySchema = v.InferOutput<typeof SqlQuerySchema>

export const CustomSqlSchema = v.pipe(
  v.object({
    DataSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
    ]),
    Name: v.intersect([
      CustomSqlNameSchema,
      v.pipe(v.any(), v.description('A display name for the SQL query result.')),
    ]),
    SqlQuery: v.intersect([SqlQuerySchema, v.pipe(v.any(), v.description('The SQL query.'))]),
    Columns: v.optional(
      v.intersect([
        InputColumnListSchema,
        v.pipe(v.any(), v.description('The column schema from the SQL query result set.')),
      ]),
    ),
  }),
  v.description('A physical table type built from the results of the custom SQL query.'),
)

export type CustomSqlSchema = v.InferOutput<typeof CustomSqlSchema>

export const FileFormatSchema = v.picklist(['CSV', 'TSV', 'CLF', 'ELF', 'XLSX', 'JSON'])

export type FileFormatSchema = v.InferOutput<typeof FileFormatSchema>

export const PositiveIntegerSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveIntegerSchema = v.InferOutput<typeof PositiveIntegerSchema>

export const TextQualifierSchema = v.picklist(['DOUBLE_QUOTE', 'SINGLE_QUOTE'])

export type TextQualifierSchema = v.InferOutput<typeof TextQualifierSchema>

export const DelimiterSchema = v.pipe(v.string(), v.codePoints(1))

export type DelimiterSchema = v.InferOutput<typeof DelimiterSchema>

export const UploadSettingsSchema = v.pipe(
  v.partial(
    v.object({
      Format: v.intersect([FileFormatSchema, v.pipe(v.any(), v.description('File format.'))]),
      StartFromRow: v.intersect([
        PositiveIntegerSchema,
        v.pipe(v.any(), v.description('A row number to start reading data from.')),
      ]),
      ContainsHeader: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the file has a header row, or the files each have a header row.'),
        ),
      ]),
      TextQualifier: v.intersect([
        TextQualifierSchema,
        v.pipe(v.any(), v.description('Text qualifier.')),
      ]),
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(v.any(), v.description('The delimiter between values in the file.')),
      ]),
    }),
  ),
  v.description('Information about the format for a source file or files.'),
)

export type UploadSettingsSchema = v.InferOutput<typeof UploadSettingsSchema>

export const S3SourceSchema = v.pipe(
  v.object({
    DataSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the data source.')),
    ]),
    UploadSettings: v.optional(
      v.intersect([
        UploadSettingsSchema,
        v.pipe(
          v.any(),
          v.description('Information about the format for the S3 source file or files.'),
        ),
      ]),
    ),
    InputColumns: v.intersect([
      InputColumnListSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A physical table type for an S3 data source.</p> <note> <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p> </note>",
        ),
      ),
    ]),
  }),
  v.description('A physical table type for an S3 data source.'),
)

export type S3SourceSchema = v.InferOutput<typeof S3SourceSchema>

export const PhysicalTableSchema = v.pipe(
  v.partial(
    v.object({
      RelationalTable: v.intersect([
        RelationalTableSchema,
        v.pipe(v.any(), v.description('A physical table type for relational data sources.')),
      ]),
      CustomSql: v.intersect([
        CustomSqlSchema,
        v.pipe(
          v.any(),
          v.description('A physical table type built from the results of the custom SQL query.'),
        ),
      ]),
      S3Source: v.intersect([
        S3SourceSchema,
        v.pipe(v.any(), v.description('A physical table type for as S3 data source.')),
      ]),
    }),
  ),
  v.description(
    'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type PhysicalTableSchema = v.InferOutput<typeof PhysicalTableSchema>

export const LogicalTableAliasSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type LogicalTableAliasSchema = v.InferOutput<typeof LogicalTableAliasSchema>

export const ProjectedColumnListSchema = v.pipe(
  v.array(StringSchema),
  v.minLength(1),
  v.maxLength(2000),
)

export type ProjectedColumnListSchema = v.InferOutput<typeof ProjectedColumnListSchema>

export const ProjectOperationSchema = v.pipe(
  v.object({
    ProjectedColumns: v.intersect([
      ProjectedColumnListSchema,
      v.pipe(v.any(), v.description('Projected columns.')),
    ]),
  }),
  v.description(
    'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
  ),
)

export type ProjectOperationSchema = v.InferOutput<typeof ProjectOperationSchema>

export const FilterOperationSchema = v.pipe(
  v.object({
    ConditionExpression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An expression that must evaluate to a Boolean value. Rows for which the expression evaluates to true are kept in the dataset.',
        ),
      ),
    ]),
  }),
  v.description('A transform operation that filters rows based on a condition.'),
)

export type FilterOperationSchema = v.InferOutput<typeof FilterOperationSchema>

export const ColumnIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ColumnIdSchema = v.InferOutput<typeof ColumnIdSchema>

export const CalculatedColumnSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([ColumnNameSchema, v.pipe(v.any(), v.description('Column name.'))]),
    ColumnId: v.intersect([
      ColumnIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique ID to identify a calculated column. During a dataset update, if the column ID of a calculated column matches that of an existing calculated column, Amazon QuickSight preserves the existing calculated column.',
        ),
      ),
    ]),
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(v.any(), v.description('An expression that defines the calculated column.')),
    ]),
  }),
  v.description('A calculated column for a dataset.'),
)

export type CalculatedColumnSchema = v.InferOutput<typeof CalculatedColumnSchema>

export const CalculatedColumnListSchema = v.pipe(
  v.array(CalculatedColumnSchema),
  v.minLength(1),
  v.maxLength(128),
)

export type CalculatedColumnListSchema = v.InferOutput<typeof CalculatedColumnListSchema>

export const CreateColumnsOperationSchema = v.pipe(
  v.object({
    Columns: v.intersect([
      CalculatedColumnListSchema,
      v.pipe(v.any(), v.description('Calculated columns to create.')),
    ]),
  }),
  v.description(
    'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
  ),
)

export type CreateColumnsOperationSchema = v.InferOutput<typeof CreateColumnsOperationSchema>

export const RenameColumnOperationSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the column to be renamed.')),
    ]),
    NewColumnName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The new name for the column.')),
    ]),
  }),
  v.description('A transform operation that renames a column.'),
)

export type RenameColumnOperationSchema = v.InferOutput<typeof RenameColumnOperationSchema>

export const ColumnDataTypeSchema = v.picklist(['STRING', 'INTEGER', 'DECIMAL', 'DATETIME'])

export type ColumnDataTypeSchema = v.InferOutput<typeof ColumnDataTypeSchema>

export const TypeCastFormatSchema = v.pipe(v.string(), v.maxCodePoints(32))

export type TypeCastFormatSchema = v.InferOutput<typeof TypeCastFormatSchema>

export const CastColumnTypeOperationSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([ColumnNameSchema, v.pipe(v.any(), v.description('Column name.'))]),
    NewColumnType: v.intersect([
      ColumnDataTypeSchema,
      v.pipe(v.any(), v.description('New column data type.')),
    ]),
    Format: v.optional(
      v.intersect([
        TypeCastFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'When casting a column from string to datetime type, you can supply a string in a format supported by Amazon QuickSight to denote the source data format.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A transform operation that casts a column to a different type.'),
)

export type CastColumnTypeOperationSchema = v.InferOutput<typeof CastColumnTypeOperationSchema>

export const GeoSpatialDataRoleSchema = v.picklist([
  'COUNTRY',
  'STATE',
  'COUNTY',
  'CITY',
  'POSTCODE',
  'LONGITUDE',
  'LATITUDE',
])

export type GeoSpatialDataRoleSchema = v.InferOutput<typeof GeoSpatialDataRoleSchema>

export const ColumnDescriptiveTextSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(500),
)

export type ColumnDescriptiveTextSchema = v.InferOutput<typeof ColumnDescriptiveTextSchema>

export const ColumnDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      Text: v.intersect([
        ColumnDescriptiveTextSchema,
        v.pipe(v.any(), v.description('The text of a description for a column.')),
      ]),
    }),
  ),
  v.description('Metadata that contains a description for a column.'),
)

export type ColumnDescriptionSchema = v.InferOutput<typeof ColumnDescriptionSchema>

export const ColumnTagSchema = v.pipe(
  v.partial(
    v.object({
      ColumnGeographicRole: v.intersect([
        GeoSpatialDataRoleSchema,
        v.pipe(v.any(), v.description('A geospatial role for a column.')),
      ]),
      ColumnDescription: v.intersect([
        ColumnDescriptionSchema,
        v.pipe(v.any(), v.description('A description for a column.')),
      ]),
    }),
  ),
  v.description(
    'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type ColumnTagSchema = v.InferOutput<typeof ColumnTagSchema>

export const ColumnTagListSchema = v.pipe(v.array(ColumnTagSchema), v.minLength(1), v.maxLength(16))

export type ColumnTagListSchema = v.InferOutput<typeof ColumnTagListSchema>

export const TagColumnOperationSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The column that this operation acts on.')),
    ]),
    Tags: v.intersect([
      ColumnTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dataset column tag, currently only used for geospatial type tagging.</p> <note> <p>This is not tags for the Amazon Web Services tagging feature.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description('A transform operation that tags a column with additional information.'),
)

export type TagColumnOperationSchema = v.InferOutput<typeof TagColumnOperationSchema>

export const ColumnTagNameSchema = v.picklist(['COLUMN_GEOGRAPHIC_ROLE', 'COLUMN_DESCRIPTION'])

export type ColumnTagNameSchema = v.InferOutput<typeof ColumnTagNameSchema>

export const ColumnTagNamesSchema = v.array(ColumnTagNameSchema)

export type ColumnTagNamesSchema = v.InferOutput<typeof ColumnTagNamesSchema>

export const UntagColumnOperationSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The column that this operation acts on.')),
    ]),
    TagNames: v.intersect([
      ColumnTagNamesSchema,
      v.pipe(v.any(), v.description('The column tags to remove from this column.')),
    ]),
  }),
  v.description('A transform operation that removes tags associated with a column.'),
)

export type UntagColumnOperationSchema = v.InferOutput<typeof UntagColumnOperationSchema>

export const TransformOperationSchema = v.pipe(
  v.partial(
    v.object({
      ProjectOperation: v.intersect([
        ProjectOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An operation that projects columns. Operations that come after a projection can only refer to projected columns.',
          ),
        ),
      ]),
      FilterOperation: v.intersect([
        FilterOperationSchema,
        v.pipe(v.any(), v.description('An operation that filters rows based on some condition.')),
      ]),
      CreateColumnsOperation: v.intersect([
        CreateColumnsOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'An operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
          ),
        ),
      ]),
      RenameColumnOperation: v.intersect([
        RenameColumnOperationSchema,
        v.pipe(v.any(), v.description('An operation that renames a column.')),
      ]),
      CastColumnTypeOperation: v.intersect([
        CastColumnTypeOperationSchema,
        v.pipe(
          v.any(),
          v.description('A transform operation that casts a column to a different type.'),
        ),
      ]),
      TagColumnOperation: v.intersect([
        TagColumnOperationSchema,
        v.pipe(
          v.any(),
          v.description('An operation that tags a column with additional information.'),
        ),
      ]),
      UntagColumnOperation: UntagColumnOperationSchema,
    }),
  ),
  v.description(
    'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type TransformOperationSchema = v.InferOutput<typeof TransformOperationSchema>

export const TransformOperationListSchema = v.pipe(
  v.array(TransformOperationSchema),
  v.minLength(1),
  v.maxLength(2048),
)

export type TransformOperationListSchema = v.InferOutput<typeof TransformOperationListSchema>

export const LogicalTableIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type LogicalTableIdSchema = v.InferOutput<typeof LogicalTableIdSchema>

export const JoinKeyPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      UniqueKey: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates that a row in a table is uniquely identified by the columns in a join key. This is used by Amazon QuickSight to optimize query performance.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Properties associated with the columns participating in a join.'),
)

export type JoinKeyPropertiesSchema = v.InferOutput<typeof JoinKeyPropertiesSchema>

export const JoinTypeSchema = v.picklist(['INNER', 'OUTER', 'LEFT', 'RIGHT'])

export type JoinTypeSchema = v.InferOutput<typeof JoinTypeSchema>

export const OnClauseSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type OnClauseSchema = v.InferOutput<typeof OnClauseSchema>

export const JoinInstructionSchema = v.pipe(
  v.object({
    LeftOperand: v.intersect([
      LogicalTableIdSchema,
      v.pipe(v.any(), v.description('The operand on the left side of a join.')),
    ]),
    RightOperand: v.intersect([
      LogicalTableIdSchema,
      v.pipe(v.any(), v.description('The operand on the right side of a join.')),
    ]),
    LeftJoinKeyProperties: v.optional(
      v.intersect([
        JoinKeyPropertiesSchema,
        v.pipe(v.any(), v.description('Join key properties of the left operand.')),
      ]),
    ),
    RightJoinKeyProperties: v.optional(
      v.intersect([
        JoinKeyPropertiesSchema,
        v.pipe(v.any(), v.description('Join key properties of the right operand.')),
      ]),
    ),
    Type: v.intersect([
      JoinTypeSchema,
      v.pipe(v.any(), v.description('The type of join that it is.')),
    ]),
    OnClause: v.intersect([
      OnClauseSchema,
      v.pipe(
        v.any(),
        v.description('The join instructions provided in the <code>ON</code> clause of a join.'),
      ),
    ]),
  }),
  v.description('The instructions associated with a join. '),
)

export type JoinInstructionSchema = v.InferOutput<typeof JoinInstructionSchema>

export const PhysicalTableIdSchema = v.pipe(
  v.string(),
  v.regex(/[0-9a-zA-Z-]*/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type PhysicalTableIdSchema = v.InferOutput<typeof PhysicalTableIdSchema>

export const LogicalTableSourceSchema = v.pipe(
  v.partial(
    v.object({
      JoinInstruction: v.intersect([
        JoinInstructionSchema,
        v.pipe(v.any(), v.description('Specifies the result of a join of two logical tables.')),
      ]),
      PhysicalTableId: v.intersect([
        PhysicalTableIdSchema,
        v.pipe(v.any(), v.description('Physical table ID.')),
      ]),
      DataSetArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the parent dataset.')),
      ]),
    }),
  ),
  v.description(
    'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type LogicalTableSourceSchema = v.InferOutput<typeof LogicalTableSourceSchema>

export const LogicalTableSchema = v.pipe(
  v.object({
    Alias: v.intersect([
      LogicalTableAliasSchema,
      v.pipe(v.any(), v.description('A display name for the logical table.')),
    ]),
    DataTransforms: v.optional(
      v.intersect([
        TransformOperationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. ',
          ),
        ),
      ]),
    ),
    Source: v.intersect([
      LogicalTableSourceSchema,
      v.pipe(v.any(), v.description('Source of this logical table.')),
    ]),
  }),
  v.description(
    'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
  ),
)

export type LogicalTableSchema = v.InferOutput<typeof LogicalTableSchema>

export const ColumnGroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ColumnGroupNameSchema = v.InferOutput<typeof ColumnGroupNameSchema>

export const GeoSpatialCountryCodeSchema = v.literal('US')

export type GeoSpatialCountryCodeSchema = v.InferOutput<typeof GeoSpatialCountryCodeSchema>

export const ColumnListSchema = v.pipe(v.array(ColumnNameSchema), v.minLength(1), v.maxLength(16))

export type ColumnListSchema = v.InferOutput<typeof ColumnListSchema>

export const GeoSpatialColumnGroupSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ColumnGroupNameSchema,
      v.pipe(v.any(), v.description('A display name for the hierarchy.')),
    ]),
    CountryCode: v.optional(
      v.intersect([GeoSpatialCountryCodeSchema, v.pipe(v.any(), v.description('Country code.'))]),
    ),
    Columns: v.intersect([
      ColumnListSchema,
      v.pipe(v.any(), v.description('Columns in this hierarchy.')),
    ]),
  }),
  v.description('Geospatial column group that denotes a hierarchy.'),
)

export type GeoSpatialColumnGroupSchema = v.InferOutput<typeof GeoSpatialColumnGroupSchema>

export const ColumnGroupSchema = v.pipe(
  v.partial(
    v.object({
      GeoSpatialColumnGroup: v.intersect([
        GeoSpatialColumnGroupSchema,
        v.pipe(v.any(), v.description('Geospatial column group that denotes a hierarchy.')),
      ]),
    }),
  ),
  v.description(
    'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type ColumnGroupSchema = v.InferOutput<typeof ColumnGroupSchema>

export const FieldFolderDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(500))

export type FieldFolderDescriptionSchema = v.InferOutput<typeof FieldFolderDescriptionSchema>

export const FolderColumnListSchema = v.pipe(v.array(StringSchema), v.maxLength(5000))

export type FolderColumnListSchema = v.InferOutput<typeof FolderColumnListSchema>

export const FieldFolderSchema = v.pipe(
  v.partial(
    v.object({
      description: v.intersect([
        FieldFolderDescriptionSchema,
        v.pipe(v.any(), v.description('The description for a field folder.')),
      ]),
      columns: v.intersect([
        FolderColumnListSchema,
        v.pipe(
          v.any(),
          v.description('A folder has a list of columns. A column can only be in one folder.'),
        ),
      ]),
    }),
  ),
  v.description('A FieldFolder element is a folder that contains fields and nested subfolders.'),
)

export type FieldFolderSchema = v.InferOutput<typeof FieldFolderSchema>

export const RowLevelPermissionPolicySchema = v.picklist(['GRANT_ACCESS', 'DENY_ACCESS'])

export type RowLevelPermissionPolicySchema = v.InferOutput<typeof RowLevelPermissionPolicySchema>

export const RowLevelPermissionFormatVersionSchema = v.picklist(['VERSION_1', 'VERSION_2'])

export type RowLevelPermissionFormatVersionSchema = v.InferOutput<
  typeof RowLevelPermissionFormatVersionSchema
>

export const StatusSchema = v.picklist(['ENABLED', 'DISABLED'])

export type StatusSchema = v.InferOutput<typeof StatusSchema>

export const SessionTagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type SessionTagKeySchema = v.InferOutput<typeof SessionTagKeySchema>

export const RowLevelPermissionTagDelimiterSchema = v.pipe(v.string(), v.maxCodePoints(10))

export type RowLevelPermissionTagDelimiterSchema = v.InferOutput<
  typeof RowLevelPermissionTagDelimiterSchema
>

export const SessionTagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type SessionTagValueSchema = v.InferOutput<typeof SessionTagValueSchema>

export const RowLevelPermissionTagRuleSchema = v.pipe(
  v.object({
    TagKey: v.intersect([
      SessionTagKeySchema,
      v.pipe(v.any(), v.description('The unique key for a tag.')),
    ]),
    ColumnName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The column name that a tag key is assigned to.')),
    ]),
    TagMultiValueDelimiter: v.optional(
      v.intersect([
        RowLevelPermissionTagDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.',
          ),
        ),
      ]),
    ),
    MatchAllValue: v.optional(
      v.intersect([
        SessionTagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A set of rules associated with a tag.'),
)

export type RowLevelPermissionTagRuleSchema = v.InferOutput<typeof RowLevelPermissionTagRuleSchema>

export const RowLevelPermissionTagRuleListSchema = v.pipe(
  v.array(RowLevelPermissionTagRuleSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type RowLevelPermissionTagRuleListSchema = v.InferOutput<
  typeof RowLevelPermissionTagRuleListSchema
>

export const RowLevelPermissionTagRuleConfigurationSchema = v.pipe(
  v.array(SessionTagKeySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type RowLevelPermissionTagRuleConfigurationSchema = v.InferOutput<
  typeof RowLevelPermissionTagRuleConfigurationSchema
>

export const RowLevelPermissionTagRuleConfigurationListSchema = v.pipe(
  v.array(RowLevelPermissionTagRuleConfigurationSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type RowLevelPermissionTagRuleConfigurationListSchema = v.InferOutput<
  typeof RowLevelPermissionTagRuleConfigurationListSchema
>

export const PrincipalListSchema = v.pipe(v.array(StringSchema), v.minLength(1), v.maxLength(100))

export type PrincipalListSchema = v.InferOutput<typeof PrincipalListSchema>

export const ColumnNameListSchema = v.pipe(v.array(StringSchema), v.minLength(1))

export type ColumnNameListSchema = v.InferOutput<typeof ColumnNameListSchema>

export const ColumnLevelPermissionRuleSchema = v.pipe(
  v.partial(
    v.object({
      Principals: v.intersect([
        PrincipalListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.',
          ),
        ),
      ]),
      ColumnNames: v.intersect([
        ColumnNameListSchema,
        v.pipe(v.any(), v.description('An array of column names.')),
      ]),
    }),
  ),
  v.description(
    'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
  ),
)

export type ColumnLevelPermissionRuleSchema = v.InferOutput<typeof ColumnLevelPermissionRuleSchema>

export const CreateDataSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
    ]),
    DataSourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The status of creating the data source.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateDataSourceResponseSchema = v.InferOutput<typeof CreateDataSourceResponseSchema>

export const DomainSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type DomainSchema = v.InferOutput<typeof DomainSchema>

export const AmazonElasticsearchParametersSchema = v.pipe(
  v.object({
    Domain: v.intersect([DomainSchema, v.pipe(v.any(), v.description('The OpenSearch domain.'))]),
  }),
  v.description('The parameters for OpenSearch.'),
)

export type AmazonElasticsearchParametersSchema = v.InferOutput<
  typeof AmazonElasticsearchParametersSchema
>

export const WorkGroupSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type WorkGroupSchema = v.InferOutput<typeof WorkGroupSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArnSchema = v.InferOutput<typeof RoleArnSchema>

export const AthenaParametersSchema = v.pipe(
  v.partial(
    v.object({
      WorkGroup: v.intersect([
        WorkGroupSchema,
        v.pipe(v.any(), v.description('The workgroup that Amazon Athena uses.')),
      ]),
      RoleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Parameters for Amazon Athena.'),
)

export type AthenaParametersSchema = v.InferOutput<typeof AthenaParametersSchema>

export const HostSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type HostSchema = v.InferOutput<typeof HostSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type PortSchema = v.InferOutput<typeof PortSchema>

export const DatabaseSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type DatabaseSchema = v.InferOutput<typeof DatabaseSchema>

export const AuroraParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('Parameters for Amazon Aurora.'),
)

export type AuroraParametersSchema = v.InferOutput<typeof AuroraParametersSchema>

export const AuroraPostgreSqlParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([
      HostSchema,
      v.pipe(v.any(), v.description('The Amazon Aurora PostgreSQL-Compatible host to connect to.')),
    ]),
    Port: v.intersect([
      PortSchema,
      v.pipe(v.any(), v.description('The port that Amazon Aurora PostgreSQL is listening on.')),
    ]),
    Database: v.intersect([
      DatabaseSchema,
      v.pipe(v.any(), v.description('The Amazon Aurora PostgreSQL database to connect to.')),
    ]),
  }),
  v.description('Parameters for Amazon Aurora PostgreSQL-Compatible Edition.'),
)

export type AuroraPostgreSqlParametersSchema = v.InferOutput<
  typeof AuroraPostgreSqlParametersSchema
>

export const DataSetNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type DataSetNameSchema = v.InferOutput<typeof DataSetNameSchema>

export const AwsIotAnalyticsParametersSchema = v.pipe(
  v.object({
    DataSetName: v.intersect([DataSetNameSchema, v.pipe(v.any(), v.description('Dataset name.'))]),
  }),
  v.description('The parameters for IoT Analytics.'),
)

export type AwsIotAnalyticsParametersSchema = v.InferOutput<typeof AwsIotAnalyticsParametersSchema>

export const SiteBaseUrlSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type SiteBaseUrlSchema = v.InferOutput<typeof SiteBaseUrlSchema>

export const JiraParametersSchema = v.pipe(
  v.object({
    SiteBaseUrl: v.intersect([
      SiteBaseUrlSchema,
      v.pipe(v.any(), v.description('The base URL of the Jira site.')),
    ]),
  }),
  v.description('The parameters for Jira.'),
)

export type JiraParametersSchema = v.InferOutput<typeof JiraParametersSchema>

export const MariaDbParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for MariaDB.'),
)

export type MariaDbParametersSchema = v.InferOutput<typeof MariaDbParametersSchema>

export const MySqlParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for MySQL.'),
)

export type MySqlParametersSchema = v.InferOutput<typeof MySqlParametersSchema>

export const OracleParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('An Oracle host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for Oracle.'),
)

export type OracleParametersSchema = v.InferOutput<typeof OracleParametersSchema>

export const PostgreSqlParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for PostgreSQL.'),
)

export type PostgreSqlParametersSchema = v.InferOutput<typeof PostgreSqlParametersSchema>

export const CatalogSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type CatalogSchema = v.InferOutput<typeof CatalogSchema>

export const PrestoParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Catalog: v.intersect([CatalogSchema, v.pipe(v.any(), v.description('Catalog.'))]),
  }),
  v.description('The parameters for Presto.'),
)

export type PrestoParametersSchema = v.InferOutput<typeof PrestoParametersSchema>

export const InstanceIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type InstanceIdSchema = v.InferOutput<typeof InstanceIdSchema>

export const RdsParametersSchema = v.pipe(
  v.object({
    InstanceId: v.intersect([InstanceIdSchema, v.pipe(v.any(), v.description('Instance ID.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for Amazon RDS.'),
)

export type RdsParametersSchema = v.InferOutput<typeof RdsParametersSchema>

export const OptionalPortSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65535))

export type OptionalPortSchema = v.InferOutput<typeof OptionalPortSchema>

export const ClusterIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type ClusterIdSchema = v.InferOutput<typeof ClusterIdSchema>

export const RedshiftParametersSchema = v.pipe(
  v.object({
    Host: v.optional(
      v.intersect([
        HostSchema,
        v.pipe(
          v.any(),
          v.description('Host. This field can be blank if <code>ClusterId</code> is provided.'),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        OptionalPortSchema,
        v.pipe(
          v.any(),
          v.description('Port. This field can be blank if the <code>ClusterId</code> is provided.'),
        ),
      ]),
    ),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
    ClusterId: v.optional(
      v.intersect([
        ClusterIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are provided.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
  ),
)

export type RedshiftParametersSchema = v.InferOutput<typeof RedshiftParametersSchema>

export const S3BucketSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type S3BucketSchema = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type S3KeySchema = v.InferOutput<typeof S3KeySchema>

export const ManifestFileLocationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([S3BucketSchema, v.pipe(v.any(), v.description('Amazon S3 bucket.'))]),
    Key: v.intersect([
      S3KeySchema,
      v.pipe(v.any(), v.description('Amazon S3 key that identifies an object.')),
    ]),
  }),
  v.description('Amazon S3 manifest file location.'),
)

export type ManifestFileLocationSchema = v.InferOutput<typeof ManifestFileLocationSchema>

export const S3ParametersSchema = v.pipe(
  v.object({
    ManifestFileLocation: v.intersect([
      ManifestFileLocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Location of the Amazon S3 manifest file. This is NULL if the manifest file was uploaded into Amazon QuickSight.',
        ),
      ),
    ]),
    RoleArn: v.optional(
      v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The parameters for S3.'),
)

export type S3ParametersSchema = v.InferOutput<typeof S3ParametersSchema>

export const ServiceNowParametersSchema = v.pipe(
  v.object({
    SiteBaseUrl: v.intersect([
      SiteBaseUrlSchema,
      v.pipe(v.any(), v.description('URL of the base site.')),
    ]),
  }),
  v.description('The parameters for ServiceNow.'),
)

export type ServiceNowParametersSchema = v.InferOutput<typeof ServiceNowParametersSchema>

export const WarehouseSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type WarehouseSchema = v.InferOutput<typeof WarehouseSchema>

export const SnowflakeParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
    Warehouse: v.intersect([WarehouseSchema, v.pipe(v.any(), v.description('Warehouse.'))]),
  }),
  v.description('The parameters for Snowflake.'),
)

export type SnowflakeParametersSchema = v.InferOutput<typeof SnowflakeParametersSchema>

export const SparkParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
  }),
  v.description('The parameters for Spark.'),
)

export type SparkParametersSchema = v.InferOutput<typeof SparkParametersSchema>

export const SqlServerParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for SQL Server.'),
)

export type SqlServerParametersSchema = v.InferOutput<typeof SqlServerParametersSchema>

export const TeradataParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([HostSchema, v.pipe(v.any(), v.description('Host.'))]),
    Port: v.intersect([PortSchema, v.pipe(v.any(), v.description('Port.'))]),
    Database: v.intersect([DatabaseSchema, v.pipe(v.any(), v.description('Database.'))]),
  }),
  v.description('The parameters for Teradata.'),
)

export type TeradataParametersSchema = v.InferOutput<typeof TeradataParametersSchema>

export const QuerySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type QuerySchema = v.InferOutput<typeof QuerySchema>

export const TwitterParametersSchema = v.pipe(
  v.object({
    Query: v.intersect([QuerySchema, v.pipe(v.any(), v.description('Twitter query string.'))]),
    MaxRows: v.intersect([
      PositiveIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of rows to query Twitter.')),
    ]),
  }),
  v.description('The parameters for Twitter.'),
)

export type TwitterParametersSchema = v.InferOutput<typeof TwitterParametersSchema>

export const AmazonOpenSearchParametersSchema = v.pipe(
  v.object({
    Domain: v.intersect([DomainSchema, v.pipe(v.any(), v.description('The OpenSearch domain.'))]),
  }),
  v.description('The parameters for OpenSearch.'),
)

export type AmazonOpenSearchParametersSchema = v.InferOutput<
  typeof AmazonOpenSearchParametersSchema
>

export const ExasolParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([
      HostSchema,
      v.pipe(v.any(), v.description('The hostname or IP address of the Exasol data source.')),
    ]),
    Port: v.intersect([
      PortSchema,
      v.pipe(v.any(), v.description('The port for the Exasol data source.')),
    ]),
  }),
  v.description('The required parameters for connecting to an Exasol data source.'),
)

export type ExasolParametersSchema = v.InferOutput<typeof ExasolParametersSchema>

export const SqlEndpointPathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type SqlEndpointPathSchema = v.InferOutput<typeof SqlEndpointPathSchema>

export const DatabricksParametersSchema = v.pipe(
  v.object({
    Host: v.intersect([
      HostSchema,
      v.pipe(v.any(), v.description('The host name of the Databricks data source.')),
    ]),
    Port: v.intersect([
      PortSchema,
      v.pipe(v.any(), v.description('The port for the Databricks data source.')),
    ]),
    SqlEndpointPath: v.intersect([
      SqlEndpointPathSchema,
      v.pipe(v.any(), v.description('The HTTP path of the Databricks data source.')),
    ]),
  }),
  v.description('The required parameters that are needed to connect to a Databricks data source.'),
)

export type DatabricksParametersSchema = v.InferOutput<typeof DatabricksParametersSchema>

export const UsernameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type UsernameSchema = v.InferOutput<typeof UsernameSchema>

export const PasswordSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type PasswordSchema = v.InferOutput<typeof PasswordSchema>

export const DataSourceParametersSchema = v.pipe(
  v.partial(
    v.object({
      AmazonElasticsearchParameters: v.intersect([
        AmazonElasticsearchParametersSchema,
        v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
      ]),
      AthenaParameters: v.intersect([
        AthenaParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Amazon Athena.')),
      ]),
      AuroraParameters: v.intersect([
        AuroraParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Amazon Aurora MySQL.')),
      ]),
      AuroraPostgreSqlParameters: v.intersect([
        AuroraPostgreSqlParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Amazon Aurora.')),
      ]),
      AwsIotAnalyticsParameters: v.intersect([
        AwsIotAnalyticsParametersSchema,
        v.pipe(v.any(), v.description('The parameters for IoT Analytics.')),
      ]),
      JiraParameters: v.intersect([
        JiraParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Jira.')),
      ]),
      MariaDbParameters: v.intersect([
        MariaDbParametersSchema,
        v.pipe(v.any(), v.description('The parameters for MariaDB.')),
      ]),
      MySqlParameters: v.intersect([
        MySqlParametersSchema,
        v.pipe(v.any(), v.description('The parameters for MySQL.')),
      ]),
      OracleParameters: v.intersect([
        OracleParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Oracle.')),
      ]),
      PostgreSqlParameters: v.intersect([
        PostgreSqlParametersSchema,
        v.pipe(v.any(), v.description('The parameters for PostgreSQL.')),
      ]),
      PrestoParameters: v.intersect([
        PrestoParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Presto.')),
      ]),
      RdsParameters: v.intersect([
        RdsParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Amazon RDS.')),
      ]),
      RedshiftParameters: v.intersect([
        RedshiftParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Amazon Redshift.')),
      ]),
      S3Parameters: v.intersect([
        S3ParametersSchema,
        v.pipe(v.any(), v.description('The parameters for S3.')),
      ]),
      ServiceNowParameters: v.intersect([
        ServiceNowParametersSchema,
        v.pipe(v.any(), v.description('The parameters for ServiceNow.')),
      ]),
      SnowflakeParameters: v.intersect([
        SnowflakeParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Snowflake.')),
      ]),
      SparkParameters: v.intersect([
        SparkParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Spark.')),
      ]),
      SqlServerParameters: v.intersect([
        SqlServerParametersSchema,
        v.pipe(v.any(), v.description('The parameters for SQL Server.')),
      ]),
      TeradataParameters: v.intersect([
        TeradataParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Teradata.')),
      ]),
      TwitterParameters: v.intersect([
        TwitterParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Twitter.')),
      ]),
      AmazonOpenSearchParameters: v.intersect([
        AmazonOpenSearchParametersSchema,
        v.pipe(v.any(), v.description('The parameters for OpenSearch.')),
      ]),
      ExasolParameters: v.intersect([
        ExasolParametersSchema,
        v.pipe(v.any(), v.description('The parameters for Exasol.')),
      ]),
      DatabricksParameters: v.intersect([
        DatabricksParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The required parameters that are needed to connect to a Databricks data source.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type DataSourceParametersSchema = v.InferOutput<typeof DataSourceParametersSchema>

export const DataSourceParametersListSchema = v.pipe(
  v.array(DataSourceParametersSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type DataSourceParametersListSchema = v.InferOutput<typeof DataSourceParametersListSchema>

export const CredentialPairSchema = v.pipe(
  v.object({
    Username: v.intersect([UsernameSchema, v.pipe(v.any(), v.description('User name.'))]),
    Password: v.intersect([PasswordSchema, v.pipe(v.any(), v.description('Password.'))]),
    AlternateDataSourceParameters: v.optional(
      v.intersect([
        DataSourceParametersListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the <code>AlternateDataSourceParameters</code> list is null, the <code>DataSourceParameters</code> originally used with these <code>Credentials</code> is automatically allowed.",
          ),
        ),
      ]),
    ),
  }),
  v.description('The combination of user name and password that are used as credentials.'),
)

export type CredentialPairSchema = v.InferOutput<typeof CredentialPairSchema>

export const CopySourceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\/.+/),
)

export type CopySourceArnSchema = v.InferOutput<typeof CopySourceArnSchema>

export const SecretArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type SecretArnSchema = v.InferOutput<typeof SecretArnSchema>

export const RestrictiveResourceIdSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type RestrictiveResourceIdSchema = v.InferOutput<typeof RestrictiveResourceIdSchema>

export const CreateFolderResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the newly created folder.'),
      ),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The folder ID for the newly created folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The request ID for the newly created folder.')),
    ]),
  }),
)

export type CreateFolderResponseSchema = v.InferOutput<typeof CreateFolderResponseSchema>

export const MemberTypeSchema = v.picklist(['DASHBOARD', 'ANALYSIS', 'DATASET'])

export type MemberTypeSchema = v.InferOutput<typeof MemberTypeSchema>

export const FolderMemberSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        RestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of an asset in the folder.')),
      ]),
      MemberType: v.intersect([
        MemberTypeSchema,
        v.pipe(v.any(), v.description('The type of asset that it is.')),
      ]),
    }),
  ),
  v.description(
    'An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.',
  ),
)

export type FolderMemberSchema = v.InferOutput<typeof FolderMemberSchema>

export const CreateFolderMembershipResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderMember: v.intersect([
      FolderMemberSchema,
      v.pipe(v.any(), v.description('Information about the member in the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateFolderMembershipResponseSchema = v.InferOutput<
  typeof CreateFolderMembershipResponseSchema
>

export const GroupNameSchema = v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1))

export type GroupNameSchema = v.InferOutput<typeof GroupNameSchema>

export const GroupDescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type GroupDescriptionSchema = v.InferOutput<typeof GroupDescriptionSchema>

export const GroupSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the group.')),
      ]),
      GroupName: v.intersect([
        GroupNameSchema,
        v.pipe(v.any(), v.description('The name of the group.')),
      ]),
      Description: v.intersect([
        GroupDescriptionSchema,
        v.pipe(v.any(), v.description('The group description.')),
      ]),
      PrincipalId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The principal ID of the group.')),
      ]),
    }),
  ),
  v.description(
    'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
  ),
)

export type GroupSchema = v.InferOutput<typeof GroupSchema>

export const CreateGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      Group: v.intersect([GroupSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
      ]),
      Status: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status of the request.')),
      ]),
    }),
  ),
  v.description('The response object for this operation.'),
)

export type CreateGroupResponseSchema = v.InferOutput<typeof CreateGroupResponseSchema>

export const GroupMemberNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type GroupMemberNameSchema = v.InferOutput<typeof GroupMemberNameSchema>

export const GroupMemberSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for the group member (user).'),
        ),
      ]),
      MemberName: v.intersect([
        GroupMemberNameSchema,
        v.pipe(v.any(), v.description('The name of the group member (user).')),
      ]),
    }),
  ),
  v.description(
    "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
  ),
)

export type GroupMemberSchema = v.InferOutput<typeof GroupMemberSchema>

export const CreateGroupMembershipResponseSchema = v.partial(
  v.object({
    GroupMember: v.intersect([
      GroupMemberSchema,
      v.pipe(v.any(), v.description('The group member.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateGroupMembershipResponseSchema = v.InferOutput<
  typeof CreateGroupMembershipResponseSchema
>

export const IAMPolicyAssignmentNameSchema = v.pipe(
  v.string(),
  v.regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/),
  v.minCodePoints(1),
)

export type IAMPolicyAssignmentNameSchema = v.InferOutput<typeof IAMPolicyAssignmentNameSchema>

export const AssignmentStatusSchema = v.picklist(['ENABLED', 'DRAFT', 'DISABLED'])

export type AssignmentStatusSchema = v.InferOutput<typeof AssignmentStatusSchema>

export const IdentityNameSchema = v.pipe(
  v.string(),
  v.regex(/[\u0020-\u00FF]+/),
  v.minCodePoints(1),
)

export type IdentityNameSchema = v.InferOutput<typeof IdentityNameSchema>

export const IdentityNameListSchema = v.array(IdentityNameSchema)

export type IdentityNameListSchema = v.InferOutput<typeof IdentityNameListSchema>

export const IdentityMapSchema = v.record(v.string(), IdentityNameListSchema)

export type IdentityMapSchema = v.InferOutput<typeof IdentityMapSchema>

export const CreateIAMPolicyAssignmentResponseSchema = v.partial(
  v.object({
    AssignmentName: v.intersect([
      IAMPolicyAssignmentNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the assignment. This name must be unique within the Amazon Web Services account.',
        ),
      ),
    ]),
    AssignmentId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID for the assignment.')),
    ]),
    AssignmentStatus: v.intersect([
      AssignmentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        ),
      ),
    ]),
    PolicyArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the IAM policy that is applied to the Amazon QuickSight users and groups specified in this assignment.',
        ),
      ),
    ]),
    Identities: v.intersect([
      IdentityMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateIAMPolicyAssignmentResponseSchema = v.InferOutput<
  typeof CreateIAMPolicyAssignmentResponseSchema
>

export const ConcurrentUpdatingExceptionSchema = v.any()

export type ConcurrentUpdatingExceptionSchema = v.InferOutput<
  typeof ConcurrentUpdatingExceptionSchema
>

export const IngestionStatusSchema = v.picklist([
  'INITIALIZED',
  'QUEUED',
  'RUNNING',
  'FAILED',
  'COMPLETED',
  'CANCELLED',
])

export type IngestionStatusSchema = v.InferOutput<typeof IngestionStatusSchema>

export const CreateIngestionResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the data ingestion.')),
    ]),
    IngestionId: v.intersect([
      IngestionIdSchema,
      v.pipe(v.any(), v.description('An ID for the ingestion.')),
    ]),
    IngestionStatus: v.intersect([
      IngestionStatusSchema,
      v.pipe(v.any(), v.description('The ingestion status.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateIngestionResponseSchema = v.InferOutput<typeof CreateIngestionResponseSchema>

export const NamespaceStatusSchema = v.picklist([
  'CREATED',
  'CREATING',
  'DELETING',
  'RETRYABLE_FAILURE',
  'NON_RETRYABLE_FAILURE',
])

export type NamespaceStatusSchema = v.InferOutput<typeof NamespaceStatusSchema>

export const IdentityStoreSchema = v.literal('QUICKSIGHT')

export type IdentityStoreSchema = v.InferOutput<typeof IdentityStoreSchema>

export const CreateNamespaceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the Amazon QuickSight namespace you created. ')),
    ]),
    Name: v.intersect([
      NamespaceSchema,
      v.pipe(v.any(), v.description('The name of the new namespace that you created.')),
    ]),
    CapacityRegion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region; that you want to use for the free SPICE capacity for the new namespace. This is set to the region that you run CreateNamespace in. ',
        ),
      ),
    ]),
    CreationStatus: v.intersect([
      NamespaceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the creation of the namespace. This is an asynchronous process. A status of <code>CREATED</code> means that your namespace is ready to use. If an error occurs, it indicates if the process is <code>retryable</code> or <code>non-retryable</code>. In the case of a non-retryable error, refer to the error message for follow-up tasks.',
        ),
      ),
    ]),
    IdentityStore: v.intersect([
      IdentityStoreSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type CreateNamespaceResponseSchema = v.InferOutput<typeof CreateNamespaceResponseSchema>

export const CreateRefreshScheduleResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    ScheduleId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the refresh schedule.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the refresh schedule.')),
    ]),
  }),
)

export type CreateRefreshScheduleResponseSchema = v.InferOutput<
  typeof CreateRefreshScheduleResponseSchema
>

export const RefreshIntervalSchema = v.picklist([
  'MINUTE15',
  'MINUTE30',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
])

export type RefreshIntervalSchema = v.InferOutput<typeof RefreshIntervalSchema>

export const DayOfWeekSchema = v.picklist([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type DayOfWeekSchema = v.InferOutput<typeof DayOfWeekSchema>

export const DayOfMonthSchema = v.pipe(
  v.string(),
  v.regex(/^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$/),
  v.minCodePoints(1),
  v.maxCodePoints(17),
)

export type DayOfMonthSchema = v.InferOutput<typeof DayOfMonthSchema>

export const ScheduleRefreshOnEntitySchema = v.pipe(
  v.partial(
    v.object({
      DayOfWeek: v.intersect([
        DayOfWeekSchema,
        v.pipe(
          v.any(),
          v.description('The day of the week that you want to schedule a refresh on.'),
        ),
      ]),
      DayOfMonth: v.intersect([
        DayOfMonthSchema,
        v.pipe(
          v.any(),
          v.description('The day of the month that you want to schedule refresh on.'),
        ),
      ]),
    }),
  ),
  v.description('The refresh on entity for weekly or monthly schedules.'),
)

export type ScheduleRefreshOnEntitySchema = v.InferOutput<typeof ScheduleRefreshOnEntitySchema>

export const RefreshFrequencySchema = v.pipe(
  v.object({
    Interval: v.intersect([
      RefreshIntervalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The interval between scheduled refreshes. Valid values are as follows:</p> <ul> <li> <p> <code>MINUTE15</code>: The dataset refreshes every 15 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>MINUTE30</code>:The dataset refreshes every 30 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>HOURLY</code>: The dataset refreshes every hour. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>DAILY</code>: The dataset refreshes every day.</p> </li> <li> <p> <code>WEEKLY</code>: The dataset refreshes every week.</p> </li> <li> <p> <code>MONTHLY</code>: The dataset refreshes every month.</p> </li> </ul>',
        ),
      ),
    ]),
    RefreshOnDay: v.optional(
      v.intersect([
        ScheduleRefreshOnEntitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The day of the week that you want to schedule the refresh on. This value is required for weekly and monthly refresh intervals.',
          ),
        ),
      ]),
    ),
    Timezone: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The timezone that you want the refresh schedule to use. The timezone ID must match a corresponding ID found on <code>java.util.time.getAvailableIDs()</code>.',
          ),
        ),
      ]),
    ),
    TimeOfTheDay: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time of day that you want the datset to refresh. This value is expressed in HH:MM format. This field is not required for schedules that refresh hourly.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the interval between each scheduled refresh of a dataset.'),
)

export type RefreshFrequencySchema = v.InferOutput<typeof RefreshFrequencySchema>

export const IngestionTypeSchema = v.pipe(
  v.picklist(['INCREMENTAL_REFRESH', 'FULL_REFRESH']),
  v.description(
    'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
  ),
)

export type IngestionTypeSchema = v.InferOutput<typeof IngestionTypeSchema>

export const CreateTemplateResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN for the template.'))]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the template, including the version information of the first version.',
        ),
      ),
    ]),
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the template.')),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The template creation status.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateTemplateResponseSchema = v.InferOutput<typeof CreateTemplateResponseSchema>

export const TemplateSourceAnalysisSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    DataSetReferences: v.intersect([
      DataSetReferenceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure containing information about the dataset references used as placeholders in the template.',
        ),
      ),
    ]),
  }),
  v.description('The source analysis of the template.'),
)

export type TemplateSourceAnalysisSchema = v.InferOutput<typeof TemplateSourceAnalysisSchema>

export const TemplateSourceTemplateSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.description('The source template of the template.'),
)

export type TemplateSourceTemplateSchema = v.InferOutput<typeof TemplateSourceTemplateSchema>

export const ColumnSchemaSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the column schema.')),
      ]),
      DataType: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The data type of the column schema.')),
      ]),
      GeographicRole: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The geographic role of the column schema.')),
      ]),
    }),
  ),
  v.description('The column schema.'),
)

export type ColumnSchemaSchema = v.InferOutput<typeof ColumnSchemaSchema>

export const ColumnSchemaListSchema = v.pipe(v.array(ColumnSchemaSchema), v.maxLength(500))

export type ColumnSchemaListSchema = v.InferOutput<typeof ColumnSchemaListSchema>

export const DataSetSchemaSchema = v.pipe(
  v.partial(
    v.object({
      ColumnSchemaList: v.intersect([
        ColumnSchemaListSchema,
        v.pipe(v.any(), v.description('A structure containing the list of column schemas.')),
      ]),
    }),
  ),
  v.description('Dataset schema.'),
)

export type DataSetSchemaSchema = v.InferOutput<typeof DataSetSchemaSchema>

export const ColumnGroupColumnSchemaSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The name of the column group's column schema.")),
      ]),
    }),
  ),
  v.description('A structure describing the name, data type, and geographic role of the columns.'),
)

export type ColumnGroupColumnSchemaSchema = v.InferOutput<typeof ColumnGroupColumnSchemaSchema>

export const ColumnGroupColumnSchemaListSchema = v.pipe(
  v.array(ColumnGroupColumnSchemaSchema),
  v.maxLength(500),
)

export type ColumnGroupColumnSchemaListSchema = v.InferOutput<
  typeof ColumnGroupColumnSchemaListSchema
>

export const ColumnGroupSchemaSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the column group schema.')),
      ]),
      ColumnGroupColumnSchemaList: v.intersect([
        ColumnGroupColumnSchemaListSchema,
        v.pipe(
          v.any(),
          v.description('A structure containing the list of schemas for column group columns.'),
        ),
      ]),
    }),
  ),
  v.description('The column group schema.'),
)

export type ColumnGroupSchemaSchema = v.InferOutput<typeof ColumnGroupSchemaSchema>

export const ColumnGroupSchemaListSchema = v.pipe(
  v.array(ColumnGroupSchemaSchema),
  v.maxLength(500),
)

export type ColumnGroupSchemaListSchema = v.InferOutput<typeof ColumnGroupSchemaListSchema>

export const DataSetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Placeholder: v.intersect([StringSchema, v.pipe(v.any(), v.description('Placeholder.'))]),
      DataSetSchema: v.intersect([
        DataSetSchemaSchema,
        v.pipe(v.any(), v.description('Dataset schema.')),
      ]),
      ColumnGroupSchemaList: v.intersect([
        ColumnGroupSchemaListSchema,
        v.pipe(v.any(), v.description('A structure containing the list of column group schemas.')),
      ]),
    }),
  ),
  v.description('Dataset configuration.'),
)

export type DataSetConfigurationSchema = v.InferOutput<typeof DataSetConfigurationSchema>

export const DataSetConfigurationListSchema = v.pipe(
  v.array(DataSetConfigurationSchema),
  v.maxLength(30),
)

export type DataSetConfigurationListSchema = v.InferOutput<typeof DataSetConfigurationListSchema>

export const AliasNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type AliasNameSchema = v.InferOutput<typeof AliasNameSchema>

export const VersionNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type VersionNumberSchema = v.InferOutput<typeof VersionNumberSchema>

export const TemplateAliasSchema = v.pipe(
  v.partial(
    v.object({
      AliasName: v.intersect([
        AliasNameSchema,
        v.pipe(v.any(), v.description('The display name of the template alias.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template alias.')),
      ]),
      TemplateVersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the template alias.')),
      ]),
    }),
  ),
  v.description('The template alias.'),
)

export type TemplateAliasSchema = v.InferOutput<typeof TemplateAliasSchema>

export const CreateTemplateAliasResponseSchema = v.partial(
  v.object({
    TemplateAlias: v.intersect([
      TemplateAliasSchema,
      v.pipe(v.any(), v.description('Information about the template alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateTemplateAliasResponseSchema = v.InferOutput<
  typeof CreateTemplateAliasResponseSchema
>

export const CreateThemeResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the theme.')),
    ]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the new theme.')),
    ]),
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the theme.')),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The theme creation status.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateThemeResponseSchema = v.InferOutput<typeof CreateThemeResponseSchema>

export const ColorListSchema = v.pipe(v.array(HexColorSchema), v.maxLength(100))

export type ColorListSchema = v.InferOutput<typeof ColorListSchema>

export const DataColorPaletteSchema = v.pipe(
  v.partial(
    v.object({
      Colors: v.intersect([
        ColorListSchema,
        v.pipe(v.any(), v.description('The hexadecimal codes for the colors.')),
      ]),
      MinMaxGradient: v.intersect([
        ColorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum and maximum hexadecimal codes that describe a color gradient. ',
          ),
        ),
      ]),
      EmptyFillColor: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hexadecimal code of a color that applies to charts where a lack of data is highlighted.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
  ),
)

export type DataColorPaletteSchema = v.InferOutput<typeof DataColorPaletteSchema>

export const UIColorPaletteSchema = v.pipe(
  v.partial(
    v.object({
      PrimaryForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color of text and other foreground elements that appear over the primary background regions, such as grid lines, borders, table banding, icons, and so on.',
          ),
        ),
      ]),
      PrimaryBackground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('The background color that applies to visuals and other high emphasis UI.'),
        ),
      ]),
      SecondaryForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any sheet title, sheet control text, or UI that appears over the secondary background.',
          ),
        ),
      ]),
      SecondaryBackground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The background color that applies to the sheet background and sheet controls.',
          ),
        ),
      ]),
      Accent: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('This color is that applies to selected states and buttons.'),
        ),
      ]),
      AccentForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the accent color.',
          ),
        ),
      ]),
      Danger: v.intersect([
        HexColorSchema,
        v.pipe(v.any(), v.description('The color that applies to error messages.')),
      ]),
      DangerForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the error color.',
          ),
        ),
      ]),
      Warning: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description('This color that applies to warning and informational messages.'),
        ),
      ]),
      WarningForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the warning color.',
          ),
        ),
      ]),
      Success: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color that applies to success messages, for example the check mark for a successful download.',
          ),
        ),
      ]),
      SuccessForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the success color.',
          ),
        ),
      ]),
      Dimension: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color that applies to the names of fields that are identified as dimensions.',
          ),
        ),
      ]),
      DimensionForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the dimension color.',
          ),
        ),
      ]),
      Measure: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The color that applies to the names of fields that are identified as measures.',
          ),
        ),
      ]),
      MeasureForeground: v.intersect([
        HexColorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The foreground color that applies to any text or other elements that appear over the measure color.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
  ),
)

export type UIColorPaletteSchema = v.InferOutput<typeof UIColorPaletteSchema>

export const BorderStyleSchema = v.pipe(
  v.partial(
    v.object({
      Show: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('The option to enable display of borders for visuals.')),
      ]),
    }),
  ),
  v.description('The display options for tile borders for visuals.'),
)

export type BorderStyleSchema = v.InferOutput<typeof BorderStyleSchema>

export const TileStyleSchema = v.pipe(
  v.partial(
    v.object({
      Border: v.intersect([
        BorderStyleSchema,
        v.pipe(v.any(), v.description('The border around a tile.')),
      ]),
    }),
  ),
  v.description('Display options related to tiles on a sheet.'),
)

export type TileStyleSchema = v.InferOutput<typeof TileStyleSchema>

export const GutterStyleSchema = v.pipe(
  v.partial(
    v.object({
      Show: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This Boolean value controls whether to display a gutter space between sheet tiles. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('The display options for gutter spacing between tiles on a sheet.'),
)

export type GutterStyleSchema = v.InferOutput<typeof GutterStyleSchema>

export const MarginStyleSchema = v.pipe(
  v.partial(
    v.object({
      Show: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('This Boolean value controls whether to display sheet margins.'),
        ),
      ]),
    }),
  ),
  v.description('The display options for margins around the outside edge of sheets.'),
)

export type MarginStyleSchema = v.InferOutput<typeof MarginStyleSchema>

export const TileLayoutStyleSchema = v.pipe(
  v.partial(
    v.object({
      Gutter: v.intersect([
        GutterStyleSchema,
        v.pipe(v.any(), v.description('The gutter settings that apply between tiles. ')),
      ]),
      Margin: v.intersect([
        MarginStyleSchema,
        v.pipe(
          v.any(),
          v.description('The margin settings that apply around the outside edge of sheets.'),
        ),
      ]),
    }),
  ),
  v.description('The display options for the layout of tiles on a sheet.'),
)

export type TileLayoutStyleSchema = v.InferOutput<typeof TileLayoutStyleSchema>

export const SheetStyleSchema = v.pipe(
  v.partial(
    v.object({
      Tile: v.intersect([
        TileStyleSchema,
        v.pipe(v.any(), v.description('The display options for tiles.')),
      ]),
      TileLayout: v.intersect([
        TileLayoutStyleSchema,
        v.pipe(v.any(), v.description('The layout options for tiles.')),
      ]),
    }),
  ),
  v.description('The theme display options for sheets. '),
)

export type SheetStyleSchema = v.InferOutput<typeof SheetStyleSchema>

export const FontSchema = v.pipe(
  v.partial(
    v.object({
      FontFamily: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Determines the font family settings.')),
      ]),
    }),
  ),
  v.description('Determines the font settings.'),
)

export type FontSchema = v.InferOutput<typeof FontSchema>

export const FontListSchema = v.pipe(v.array(FontSchema), v.maxLength(5))

export type FontListSchema = v.InferOutput<typeof FontListSchema>

export const TypographySchema = v.pipe(
  v.partial(
    v.object({
      FontFamilies: v.intersect([
        FontListSchema,
        v.pipe(v.any(), v.description('Determines the list of font families.')),
      ]),
    }),
  ),
  v.description('Determines the typography options.'),
)

export type TypographySchema = v.InferOutput<typeof TypographySchema>

export const ThemeAliasSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the theme alias.')),
      ]),
      AliasName: v.intersect([
        AliasNameSchema,
        v.pipe(v.any(), v.description('The display name of the theme alias.')),
      ]),
      ThemeVersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the theme alias.')),
      ]),
    }),
  ),
  v.description('An alias for a theme.'),
)

export type ThemeAliasSchema = v.InferOutput<typeof ThemeAliasSchema>

export const CreateThemeAliasResponseSchema = v.partial(
  v.object({
    ThemeAlias: v.intersect([
      ThemeAliasSchema,
      v.pipe(v.any(), v.description('Information about the theme alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type CreateThemeAliasResponseSchema = v.InferOutput<typeof CreateThemeAliasResponseSchema>

export const DeleteAccountCustomizationResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteAccountCustomizationResponseSchema = v.InferOutput<
  typeof DeleteAccountCustomizationResponseSchema
>

export const DeleteAccountSubscriptionResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteAccountSubscriptionResponseSchema = v.InferOutput<
  typeof DeleteAccountSubscriptionResponseSchema
>

export const DeleteAnalysisResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the deleted analysis.')),
    ]),
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the deleted analysis.')),
    ]),
    DeletionTime: v.intersect([
      TimestampSchema,
      v.pipe(
        v.any(),
        v.description('The date and time that the analysis is scheduled to be deleted.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DeleteAnalysisResponseSchema = v.InferOutput<typeof DeleteAnalysisResponseSchema>

export const DeleteDashboardResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Secure Socket Layer (SSL) properties that apply for the resource.'),
      ),
    ]),
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the dashboard.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DeleteDashboardResponseSchema = v.InferOutput<typeof DeleteDashboardResponseSchema>

export const DeleteDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
    DataSetId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteDataSetResponseSchema = v.InferOutput<typeof DeleteDataSetResponseSchema>

export const DeleteDataSetRefreshPropertiesResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteDataSetRefreshPropertiesResponseSchema = v.InferOutput<
  typeof DeleteDataSetRefreshPropertiesResponseSchema
>

export const DeleteDataSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the data source that you deleted.'),
      ),
    ]),
    DataSourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteDataSourceResponseSchema = v.InferOutput<typeof DeleteDataSourceResponseSchema>

export const DeleteFolderResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name of the deleted folder.')),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DeleteFolderResponseSchema = v.InferOutput<typeof DeleteFolderResponseSchema>

export const DeleteFolderMembershipResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DeleteFolderMembershipResponseSchema = v.InferOutput<
  typeof DeleteFolderMembershipResponseSchema
>

export const DeleteGroupResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteGroupResponseSchema = v.InferOutput<typeof DeleteGroupResponseSchema>

export const DeleteGroupMembershipResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteGroupMembershipResponseSchema = v.InferOutput<
  typeof DeleteGroupMembershipResponseSchema
>

export const DeleteIAMPolicyAssignmentResponseSchema = v.partial(
  v.object({
    AssignmentName: v.intersect([
      IAMPolicyAssignmentNameSchema,
      v.pipe(v.any(), v.description('The name of the assignment. ')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteIAMPolicyAssignmentResponseSchema = v.InferOutput<
  typeof DeleteIAMPolicyAssignmentResponseSchema
>

export const DeleteNamespaceResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteNamespaceResponseSchema = v.InferOutput<typeof DeleteNamespaceResponseSchema>

export const DeleteRefreshScheduleResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    ScheduleId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the refresh schedule.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the refresh schedule.')),
    ]),
  }),
)

export type DeleteRefreshScheduleResponseSchema = v.InferOutput<
  typeof DeleteRefreshScheduleResponseSchema
>

export const DeleteTemplateResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('An ID for the template.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteTemplateResponseSchema = v.InferOutput<typeof DeleteTemplateResponseSchema>

export const DeleteTemplateAliasResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('An ID for the template associated with the deletion.')),
    ]),
    AliasName: v.intersect([
      AliasNameSchema,
      v.pipe(v.any(), v.description('The name for the template alias.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the template you want to delete.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DeleteTemplateAliasResponseSchema = v.InferOutput<
  typeof DeleteTemplateAliasResponseSchema
>

export const DeleteThemeResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('An ID for the theme.')),
    ]),
  }),
)

export type DeleteThemeResponseSchema = v.InferOutput<typeof DeleteThemeResponseSchema>

export const DeleteThemeAliasResponseSchema = v.partial(
  v.object({
    AliasName: v.intersect([
      AliasNameSchema,
      v.pipe(v.any(), v.description('The name for the theme alias.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the theme resource using the deleted alias.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('An ID for the theme associated with the deletion.')),
    ]),
  }),
)

export type DeleteThemeAliasResponseSchema = v.InferOutput<typeof DeleteThemeAliasResponseSchema>

export const DeleteUserResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteUserResponseSchema = v.InferOutput<typeof DeleteUserResponseSchema>

export const DeleteUserByPrincipalIdResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DeleteUserByPrincipalIdResponseSchema = v.InferOutput<
  typeof DeleteUserByPrincipalIdResponseSchema
>

export const DescribeAccountCustomizationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the customization that's associated with this Amazon Web Services account.",
        ),
      ),
    ]),
    AwsAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description("The ID for the Amazon Web Services account that you're describing."),
      ),
    ]),
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(v.any(), v.description("The Amazon QuickSight namespace that you're describing. ")),
    ]),
    AccountCustomization: v.intersect([
      AccountCustomizationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight customizations that exist in the current Amazon Web Services Region. ',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeAccountCustomizationResponseSchema = v.InferOutput<
  typeof DescribeAccountCustomizationResponseSchema
>

export const EditionSchema = v.picklist(['STANDARD', 'ENTERPRISE', 'ENTERPRISE_AND_Q'])

export type EditionSchema = v.InferOutput<typeof EditionSchema>

export const AccountSettingsSchema = v.pipe(
  v.partial(
    v.object({
      AccountName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The "account name" you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It is unique in all of Amazon Web Services and it appears only when users sign in.',
          ),
        ),
      ]),
      Edition: v.intersect([
        EditionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The edition of Amazon QuickSight that you're currently subscribed to: Enterprise edition or Standard edition.",
          ),
        ),
      ]),
      DefaultNamespace: v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The default Amazon QuickSight namespace for your Amazon Web Services account. ',
          ),
        ),
      ]),
      NotificationEmail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The main notification email for your Amazon QuickSight subscription.'),
        ),
      ]),
      PublicSharingEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account. For more information about turning on public sharing, see <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdatePublicSharingSettings.html">UpdatePublicSharingSettings</a>.',
          ),
        ),
      ]),
      TerminationProtectionEnabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubsctiption</code> request. A <code>False</code> value will allow the ccount to be deleted. ",
          ),
        ),
      ]),
    }),
  ),
  v.description('The Amazon QuickSight settings associated with your Amazon Web Services account.'),
)

export type AccountSettingsSchema = v.InferOutput<typeof AccountSettingsSchema>

export const DescribeAccountSettingsResponseSchema = v.partial(
  v.object({
    AccountSettings: v.intersect([
      AccountSettingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon QuickSight settings for this Amazon Web Services account. This information includes the edition of Amazon Amazon QuickSight that you subscribed to (Standard or Enterprise) and the notification email for the Amazon QuickSight subscription. </p> <p>In the QuickSight console, the Amazon QuickSight subscription is sometimes referred to as a QuickSight "account" even though it\'s technically not an account by itself. Instead, it\'s a subscription to the Amazon QuickSight service for your Amazon Web Services account. The edition that you subscribe to applies to Amazon QuickSight in every Amazon Web Services Region where you use it.</p>',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeAccountSettingsResponseSchema = v.InferOutput<
  typeof DescribeAccountSettingsResponseSchema
>

export const AccountInfoSchema = v.pipe(
  v.partial(
    v.object({
      AccountName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The account name that you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It's unique over all of Amazon Web Services, and it appears only when users sign in.",
          ),
        ),
      ]),
      Edition: v.intersect([
        EditionSchema,
        v.pipe(v.any(), v.description('The edition of your Amazon QuickSight account.')),
      ]),
      NotificationEmail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The email address that will be used for Amazon QuickSight to send notifications regarding your Amazon Web Services account or Amazon QuickSight subscription.',
          ),
        ),
      ]),
      AuthenticationType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The way that your Amazon QuickSight account is authenticated.'),
        ),
      ]),
      AccountSubscriptionStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of your account subscription.')),
      ]),
    }),
  ),
  v.description(
    "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
  ),
)

export type AccountInfoSchema = v.InferOutput<typeof AccountInfoSchema>

export const DescribeAccountSubscriptionResponseSchema = v.partial(
  v.object({
    AccountInfo: v.intersect([
      AccountInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A structure that contains the following elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeAccountSubscriptionResponseSchema = v.InferOutput<
  typeof DescribeAccountSubscriptionResponseSchema
>

export const AnalysisNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type AnalysisNameSchema = v.InferOutput<typeof AnalysisNameSchema>

export const AnalysisErrorTypeSchema = v.picklist([
  'ACCESS_DENIED',
  'SOURCE_NOT_FOUND',
  'DATA_SET_NOT_FOUND',
  'INTERNAL_FAILURE',
  'PARAMETER_VALUE_INCOMPATIBLE',
  'PARAMETER_TYPE_INVALID',
  'PARAMETER_NOT_FOUND',
  'COLUMN_TYPE_MISMATCH',
  'COLUMN_GEOGRAPHIC_ROLE_MISMATCH',
  'COLUMN_REPLACEMENT_MISSING',
])

export type AnalysisErrorTypeSchema = v.InferOutput<typeof AnalysisErrorTypeSchema>

export const EntitySchema = v.pipe(
  v.partial(
    v.object({
      Path: v.intersect([
        NonEmptyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The hierarchical path of the entity within the analysis, template, or dashboard definition tree.',
          ),
        ),
      ]),
    }),
  ),
  v.description('An object, structure, or sub-structure of an analysis, template, or dashboard.'),
)

export type EntitySchema = v.InferOutput<typeof EntitySchema>

export const EntityListSchema = v.pipe(v.array(EntitySchema), v.maxLength(200))

export type EntityListSchema = v.InferOutput<typeof EntityListSchema>

export const AnalysisErrorSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        AnalysisErrorTypeSchema,
        v.pipe(v.any(), v.description('The type of the analysis error.')),
      ]),
      Message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The message associated with the analysis error.')),
      ]),
      ViolatedEntities: v.intersect([
        EntityListSchema,
        v.pipe(
          v.any(),
          v.description('Lists the violated entities that caused the analysis error'),
        ),
      ]),
    }),
  ),
  v.description('Analysis error.'),
)

export type AnalysisErrorSchema = v.InferOutput<typeof AnalysisErrorSchema>

export const AnalysisErrorListSchema = v.pipe(v.array(AnalysisErrorSchema), v.minLength(1))

export type AnalysisErrorListSchema = v.InferOutput<typeof AnalysisErrorListSchema>

export const DataSetArnsListSchema = v.pipe(v.array(ArnSchema), v.maxLength(100))

export type DataSetArnsListSchema = v.InferOutput<typeof DataSetArnsListSchema>

export const SheetSchema = v.pipe(
  v.partial(
    v.object({
      SheetId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The unique identifier associated with a sheet.')),
      ]),
      Name: v.intersect([
        SheetNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
  ),
)

export type SheetSchema = v.InferOutput<typeof SheetSchema>

export const SheetListSchema = v.pipe(v.array(SheetSchema), v.maxLength(20))

export type SheetListSchema = v.InferOutput<typeof SheetListSchema>

export const AnalysisSchema = v.pipe(
  v.partial(
    v.object({
      AnalysisId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the analysis.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the analysis.')),
      ]),
      Name: v.intersect([
        AnalysisNameSchema,
        v.pipe(v.any(), v.description('The descriptive name of the analysis.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('Status associated with the analysis.')),
      ]),
      Errors: v.intersect([
        AnalysisErrorListSchema,
        v.pipe(v.any(), v.description('Errors associated with the analysis.')),
      ]),
      DataSetArns: v.intersect([
        DataSetArnsListSchema,
        v.pipe(v.any(), v.description('The ARNs of the datasets of the analysis.')),
      ]),
      ThemeArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The ARN of the theme of the analysis.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the analysis was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the analysis was last updated.')),
      ]),
      Sheets: v.intersect([
        SheetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the associated sheets with the unique identifier and name of each sheet.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Metadata structure for an analysis in Amazon QuickSight'),
)

export type AnalysisSchema = v.InferOutput<typeof AnalysisSchema>

export const DescribeAnalysisResponseSchema = v.partial(
  v.object({
    Analysis: v.intersect([
      AnalysisSchema,
      v.pipe(
        v.any(),
        v.description(
          "A metadata structure that contains summary information for the analysis that you're describing.",
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeAnalysisResponseSchema = v.InferOutput<typeof DescribeAnalysisResponseSchema>

export const AnalysisDefinitionSchema = v.pipe(
  v.object({
    DataSetIdentifierDeclarations: v.intersect([
      DataSetIdentifierDeclarationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
        ),
      ),
    ]),
    Sheets: v.optional(
      v.intersect([
        SheetDefinitionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
          ),
        ),
      ]),
    ),
    CalculatedFields: v.optional(
      v.intersect([
        CalculatedFieldsSchema,
        v.pipe(
          v.any(),
          v.description('An array of calculated field definitions for the analysis.'),
        ),
      ]),
    ),
    ParameterDeclarations: v.optional(
      v.intersect([
        ParameterDeclarationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    FilterGroups: v.optional(
      v.intersect([
        FilterGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    ColumnConfigurations: v.optional(
      v.intersect([
        ColumnConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
          ),
        ),
      ]),
    ),
    AnalysisDefaults: v.optional(AnalysisDefaultsSchema),
  }),
  v.description('The definition of an analysis.'),
)

export type AnalysisDefinitionSchema = v.InferOutput<typeof AnalysisDefinitionSchema>

export const DescribeAnalysisDefinitionResponseSchema = v.partial(
  v.object({
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the analysis described.')),
    ]),
    Name: v.intersect([
      AnalysisNameSchema,
      v.pipe(v.any(), v.description('The descriptive name of the analysis.')),
    ]),
    Errors: v.intersect([
      AnalysisErrorListSchema,
      v.pipe(v.any(), v.description('Errors associated with the analysis.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Status associated with the analysis.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        ),
      ),
    ]),
    ThemeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the theme of the analysis.')),
    ]),
    Definition: v.intersect([
      AnalysisDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeAnalysisDefinitionResponseSchema = v.InferOutput<
  typeof DescribeAnalysisDefinitionResponseSchema
>

export const ResourcePermissionListSchema = v.pipe(
  v.array(ResourcePermissionSchema),
  v.minLength(1),
  v.maxLength(64),
)

export type ResourcePermissionListSchema = v.InferOutput<typeof ResourcePermissionListSchema>

export const DescribeAnalysisPermissionsResponseSchema = v.partial(
  v.object({
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description("The ID of the analysis whose permissions you're describing.")),
    ]),
    AnalysisArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the analysis whose permissions you're describing.",
        ),
      ),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that describes the principals and the resource-level permissions on an analysis.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeAnalysisPermissionsResponseSchema = v.InferOutput<
  typeof DescribeAnalysisPermissionsResponseSchema
>

export const DashboardNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type DashboardNameSchema = v.InferOutput<typeof DashboardNameSchema>

export const DashboardErrorTypeSchema = v.picklist([
  'ACCESS_DENIED',
  'SOURCE_NOT_FOUND',
  'DATA_SET_NOT_FOUND',
  'INTERNAL_FAILURE',
  'PARAMETER_VALUE_INCOMPATIBLE',
  'PARAMETER_TYPE_INVALID',
  'PARAMETER_NOT_FOUND',
  'COLUMN_TYPE_MISMATCH',
  'COLUMN_GEOGRAPHIC_ROLE_MISMATCH',
  'COLUMN_REPLACEMENT_MISSING',
])

export type DashboardErrorTypeSchema = v.InferOutput<typeof DashboardErrorTypeSchema>

export const DashboardErrorSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([DashboardErrorTypeSchema, v.pipe(v.any(), v.description('Type.'))]),
      Message: v.intersect([NonEmptyStringSchema, v.pipe(v.any(), v.description('Message.'))]),
      ViolatedEntities: v.intersect([
        EntityListSchema,
        v.pipe(
          v.any(),
          v.description('Lists the violated entities that caused the dashboard error.'),
        ),
      ]),
    }),
  ),
  v.description('Dashboard error.'),
)

export type DashboardErrorSchema = v.InferOutput<typeof DashboardErrorSchema>

export const DashboardErrorListSchema = v.pipe(v.array(DashboardErrorSchema), v.minLength(1))

export type DashboardErrorListSchema = v.InferOutput<typeof DashboardErrorListSchema>

export const VersionDescriptionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type VersionDescriptionSchema = v.InferOutput<typeof VersionDescriptionSchema>

export const DashboardVersionSchema = v.pipe(
  v.partial(
    v.object({
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dashboard version was created.')),
      ]),
      Errors: v.intersect([
        DashboardErrorListSchema,
        v.pipe(v.any(), v.description('Errors associated with this dashboard version.')),
      ]),
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('Version number for this version of the dashboard.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The HTTP status of the request.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      SourceEntityArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Source entity ARN.')),
      ]),
      DataSetArns: v.intersect([
        DataSetArnsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Numbers (ARNs) for the datasets that are associated with this version of the dashboard.',
          ),
        ),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('Description.')),
      ]),
      ThemeArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the theme associated with a version of the dashboard.'),
        ),
      ]),
      Sheets: v.intersect([
        SheetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the associated sheets with the unique identifier and name of each sheet.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dashboard version.'),
)

export type DashboardVersionSchema = v.InferOutput<typeof DashboardVersionSchema>

export const DashboardSchema = v.pipe(
  v.partial(
    v.object({
      DashboardId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('Dashboard ID.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      Name: v.intersect([
        DashboardNameSchema,
        v.pipe(v.any(), v.description('A display name for the dashboard.')),
      ]),
      Version: v.intersect([DashboardVersionSchema, v.pipe(v.any(), v.description('Version.'))]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dashboard was created.')),
      ]),
      LastPublishedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dashboard was published.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dashboard was updated.')),
      ]),
    }),
  ),
  v.description('Dashboard.'),
)

export type DashboardSchema = v.InferOutput<typeof DashboardSchema>

export const DescribeDashboardResponseSchema = v.partial(
  v.object({
    Dashboard: v.intersect([
      DashboardSchema,
      v.pipe(v.any(), v.description('Information about the dashboard.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of this request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeDashboardResponseSchema = v.InferOutput<typeof DescribeDashboardResponseSchema>

export const DashboardVersionDefinitionSchema = v.pipe(
  v.object({
    DataSetIdentifierDeclarations: v.intersect([
      DataSetIdentifierDeclarationListSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
        ),
      ),
    ]),
    Sheets: v.optional(
      v.intersect([
        SheetDefinitionListSchema,
        v.pipe(v.any(), v.description('An array of sheet definitions for a dashboard.')),
      ]),
    ),
    CalculatedFields: v.optional(
      v.intersect([
        CalculatedFieldsSchema,
        v.pipe(
          v.any(),
          v.description('An array of calculated field definitions for the dashboard.'),
        ),
      ]),
    ),
    ParameterDeclarations: v.optional(
      v.intersect([
        ParameterDeclarationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    FilterGroups: v.optional(
      v.intersect([
        FilterGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    ColumnConfigurations: v.optional(
      v.intersect([
        ColumnConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
          ),
        ),
      ]),
    ),
    AnalysisDefaults: v.optional(AnalysisDefaultsSchema),
  }),
  v.description('The contents of a dashboard.'),
)

export type DashboardVersionDefinitionSchema = v.InferOutput<
  typeof DashboardVersionDefinitionSchema
>

export const DashboardPublishOptionsSchema = v.pipe(
  v.partial(
    v.object({
      AdHocFilteringOption: v.intersect([
        AdHocFilteringOptionSchema,
        v.pipe(v.any(), v.description('Ad hoc (one-time) filtering option.')),
      ]),
      ExportToCSVOption: v.intersect([
        ExportToCSVOptionSchema,
        v.pipe(v.any(), v.description('Export to .csv option.')),
      ]),
      SheetControlsOption: v.intersect([
        SheetControlsOptionSchema,
        v.pipe(v.any(), v.description('Sheet controls option.')),
      ]),
      VisualPublishOptions: v.intersect([
        DashboardVisualPublishOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ]),
      SheetLayoutElementMaximizationOption: v.intersect([
        SheetLayoutElementMaximizationOptionSchema,
        v.pipe(v.any(), v.description('The sheet layout maximization options of a dashbaord.')),
      ]),
      VisualMenuOption: v.intersect([
        VisualMenuOptionSchema,
        v.pipe(v.any(), v.description('The menu options of a visual in a dashboard.')),
      ]),
      VisualAxisSortOption: v.intersect([
        VisualAxisSortOptionSchema,
        v.pipe(v.any(), v.description('The axis sort options of a dashboard.')),
      ]),
      ExportWithHiddenFieldsOption: v.intersect([
        ExportWithHiddenFieldsOptionSchema,
        v.pipe(
          v.any(),
          v.description('Determines if hidden fields are exported with a dashboard.'),
        ),
      ]),
      DataPointDrillUpDownOption: v.intersect([
        DataPointDrillUpDownOptionSchema,
        v.pipe(v.any(), v.description('The drill-down options of data points in a dashboard.')),
      ]),
      DataPointMenuLabelOption: v.intersect([
        DataPointMenuLabelOptionSchema,
        v.pipe(v.any(), v.description('The data point menu label options of a dashboard.')),
      ]),
      DataPointTooltipOption: v.intersect([
        DataPointTooltipOptionSchema,
        v.pipe(v.any(), v.description('The data point tool tip options of a dashboard.')),
      ]),
    }),
  ),
  v.description('Dashboard publish options.'),
)

export type DashboardPublishOptionsSchema = v.InferOutput<typeof DashboardPublishOptionsSchema>

export const DescribeDashboardDefinitionResponseSchema = v.partial(
  v.object({
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the dashboard described.')),
    ]),
    Errors: v.intersect([
      DashboardErrorListSchema,
      v.pipe(v.any(), v.description('Errors associated with this dashboard version.')),
    ]),
    Name: v.intersect([
      DashboardNameSchema,
      v.pipe(v.any(), v.description('The display name of the dashboard.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Status associated with the dashboard version.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        ),
      ),
    ]),
    ThemeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the theme of the dashboard.')),
    ]),
    Definition: v.intersect([
      DashboardVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    DashboardPublishOptions: v.intersect([
      DashboardPublishOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Options for publishing the dashboard:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        ),
      ),
    ]),
  }),
)

export type DescribeDashboardDefinitionResponseSchema = v.InferOutput<
  typeof DescribeDashboardDefinitionResponseSchema
>

export const LinkSharingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Permissions: v.intersect([
        ResourcePermissionListSchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains the permissions of a shareable link.'),
        ),
      ]),
    }),
  ),
  v.description(
    'A structure that contains the configuration of a shareable link to the dashboard.',
  ),
)

export type LinkSharingConfigurationSchema = v.InferOutput<typeof LinkSharingConfigurationSchema>

export const DescribeDashboardPermissionsResponseSchema = v.partial(
  v.object({
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the dashboard.')),
    ]),
    DashboardArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dashboard.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A structure that contains the permissions for the dashboard.'),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    LinkSharingConfiguration: v.intersect([
      LinkSharingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains the configuration of a shareable link that grants access to the dashboard. Your users can use the link to view and interact with the dashboard, if the dashboard has been shared with them. For more information about sharing dashboards, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sharing-a-dashboard.html">Sharing Dashboards</a>.',
        ),
      ),
    ]),
  }),
)

export type DescribeDashboardPermissionsResponseSchema = v.InferOutput<
  typeof DescribeDashboardPermissionsResponseSchema
>

export const ResourceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ResourceNameSchema = v.InferOutput<typeof ResourceNameSchema>

export const PhysicalTableMapSchema = v.record(v.string(), PhysicalTableSchema)

export type PhysicalTableMapSchema = v.InferOutput<typeof PhysicalTableMapSchema>

export const LogicalTableMapSchema = v.record(v.string(), LogicalTableSchema)

export type LogicalTableMapSchema = v.InferOutput<typeof LogicalTableMapSchema>

export const OutputColumnSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('A display name for the dataset.')),
      ]),
      Description: v.intersect([
        ColumnDescriptiveTextSchema,
        v.pipe(v.any(), v.description('A description for a column.')),
      ]),
      Type: v.intersect([ColumnDataTypeSchema, v.pipe(v.any(), v.description('Type.'))]),
    }),
  ),
  v.description('Output column.'),
)

export type OutputColumnSchema = v.InferOutput<typeof OutputColumnSchema>

export const OutputColumnListSchema = v.array(OutputColumnSchema)

export type OutputColumnListSchema = v.InferOutput<typeof OutputColumnListSchema>

export const DataSetImportModeSchema = v.picklist(['SPICE', 'DIRECT_QUERY'])

export type DataSetImportModeSchema = v.InferOutput<typeof DataSetImportModeSchema>

export const ColumnGroupListSchema = v.pipe(
  v.array(ColumnGroupSchema),
  v.minLength(1),
  v.maxLength(8),
)

export type ColumnGroupListSchema = v.InferOutput<typeof ColumnGroupListSchema>

export const FieldFolderMapSchema = v.record(v.string(), FieldFolderSchema)

export type FieldFolderMapSchema = v.InferOutput<typeof FieldFolderMapSchema>

export const RowLevelPermissionDataSetSchema = v.pipe(
  v.object({
    Namespace: v.optional(
      v.intersect([
        NamespaceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The namespace associated with the dataset that contains permissions for RLS.',
          ),
        ),
      ]),
    ),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
        ),
      ),
    ]),
    PermissionPolicy: v.intersect([
      RowLevelPermissionPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
        ),
      ),
    ]),
    FormatVersion: v.optional(
      v.intersect([
        RowLevelPermissionFormatVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
          ),
        ),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
  ),
)

export type RowLevelPermissionDataSetSchema = v.InferOutput<typeof RowLevelPermissionDataSetSchema>

export const RowLevelPermissionTagConfigurationSchema = v.pipe(
  v.object({
    Status: v.optional(
      v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
          ),
        ),
      ]),
    ),
    TagRules: v.intersect([
      RowLevelPermissionTagRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
        ),
      ),
    ]),
    TagRuleConfigurations: v.optional(
      v.intersect([
        RowLevelPermissionTagRuleConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The configuration of tags on a dataset to set row-level security. '),
)

export type RowLevelPermissionTagConfigurationSchema = v.InferOutput<
  typeof RowLevelPermissionTagConfigurationSchema
>

export const ColumnLevelPermissionRuleListSchema = v.pipe(
  v.array(ColumnLevelPermissionRuleSchema),
  v.minLength(1),
)

export type ColumnLevelPermissionRuleListSchema = v.InferOutput<
  typeof ColumnLevelPermissionRuleListSchema
>

export const DataSetUsageConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DisableUseAsDirectQuerySource: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
          ),
        ),
      ]),
      DisableUseAsImportedSource: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The usage configuration to apply to child datasets that reference this dataset as a source.',
  ),
)

export type DataSetUsageConfigurationSchema = v.InferOutput<typeof DataSetUsageConfigurationSchema>

export const DataSetSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      DataSetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the dataset.')),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('A display name for the dataset.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dataset was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dataset was updated.')),
      ]),
      PhysicalTableMap: v.intersect([
        PhysicalTableMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Declares the physical tables that are available in the underlying data sources.',
          ),
        ),
      ]),
      LogicalTableMap: v.intersect([
        LogicalTableMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configures the combination and transformation of the data from the physical tables.',
          ),
        ),
      ]),
      OutputColumns: v.intersect([
        OutputColumnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of columns after all transforms. These columns are available in templates, analyses, and dashboards.',
          ),
        ),
      ]),
      ImportMode: v.intersect([
        DataSetImportModeSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether you want to import the data into SPICE.'),
        ),
      ]),
      ConsumedSpiceCapacityInBytes: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't imported into SPICE.",
          ),
        ),
      ]),
      ColumnGroups: v.intersect([
        ColumnGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          ),
        ),
      ]),
      FieldFolders: v.intersect([
        FieldFolderMapSchema,
        v.pipe(
          v.any(),
          v.description('The folder that contains fields and nested subfolders for your dataset.'),
        ),
      ]),
      RowLevelPermissionDataSet: v.intersect([
        RowLevelPermissionDataSetSchema,
        v.pipe(v.any(), v.description('The row-level security configuration for the dataset.')),
      ]),
      RowLevelPermissionTagConfiguration: v.intersect([
        RowLevelPermissionTagConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The element you can use to define tags for row-level security.'),
        ),
      ]),
      ColumnLevelPermissionRules: v.intersect([
        ColumnLevelPermissionRuleListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          ),
        ),
      ]),
      DataSetUsageConfiguration: v.intersect([
        DataSetUsageConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The usage configuration to apply to child datasets that reference this dataset as a source.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dataset.'),
)

export type DataSetSchema = v.InferOutput<typeof DataSetSchema>

export const DescribeDataSetResponseSchema = v.partial(
  v.object({
    DataSet: v.intersect([
      DataSetSchema,
      v.pipe(v.any(), v.description('Information on the dataset.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeDataSetResponseSchema = v.InferOutput<typeof DescribeDataSetResponseSchema>

export const DescribeDataSetPermissionsResponseSchema = v.partial(
  v.object({
    DataSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
    DataSetId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions on the dataset.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeDataSetPermissionsResponseSchema = v.InferOutput<
  typeof DescribeDataSetPermissionsResponseSchema
>

export const PositiveLongSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type PositiveLongSchema = v.InferOutput<typeof PositiveLongSchema>

export const LookbackWindowSizeUnitSchema = v.picklist(['HOUR', 'DAY', 'WEEK'])

export type LookbackWindowSizeUnitSchema = v.InferOutput<typeof LookbackWindowSizeUnitSchema>

export const LookbackWindowSchema = v.pipe(
  v.object({
    ColumnName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The name of the lookback window column.')),
    ]),
    Size: v.intersect([
      PositiveLongSchema,
      v.pipe(v.any(), v.description('The lookback window column size.')),
    ]),
    SizeUnit: v.intersect([
      LookbackWindowSizeUnitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The size unit that is used for the lookback window column. Valid values for this structure are <code>HOUR</code>, <code>DAY</code>, and <code>WEEK</code>.',
        ),
      ),
    ]),
  }),
  v.description('The lookback window setup of an incremental refresh configuration.'),
)

export type LookbackWindowSchema = v.InferOutput<typeof LookbackWindowSchema>

export const IncrementalRefreshSchema = v.pipe(
  v.object({
    LookbackWindow: v.intersect([
      LookbackWindowSchema,
      v.pipe(
        v.any(),
        v.description('The lookback window setup for an incremental refresh configuration.'),
      ),
    ]),
  }),
  v.description('The incremental refresh configuration for a dataset.'),
)

export type IncrementalRefreshSchema = v.InferOutput<typeof IncrementalRefreshSchema>

export const RefreshConfigurationSchema = v.pipe(
  v.object({
    IncrementalRefresh: v.intersect([
      IncrementalRefreshSchema,
      v.pipe(v.any(), v.description('The incremental refresh for the dataset.')),
    ]),
  }),
  v.description('The refresh configuration of a dataset.'),
)

export type RefreshConfigurationSchema = v.InferOutput<typeof RefreshConfigurationSchema>

export const DataSetRefreshPropertiesSchema = v.pipe(
  v.object({
    RefreshConfiguration: v.intersect([
      RefreshConfigurationSchema,
      v.pipe(v.any(), v.description('The refresh configuration for a dataset.')),
    ]),
  }),
  v.description('The refresh properties of a dataset.'),
)

export type DataSetRefreshPropertiesSchema = v.InferOutput<typeof DataSetRefreshPropertiesSchema>

export const DescribeDataSetRefreshPropertiesResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    DataSetRefreshProperties: v.intersect([
      DataSetRefreshPropertiesSchema,
      v.pipe(v.any(), v.description('The dataset refresh properties.')),
    ]),
  }),
)

export type DescribeDataSetRefreshPropertiesResponseSchema = v.InferOutput<
  typeof DescribeDataSetRefreshPropertiesResponseSchema
>

export const DataSourceTypeSchema = v.picklist([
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
])

export type DataSourceTypeSchema = v.InferOutput<typeof DataSourceTypeSchema>

export const VpcConnectionPropertiesSchema = v.pipe(
  v.object({
    VpcConnectionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the VPC connection.')),
    ]),
  }),
  v.description('VPC connection properties.'),
)

export type VpcConnectionPropertiesSchema = v.InferOutput<typeof VpcConnectionPropertiesSchema>

export const SslPropertiesSchema = v.pipe(
  v.partial(
    v.object({
      DisableSsl: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('A Boolean option to control whether SSL should be disabled.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
  ),
)

export type SslPropertiesSchema = v.InferOutput<typeof SslPropertiesSchema>

export const DataSourceErrorInfoTypeSchema = v.picklist([
  'ACCESS_DENIED',
  'COPY_SOURCE_NOT_FOUND',
  'TIMEOUT',
  'ENGINE_VERSION_NOT_SUPPORTED',
  'UNKNOWN_HOST',
  'GENERIC_SQL_FAILURE',
  'CONFLICT',
  'UNKNOWN',
])

export type DataSourceErrorInfoTypeSchema = v.InferOutput<typeof DataSourceErrorInfoTypeSchema>

export const DataSourceErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        DataSourceErrorInfoTypeSchema,
        v.pipe(v.any(), v.description('Error type.')),
      ]),
      Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error message.'))]),
    }),
  ),
  v.description('Error information for the data source creation or update.'),
)

export type DataSourceErrorInfoSchema = v.InferOutput<typeof DataSourceErrorInfoSchema>

export const DataSourceSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
      ]),
      DataSourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('A display name for the data source.')),
      ]),
      Type: v.intersect([
        DataSourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of the data source. This type indicates which database engine the data source connects to.',
          ),
        ),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The HTTP status of the request.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this data source was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this data source was updated.')),
      ]),
      DataSourceParameters: v.intersect([
        DataSourceParametersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The parameters that Amazon QuickSight uses to connect to your underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          ),
        ),
      ]),
      AlternateDataSourceParameters: v.intersect([
        DataSourceParametersListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the <code>AlternateDataSourceParameters</code> list is null, the <code>Credentials</code> originally used with this <code>DataSourceParameters</code> are automatically allowed.",
          ),
        ),
      ]),
      VpcConnectionProperties: v.intersect([
        VpcConnectionPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The VPC connection information. You need to use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
          ),
        ),
      ]),
      SslProperties: v.intersect([
        SslPropertiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
          ),
        ),
      ]),
      ErrorInfo: v.intersect([
        DataSourceErrorInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            'Error information from the last update or the creation of the data source.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The structure of a data source.'),
)

export type DataSourceSchema = v.InferOutput<typeof DataSourceSchema>

export const DescribeDataSourceResponseSchema = v.partial(
  v.object({
    DataSource: v.intersect([
      DataSourceSchema,
      v.pipe(v.any(), v.description('The information on the data source.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeDataSourceResponseSchema = v.InferOutput<
  typeof DescribeDataSourceResponseSchema
>

export const DescribeDataSourcePermissionsResponseSchema = v.partial(
  v.object({
    DataSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
    ]),
    DataSourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions on the data source.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeDataSourcePermissionsResponseSchema = v.InferOutput<
  typeof DescribeDataSourcePermissionsResponseSchema
>

export const FolderNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200))

export type FolderNameSchema = v.InferOutput<typeof FolderNameSchema>

export const FolderTypeSchema = v.literal('SHARED')

export type FolderTypeSchema = v.InferOutput<typeof FolderTypeSchema>

export const PathSchema = v.pipe(v.array(ArnSchema), v.minLength(1), v.maxLength(10))

export type PathSchema = v.InferOutput<typeof PathSchema>

export const FolderSchema = v.pipe(
  v.partial(
    v.object({
      FolderId: v.intersect([
        RestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the folder.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the folder.')),
      ]),
      Name: v.intersect([
        FolderNameSchema,
        v.pipe(v.any(), v.description('A display name for the folder.')),
      ]),
      FolderType: v.intersect([
        FolderTypeSchema,
        v.pipe(v.any(), v.description('The type of folder it is.')),
      ]),
      FolderPath: v.intersect([
        PathSchema,
        v.pipe(v.any(), v.description('An array of ancestor ARN strings for the folder.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the folder was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the folder was last updated.')),
      ]),
    }),
  ),
  v.description('A folder in Amazon QuickSight.'),
)

export type FolderSchema = v.InferOutput<typeof FolderSchema>

export const DescribeFolderResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Folder: v.intersect([
      FolderSchema,
      v.pipe(v.any(), v.description('Information about the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeFolderResponseSchema = v.InferOutput<typeof DescribeFolderResponseSchema>

export const DescribeFolderPermissionsResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the folder.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the folder.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('Information about the permissions on the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeFolderPermissionsResponseSchema = v.InferOutput<
  typeof DescribeFolderPermissionsResponseSchema
>

export const DescribeFolderResolvedPermissionsResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the folder.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the folder.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('Information about the permissions for the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeFolderResolvedPermissionsResponseSchema = v.InferOutput<
  typeof DescribeFolderResolvedPermissionsResponseSchema
>

export const DescribeGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([GroupSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeGroupResponseSchema = v.InferOutput<typeof DescribeGroupResponseSchema>

export const DescribeGroupMembershipResponseSchema = v.partial(
  v.object({
    GroupMember: GroupMemberSchema,
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeGroupMembershipResponseSchema = v.InferOutput<
  typeof DescribeGroupMembershipResponseSchema
>

export const IAMPolicyAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      AwsAccountId: v.intersect([
        AwsAccountIdSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID.')),
      ]),
      AssignmentId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Assignment ID.'))]),
      AssignmentName: v.intersect([
        IAMPolicyAssignmentNameSchema,
        v.pipe(v.any(), v.description('Assignment name.')),
      ]),
      PolicyArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the IAM policy.')),
      ]),
      Identities: v.intersect([IdentityMapSchema, v.pipe(v.any(), v.description('Identities.'))]),
      AssignmentStatus: v.intersect([
        AssignmentStatusSchema,
        v.pipe(v.any(), v.description('Assignment status.')),
      ]),
    }),
  ),
  v.description('An Identity and Access Management (IAM) policy assignment.'),
)

export type IAMPolicyAssignmentSchema = v.InferOutput<typeof IAMPolicyAssignmentSchema>

export const DescribeIAMPolicyAssignmentResponseSchema = v.partial(
  v.object({
    IAMPolicyAssignment: v.intersect([
      IAMPolicyAssignmentSchema,
      v.pipe(v.any(), v.description('Information describing the IAM policy assignment.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeIAMPolicyAssignmentResponseSchema = v.InferOutput<
  typeof DescribeIAMPolicyAssignmentResponseSchema
>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenExceptionSchema = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const IngestionErrorTypeSchema = v.picklist([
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
])

export type IngestionErrorTypeSchema = v.InferOutput<typeof IngestionErrorTypeSchema>

export const ErrorInfoSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([IngestionErrorTypeSchema, v.pipe(v.any(), v.description('Error type.'))]),
      Message: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error message.'))]),
    }),
  ),
  v.description('Error information for the SPICE ingestion of a dataset.'),
)

export type ErrorInfoSchema = v.InferOutput<typeof ErrorInfoSchema>

export const RowInfoSchema = v.pipe(
  v.partial(
    v.object({
      RowsIngested: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows that were ingested.')),
      ]),
      RowsDropped: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The number of rows that were not ingested.')),
      ]),
      TotalRowsInDataset: v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The total number of rows in the dataset.')),
      ]),
    }),
  ),
  v.description('Information about rows for a data set SPICE ingestion.'),
)

export type RowInfoSchema = v.InferOutput<typeof RowInfoSchema>

export const QueueInfoSchema = v.pipe(
  v.object({
    WaitingOnIngestion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the queued ingestion.')),
    ]),
    QueuedIngestion: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the ongoing ingestion. The queued ingestion is waiting for the ongoing ingestion to complete.',
        ),
      ),
    ]),
  }),
  v.description('Information about a queued dataset SPICE ingestion.'),
)

export type QueueInfoSchema = v.InferOutput<typeof QueueInfoSchema>

export const IngestionRequestSourceSchema = v.picklist(['MANUAL', 'SCHEDULED'])

export type IngestionRequestSourceSchema = v.InferOutput<typeof IngestionRequestSourceSchema>

export const IngestionRequestTypeSchema = v.pipe(
  v.picklist(['INITIAL_INGESTION', 'EDIT', 'INCREMENTAL_REFRESH', 'FULL_REFRESH']),
  v.description(
    'This defines the type of ingestion request. This is returned as part of create ingestion response.',
  ),
)

export type IngestionRequestTypeSchema = v.InferOutput<typeof IngestionRequestTypeSchema>

export const IngestionSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    IngestionId: v.optional(
      v.intersect([IngestionIdSchema, v.pipe(v.any(), v.description('Ingestion ID.'))]),
    ),
    IngestionStatus: v.intersect([
      IngestionStatusSchema,
      v.pipe(v.any(), v.description('Ingestion status.')),
    ]),
    ErrorInfo: v.optional(
      v.intersect([
        ErrorInfoSchema,
        v.pipe(v.any(), v.description('Error information for this ingestion.')),
      ]),
    ),
    RowInfo: v.optional(RowInfoSchema),
    QueueInfo: v.optional(QueueInfoSchema),
    CreatedTime: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time that this ingestion started.')),
    ]),
    IngestionTimeInSeconds: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The time that this ingestion took, measured in seconds.')),
      ]),
    ),
    IngestionSizeInBytes: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('The size of the data ingested, in bytes.')),
      ]),
    ),
    RequestSource: v.optional(
      v.intersect([
        IngestionRequestSourceSchema,
        v.pipe(v.any(), v.description('Event source for this ingestion.')),
      ]),
    ),
    RequestType: v.optional(
      v.intersect([
        IngestionRequestTypeSchema,
        v.pipe(v.any(), v.description('Type of this ingestion.')),
      ]),
    ),
  }),
  v.description('Information about the SPICE ingestion for a dataset.'),
)

export type IngestionSchema = v.InferOutput<typeof IngestionSchema>

export const DescribeIngestionResponseSchema = v.partial(
  v.object({
    Ingestion: v.intersect([
      IngestionSchema,
      v.pipe(v.any(), v.description('Information about the ingestion.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeIngestionResponseSchema = v.InferOutput<typeof DescribeIngestionResponseSchema>

export const IpRestrictionRuleDescriptionSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(150),
)

export type IpRestrictionRuleDescriptionSchema = v.InferOutput<
  typeof IpRestrictionRuleDescriptionSchema
>

export const IpRestrictionRuleMapSchema = v.record(v.string(), IpRestrictionRuleDescriptionSchema)

export type IpRestrictionRuleMapSchema = v.InferOutput<typeof IpRestrictionRuleMapSchema>

export const NullableBooleanSchema = v.boolean()

export type NullableBooleanSchema = v.InferOutput<typeof NullableBooleanSchema>

export const DescribeIpRestrictionResponseSchema = v.partial(
  v.object({
    AwsAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Amazon Web Services account that contains the IP rules.'),
      ),
    ]),
    IpRestrictionRuleMap: v.intersect([
      IpRestrictionRuleMapSchema,
      v.pipe(
        v.any(),
        v.description('A map that describes the IP rules with CIDR range and description.'),
      ),
    ]),
    Enabled: v.intersect([
      NullableBooleanSchema,
      v.pipe(v.any(), v.description('A value that specifies whether IP rules are turned on.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request. ')),
    ]),
  }),
)

export type DescribeIpRestrictionResponseSchema = v.InferOutput<
  typeof DescribeIpRestrictionResponseSchema
>

export const NamespaceErrorTypeSchema = v.picklist(['PERMISSION_DENIED', 'INTERNAL_SERVICE_ERROR'])

export type NamespaceErrorTypeSchema = v.InferOutput<typeof NamespaceErrorTypeSchema>

export const NamespaceErrorSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        NamespaceErrorTypeSchema,
        v.pipe(v.any(), v.description('The error type.')),
      ]),
      Message: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The message for the error.')),
      ]),
    }),
  ),
  v.description('Errors that occur during namespace creation.'),
)

export type NamespaceErrorSchema = v.InferOutput<typeof NamespaceErrorSchema>

export const NamespaceInfoV2Schema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        NamespaceSchema,
        v.pipe(v.any(), v.description('The name of the error.')),
      ]),
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The namespace ARN.'))]),
      CapacityRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The namespace Amazon Web Services Region.')),
      ]),
      CreationStatus: v.intersect([
        NamespaceStatusSchema,
        v.pipe(
          v.any(),
          v.description('The creation status of a namespace that is not yet completely created.'),
        ),
      ]),
      IdentityStore: v.intersect([
        IdentityStoreSchema,
        v.pipe(v.any(), v.description('The identity store used for the namespace.')),
      ]),
      NamespaceError: v.intersect([
        NamespaceErrorSchema,
        v.pipe(v.any(), v.description('An error that occurred when the namespace was created.')),
      ]),
    }),
  ),
  v.description('The error type.'),
)

export type NamespaceInfoV2Schema = v.InferOutput<typeof NamespaceInfoV2Schema>

export const DescribeNamespaceResponseSchema = v.partial(
  v.object({
    Namespace: v.intersect([
      NamespaceInfoV2Schema,
      v.pipe(
        v.any(),
        v.description(
          "The information about the namespace that you're describing. The response includes the namespace ARN, name, Amazon Web Services Region, creation status, and identity store. <code>DescribeNamespace</code> also works for namespaces that are in the process of being created. For incomplete namespaces, this API operation lists the namespace error types and messages associated with the creation process.",
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeNamespaceResponseSchema = v.InferOutput<typeof DescribeNamespaceResponseSchema>

export const RefreshScheduleSchema = v.pipe(
  v.object({
    ScheduleId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('An identifier for the refresh schedule.')),
    ]),
    ScheduleFrequency: v.intersect([
      RefreshFrequencySchema,
      v.pipe(v.any(), v.description('The frequency for the refresh schedule.')),
    ]),
    StartAfterDateTime: v.optional(
      v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
          ),
        ),
      ]),
    ),
    RefreshType: v.intersect([
      IngestionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        ),
      ),
    ]),
    Arn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the refresh schedule.')),
      ]),
    ),
  }),
  v.description('The refresh schedule of a dataset.'),
)

export type RefreshScheduleSchema = v.InferOutput<typeof RefreshScheduleSchema>

export const DescribeRefreshScheduleResponseSchema = v.partial(
  v.object({
    RefreshSchedule: v.intersect([
      RefreshScheduleSchema,
      v.pipe(v.any(), v.description('The refresh schedule.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the refresh schedule.')),
    ]),
  }),
)

export type DescribeRefreshScheduleResponseSchema = v.InferOutput<
  typeof DescribeRefreshScheduleResponseSchema
>

export const TemplateNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type TemplateNameSchema = v.InferOutput<typeof TemplateNameSchema>

export const TemplateErrorTypeSchema = v.picklist([
  'SOURCE_NOT_FOUND',
  'DATA_SET_NOT_FOUND',
  'INTERNAL_FAILURE',
  'ACCESS_DENIED',
])

export type TemplateErrorTypeSchema = v.InferOutput<typeof TemplateErrorTypeSchema>

export const TemplateErrorSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        TemplateErrorTypeSchema,
        v.pipe(v.any(), v.description('Type of error.')),
      ]),
      Message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('Description of the error type.')),
      ]),
      ViolatedEntities: v.intersect([
        EntityListSchema,
        v.pipe(
          v.any(),
          v.description('An error path that shows which entities caused the template error.'),
        ),
      ]),
    }),
  ),
  v.description('List of errors that occurred when the template version creation failed.'),
)

export type TemplateErrorSchema = v.InferOutput<typeof TemplateErrorSchema>

export const TemplateErrorListSchema = v.pipe(v.array(TemplateErrorSchema), v.minLength(1))

export type TemplateErrorListSchema = v.InferOutput<typeof TemplateErrorListSchema>

export const TemplateVersionSchema = v.pipe(
  v.partial(
    v.object({
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this template version was created.')),
      ]),
      Errors: v.intersect([
        TemplateErrorListSchema,
        v.pipe(v.any(), v.description('Errors associated with this template version.')),
      ]),
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the template version.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status that is associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
          ),
        ),
      ]),
      DataSetConfigurations: v.intersect([
        DataSetConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Schema of the dataset identified by the placeholder. Any dashboard created from this template should be bound to new datasets matching the same schema described through this API operation.',
          ),
        ),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the template.')),
      ]),
      SourceEntityArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an analysis or template that was used to create this template.',
          ),
        ),
      ]),
      ThemeArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the theme associated with this version of the template.'),
        ),
      ]),
      Sheets: v.intersect([
        SheetListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the associated sheets with the unique identifier and name of each sheet.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A version of a template.'),
)

export type TemplateVersionSchema = v.InferOutput<typeof TemplateVersionSchema>

export const TemplateSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
      ]),
      Name: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('The display name of the template.')),
      ]),
      Version: v.intersect([
        TemplateVersionSchema,
        v.pipe(v.any(), v.description('A structure describing the versions of the template.')),
      ]),
      TemplateId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for the template. This is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time when this was last updated.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('Time when this was created.')),
      ]),
    }),
  ),
  v.description(
    '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
  ),
)

export type TemplateSchema = v.InferOutput<typeof TemplateSchema>

export const DescribeTemplateResponseSchema = v.partial(
  v.object({
    Template: v.intersect([
      TemplateSchema,
      v.pipe(v.any(), v.description('The template structure for the object you want to describe.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeTemplateResponseSchema = v.InferOutput<typeof DescribeTemplateResponseSchema>

export const DescribeTemplateAliasResponseSchema = v.partial(
  v.object({
    TemplateAlias: v.intersect([
      TemplateAliasSchema,
      v.pipe(v.any(), v.description('Information about the template alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeTemplateAliasResponseSchema = v.InferOutput<
  typeof DescribeTemplateAliasResponseSchema
>

export const TemplateVersionDefinitionSchema = v.pipe(
  v.object({
    DataSetConfigurations: v.intersect([
      DataSetConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
        ),
      ),
    ]),
    Sheets: v.optional(
      v.intersect([
        SheetDefinitionListSchema,
        v.pipe(v.any(), v.description('An array of sheet definitions for a template.')),
      ]),
    ),
    CalculatedFields: v.optional(
      v.intersect([
        CalculatedFieldsSchema,
        v.pipe(
          v.any(),
          v.description('An array of calculated field definitions for the template.'),
        ),
      ]),
    ),
    ParameterDeclarations: v.optional(
      v.intersect([
        ParameterDeclarationListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    FilterGroups: v.optional(
      v.intersect([
        FilterGroupListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
          ),
        ),
      ]),
    ),
    ColumnConfigurations: v.optional(
      v.intersect([
        ColumnConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
          ),
        ),
      ]),
    ),
    AnalysisDefaults: v.optional(AnalysisDefaultsSchema),
  }),
  v.description('The detailed definition of a template.'),
)

export type TemplateVersionDefinitionSchema = v.InferOutput<typeof TemplateVersionDefinitionSchema>

export const DescribeTemplateDefinitionResponseSchema = v.partial(
  v.object({
    Name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The descriptive name of the template.')),
    ]),
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the template described.')),
    ]),
    Errors: v.intersect([
      TemplateErrorListSchema,
      v.pipe(v.any(), v.description('Errors associated with the template version.')),
    ]),
    ResourceStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Status associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        ),
      ),
    ]),
    ThemeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the theme of the template.')),
    ]),
    Definition: v.intersect([
      TemplateVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of the template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeTemplateDefinitionResponseSchema = v.InferOutput<
  typeof DescribeTemplateDefinitionResponseSchema
>

export const DescribeTemplatePermissionsResponseSchema = v.partial(
  v.object({
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the template.')),
    ]),
    TemplateArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions to be set on the template. ')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeTemplatePermissionsResponseSchema = v.InferOutput<
  typeof DescribeTemplatePermissionsResponseSchema
>

export const ThemeNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))

export type ThemeNameSchema = v.InferOutput<typeof ThemeNameSchema>

export const ThemeConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DataColorPalette: v.intersect([
        DataColorPaletteSchema,
        v.pipe(v.any(), v.description('Color properties that apply to chart data colors.')),
      ]),
      UIColorPalette: v.intersect([
        UIColorPaletteSchema,
        v.pipe(
          v.any(),
          v.description(
            'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
          ),
        ),
      ]),
      Sheet: v.intersect([
        SheetStyleSchema,
        v.pipe(v.any(), v.description('Display options related to sheets.')),
      ]),
      Typography: TypographySchema,
    }),
  ),
  v.description(
    'The theme configuration. This configuration contains all of the display properties for a theme.',
  ),
)

export type ThemeConfigurationSchema = v.InferOutput<typeof ThemeConfigurationSchema>

export const ThemeErrorTypeSchema = v.literal('INTERNAL_FAILURE')

export type ThemeErrorTypeSchema = v.InferOutput<typeof ThemeErrorTypeSchema>

export const ThemeErrorSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        ThemeErrorTypeSchema,
        v.pipe(v.any(), v.description('The type of error.')),
      ]),
      Message: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The error message.')),
      ]),
    }),
  ),
  v.description('Theme error.'),
)

export type ThemeErrorSchema = v.InferOutput<typeof ThemeErrorSchema>

export const ThemeErrorListSchema = v.pipe(v.array(ThemeErrorSchema), v.minLength(1))

export type ThemeErrorListSchema = v.InferOutput<typeof ThemeErrorListSchema>

export const ThemeVersionSchema = v.pipe(
  v.partial(
    v.object({
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the theme.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the theme.')),
      ]),
      BaseThemeId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that this theme version was created.')),
      ]),
      Configuration: v.intersect([
        ThemeConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The theme configuration, which contains all the theme display properties.',
          ),
        ),
      ]),
      Errors: v.intersect([
        ThemeErrorListSchema,
        v.pipe(v.any(), v.description('Errors associated with the theme.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The status of the theme version.')),
      ]),
    }),
  ),
  v.description('A version of a theme.'),
)

export type ThemeVersionSchema = v.InferOutput<typeof ThemeVersionSchema>

export const ThemeTypeSchema = v.picklist(['QUICKSIGHT', 'CUSTOM', 'ALL'])

export type ThemeTypeSchema = v.InferOutput<typeof ThemeTypeSchema>

export const ThemeSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the theme.')),
      ]),
      Name: v.intersect([
        ThemeNameSchema,
        v.pipe(v.any(), v.description('The name that the user gives to the theme.')),
      ]),
      ThemeId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The identifier that the user gives to the theme.')),
      ]),
      Version: ThemeVersionSchema,
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the theme was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that the theme was last updated.')),
      ]),
      Type: v.intersect([
        ThemeTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of theme, based on how it was created. Valid values include: <code>QUICKSIGHT</code> and <code>CUSTOM</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about a theme.'),
)

export type ThemeSchema = v.InferOutput<typeof ThemeSchema>

export const DescribeThemeResponseSchema = v.partial(
  v.object({
    Theme: v.intersect([
      ThemeSchema,
      v.pipe(v.any(), v.description('The information about the theme that you are describing.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeThemeResponseSchema = v.InferOutput<typeof DescribeThemeResponseSchema>

export const DescribeThemeAliasResponseSchema = v.partial(
  v.object({
    ThemeAlias: v.intersect([
      ThemeAliasSchema,
      v.pipe(v.any(), v.description('Information about the theme alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type DescribeThemeAliasResponseSchema = v.InferOutput<
  typeof DescribeThemeAliasResponseSchema
>

export const DescribeThemePermissionsResponseSchema = v.partial(
  v.object({
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the theme.')),
    ]),
    ThemeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the theme.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions set on the theme. ')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeThemePermissionsResponseSchema = v.InferOutput<
  typeof DescribeThemePermissionsResponseSchema
>

export const UserNameSchema = v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1))

export type UserNameSchema = v.InferOutput<typeof UserNameSchema>

export const UserRoleSchema = v.picklist([
  'ADMIN',
  'AUTHOR',
  'READER',
  'RESTRICTED_AUTHOR',
  'RESTRICTED_READER',
])

export type UserRoleSchema = v.InferOutput<typeof UserRoleSchema>

export const IdentityTypeSchema = v.picklist(['IAM', 'QUICKSIGHT'])

export type IdentityTypeSchema = v.InferOutput<typeof IdentityTypeSchema>

export const RoleNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9+=,.@_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type RoleNameSchema = v.InferOutput<typeof RoleNameSchema>

export const UserSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the user.')),
      ]),
      UserName: v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The user's user name. This value is required if you are registering a user that will be managed in Amazon QuickSight. In the output, the value for <code>UserName</code> is <code>N/A</code> when the value for <code>IdentityType</code> is <code>IAM</code> and the corresponding IAM user is deleted.",
          ),
        ),
      ]),
      Email: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The user's email address.")),
      ]),
      Role: v.intersect([
        UserRoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon QuickSight role for the user. The user role can be one of the following:.</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
          ),
        ),
      ]),
      IdentityType: v.intersect([
        IdentityTypeSchema,
        v.pipe(v.any(), v.description('The type of identity authentication used by the user.')),
      ]),
      Active: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "The active status of user. When you create an Amazon QuickSight user that's not an IAM user or an Active Directory user, that user is inactive until they sign in and provide a password.",
          ),
        ),
      ]),
      PrincipalId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The principal ID of the user.')),
      ]),
      CustomPermissionsName: v.intersect([
        RoleNameSchema,
        v.pipe(v.any(), v.description('The custom permissions profile associated with this user.')),
      ]),
      ExternalLoginFederationProviderType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of supported external login provider that provides identity to let the user federate into Amazon QuickSight with an associated IAM role. The type can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider.</p> </li> </ul>',
          ),
        ),
      ]),
      ExternalLoginFederationProviderUrl: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The URL of the external login provider.')),
      ]),
      ExternalLoginId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The identity ID for the user in the external login provider.'),
        ),
      ]),
    }),
  ),
  v.description('A registered user of Amazon QuickSight. '),
)

export type UserSchema = v.InferOutput<typeof UserSchema>

export const DescribeUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The user name.'))]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type DescribeUserResponseSchema = v.InferOutput<typeof DescribeUserResponseSchema>

export const EmbeddingUrlSchema = v.string()

export type EmbeddingUrlSchema = v.InferOutput<typeof EmbeddingUrlSchema>

export const GenerateEmbedUrlForAnonymousUserResponseSchema = v.object({
  EmbedUrl: v.intersect([
    EmbeddingUrlSchema,
    v.pipe(v.any(), v.description('The embed URL for the dashboard.')),
  ]),
  Status: v.intersect([
    StatusCodeSchema,
    v.pipe(v.any(), v.description('The HTTP status of the request.')),
  ]),
  RequestId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
  ]),
  AnonymousUserArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) to use for the anonymous Amazon QuickSight user.',
      ),
    ),
  ]),
})

export type GenerateEmbedUrlForAnonymousUserResponseSchema = v.InferOutput<
  typeof GenerateEmbedUrlForAnonymousUserResponseSchema
>

export const SessionTagSchema = v.pipe(
  v.object({
    Key: v.intersect([SessionTagKeySchema, v.pipe(v.any(), v.description('The key for the tag.'))]),
    Value: v.intersect([
      SessionTagValueSchema,
      v.pipe(v.any(), v.description('The value that you want to assign the tag.')),
    ]),
  }),
  v.description('The key-value pair used for the row-level security tags feature.'),
)

export type SessionTagSchema = v.InferOutput<typeof SessionTagSchema>

export const AnonymousUserDashboardEmbeddingConfigurationSchema = v.pipe(
  v.object({
    InitialDashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard.</p> <p>The Amazon Resource Name (ARN) of this dashboard must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description('Information about the dashboard that you want to embed.'),
)

export type AnonymousUserDashboardEmbeddingConfigurationSchema = v.InferOutput<
  typeof AnonymousUserDashboardEmbeddingConfigurationSchema
>

export const DashboardVisualIdSchema = v.pipe(
  v.object({
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the dashboard that has the visual that you want to embed. The <code>DashboardId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.",
        ),
      ),
    ]),
    SheetId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the sheet that the has visual that you want to embed. The <code>SheetId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
        ),
      ),
    ]),
    VisualId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ID of the visual that you want to embed. The <code>VisualID</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
        ),
      ),
    ]),
  }),
  v.description(
    "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
  ),
)

export type DashboardVisualIdSchema = v.InferOutput<typeof DashboardVisualIdSchema>

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = v.pipe(
  v.object({
    InitialDashboardVisualId: v.intersect([
      DashboardVisualIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The visual ID for the visual that you want the user to see. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  ),
)

export type AnonymousUserDashboardVisualEmbeddingConfigurationSchema = v.InferOutput<
  typeof AnonymousUserDashboardVisualEmbeddingConfigurationSchema
>

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = v.pipe(
  v.object({
    InitialTopicId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The QuickSight Q topic ID of the topic that you want the anonymous user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders the Q search bar with this topic pre-selected.</p> <p>The Amazon Resource Name (ARN) of this Q topic must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description('The settings that you want to use with the Q search bar.'),
)

export type AnonymousUserQSearchBarEmbeddingConfigurationSchema = v.InferOutput<
  typeof AnonymousUserQSearchBarEmbeddingConfigurationSchema
>

export const SessionLifetimeInMinutesInvalidExceptionSchema = v.any()

export type SessionLifetimeInMinutesInvalidExceptionSchema = v.InferOutput<
  typeof SessionLifetimeInMinutesInvalidExceptionSchema
>

export const UnsupportedPricingPlanExceptionSchema = v.any()

export type UnsupportedPricingPlanExceptionSchema = v.InferOutput<
  typeof UnsupportedPricingPlanExceptionSchema
>

export const GenerateEmbedUrlForRegisteredUserResponseSchema = v.object({
  EmbedUrl: v.intersect([
    EmbeddingUrlSchema,
    v.pipe(
      v.any(),
      v.description(
        'The embed URL for the Amazon QuickSight dashboard, visual, Q search bar, or console.',
      ),
    ),
  ]),
  Status: v.intersect([
    StatusCodeSchema,
    v.pipe(v.any(), v.description('The HTTP status of the request.')),
  ]),
  RequestId: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
  ]),
})

export type GenerateEmbedUrlForRegisteredUserResponseSchema = v.InferOutput<
  typeof GenerateEmbedUrlForRegisteredUserResponseSchema
>

export const StatePersistenceConfigurationsSchema = v.pipe(
  v.object({
    Enabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "Determines if a Amazon QuickSight dashboard's state persistence settings are turned on or off.",
        ),
      ),
    ]),
  }),
  v.description('The state perssitence configuration of an embedded dashboard.'),
)

export type StatePersistenceConfigurationsSchema = v.InferOutput<
  typeof StatePersistenceConfigurationsSchema
>

export const RegisteredUserDashboardFeatureConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      StatePersistence: v.intersect([
        StatePersistenceConfigurationsSchema,
        v.pipe(v.any(), v.description('The state persistence settings of an embedded dashboard.')),
      ]),
    }),
  ),
  v.description('The feature configuration for an embedded dashboard.'),
)

export type RegisteredUserDashboardFeatureConfigurationsSchema = v.InferOutput<
  typeof RegisteredUserDashboardFeatureConfigurationsSchema
>

export const RegisteredUserDashboardEmbeddingConfigurationSchema = v.pipe(
  v.object({
    InitialDashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard if the user has permissions to view it.</p> <p>If the user does not have permission to view this dashboard, they see a permissions error message.</p>',
        ),
      ),
    ]),
    FeatureConfigurations: v.optional(
      v.intersect([
        RegisteredUserDashboardFeatureConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The feature configurations of an embbedded Amazon QuickSight dashboard.'),
        ),
      ]),
    ),
  }),
  v.description('Information about the dashboard you want to embed.'),
)

export type RegisteredUserDashboardEmbeddingConfigurationSchema = v.InferOutput<
  typeof RegisteredUserDashboardEmbeddingConfigurationSchema
>

export const EntryPathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type EntryPathSchema = v.InferOutput<typeof EntryPathSchema>

export const RegisteredUserConsoleFeatureConfigurationsSchema = v.pipe(
  v.partial(
    v.object({
      StatePersistence: v.intersect([
        StatePersistenceConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state persistence configurations of an embedded Amazon QuickSight console.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The feature configurations of an embedded Amazon QuickSight console.'),
)

export type RegisteredUserConsoleFeatureConfigurationsSchema = v.InferOutput<
  typeof RegisteredUserConsoleFeatureConfigurationsSchema
>

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InitialPath: v.intersect([
        EntryPathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The initial URL path for the Amazon QuickSight console. <code>InitialPath</code> is required.</p> <p>The entry point URL is constrained to the following paths:</p> <ul> <li> <p> <code>/start</code> </p> </li> <li> <p> <code>/start/analyses</code> </p> </li> <li> <p> <code>/start/dashboards</code> </p> </li> <li> <p> <code>/start/favorites</code> </p> </li> <li> <p> <code>/dashboards/DashboardId</code>. <i>DashboardId</i> is the actual ID key from the Amazon QuickSight console URL of the dashboard.</p> </li> <li> <p> <code>/analyses/AnalysisId</code>. <i>AnalysisId</i> is the actual ID key from the Amazon QuickSight console URL of the analysis.</p> </li> </ul>',
          ),
        ),
      ]),
      FeatureConfigurations: v.intersect([
        RegisteredUserConsoleFeatureConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description('The embedding configuration of an embedded Amazon QuickSight console.'),
        ),
      ]),
    }),
  ),
  v.description('Information about the Amazon QuickSight console that you want to embed.'),
)

export type RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = v.InferOutput<
  typeof RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema
>

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      InitialTopicId: v.intersect([
        RestrictiveResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The ID of the Q topic that you want to make the starting topic in the Q search bar. You can find a topic ID by navigating to the Topics pane in the Amazon QuickSight application and opening a topic. The ID is in the URL for the topic that you open.</p> <p>If you don't specify an initial topic, a list of all shared topics is shown in the Q bar for your readers. When you select an initial topic, you can specify whether or not readers are allowed to select other topics from the available ones in the list.</p>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the Q search bar embedding experience.'),
)

export type RegisteredUserQSearchBarEmbeddingConfigurationSchema = v.InferOutput<
  typeof RegisteredUserQSearchBarEmbeddingConfigurationSchema
>

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = v.pipe(
  v.object({
    InitialDashboardVisualId: v.intersect([
      DashboardVisualIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The visual ID for the visual that you want the user to embed. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  ),
)

export type RegisteredUserDashboardVisualEmbeddingConfigurationSchema = v.InferOutput<
  typeof RegisteredUserDashboardVisualEmbeddingConfigurationSchema
>

export const QuickSightUserNotFoundExceptionSchema = v.any()

export type QuickSightUserNotFoundExceptionSchema = v.InferOutput<
  typeof QuickSightUserNotFoundExceptionSchema
>

export const GetDashboardEmbedUrlResponseSchema = v.pipe(
  v.partial(
    v.object({
      EmbedUrl: v.intersect([
        EmbeddingUrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single-use URL that you can put into your server-side webpage to embed your dashboard. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
          ),
        ),
      ]),
      Status: v.intersect([
        StatusCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status of the request.')),
      ]),
      RequestId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
      ]),
    }),
  ),
  v.description('Output returned from the <code>GetDashboardEmbedUrl</code> operation.'),
)

export type GetDashboardEmbedUrlResponseSchema = v.InferOutput<
  typeof GetDashboardEmbedUrlResponseSchema
>

export const DomainNotWhitelistedExceptionSchema = v.any()

export type DomainNotWhitelistedExceptionSchema = v.InferOutput<
  typeof DomainNotWhitelistedExceptionSchema
>

export const IdentityTypeNotSupportedExceptionSchema = v.any()

export type IdentityTypeNotSupportedExceptionSchema = v.InferOutput<
  typeof IdentityTypeNotSupportedExceptionSchema
>

export const GetSessionEmbedUrlResponseSchema = v.partial(
  v.object({
    EmbedUrl: v.intersect([
      EmbeddingUrlSchema,
      v.pipe(
        v.any(),
        v.description(
          'A single-use URL that you can put into your server-side web page to embed your Amazon QuickSight session. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type GetSessionEmbedUrlResponseSchema = v.InferOutput<
  typeof GetSessionEmbedUrlResponseSchema
>

export const AnalysisSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the analysis.')),
      ]),
      AnalysisId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the analysis. This ID displays in the URL.')),
      ]),
      Name: v.intersect([
        AnalysisNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the analysis. This name is displayed in the Amazon QuickSight console. ',
          ),
        ),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The last known status for the analysis.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the analysis was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the analysis was last updated.')),
      ]),
    }),
  ),
  v.description('The summary metadata that describes an analysis.'),
)

export type AnalysisSummarySchema = v.InferOutput<typeof AnalysisSummarySchema>

export const AnalysisSummaryListSchema = v.pipe(v.array(AnalysisSummarySchema), v.maxLength(100))

export type AnalysisSummaryListSchema = v.InferOutput<typeof AnalysisSummaryListSchema>

export const ListAnalysesResponseSchema = v.partial(
  v.object({
    AnalysisSummaryList: v.intersect([
      AnalysisSummaryListSchema,
      v.pipe(v.any(), v.description('Metadata describing each of the analyses that are listed.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListAnalysesResponseSchema = v.InferOutput<typeof ListAnalysesResponseSchema>

export const DashboardVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dashboard version was created.')),
      ]),
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('Version number.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The HTTP status of the request.')),
      ]),
      SourceEntityArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Source entity ARN.')),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('Description.')),
      ]),
    }),
  ),
  v.description('Dashboard version summary.'),
)

export type DashboardVersionSummarySchema = v.InferOutput<typeof DashboardVersionSummarySchema>

export const DashboardVersionSummaryListSchema = v.pipe(
  v.array(DashboardVersionSummarySchema),
  v.maxLength(100),
)

export type DashboardVersionSummaryListSchema = v.InferOutput<
  typeof DashboardVersionSummaryListSchema
>

export const ListDashboardVersionsResponseSchema = v.partial(
  v.object({
    DashboardVersionSummaryList: v.intersect([
      DashboardVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A structure that contains information about each version of the dashboard.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListDashboardVersionsResponseSchema = v.InferOutput<
  typeof ListDashboardVersionsResponseSchema
>

export const DashboardSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      DashboardId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('Dashboard ID.')),
      ]),
      Name: v.intersect([
        DashboardNameSchema,
        v.pipe(v.any(), v.description('A display name for the dashboard.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dashboard was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dashboard was updated.')),
      ]),
      PublishedVersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('Published version number.')),
      ]),
      LastPublishedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dashboard was published.')),
      ]),
    }),
  ),
  v.description('Dashboard summary.'),
)

export type DashboardSummarySchema = v.InferOutput<typeof DashboardSummarySchema>

export const DashboardSummaryListSchema = v.pipe(v.array(DashboardSummarySchema), v.maxLength(100))

export type DashboardSummaryListSchema = v.InferOutput<typeof DashboardSummaryListSchema>

export const ListDashboardsResponseSchema = v.partial(
  v.object({
    DashboardSummaryList: v.intersect([
      DashboardSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about the dashboards.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListDashboardsResponseSchema = v.InferOutput<typeof ListDashboardsResponseSchema>

export const DataSetSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
      ]),
      DataSetId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the dataset.')),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('A display name for the dataset.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this dataset was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this dataset was updated.')),
      ]),
      ImportMode: v.intersect([
        DataSetImportModeSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether you want to import the data into SPICE.'),
        ),
      ]),
      RowLevelPermissionDataSet: v.intersect([
        RowLevelPermissionDataSetSchema,
        v.pipe(v.any(), v.description('The row-level security configuration for the dataset.')),
      ]),
      RowLevelPermissionTagConfigurationApplied: v.intersect([
        BooleanSchema,
        v.pipe(v.any(), v.description('Whether or not the row level permission tags are applied.')),
      ]),
      ColumnLevelPermissionRulesApplied: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that indicates if the dataset has column level permission configured.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Dataset summary.'),
)

export type DataSetSummarySchema = v.InferOutput<typeof DataSetSummarySchema>

export const DataSetSummaryListSchema = v.array(DataSetSummarySchema)

export type DataSetSummaryListSchema = v.InferOutput<typeof DataSetSummaryListSchema>

export const ListDataSetsResponseSchema = v.partial(
  v.object({
    DataSetSummaries: v.intersect([
      DataSetSummaryListSchema,
      v.pipe(v.any(), v.description('The list of dataset summaries.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListDataSetsResponseSchema = v.InferOutput<typeof ListDataSetsResponseSchema>

export const DataSourceListSchema = v.array(DataSourceSchema)

export type DataSourceListSchema = v.InferOutput<typeof DataSourceListSchema>

export const ListDataSourcesResponseSchema = v.partial(
  v.object({
    DataSources: v.intersect([
      DataSourceListSchema,
      v.pipe(v.any(), v.description('A list of data sources.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListDataSourcesResponseSchema = v.InferOutput<typeof ListDataSourcesResponseSchema>

export const MemberIdArnPairSchema = v.pipe(
  v.partial(
    v.object({
      MemberId: v.intersect([
        RestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the member.')),
      ]),
      MemberArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the member.')),
      ]),
    }),
  ),
  v.description('An object that consists of a member Amazon Resource Name (ARN) and a member ID.'),
)

export type MemberIdArnPairSchema = v.InferOutput<typeof MemberIdArnPairSchema>

export const FolderMemberListSchema = v.pipe(v.array(MemberIdArnPairSchema), v.maxLength(100))

export type FolderMemberListSchema = v.InferOutput<typeof FolderMemberListSchema>

export const ListFolderMembersResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderMemberList: v.intersect([
      FolderMemberListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListFolderMembersResponseSchema = v.InferOutput<typeof ListFolderMembersResponseSchema>

export const FolderSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the folder.')),
      ]),
      FolderId: v.intersect([
        RestrictiveResourceIdSchema,
        v.pipe(v.any(), v.description('The ID of the folder.')),
      ]),
      Name: v.intersect([
        FolderNameSchema,
        v.pipe(v.any(), v.description('The display name of the folder.')),
      ]),
      FolderType: v.intersect([
        FolderTypeSchema,
        v.pipe(v.any(), v.description('The type of folder.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the folder was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that the folder was last updated.')),
      ]),
    }),
  ),
  v.description('A summary of information about an existing Amazon QuickSight folder. '),
)

export type FolderSummarySchema = v.InferOutput<typeof FolderSummarySchema>

export const FolderSummaryListSchema = v.pipe(v.array(FolderSummarySchema), v.maxLength(100))

export type FolderSummaryListSchema = v.InferOutput<typeof FolderSummaryListSchema>

export const ListFoldersResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderSummaryList: v.intersect([
      FolderSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListFoldersResponseSchema = v.InferOutput<typeof ListFoldersResponseSchema>

export const GroupMemberListSchema = v.array(GroupMemberSchema)

export type GroupMemberListSchema = v.InferOutput<typeof GroupMemberListSchema>

export const ListGroupMembershipsResponseSchema = v.partial(
  v.object({
    GroupMemberList: v.intersect([
      GroupMemberListSchema,
      v.pipe(v.any(), v.description('The list of the members of the group.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListGroupMembershipsResponseSchema = v.InferOutput<
  typeof ListGroupMembershipsResponseSchema
>

export const GroupListSchema = v.array(GroupSchema)

export type GroupListSchema = v.InferOutput<typeof GroupListSchema>

export const ListGroupsResponseSchema = v.partial(
  v.object({
    GroupList: v.intersect([
      GroupListSchema,
      v.pipe(v.any(), v.description('The list of the groups.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListGroupsResponseSchema = v.InferOutput<typeof ListGroupsResponseSchema>

export const IAMPolicyAssignmentSummarySchema = v.pipe(
  v.partial(
    v.object({
      AssignmentName: v.intersect([
        IAMPolicyAssignmentNameSchema,
        v.pipe(v.any(), v.description('Assignment name.')),
      ]),
      AssignmentStatus: v.intersect([
        AssignmentStatusSchema,
        v.pipe(v.any(), v.description('Assignment status.')),
      ]),
    }),
  ),
  v.description('IAM policy assignment summary.'),
)

export type IAMPolicyAssignmentSummarySchema = v.InferOutput<
  typeof IAMPolicyAssignmentSummarySchema
>

export const IAMPolicyAssignmentSummaryListSchema = v.array(IAMPolicyAssignmentSummarySchema)

export type IAMPolicyAssignmentSummaryListSchema = v.InferOutput<
  typeof IAMPolicyAssignmentSummaryListSchema
>

export const ListIAMPolicyAssignmentsResponseSchema = v.partial(
  v.object({
    IAMPolicyAssignments: v.intersect([
      IAMPolicyAssignmentSummaryListSchema,
      v.pipe(v.any(), v.description('Information describing the IAM policy assignments.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListIAMPolicyAssignmentsResponseSchema = v.InferOutput<
  typeof ListIAMPolicyAssignmentsResponseSchema
>

export const ActiveIAMPolicyAssignmentSchema = v.pipe(
  v.partial(
    v.object({
      AssignmentName: v.intersect([
        IAMPolicyAssignmentNameSchema,
        v.pipe(v.any(), v.description('A name for the IAM policy assignment.')),
      ]),
      PolicyArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
    }),
  ),
  v.description('The active Identity and Access Management (IAM) policy assignment.'),
)

export type ActiveIAMPolicyAssignmentSchema = v.InferOutput<typeof ActiveIAMPolicyAssignmentSchema>

export const ActiveIAMPolicyAssignmentListSchema = v.array(ActiveIAMPolicyAssignmentSchema)

export type ActiveIAMPolicyAssignmentListSchema = v.InferOutput<
  typeof ActiveIAMPolicyAssignmentListSchema
>

export const ListIAMPolicyAssignmentsForUserResponseSchema = v.partial(
  v.object({
    ActiveAssignments: v.intersect([
      ActiveIAMPolicyAssignmentListSchema,
      v.pipe(v.any(), v.description('The active assignments for this user.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListIAMPolicyAssignmentsForUserResponseSchema = v.InferOutput<
  typeof ListIAMPolicyAssignmentsForUserResponseSchema
>

export const IngestionsSchema = v.array(IngestionSchema)

export type IngestionsSchema = v.InferOutput<typeof IngestionsSchema>

export const ListIngestionsResponseSchema = v.partial(
  v.object({
    Ingestions: v.intersect([
      IngestionsSchema,
      v.pipe(v.any(), v.description('A list of the ingestions.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListIngestionsResponseSchema = v.InferOutput<typeof ListIngestionsResponseSchema>

export const NamespacesSchema = v.array(NamespaceInfoV2Schema)

export type NamespacesSchema = v.InferOutput<typeof NamespacesSchema>

export const ListNamespacesResponseSchema = v.partial(
  v.object({
    Namespaces: v.intersect([
      NamespacesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web Services Region, notification email address, creation status, and identity store.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique pagination token that can be used in a subsequent request. Receiving <code>NextToken</code> in your response inticates that there is more data that can be returned. To receive the data, make another <code>ListNamespaces</code> API call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a <code>ListNamespaces</code> API call with an expired token, you will receive a <code>HTTP 400 InvalidNextTokenException</code> error.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListNamespacesResponseSchema = v.InferOutput<typeof ListNamespacesResponseSchema>

export const RefreshSchedulesSchema = v.array(
  v.intersect([
    RefreshScheduleSchema,
    v.pipe(v.any(), v.description('A list of <code>RefreshSchedule</code> objects.')),
  ]),
)

export type RefreshSchedulesSchema = v.InferOutput<typeof RefreshSchedulesSchema>

export const ListRefreshSchedulesResponseSchema = v.partial(
  v.object({
    RefreshSchedules: v.intersect([
      RefreshSchedulesSchema,
      v.pipe(v.any(), v.description('The list of refresh schedules for the dataset.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListRefreshSchedulesResponseSchema = v.InferOutput<
  typeof ListRefreshSchedulesResponseSchema
>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(200))

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListTagsForResourceResponseSchema = v.InferOutput<
  typeof ListTagsForResourceResponseSchema
>

export const TemplateAliasListSchema = v.pipe(v.array(TemplateAliasSchema), v.maxLength(100))

export type TemplateAliasListSchema = v.InferOutput<typeof TemplateAliasListSchema>

export const ListTemplateAliasesResponseSchema = v.partial(
  v.object({
    TemplateAliasList: v.intersect([
      TemplateAliasListSchema,
      v.pipe(v.any(), v.description("A structure containing the list of the template's aliases.")),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListTemplateAliasesResponseSchema = v.InferOutput<
  typeof ListTemplateAliasesResponseSchema
>

export const TemplateVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template version.')),
      ]),
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the template version.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that this template version was created.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The status of the template version.')),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the template version.')),
      ]),
    }),
  ),
  v.description('The template version.'),
)

export type TemplateVersionSummarySchema = v.InferOutput<typeof TemplateVersionSummarySchema>

export const TemplateVersionSummaryListSchema = v.pipe(
  v.array(TemplateVersionSummarySchema),
  v.maxLength(100),
)

export type TemplateVersionSummaryListSchema = v.InferOutput<
  typeof TemplateVersionSummaryListSchema
>

export const ListTemplateVersionsResponseSchema = v.partial(
  v.object({
    TemplateVersionSummaryList: v.intersect([
      TemplateVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure containing a list of all the versions of the specified template.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListTemplateVersionsResponseSchema = v.InferOutput<
  typeof ListTemplateVersionsResponseSchema
>

export const TemplateSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('A summary of a template.'))]),
      TemplateId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
      ]),
      Name: v.intersect([
        TemplateNameSchema,
        v.pipe(v.any(), v.description('A display name for the template.')),
      ]),
      LatestVersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure containing a list of version numbers for the template summary.',
          ),
        ),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this template was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time that this template was updated.')),
      ]),
    }),
  ),
  v.description('The template summary.'),
)

export type TemplateSummarySchema = v.InferOutput<typeof TemplateSummarySchema>

export const TemplateSummaryListSchema = v.pipe(v.array(TemplateSummarySchema), v.maxLength(100))

export type TemplateSummaryListSchema = v.InferOutput<typeof TemplateSummaryListSchema>

export const ListTemplatesResponseSchema = v.partial(
  v.object({
    TemplateSummaryList: v.intersect([
      TemplateSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing information about the templates in the list.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListTemplatesResponseSchema = v.InferOutput<typeof ListTemplatesResponseSchema>

export const ThemeAliasListSchema = v.pipe(v.array(ThemeAliasSchema), v.maxLength(100))

export type ThemeAliasListSchema = v.InferOutput<typeof ThemeAliasListSchema>

export const ListThemeAliasesResponseSchema = v.partial(
  v.object({
    ThemeAliasList: v.intersect([
      ThemeAliasListSchema,
      v.pipe(v.any(), v.description("A structure containing the list of the theme's aliases.")),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListThemeAliasesResponseSchema = v.InferOutput<typeof ListThemeAliasesResponseSchema>

export const ThemeVersionSummarySchema = v.pipe(
  v.partial(
    v.object({
      VersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The version number of the theme version.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the theme version.')),
      ]),
      Description: v.intersect([
        VersionDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the theme version.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that this theme version was created.')),
      ]),
      Status: v.intersect([
        ResourceStatusSchema,
        v.pipe(v.any(), v.description('The status of the theme version.')),
      ]),
    }),
  ),
  v.description('The theme version.'),
)

export type ThemeVersionSummarySchema = v.InferOutput<typeof ThemeVersionSummarySchema>

export const ThemeVersionSummaryListSchema = v.pipe(
  v.array(ThemeVersionSummarySchema),
  v.maxLength(100),
)

export type ThemeVersionSummaryListSchema = v.InferOutput<typeof ThemeVersionSummaryListSchema>

export const ListThemeVersionsResponseSchema = v.partial(
  v.object({
    ThemeVersionSummaryList: v.intersect([
      ThemeVersionSummaryListSchema,
      v.pipe(
        v.any(),
        v.description('A structure containing a list of all the versions of the specified theme.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListThemeVersionsResponseSchema = v.InferOutput<typeof ListThemeVersionsResponseSchema>

export const ThemeSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
      ]),
      Name: v.intersect([
        ThemeNameSchema,
        v.pipe(v.any(), v.description('the display name for the theme.')),
      ]),
      ThemeId: v.intersect([
        ShortRestrictiveResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          ),
        ),
      ]),
      LatestVersionNumber: v.intersect([
        VersionNumberSchema,
        v.pipe(v.any(), v.description('The latest version number for the theme. ')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time that this theme was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last date and time that this theme was updated.')),
      ]),
    }),
  ),
  v.description('The theme summary.'),
)

export type ThemeSummarySchema = v.InferOutput<typeof ThemeSummarySchema>

export const ThemeSummaryListSchema = v.pipe(v.array(ThemeSummarySchema), v.maxLength(100))

export type ThemeSummaryListSchema = v.InferOutput<typeof ThemeSummaryListSchema>

export const ListThemesResponseSchema = v.partial(
  v.object({
    ThemeSummaryList: v.intersect([
      ThemeSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the themes in the list.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type ListThemesResponseSchema = v.InferOutput<typeof ListThemesResponseSchema>

export const ListUserGroupsResponseSchema = v.partial(
  v.object({
    GroupList: v.intersect([
      GroupListSchema,
      v.pipe(v.any(), v.description('The list of groups the user is a member of.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListUserGroupsResponseSchema = v.InferOutput<typeof ListUserGroupsResponseSchema>

export const UserListSchema = v.array(UserSchema)

export type UserListSchema = v.InferOutput<typeof UserListSchema>

export const ListUsersResponseSchema = v.partial(
  v.object({
    UserList: v.intersect([UserListSchema, v.pipe(v.any(), v.description('The list of users.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type ListUsersResponseSchema = v.InferOutput<typeof ListUsersResponseSchema>

export const PutDataSetRefreshPropertiesResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type PutDataSetRefreshPropertiesResponseSchema = v.InferOutput<
  typeof PutDataSetRefreshPropertiesResponseSchema
>

export const RegisterUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description("The user's user name."))]),
    UserInvitationUrl: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of <code>QUICKSIGHT</code>.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type RegisterUserResponseSchema = v.InferOutput<typeof RegisterUserResponseSchema>

export const RestoreAnalysisResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description("The Amazon Resource Name (ARN) of the analysis that you're restoring."),
      ),
    ]),
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description("The ID of the analysis that you're restoring. ")),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type RestoreAnalysisResponseSchema = v.InferOutput<typeof RestoreAnalysisResponseSchema>

export const SearchAnalysesResponseSchema = v.partial(
  v.object({
    AnalysisSummaryList: v.intersect([
      AnalysisSummaryListSchema,
      v.pipe(v.any(), v.description('Metadata describing the analyses that you searched for.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request. '),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type SearchAnalysesResponseSchema = v.InferOutput<typeof SearchAnalysesResponseSchema>

export const FilterOperatorSchema = v.picklist(['StringEquals', 'StringLike'])

export type FilterOperatorSchema = v.InferOutput<typeof FilterOperatorSchema>

export const AnalysisFilterAttributeSchema = v.picklist([
  'QUICKSIGHT_USER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'ANALYSIS_NAME',
])

export type AnalysisFilterAttributeSchema = v.InferOutput<typeof AnalysisFilterAttributeSchema>

export const AnalysisSearchFilterSchema = v.pipe(
  v.partial(
    v.object({
      Operator: v.intersect([
        FilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"ANALYSIS_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>ANALYSIS_NAME</code>.</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        AnalysisFilterAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the value that you want to use as a filter, for example <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the analysis\' owners or viewers are returned. Implicit permissions from folders or groups are considered. </p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the analysis are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or viewers of the analyses are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>ANALYSIS_NAME</code>: Any analyses whose names have a substring match to this value will be returned.</p> </li> </ul>',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example <code>"Value"</code>. An example is <code>"arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A filter that you apply when searching for one or more analyses.'),
)

export type AnalysisSearchFilterSchema = v.InferOutput<typeof AnalysisSearchFilterSchema>

export const SearchDashboardsResponseSchema = v.partial(
  v.object({
    DashboardSummaryList: v.intersect([
      DashboardSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of dashboards owned by the user specified in <code>Filters</code> in your request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type SearchDashboardsResponseSchema = v.InferOutput<typeof SearchDashboardsResponseSchema>

export const DashboardFilterAttributeSchema = v.picklist([
  'QUICKSIGHT_USER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DASHBOARD_NAME',
])

export type DashboardFilterAttributeSchema = v.InferOutput<typeof DashboardFilterAttributeSchema>

export const DashboardSearchFilterSchema = v.pipe(
  v.object({
    Operator: v.intersect([
      FilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"DASHBOARD_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DASHBOARD_NAME</code>.</p>',
        ),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        DashboardFilterAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the dashboards\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as the only owner of the dashboard are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners or viewers of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DASHBOARD_NAME</code>: Any dashboards whose names have a substring match to this value will be returned.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Value: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>. ',
          ),
        ),
      ]),
    ),
  }),
  v.description('A filter that you apply when searching for dashboards. '),
)

export type DashboardSearchFilterSchema = v.InferOutput<typeof DashboardSearchFilterSchema>

export const SearchDataSetsResponseSchema = v.partial(
  v.object({
    DataSetSummaries: v.intersect([
      DataSetSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DataSetSummaries</code> object that returns a summary of a dataset.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type SearchDataSetsResponseSchema = v.InferOutput<typeof SearchDataSetsResponseSchema>

export const DataSetFilterAttributeSchema = v.picklist([
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DATASET_NAME',
])

export type DataSetFilterAttributeSchema = v.InferOutput<typeof DataSetFilterAttributeSchema>

export const DataSetSearchFilterSchema = v.pipe(
  v.object({
    Operator: v.intersect([
      FilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose datasets you want to search in the <code>"Value"</code> field. For example, <code>"Name":"QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east- 1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the datasets you are searching for. For example, <code>"Name":"DATASET_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASET_NAME</code>.</p>',
        ),
      ),
    ]),
    Name: v.intersect([
      DataSetFilterAttributeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the dataset owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners of the dataset are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as the only owner of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners if the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners or viewers of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASET_NAME</code>: Any datasets whose names have a substring match to this value will be returned.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the named item, in this case <code>QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
        ),
      ),
    ]),
  }),
  v.description('A filter that you apply when searching for datasets.'),
)

export type DataSetSearchFilterSchema = v.InferOutput<typeof DataSetSearchFilterSchema>

export const DataSourceSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('The arn of the datasource.'))]),
      DataSourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(v.any(), v.description('The unique ID of the data source.')),
      ]),
      Name: v.intersect([
        ResourceNameSchema,
        v.pipe(v.any(), v.description('The name of the data source.')),
      ]),
      Type: v.intersect([
        DataSourceTypeSchema,
        v.pipe(v.any(), v.description('The type of the data source.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the data source was created. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
          ),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time the data source was last updated. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A <code>DataSourceSummary</code> object that returns a summary of a data source.'),
)

export type DataSourceSummarySchema = v.InferOutput<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = v.array(DataSourceSummarySchema)

export type DataSourceSummaryListSchema = v.InferOutput<typeof DataSourceSummaryListSchema>

export const SearchDataSourcesResponseSchema = v.partial(
  v.object({
    DataSourceSummaries: v.intersect([
      DataSourceSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>DataSourceSummaries</code> object that returns a summary of a data source.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type SearchDataSourcesResponseSchema = v.InferOutput<typeof SearchDataSourcesResponseSchema>

export const DataSourceFilterAttributeSchema = v.picklist([
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DATASOURCE_NAME',
])

export type DataSourceFilterAttributeSchema = v.InferOutput<typeof DataSourceFilterAttributeSchema>

export const DataSourceSearchFilterSchema = v.pipe(
  v.object({
    Operator: v.intersect([
      FilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose data sources you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the data sources you are searching for. For example, <code>"Name":"DATASOURCE_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASOURCE_NAME</code>.</p>',
        ),
      ),
    ]),
    Name: v.intersect([
      DataSourceFilterAttributeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "DIRECT_QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners or viewers of the data sources are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners if the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as the only owner of the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASOURCE_NAME</code>: Any data sources whose names have a substring match to the provided value are returned.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the named item, for example <code>DIRECT_QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
        ),
      ),
    ]),
  }),
  v.description('A filter that you apply when searching for data sources.'),
)

export type DataSourceSearchFilterSchema = v.InferOutput<typeof DataSourceSearchFilterSchema>

export const SearchFoldersResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    FolderSummaryList: v.intersect([
      FolderSummaryListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type SearchFoldersResponseSchema = v.InferOutput<typeof SearchFoldersResponseSchema>

export const FolderFilterAttributeSchema = v.picklist([
  'PARENT_FOLDER_ARN',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'FOLDER_NAME',
])

export type FolderFilterAttributeSchema = v.InferOutput<typeof FolderFilterAttributeSchema>

export const FolderSearchFilterSchema = v.pipe(
  v.partial(
    v.object({
      Operator: v.intersect([
        FilterOperatorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"FOLDER_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>FOLDER_NAME</code>.</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        FolderFilterAttributeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of a value that you want to use in the filter. For example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the folder\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as the only owner of the folder are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners or viewers of the folders are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>FOLDER_NAME</code>: Any folders whose names have a substring match to this value will be returned.</p> </li> <li> <p> <code>PARENT_FOLDER_ARN</code>: Provide an ARN of a folder, and any folders that are directly under that parent folder are returned. If you choose to use this option and leave the value blank, all root-level folders in the account are returned. </p> </li> </ul>',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the named item (in this example, <code>PARENT_FOLDER_ARN</code>), that you want to use as a filter. For example, <code>"Value": "arn:aws:quicksight:us-east-1:1:folder/folderId"</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A filter to use to search an Amazon QuickSight folder.'),
)

export type FolderSearchFilterSchema = v.InferOutput<typeof FolderSearchFilterSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestExceptionSchema = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const SearchGroupsResponseSchema = v.partial(
  v.object({
    GroupList: v.intersect([
      GroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of groups in a specified namespace that match the filters you set in your <code>SearchGroups</code> request.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type SearchGroupsResponseSchema = v.InferOutput<typeof SearchGroupsResponseSchema>

export const GroupFilterOperatorSchema = v.literal('StartsWith')

export type GroupFilterOperatorSchema = v.InferOutput<typeof GroupFilterOperatorSchema>

export const GroupFilterAttributeSchema = v.literal('GROUP_NAME')

export type GroupFilterAttributeSchema = v.InferOutput<typeof GroupFilterAttributeSchema>

export const GroupSearchFilterSchema = v.pipe(
  v.object({
    Operator: v.intersect([
      GroupFilterOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The comparison operator that you want to use as a filter, for example <code>"Operator": "StartsWith"</code>. Currently, the only supported operator is <code>StartsWith</code>.',
        ),
      ),
    ]),
    Name: v.intersect([
      GroupFilterAttributeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the value that you want to use as a filter, for example <code>"Name": "GROUP_NAME"</code>. Currently, the only supported name is <code>GROUP_NAME</code>.',
        ),
      ),
    ]),
    Value: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value of the named item, in this case <code>GROUP_NAME</code>, that you want to use as a filter.',
        ),
      ),
    ]),
  }),
  v.description('A <code>GroupSearchFilter</code> object that you want to apply to your search.'),
)

export type GroupSearchFilterSchema = v.InferOutput<typeof GroupSearchFilterSchema>

export const TagResourceResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type TagResourceResponseSchema = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UntagResourceResponseSchema = v.InferOutput<typeof UntagResourceResponseSchema>

export const UpdateAccountCustomizationResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.',
        ),
      ),
    ]),
    AwsAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the Amazon Web Services account that you want to update Amazon QuickSight customizations for.',
        ),
      ),
    ]),
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description("The namespace associated with the customization that you're updating."),
      ),
    ]),
    AccountCustomization: v.intersect([
      AccountCustomizationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateAccountCustomizationResponseSchema = v.InferOutput<
  typeof UpdateAccountCustomizationResponseSchema
>

export const UpdateAccountSettingsResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateAccountSettingsResponseSchema = v.InferOutput<
  typeof UpdateAccountSettingsResponseSchema
>

export const UpdateAnalysisResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description("The ARN of the analysis that you're updating.")),
    ]),
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the analysis.')),
    ]),
    UpdateStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(
        v.any(),
        v.description('The update status of the last update that was made to the analysis.'),
      ),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateAnalysisResponseSchema = v.InferOutput<typeof UpdateAnalysisResponseSchema>

export const UpdateAnalysisPermissionsResponseSchema = v.partial(
  v.object({
    AnalysisArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the analysis that you updated.'),
      ),
    ]),
    AnalysisId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the analysis that you updated permissions for.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that describes the principals and the resource-level permissions on an analysis.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateAnalysisPermissionsResponseSchema = v.InferOutput<
  typeof UpdateAnalysisPermissionsResponseSchema
>

export const UpdateDashboardResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dashboard, including the version number.')),
    ]),
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the dashboard.')),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The creation status of the request.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateDashboardResponseSchema = v.InferOutput<typeof UpdateDashboardResponseSchema>

export const UpdateDashboardPermissionsResponseSchema = v.partial(
  v.object({
    DashboardArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dashboard.')),
    ]),
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the dashboard.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('Information about the permissions on the dashboard.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    LinkSharingConfiguration: v.intersect([
      LinkSharingConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Updates the permissions of a shared link to an Amazon QuickSight dashboard.',
        ),
      ),
    ]),
  }),
)

export type UpdateDashboardPermissionsResponseSchema = v.InferOutput<
  typeof UpdateDashboardPermissionsResponseSchema
>

export const UpdateDashboardPublishedVersionResponseSchema = v.partial(
  v.object({
    DashboardId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the dashboard.')),
    ]),
    DashboardArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dashboard.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateDashboardPublishedVersionResponseSchema = v.InferOutput<
  typeof UpdateDashboardPublishedVersionResponseSchema
>

export const UpdateDataSetResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
    DataSetId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    IngestionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        ),
      ),
    ]),
    IngestionId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateDataSetResponseSchema = v.InferOutput<typeof UpdateDataSetResponseSchema>

export const UpdateDataSetPermissionsResponseSchema = v.partial(
  v.object({
    DataSetArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
    DataSetId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateDataSetPermissionsResponseSchema = v.InferOutput<
  typeof UpdateDataSetPermissionsResponseSchema
>

export const UpdateDataSourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
    ]),
    DataSourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    UpdateStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description("The update status of the data source's last update.")),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateDataSourceResponseSchema = v.InferOutput<typeof UpdateDataSourceResponseSchema>

export const UpdateDataSourcePermissionsResponseSchema = v.partial(
  v.object({
    DataSourceArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the data source.')),
    ]),
    DataSourceId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateDataSourcePermissionsResponseSchema = v.InferOutput<
  typeof UpdateDataSourcePermissionsResponseSchema
>

export const UpdateFolderResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the folder.')),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateFolderResponseSchema = v.InferOutput<typeof UpdateFolderResponseSchema>

export const UpdateFolderPermissionsResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the folder.')),
    ]),
    FolderId: v.intersect([
      RestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the folder.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('Information about the permissions for the folder.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateFolderPermissionsResponseSchema = v.InferOutput<
  typeof UpdateFolderPermissionsResponseSchema
>

export const UpdateGroupResponseSchema = v.partial(
  v.object({
    Group: v.intersect([GroupSchema, v.pipe(v.any(), v.description('The name of the group.'))]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateGroupResponseSchema = v.InferOutput<typeof UpdateGroupResponseSchema>

export const UpdateIAMPolicyAssignmentResponseSchema = v.partial(
  v.object({
    AssignmentName: v.intersect([
      IAMPolicyAssignmentNameSchema,
      v.pipe(v.any(), v.description('The name of the assignment or rule.')),
    ]),
    AssignmentId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the assignment.')),
    ]),
    PolicyArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the IAM policy applied to the Amazon QuickSight users and groups specified in this assignment.',
        ),
      ),
    ]),
    Identities: v.intersect([
      IdentityMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        ),
      ),
    ]),
    AssignmentStatus: v.intersect([
      AssignmentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        ),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateIAMPolicyAssignmentResponseSchema = v.InferOutput<
  typeof UpdateIAMPolicyAssignmentResponseSchema
>

export const UpdateIpRestrictionResponseSchema = v.partial(
  v.object({
    AwsAccountId: v.intersect([
      AwsAccountIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the Amazon Web Services account that contains the IP rules.'),
      ),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request. ')),
    ]),
  }),
)

export type UpdateIpRestrictionResponseSchema = v.InferOutput<
  typeof UpdateIpRestrictionResponseSchema
>

export const UpdatePublicSharingSettingsResponseSchema = v.partial(
  v.object({
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdatePublicSharingSettingsResponseSchema = v.InferOutput<
  typeof UpdatePublicSharingSettingsResponseSchema
>

export const UpdateRefreshScheduleResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    ScheduleId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The ID of the refresh schedule.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the refresh schedule.')),
    ]),
  }),
)

export type UpdateRefreshScheduleResponseSchema = v.InferOutput<
  typeof UpdateRefreshScheduleResponseSchema
>

export const UpdateTemplateResponseSchema = v.partial(
  v.object({
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the template.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the template.')),
    ]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the template, including the version information of the first version.',
        ),
      ),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The creation status of the template.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateTemplateResponseSchema = v.InferOutput<typeof UpdateTemplateResponseSchema>

export const UpdateTemplateAliasResponseSchema = v.partial(
  v.object({
    TemplateAlias: v.intersect([
      TemplateAliasSchema,
      v.pipe(v.any(), v.description('The template alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateTemplateAliasResponseSchema = v.InferOutput<
  typeof UpdateTemplateAliasResponseSchema
>

export const UpdateTemplatePermissionsResponseSchema = v.partial(
  v.object({
    TemplateId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the template.')),
    ]),
    TemplateArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the template.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions to be set on the template.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateTemplatePermissionsResponseSchema = v.InferOutput<
  typeof UpdateTemplatePermissionsResponseSchema
>

export const UpdateThemeResponseSchema = v.partial(
  v.object({
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the theme.')),
    ]),
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the theme.')),
    ]),
    VersionArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) for the new version of the theme.'),
      ),
    ]),
    CreationStatus: v.intersect([
      ResourceStatusSchema,
      v.pipe(v.any(), v.description('The creation status of the theme.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateThemeResponseSchema = v.InferOutput<typeof UpdateThemeResponseSchema>

export const UpdateThemeAliasResponseSchema = v.partial(
  v.object({
    ThemeAlias: v.intersect([
      ThemeAliasSchema,
      v.pipe(v.any(), v.description('Information about the theme alias.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
  }),
)

export type UpdateThemeAliasResponseSchema = v.InferOutput<typeof UpdateThemeAliasResponseSchema>

export const UpdateThemePermissionsResponseSchema = v.partial(
  v.object({
    ThemeId: v.intersect([
      ShortRestrictiveResourceIdSchema,
      v.pipe(v.any(), v.description('The ID for the theme.')),
    ]),
    ThemeArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the theme.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('The resulting list of resource permissions for the theme.')),
    ]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateThemePermissionsResponseSchema = v.InferOutput<
  typeof UpdateThemePermissionsResponseSchema
>

export const UpdateUserResponseSchema = v.partial(
  v.object({
    User: v.intersect([UserSchema, v.pipe(v.any(), v.description('The Amazon QuickSight user.'))]),
    RequestId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Web Services request ID for this operation.')),
    ]),
    Status: v.intersect([
      StatusCodeSchema,
      v.pipe(v.any(), v.description('The HTTP status of the request.')),
    ]),
  }),
)

export type UpdateUserResponseSchema = v.InferOutput<typeof UpdateUserResponseSchema>

export const AdditionalDashboardIdListSchema = v.pipe(
  v.array(ShortRestrictiveResourceIdSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type AdditionalDashboardIdListSchema = v.InferOutput<typeof AdditionalDashboardIdListSchema>

export const AnalysisSearchFilterListSchema = v.pipe(
  v.array(AnalysisSearchFilterSchema),
  v.length(1),
)

export type AnalysisSearchFilterListSchema = v.InferOutput<typeof AnalysisSearchFilterListSchema>

export const AnalysisSourceEntitySchema = v.pipe(
  v.partial(
    v.object({
      SourceTemplate: v.intersect([
        AnalysisSourceTemplateSchema,
        v.pipe(
          v.any(),
          v.description('The source template for the source entity of the analysis.'),
        ),
      ]),
    }),
  ),
  v.description('The source entity of an analysis.'),
)

export type AnalysisSourceEntitySchema = v.InferOutput<typeof AnalysisSourceEntitySchema>

export const AnonymousUserEmbeddingExperienceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Dashboard: v.intersect([
        AnonymousUserDashboardEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
          ),
        ),
      ]),
      DashboardVisual: v.intersect([
        AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of embedding experience. In this case, Amazon QuickSight visuals.',
          ),
        ),
      ]),
      QSearchBar: v.intersect([
        AnonymousUserQSearchBarEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The Q search bar that you want to use for anonymous user embedding.'),
        ),
      ]),
    }),
  ),
  v.description(
    'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
  ),
)

export type AnonymousUserEmbeddingExperienceConfigurationSchema = v.InferOutput<
  typeof AnonymousUserEmbeddingExperienceConfigurationSchema
>

export const ArnListSchema = v.array(ArnSchema)

export type ArnListSchema = v.InferOutput<typeof ArnListSchema>

export const AuthenticationMethodOptionSchema = v.picklist([
  'IAM_AND_QUICKSIGHT',
  'IAM_ONLY',
  'ACTIVE_DIRECTORY',
])

export type AuthenticationMethodOptionSchema = v.InferOutput<
  typeof AuthenticationMethodOptionSchema
>

export const AwsAndAccountIdSchema = v.pipe(v.string(), v.regex(/^(aws|[0-9]{12})$/))

export type AwsAndAccountIdSchema = v.InferOutput<typeof AwsAndAccountIdSchema>

export const CIDRSchema = v.pipe(
  v.string(),
  v.regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[1-9]))$/,
  ),
)

export type CIDRSchema = v.InferOutput<typeof CIDRSchema>

export const CancelIngestionRequestSchema = v.partial(v.object({}))

export type CancelIngestionRequestSchema = v.InferOutput<typeof CancelIngestionRequestSchema>

export const CreateAccountCustomizationRequestSchema = v.object({
  AccountCustomization: v.intersect([
    AccountCustomizationSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon QuickSight customizations you\'re adding in the current Amazon Web Services Region. You can add these to an Amazon Web Services account and a QuickSight namespace. </p> <p>For example, you can add a default theme by setting <code>AccountCustomization</code> to the midnight theme: <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight::aws:theme/MIDNIGHT" }</code>. Or, you can add a custom theme by specifying <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight:us-west-2:111122223333:theme/bdb844d0-0fe9-4d9d-b520-0fe602d93639" }</code>. </p>',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description('A list of the tags that you want to attach to this resource.'),
      ),
    ]),
  ),
})

export type CreateAccountCustomizationRequestSchema = v.InferOutput<
  typeof CreateAccountCustomizationRequestSchema
>

export const GroupsListSchema = v.array(StringSchema)

export type GroupsListSchema = v.InferOutput<typeof GroupsListSchema>

export const CreateAccountSubscriptionRequestSchema = v.object({
  Edition: v.intersect([
    EditionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
      ),
    ),
  ]),
  AuthenticationMethod: v.intersect([
    AuthenticationMethodOptionSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
      ),
    ),
  ]),
  AccountName: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
      ),
    ),
  ]),
  NotificationEmail: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
      ),
    ),
  ]),
  ActiveDirectoryName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  Realm: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  DirectoryId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  AdminGroup: v.optional(
    v.intersect([
      GroupsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        ),
      ),
    ]),
  ),
  AuthorGroup: v.optional(
    v.intersect([
      GroupsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        ),
      ),
    ]),
  ),
  ReaderGroup: v.optional(
    v.intersect([
      GroupsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
        ),
      ),
    ]),
  ),
  FirstName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  LastName: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  EmailAddress: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
  ContactNumber: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        ),
      ),
    ]),
  ),
})

export type CreateAccountSubscriptionRequestSchema = v.InferOutput<
  typeof CreateAccountSubscriptionRequestSchema
>

export const ParametersSchema = v.pipe(
  v.partial(
    v.object({
      StringParameters: v.intersect([
        StringParameterListSchema,
        v.pipe(v.any(), v.description('The parameters that have a data type of string.')),
      ]),
      IntegerParameters: v.intersect([
        IntegerParameterListSchema,
        v.pipe(v.any(), v.description('The parameters that have a data type of integer.')),
      ]),
      DecimalParameters: v.intersect([
        DecimalParameterListSchema,
        v.pipe(v.any(), v.description('The parameters that have a data type of decimal.')),
      ]),
      DateTimeParameters: v.intersect([
        DateTimeParameterListSchema,
        v.pipe(v.any(), v.description('The parameters that have a data type of date-time.')),
      ]),
    }),
  ),
  v.description("A list of Amazon QuickSight parameters and the list's override values."),
)

export type ParametersSchema = v.InferOutput<typeof ParametersSchema>

export const CreateAnalysisRequestSchema = v.object({
  Name: v.intersect([
    AnalysisNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
      ),
    ),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        ),
      ),
    ]),
  ),
  Permissions: v.optional(
    v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        ),
      ),
    ]),
  ),
  SourceEntity: v.optional(
    v.intersect([
      AnalysisSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template and one or more datasets.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        ),
      ),
    ]),
  ),
  ThemeArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
        ),
      ),
    ]),
  ),
  Definition: v.optional(
    v.intersect([
      AnalysisDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateAnalysisRequestSchema = v.InferOutput<typeof CreateAnalysisRequestSchema>

export const DashboardSourceEntitySchema = v.pipe(
  v.partial(
    v.object({
      SourceTemplate: v.intersect([
        DashboardSourceTemplateSchema,
        v.pipe(v.any(), v.description('Source template.')),
      ]),
    }),
  ),
  v.description('Dashboard source entity.'),
)

export type DashboardSourceEntitySchema = v.InferOutput<typeof DashboardSourceEntitySchema>

export const CreateDashboardRequestSchema = v.object({
  Name: v.intersect([
    DashboardNameSchema,
    v.pipe(v.any(), v.description('The display name of the dashboard.')),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type of parameters, and some parameters might accept multiple values. ',
        ),
      ),
    ]),
  ),
  Permissions: v.optional(
    v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
        ),
      ),
    ]),
  ),
  SourceEntity: v.optional(
    v.intersect([
      DashboardSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The entity that you are using as a source when you create the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only create a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to create a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code>ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
        ),
      ),
    ]),
  ),
  VersionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A description for the first version of the dashboard being created.'),
      ),
    ]),
  ),
  DashboardPublishOptions: v.optional(
    v.intersect([
      DashboardPublishOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  ThemeArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        ),
      ),
    ]),
  ),
  Definition: v.optional(
    v.intersect([
      DashboardVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        ),
      ),
    ]),
  ),
})

export type CreateDashboardRequestSchema = v.InferOutput<typeof CreateDashboardRequestSchema>

export const CreateDataSetRequestSchema = v.object({
  DataSetId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
      ),
    ),
  ]),
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The display name for the dataset.')),
  ]),
  PhysicalTableMap: v.intersect([
    PhysicalTableMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Declares the physical tables that are available in the underlying data sources.',
      ),
    ),
  ]),
  LogicalTableMap: v.optional(
    v.intersect([
      LogicalTableMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configures the combination and transformation of the data from the physical tables.',
        ),
      ),
    ]),
  ),
  ImportMode: v.intersect([
    DataSetImportModeSchema,
    v.pipe(v.any(), v.description('Indicates whether you want to import the data into SPICE.')),
  ]),
  ColumnGroups: v.optional(
    v.intersect([
      ColumnGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        ),
      ),
    ]),
  ),
  FieldFolders: v.optional(
    v.intersect([
      FieldFolderMapSchema,
      v.pipe(
        v.any(),
        v.description('The folder that contains fields and nested subfolders for your dataset.'),
      ),
    ]),
  ),
  Permissions: v.optional(
    v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions on the dataset.')),
    ]),
  ),
  RowLevelPermissionDataSet: v.optional(
    v.intersect([
      RowLevelPermissionDataSetSchema,
      v.pipe(
        v.any(),
        v.description('The row-level security configuration for the data that you want to create.'),
      ),
    ]),
  ),
  RowLevelPermissionTagConfiguration: v.optional(
    v.intersect([
      RowLevelPermissionTagConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        ),
      ),
    ]),
  ),
  ColumnLevelPermissionRules: v.optional(
    v.intersect([
      ColumnLevelPermissionRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
        ),
      ),
    ]),
  ),
  DataSetUsageConfiguration: v.optional(DataSetUsageConfigurationSchema),
})

export type CreateDataSetRequestSchema = v.InferOutput<typeof CreateDataSetRequestSchema>

export const DataSourceCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      CredentialPair: v.intersect([
        CredentialPairSchema,
        v.pipe(
          v.any(),
          v.description(
            'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
          ),
        ),
      ]),
      CopySourceArn: v.intersect([
        CopySourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
          ),
        ),
      ]),
      SecretArn: v.intersect([
        SecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  ),
)

export type DataSourceCredentialsSchema = v.InferOutput<typeof DataSourceCredentialsSchema>

export const CreateDataSourceRequestSchema = v.object({
  DataSourceId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
      ),
    ),
  ]),
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('A display name for the data source.')),
  ]),
  Type: v.intersect([
    DataSourceTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
      ),
    ),
  ]),
  DataSourceParameters: v.optional(
    v.intersect([
      DataSourceParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        ),
      ),
    ]),
  ),
  Credentials: v.optional(
    v.intersect([
      DataSourceCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The credentials Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        ),
      ),
    ]),
  ),
  Permissions: v.optional(
    v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions on the data source.')),
    ]),
  ),
  VpcConnectionProperties: v.optional(
    v.intersect([
      VpcConnectionPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        ),
      ),
    ]),
  ),
  SslProperties: v.optional(
    v.intersect([
      SslPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
        ),
      ),
    ]),
  ),
})

export type CreateDataSourceRequestSchema = v.InferOutput<typeof CreateDataSourceRequestSchema>

export const CreateFolderMembershipRequestSchema = v.partial(v.object({}))

export type CreateFolderMembershipRequestSchema = v.InferOutput<
  typeof CreateFolderMembershipRequestSchema
>

export const CreateFolderRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      FolderNameSchema,
      v.pipe(v.any(), v.description('The name of the folder.')),
    ]),
    FolderType: v.intersect([
      FolderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
        ),
      ),
    ]),
    ParentFolderArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
        ),
      ),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        ),
      ),
    ]),
    Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('Tags for the folder.'))]),
  }),
)

export type CreateFolderRequestSchema = v.InferOutput<typeof CreateFolderRequestSchema>

export const CreateGroupMembershipRequestSchema = v.partial(v.object({}))

export type CreateGroupMembershipRequestSchema = v.InferOutput<
  typeof CreateGroupMembershipRequestSchema
>

export const CreateGroupRequestSchema = v.pipe(
  v.object({
    GroupName: v.intersect([
      GroupNameSchema,
      v.pipe(v.any(), v.description('A name for the group that you want to create.')),
    ]),
    Description: v.optional(
      v.intersect([
        GroupDescriptionSchema,
        v.pipe(v.any(), v.description('A description for the group that you want to create.')),
      ]),
    ),
  }),
  v.description('The request object for this operation. '),
)

export type CreateGroupRequestSchema = v.InferOutput<typeof CreateGroupRequestSchema>

export const CreateIAMPolicyAssignmentRequestSchema = v.object({
  AssignmentName: v.intersect([
    IAMPolicyAssignmentNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
      ),
    ),
  ]),
  AssignmentStatus: v.intersect([
    AssignmentStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
      ),
    ),
  ]),
  PolicyArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        ),
      ),
    ]),
  ),
  Identities: v.optional(
    v.intersect([
      IdentityMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        ),
      ),
    ]),
  ),
})

export type CreateIAMPolicyAssignmentRequestSchema = v.InferOutput<
  typeof CreateIAMPolicyAssignmentRequestSchema
>

export const CreateIngestionRequestSchema = v.partial(
  v.object({
    IngestionType: v.intersect([
      IngestionTypeSchema,
      v.pipe(v.any(), v.description('The type of ingestion that you want to create.')),
    ]),
  }),
)

export type CreateIngestionRequestSchema = v.InferOutput<typeof CreateIngestionRequestSchema>

export const CreateNamespaceRequestSchema = v.object({
  Namespace: v.intersect([
    NamespaceSchema,
    v.pipe(v.any(), v.description('The name that you want to use to describe the new namespace.')),
  ]),
  IdentityStore: v.intersect([
    IdentityStoreSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          "The tags that you want to associate with the namespace that you're creating.",
        ),
      ),
    ]),
  ),
})

export type CreateNamespaceRequestSchema = v.InferOutput<typeof CreateNamespaceRequestSchema>

export const CreateRefreshScheduleRequestSchema = v.object({
  Schedule: v.intersect([
    RefreshScheduleSchema,
    v.pipe(v.any(), v.description('The refresh schedule.')),
  ]),
})

export type CreateRefreshScheduleRequestSchema = v.InferOutput<
  typeof CreateRefreshScheduleRequestSchema
>

export const CreateTemplateAliasRequestSchema = v.object({
  TemplateVersionNumber: v.intersect([
    VersionNumberSchema,
    v.pipe(v.any(), v.description('The version number of the template.')),
  ]),
})

export type CreateTemplateAliasRequestSchema = v.InferOutput<
  typeof CreateTemplateAliasRequestSchema
>

export const TemplateSourceEntitySchema = v.pipe(
  v.partial(
    v.object({
      SourceAnalysis: v.intersect([
        TemplateSourceAnalysisSchema,
        v.pipe(v.any(), v.description('The source analysis, if it is based on an analysis.')),
      ]),
      SourceTemplate: v.intersect([
        TemplateSourceTemplateSchema,
        v.pipe(v.any(), v.description('The source template, if it is based on an template.')),
      ]),
    }),
  ),
  v.description('The source entity of the template.'),
)

export type TemplateSourceEntitySchema = v.InferOutput<typeof TemplateSourceEntitySchema>

export const CreateTemplateRequestSchema = v.partial(
  v.object({
    Name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('A display name for the template.')),
    ]),
    Permissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions to be set on the template. ')),
    ]),
    SourceEntity: v.intersect([
      TemplateSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The entity that you are using as a source when you create the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        ),
      ),
    ]),
    VersionDescription: v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        ),
      ),
    ]),
    Definition: v.intersect([
      TemplateVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        ),
      ),
    ]),
  }),
)

export type CreateTemplateRequestSchema = v.InferOutput<typeof CreateTemplateRequestSchema>

export const CreateThemeAliasRequestSchema = v.object({
  ThemeVersionNumber: v.intersect([
    VersionNumberSchema,
    v.pipe(v.any(), v.description('The version number of the theme.')),
  ]),
})

export type CreateThemeAliasRequestSchema = v.InferOutput<typeof CreateThemeAliasRequestSchema>

export const CreateThemeRequestSchema = v.object({
  Name: v.intersect([
    ThemeNameSchema,
    v.pipe(v.any(), v.description('A display name for the theme.')),
  ]),
  BaseThemeId: v.intersect([
    ShortRestrictiveResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
      ),
    ),
  ]),
  VersionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
        ),
      ),
    ]),
  ),
  Configuration: v.intersect([
    ThemeConfigurationSchema,
    v.pipe(
      v.any(),
      v.description('The theme configuration, which contains the theme display properties.'),
    ),
  ]),
  Permissions: v.optional(
    v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A valid grouping of resource permissions to apply to the new theme. '),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
        ),
      ),
    ]),
  ),
})

export type CreateThemeRequestSchema = v.InferOutput<typeof CreateThemeRequestSchema>

export const DashboardSearchFilterListSchema = v.pipe(
  v.array(DashboardSearchFilterSchema),
  v.length(1),
)

export type DashboardSearchFilterListSchema = v.InferOutput<typeof DashboardSearchFilterListSchema>

export const DataSetSearchFilterListSchema = v.pipe(v.array(DataSetSearchFilterSchema), v.length(1))

export type DataSetSearchFilterListSchema = v.InferOutput<typeof DataSetSearchFilterListSchema>

export const DataSourceSearchFilterListSchema = v.pipe(
  v.array(DataSourceSearchFilterSchema),
  v.length(1),
)

export type DataSourceSearchFilterListSchema = v.InferOutput<
  typeof DataSourceSearchFilterListSchema
>

export const DeleteAccountCustomizationRequestSchema = v.partial(v.object({}))

export type DeleteAccountCustomizationRequestSchema = v.InferOutput<
  typeof DeleteAccountCustomizationRequestSchema
>

export const DeleteAccountSubscriptionRequestSchema = v.partial(v.object({}))

export type DeleteAccountSubscriptionRequestSchema = v.InferOutput<
  typeof DeleteAccountSubscriptionRequestSchema
>

export const RecoveryWindowInDaysSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(7),
  v.maxValue(30),
)

export type RecoveryWindowInDaysSchema = v.InferOutput<typeof RecoveryWindowInDaysSchema>

export const DeleteAnalysisRequestSchema = v.partial(v.object({}))

export type DeleteAnalysisRequestSchema = v.InferOutput<typeof DeleteAnalysisRequestSchema>

export const DeleteDashboardRequestSchema = v.partial(v.object({}))

export type DeleteDashboardRequestSchema = v.InferOutput<typeof DeleteDashboardRequestSchema>

export const DeleteDataSetRefreshPropertiesRequestSchema = v.partial(v.object({}))

export type DeleteDataSetRefreshPropertiesRequestSchema = v.InferOutput<
  typeof DeleteDataSetRefreshPropertiesRequestSchema
>

export const DeleteDataSetRequestSchema = v.partial(v.object({}))

export type DeleteDataSetRequestSchema = v.InferOutput<typeof DeleteDataSetRequestSchema>

export const DeleteDataSourceRequestSchema = v.partial(v.object({}))

export type DeleteDataSourceRequestSchema = v.InferOutput<typeof DeleteDataSourceRequestSchema>

export const DeleteFolderMembershipRequestSchema = v.partial(v.object({}))

export type DeleteFolderMembershipRequestSchema = v.InferOutput<
  typeof DeleteFolderMembershipRequestSchema
>

export const DeleteFolderRequestSchema = v.partial(v.object({}))

export type DeleteFolderRequestSchema = v.InferOutput<typeof DeleteFolderRequestSchema>

export const DeleteGroupMembershipRequestSchema = v.partial(v.object({}))

export type DeleteGroupMembershipRequestSchema = v.InferOutput<
  typeof DeleteGroupMembershipRequestSchema
>

export const DeleteGroupRequestSchema = v.partial(v.object({}))

export type DeleteGroupRequestSchema = v.InferOutput<typeof DeleteGroupRequestSchema>

export const DeleteIAMPolicyAssignmentRequestSchema = v.partial(v.object({}))

export type DeleteIAMPolicyAssignmentRequestSchema = v.InferOutput<
  typeof DeleteIAMPolicyAssignmentRequestSchema
>

export const DeleteNamespaceRequestSchema = v.partial(v.object({}))

export type DeleteNamespaceRequestSchema = v.InferOutput<typeof DeleteNamespaceRequestSchema>

export const DeleteRefreshScheduleRequestSchema = v.partial(v.object({}))

export type DeleteRefreshScheduleRequestSchema = v.InferOutput<
  typeof DeleteRefreshScheduleRequestSchema
>

export const DeleteTemplateAliasRequestSchema = v.partial(v.object({}))

export type DeleteTemplateAliasRequestSchema = v.InferOutput<
  typeof DeleteTemplateAliasRequestSchema
>

export const DeleteTemplateRequestSchema = v.partial(v.object({}))

export type DeleteTemplateRequestSchema = v.InferOutput<typeof DeleteTemplateRequestSchema>

export const DeleteThemeAliasRequestSchema = v.partial(v.object({}))

export type DeleteThemeAliasRequestSchema = v.InferOutput<typeof DeleteThemeAliasRequestSchema>

export const DeleteThemeRequestSchema = v.partial(v.object({}))

export type DeleteThemeRequestSchema = v.InferOutput<typeof DeleteThemeRequestSchema>

export const DeleteUserByPrincipalIdRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('<p/>'),
)

export type DeleteUserByPrincipalIdRequestSchema = v.InferOutput<
  typeof DeleteUserByPrincipalIdRequestSchema
>

export const DeleteUserRequestSchema = v.partial(v.object({}))

export type DeleteUserRequestSchema = v.InferOutput<typeof DeleteUserRequestSchema>

export const Boolean2Schema = v.boolean()

export type Boolean2Schema = v.InferOutput<typeof Boolean2Schema>

export const DescribeAccountCustomizationRequestSchema = v.partial(v.object({}))

export type DescribeAccountCustomizationRequestSchema = v.InferOutput<
  typeof DescribeAccountCustomizationRequestSchema
>

export const DescribeAccountSettingsRequestSchema = v.partial(v.object({}))

export type DescribeAccountSettingsRequestSchema = v.InferOutput<
  typeof DescribeAccountSettingsRequestSchema
>

export const DescribeAccountSubscriptionRequestSchema = v.partial(v.object({}))

export type DescribeAccountSubscriptionRequestSchema = v.InferOutput<
  typeof DescribeAccountSubscriptionRequestSchema
>

export const DescribeAnalysisDefinitionRequestSchema = v.partial(v.object({}))

export type DescribeAnalysisDefinitionRequestSchema = v.InferOutput<
  typeof DescribeAnalysisDefinitionRequestSchema
>

export const DescribeAnalysisPermissionsRequestSchema = v.partial(v.object({}))

export type DescribeAnalysisPermissionsRequestSchema = v.InferOutput<
  typeof DescribeAnalysisPermissionsRequestSchema
>

export const DescribeAnalysisRequestSchema = v.partial(v.object({}))

export type DescribeAnalysisRequestSchema = v.InferOutput<typeof DescribeAnalysisRequestSchema>

export const DescribeDashboardDefinitionRequestSchema = v.partial(v.object({}))

export type DescribeDashboardDefinitionRequestSchema = v.InferOutput<
  typeof DescribeDashboardDefinitionRequestSchema
>

export const DescribeDashboardPermissionsRequestSchema = v.partial(v.object({}))

export type DescribeDashboardPermissionsRequestSchema = v.InferOutput<
  typeof DescribeDashboardPermissionsRequestSchema
>

export const DescribeDashboardRequestSchema = v.partial(v.object({}))

export type DescribeDashboardRequestSchema = v.InferOutput<typeof DescribeDashboardRequestSchema>

export const DescribeDataSetPermissionsRequestSchema = v.partial(v.object({}))

export type DescribeDataSetPermissionsRequestSchema = v.InferOutput<
  typeof DescribeDataSetPermissionsRequestSchema
>

export const DescribeDataSetRefreshPropertiesRequestSchema = v.partial(v.object({}))

export type DescribeDataSetRefreshPropertiesRequestSchema = v.InferOutput<
  typeof DescribeDataSetRefreshPropertiesRequestSchema
>

export const DescribeDataSetRequestSchema = v.partial(v.object({}))

export type DescribeDataSetRequestSchema = v.InferOutput<typeof DescribeDataSetRequestSchema>

export const DescribeDataSourcePermissionsRequestSchema = v.partial(v.object({}))

export type DescribeDataSourcePermissionsRequestSchema = v.InferOutput<
  typeof DescribeDataSourcePermissionsRequestSchema
>

export const DescribeDataSourceRequestSchema = v.partial(v.object({}))

export type DescribeDataSourceRequestSchema = v.InferOutput<typeof DescribeDataSourceRequestSchema>

export const DescribeFolderPermissionsRequestSchema = v.partial(v.object({}))

export type DescribeFolderPermissionsRequestSchema = v.InferOutput<
  typeof DescribeFolderPermissionsRequestSchema
>

export const DescribeFolderRequestSchema = v.partial(v.object({}))

export type DescribeFolderRequestSchema = v.InferOutput<typeof DescribeFolderRequestSchema>

export const DescribeFolderResolvedPermissionsRequestSchema = v.partial(v.object({}))

export type DescribeFolderResolvedPermissionsRequestSchema = v.InferOutput<
  typeof DescribeFolderResolvedPermissionsRequestSchema
>

export const DescribeGroupMembershipRequestSchema = v.partial(v.object({}))

export type DescribeGroupMembershipRequestSchema = v.InferOutput<
  typeof DescribeGroupMembershipRequestSchema
>

export const DescribeGroupRequestSchema = v.partial(v.object({}))

export type DescribeGroupRequestSchema = v.InferOutput<typeof DescribeGroupRequestSchema>

export const DescribeIAMPolicyAssignmentRequestSchema = v.partial(v.object({}))

export type DescribeIAMPolicyAssignmentRequestSchema = v.InferOutput<
  typeof DescribeIAMPolicyAssignmentRequestSchema
>

export const DescribeIngestionRequestSchema = v.partial(v.object({}))

export type DescribeIngestionRequestSchema = v.InferOutput<typeof DescribeIngestionRequestSchema>

export const DescribeIpRestrictionRequestSchema = v.partial(v.object({}))

export type DescribeIpRestrictionRequestSchema = v.InferOutput<
  typeof DescribeIpRestrictionRequestSchema
>

export const DescribeNamespaceRequestSchema = v.partial(v.object({}))

export type DescribeNamespaceRequestSchema = v.InferOutput<typeof DescribeNamespaceRequestSchema>

export const DescribeRefreshScheduleRequestSchema = v.partial(v.object({}))

export type DescribeRefreshScheduleRequestSchema = v.InferOutput<
  typeof DescribeRefreshScheduleRequestSchema
>

export const DescribeTemplateAliasRequestSchema = v.partial(v.object({}))

export type DescribeTemplateAliasRequestSchema = v.InferOutput<
  typeof DescribeTemplateAliasRequestSchema
>

export const DescribeTemplateDefinitionRequestSchema = v.partial(v.object({}))

export type DescribeTemplateDefinitionRequestSchema = v.InferOutput<
  typeof DescribeTemplateDefinitionRequestSchema
>

export const DescribeTemplatePermissionsRequestSchema = v.partial(v.object({}))

export type DescribeTemplatePermissionsRequestSchema = v.InferOutput<
  typeof DescribeTemplatePermissionsRequestSchema
>

export const DescribeTemplateRequestSchema = v.partial(v.object({}))

export type DescribeTemplateRequestSchema = v.InferOutput<typeof DescribeTemplateRequestSchema>

export const DescribeThemeAliasRequestSchema = v.partial(v.object({}))

export type DescribeThemeAliasRequestSchema = v.InferOutput<typeof DescribeThemeAliasRequestSchema>

export const DescribeThemePermissionsRequestSchema = v.partial(v.object({}))

export type DescribeThemePermissionsRequestSchema = v.InferOutput<
  typeof DescribeThemePermissionsRequestSchema
>

export const DescribeThemeRequestSchema = v.partial(v.object({}))

export type DescribeThemeRequestSchema = v.InferOutput<typeof DescribeThemeRequestSchema>

export const DescribeUserRequestSchema = v.partial(v.object({}))

export type DescribeUserRequestSchema = v.InferOutput<typeof DescribeUserRequestSchema>

export const EmbeddingIdentityTypeSchema = v.picklist(['IAM', 'QUICKSIGHT', 'ANONYMOUS'])

export type EmbeddingIdentityTypeSchema = v.InferOutput<typeof EmbeddingIdentityTypeSchema>

export const EntryPointSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type EntryPointSchema = v.InferOutput<typeof EntryPointSchema>

export const FieldFolderPathSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000))

export type FieldFolderPathSchema = v.InferOutput<typeof FieldFolderPathSchema>

export const FolderSearchFilterListSchema = v.pipe(
  v.array(FolderSearchFilterSchema),
  v.maxLength(100),
)

export type FolderSearchFilterListSchema = v.InferOutput<typeof FolderSearchFilterListSchema>

export const SessionLifetimeInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(15),
  v.maxValue(600),
)

export type SessionLifetimeInMinutesSchema = v.InferOutput<typeof SessionLifetimeInMinutesSchema>

export const SessionTagListSchema = v.pipe(
  v.array(SessionTagSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type SessionTagListSchema = v.InferOutput<typeof SessionTagListSchema>

export const StringListSchema = v.array(StringSchema)

export type StringListSchema = v.InferOutput<typeof StringListSchema>

export const GenerateEmbedUrlForAnonymousUserRequestSchema = v.object({
  SessionLifetimeInMinutes: v.optional(
    v.intersect([
      SessionLifetimeInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        ),
      ),
    ]),
  ),
  Namespace: v.intersect([
    NamespaceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
      ),
    ),
  ]),
  SessionTags: v.optional(
    v.intersect([
      SessionTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  AuthorizedResourceArns: v.intersect([
    ArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
      ),
    ),
  ]),
  ExperienceConfiguration: v.intersect([
    AnonymousUserEmbeddingExperienceConfigurationSchema,
    v.pipe(v.any(), v.description('The configuration of the experience that you are embedding.')),
  ]),
  AllowedDomains: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type GenerateEmbedUrlForAnonymousUserRequestSchema = v.InferOutput<
  typeof GenerateEmbedUrlForAnonymousUserRequestSchema
>

export const RegisteredUserEmbeddingExperienceConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      Dashboard: v.intersect([
        RegisteredUserDashboardEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration details for providing a dashboard embedding experience.',
          ),
        ),
      ]),
      QuickSightConsole: v.intersect([
        RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
          ),
        ),
      ]),
      QSearchBar: v.intersect([
        RegisteredUserQSearchBarEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          ),
        ),
      ]),
      DashboardVisual: v.intersect([
        RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of embedding experience. In this case, Amazon QuickSight visuals.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
  ),
)

export type RegisteredUserEmbeddingExperienceConfigurationSchema = v.InferOutput<
  typeof RegisteredUserEmbeddingExperienceConfigurationSchema
>

export const GenerateEmbedUrlForRegisteredUserRequestSchema = v.object({
  SessionLifetimeInMinutes: v.optional(
    v.intersect([
      SessionLifetimeInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        ),
      ),
    ]),
  ),
  UserArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name for the registered user.')),
  ]),
  ExperienceConfiguration: v.intersect([
    RegisteredUserEmbeddingExperienceConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'The experience you are embedding. For registered users, you can embed Amazon QuickSight dashboards, Amazon QuickSight visuals, the Amazon QuickSight Q search bar, or the entire Amazon QuickSight console.',
      ),
    ),
  ]),
  AllowedDomains: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        ),
      ),
    ]),
  ),
})

export type GenerateEmbedUrlForRegisteredUserRequestSchema = v.InferOutput<
  typeof GenerateEmbedUrlForRegisteredUserRequestSchema
>

export const GetDashboardEmbedUrlRequestSchema = v.partial(v.object({}))

export type GetDashboardEmbedUrlRequestSchema = v.InferOutput<
  typeof GetDashboardEmbedUrlRequestSchema
>

export const GetSessionEmbedUrlRequestSchema = v.partial(v.object({}))

export type GetSessionEmbedUrlRequestSchema = v.InferOutput<typeof GetSessionEmbedUrlRequestSchema>

export const GroupSearchFilterListSchema = v.pipe(v.array(GroupSearchFilterSchema), v.length(1))

export type GroupSearchFilterListSchema = v.InferOutput<typeof GroupSearchFilterListSchema>

export const IngestionMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(100),
)

export type IngestionMaxResultsSchema = v.InferOutput<typeof IngestionMaxResultsSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResultsSchema = v.InferOutput<typeof MaxResultsSchema>

export const ListAnalysesRequestSchema = v.partial(v.object({}))

export type ListAnalysesRequestSchema = v.InferOutput<typeof ListAnalysesRequestSchema>

export const ListDashboardVersionsRequestSchema = v.partial(v.object({}))

export type ListDashboardVersionsRequestSchema = v.InferOutput<
  typeof ListDashboardVersionsRequestSchema
>

export const ListDashboardsRequestSchema = v.partial(v.object({}))

export type ListDashboardsRequestSchema = v.InferOutput<typeof ListDashboardsRequestSchema>

export const ListDataSetsRequestSchema = v.partial(v.object({}))

export type ListDataSetsRequestSchema = v.InferOutput<typeof ListDataSetsRequestSchema>

export const ListDataSourcesRequestSchema = v.partial(v.object({}))

export type ListDataSourcesRequestSchema = v.InferOutput<typeof ListDataSourcesRequestSchema>

export const ListFolderMembersRequestSchema = v.partial(v.object({}))

export type ListFolderMembersRequestSchema = v.InferOutput<typeof ListFolderMembersRequestSchema>

export const ListFoldersRequestSchema = v.partial(v.object({}))

export type ListFoldersRequestSchema = v.InferOutput<typeof ListFoldersRequestSchema>

export const ListGroupMembershipsRequestSchema = v.partial(v.object({}))

export type ListGroupMembershipsRequestSchema = v.InferOutput<
  typeof ListGroupMembershipsRequestSchema
>

export const ListGroupsRequestSchema = v.partial(v.object({}))

export type ListGroupsRequestSchema = v.InferOutput<typeof ListGroupsRequestSchema>

export const ListIAMPolicyAssignmentsForUserRequestSchema = v.partial(v.object({}))

export type ListIAMPolicyAssignmentsForUserRequestSchema = v.InferOutput<
  typeof ListIAMPolicyAssignmentsForUserRequestSchema
>

export const ListIAMPolicyAssignmentsRequestSchema = v.partial(
  v.object({
    AssignmentStatus: v.intersect([
      AssignmentStatusSchema,
      v.pipe(v.any(), v.description('The status of the assignments.')),
    ]),
  }),
)

export type ListIAMPolicyAssignmentsRequestSchema = v.InferOutput<
  typeof ListIAMPolicyAssignmentsRequestSchema
>

export const ListIngestionsRequestSchema = v.partial(v.object({}))

export type ListIngestionsRequestSchema = v.InferOutput<typeof ListIngestionsRequestSchema>

export const ListNamespacesRequestSchema = v.partial(v.object({}))

export type ListNamespacesRequestSchema = v.InferOutput<typeof ListNamespacesRequestSchema>

export const ListRefreshSchedulesRequestSchema = v.partial(v.object({}))

export type ListRefreshSchedulesRequestSchema = v.InferOutput<
  typeof ListRefreshSchedulesRequestSchema
>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequestSchema = v.InferOutput<
  typeof ListTagsForResourceRequestSchema
>

export const ListTemplateAliasesRequestSchema = v.partial(v.object({}))

export type ListTemplateAliasesRequestSchema = v.InferOutput<
  typeof ListTemplateAliasesRequestSchema
>

export const ListTemplateVersionsRequestSchema = v.partial(v.object({}))

export type ListTemplateVersionsRequestSchema = v.InferOutput<
  typeof ListTemplateVersionsRequestSchema
>

export const ListTemplatesRequestSchema = v.partial(v.object({}))

export type ListTemplatesRequestSchema = v.InferOutput<typeof ListTemplatesRequestSchema>

export const ListThemeAliasesRequestSchema = v.partial(v.object({}))

export type ListThemeAliasesRequestSchema = v.InferOutput<typeof ListThemeAliasesRequestSchema>

export const ListThemeVersionsRequestSchema = v.partial(v.object({}))

export type ListThemeVersionsRequestSchema = v.InferOutput<typeof ListThemeVersionsRequestSchema>

export const ListThemesRequestSchema = v.partial(v.object({}))

export type ListThemesRequestSchema = v.InferOutput<typeof ListThemesRequestSchema>

export const ListUserGroupsRequestSchema = v.partial(v.object({}))

export type ListUserGroupsRequestSchema = v.InferOutput<typeof ListUserGroupsRequestSchema>

export const ListUsersRequestSchema = v.partial(v.object({}))

export type ListUsersRequestSchema = v.InferOutput<typeof ListUsersRequestSchema>

export const PutDataSetRefreshPropertiesRequestSchema = v.object({
  DataSetRefreshProperties: v.intersect([
    DataSetRefreshPropertiesSchema,
    v.pipe(v.any(), v.description('The dataset refresh properties.')),
  ]),
})

export type PutDataSetRefreshPropertiesRequestSchema = v.InferOutput<
  typeof PutDataSetRefreshPropertiesRequestSchema
>

export const RoleSessionNameSchema = v.pipe(
  v.string(),
  v.regex(/[\w+=.@-]*/),
  v.minCodePoints(2),
  v.maxCodePoints(64),
)

export type RoleSessionNameSchema = v.InferOutput<typeof RoleSessionNameSchema>

export const RegisterUserRequestSchema = v.object({
  IdentityType: v.intersect([
    IdentityTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
      ),
    ),
  ]),
  Email: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The email address of the user that you want to register.')),
  ]),
  UserRole: v.intersect([
    UserRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
      ),
    ),
  ]),
  IamArn: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
        ),
      ),
    ]),
  ),
  SessionName: v.optional(
    v.intersect([
      RoleSessionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
        ),
      ),
    ]),
  ),
  UserName: v.optional(
    v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight user name that you want to create for the user you are registering.',
        ),
      ),
    ]),
  ),
  CustomPermissionsName: v.optional(
    v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
        ),
      ),
    ]),
  ),
  ExternalLoginFederationProviderType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  CustomFederationProviderUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        ),
      ),
    ]),
  ),
  ExternalLoginId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identity ID for a user in the external login provider.')),
    ]),
  ),
})

export type RegisterUserRequestSchema = v.InferOutput<typeof RegisterUserRequestSchema>

export const RestoreAnalysisRequestSchema = v.partial(v.object({}))

export type RestoreAnalysisRequestSchema = v.InferOutput<typeof RestoreAnalysisRequestSchema>

export const SearchAnalysesRequestSchema = v.object({
  Filters: v.intersect([
    AnalysisSearchFilterListSchema,
    v.pipe(
      v.any(),
      v.description('The structure for the search filters that you want to apply to your search. '),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to return.')),
    ]),
  ),
})

export type SearchAnalysesRequestSchema = v.InferOutput<typeof SearchAnalysesRequestSchema>

export const SearchDashboardsRequestSchema = v.object({
  Filters: v.intersect([
    DashboardSearchFilterListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to be returned per request.')),
    ]),
  ),
})

export type SearchDashboardsRequestSchema = v.InferOutput<typeof SearchDashboardsRequestSchema>

export const SearchDataSetsRequestSchema = v.object({
  Filters: v.intersect([
    DataSetSearchFilterListSchema,
    v.pipe(v.any(), v.description('The filters to apply to the search.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to be returned per request.')),
    ]),
  ),
})

export type SearchDataSetsRequestSchema = v.InferOutput<typeof SearchDataSetsRequestSchema>

export const SearchDataSourcesRequestSchema = v.object({
  Filters: v.intersect([
    DataSourceSearchFilterListSchema,
    v.pipe(v.any(), v.description('The filters to apply to the search.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('A pagination token that can be used in a subsequent request.'),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to be returned per request.')),
    ]),
  ),
})

export type SearchDataSourcesRequestSchema = v.InferOutput<typeof SearchDataSourcesRequestSchema>

export const SearchFoldersRequestSchema = v.object({
  Filters: v.intersect([
    FolderSearchFilterListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token for the next set of results, or null if there are no more results.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of results to be returned per request.')),
    ]),
  ),
})

export type SearchFoldersRequestSchema = v.InferOutput<typeof SearchFoldersRequestSchema>

export const SearchGroupsRequestSchema = v.object({
  Filters: v.intersect([
    GroupSearchFilterListSchema,
    v.pipe(
      v.any(),
      v.description('The structure for the search filters that you want to apply to your search.'),
    ),
  ]),
})

export type SearchGroupsRequestSchema = v.InferOutput<typeof SearchGroupsRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyListSchema = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagListSchema,
    v.pipe(
      v.any(),
      v.description(
        'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
      ),
    ),
  ]),
})

export type TagResourceRequestSchema = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequestSchema = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccountCustomizationRequestSchema = v.object({
  AccountCustomization: v.intersect([
    AccountCustomizationSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
      ),
    ),
  ]),
})

export type UpdateAccountCustomizationRequestSchema = v.InferOutput<
  typeof UpdateAccountCustomizationRequestSchema
>

export const UpdateAccountSettingsRequestSchema = v.object({
  DefaultNamespace: v.intersect([
    NamespaceSchema,
    v.pipe(
      v.any(),
      v.description(
        'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
      ),
    ),
  ]),
  NotificationEmail: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
        ),
      ),
    ]),
  ),
  TerminationProtectionEnabled: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
        ),
      ),
    ]),
  ),
})

export type UpdateAccountSettingsRequestSchema = v.InferOutput<
  typeof UpdateAccountSettingsRequestSchema
>

export const UpdateResourcePermissionListSchema = v.pipe(
  v.array(ResourcePermissionSchema),
  v.maxLength(100),
)

export type UpdateResourcePermissionListSchema = v.InferOutput<
  typeof UpdateResourcePermissionListSchema
>

export const UpdateAnalysisPermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that describes the permissions to add and the principal to add them to.',
        ),
      ),
    ]),
    RevokePermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that describes the permissions to remove and the principal to remove them from.',
        ),
      ),
    ]),
  }),
)

export type UpdateAnalysisPermissionsRequestSchema = v.InferOutput<
  typeof UpdateAnalysisPermissionsRequestSchema
>

export const UpdateAnalysisRequestSchema = v.object({
  Name: v.intersect([
    AnalysisNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
      ),
    ),
  ]),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        ),
      ),
    ]),
  ),
  SourceEntity: v.optional(
    v.intersect([
      AnalysisSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          "A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template and one or more datasets.",
        ),
      ),
    ]),
  ),
  ThemeArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        ),
      ),
    ]),
  ),
  Definition: v.optional(
    v.intersect([
      AnalysisDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateAnalysisRequestSchema = v.InferOutput<typeof UpdateAnalysisRequestSchema>

export const UpdateLinkPermissionListSchema = v.pipe(
  v.array(ResourcePermissionSchema),
  v.maxLength(2),
)

export type UpdateLinkPermissionListSchema = v.InferOutput<typeof UpdateLinkPermissionListSchema>

export const UpdateDashboardPermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(v.any(), v.description('The permissions that you want to grant on this resource.')),
    ]),
    RevokePermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(v.any(), v.description('The permissions that you want to revoke from this resource.')),
    ]),
    GrantLinkPermissions: v.intersect([
      UpdateLinkPermissionListSchema,
      v.pipe(
        v.any(),
        v.description('Grants link permissions to all users in a defined namespace.'),
      ),
    ]),
    RevokeLinkPermissions: v.intersect([
      UpdateLinkPermissionListSchema,
      v.pipe(
        v.any(),
        v.description('Revokes link permissions from all users in a defined namespace.'),
      ),
    ]),
  }),
)

export type UpdateDashboardPermissionsRequestSchema = v.InferOutput<
  typeof UpdateDashboardPermissionsRequestSchema
>

export const UpdateDashboardPublishedVersionRequestSchema = v.partial(v.object({}))

export type UpdateDashboardPublishedVersionRequestSchema = v.InferOutput<
  typeof UpdateDashboardPublishedVersionRequestSchema
>

export const UpdateDashboardRequestSchema = v.object({
  Name: v.intersect([
    DashboardNameSchema,
    v.pipe(v.any(), v.description('The display name of the dashboard.')),
  ]),
  SourceEntity: v.optional(
    v.intersect([
      DashboardSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The entity that you are using as a source when you update the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only update a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to update a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>',
        ),
      ),
    ]),
  ),
  Parameters: v.optional(
    v.intersect([
      ParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type of parameters, and some parameters might accept multiple values.',
        ),
      ),
    ]),
  ),
  VersionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description('A description for the first version of the dashboard being created.'),
      ),
    ]),
  ),
  DashboardPublishOptions: v.optional(
    v.intersect([
      DashboardPublishOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        ),
      ),
    ]),
  ),
  ThemeArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        ),
      ),
    ]),
  ),
  Definition: v.optional(
    v.intersect([
      DashboardVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
  ),
})

export type UpdateDashboardRequestSchema = v.InferOutput<typeof UpdateDashboardRequestSchema>

export const UpdateDataSetPermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('The resource permissions that you want to grant to the dataset.'),
      ),
    ]),
    RevokePermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('The resource permissions that you want to revoke from the dataset.'),
      ),
    ]),
  }),
)

export type UpdateDataSetPermissionsRequestSchema = v.InferOutput<
  typeof UpdateDataSetPermissionsRequestSchema
>

export const UpdateDataSetRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('The display name for the dataset.')),
  ]),
  PhysicalTableMap: v.intersect([
    PhysicalTableMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'Declares the physical tables that are available in the underlying data sources.',
      ),
    ),
  ]),
  LogicalTableMap: v.optional(
    v.intersect([
      LogicalTableMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configures the combination and transformation of the data from the physical tables.',
        ),
      ),
    ]),
  ),
  ImportMode: v.intersect([
    DataSetImportModeSchema,
    v.pipe(v.any(), v.description('Indicates whether you want to import the data into SPICE.')),
  ]),
  ColumnGroups: v.optional(
    v.intersect([
      ColumnGroupListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        ),
      ),
    ]),
  ),
  FieldFolders: v.optional(
    v.intersect([
      FieldFolderMapSchema,
      v.pipe(
        v.any(),
        v.description('The folder that contains fields and nested subfolders for your dataset.'),
      ),
    ]),
  ),
  RowLevelPermissionDataSet: v.optional(
    v.intersect([
      RowLevelPermissionDataSetSchema,
      v.pipe(
        v.any(),
        v.description('The row-level security configuration for the data you want to create.'),
      ),
    ]),
  ),
  RowLevelPermissionTagConfiguration: v.optional(
    v.intersect([
      RowLevelPermissionTagConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        ),
      ),
    ]),
  ),
  ColumnLevelPermissionRules: v.optional(
    v.intersect([
      ColumnLevelPermissionRuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        ),
      ),
    ]),
  ),
  DataSetUsageConfiguration: v.optional(DataSetUsageConfigurationSchema),
})

export type UpdateDataSetRequestSchema = v.InferOutput<typeof UpdateDataSetRequestSchema>

export const UpdateDataSourcePermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of resource permissions that you want to grant on the data source.'),
      ),
    ]),
    RevokePermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of resource permissions that you want to revoke on the data source.'),
      ),
    ]),
  }),
)

export type UpdateDataSourcePermissionsRequestSchema = v.InferOutput<
  typeof UpdateDataSourcePermissionsRequestSchema
>

export const UpdateDataSourceRequestSchema = v.object({
  Name: v.intersect([
    ResourceNameSchema,
    v.pipe(v.any(), v.description('A display name for the data source.')),
  ]),
  DataSourceParameters: v.optional(
    v.intersect([
      DataSourceParametersSchema,
      v.pipe(
        v.any(),
        v.description(
          'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        ),
      ),
    ]),
  ),
  Credentials: v.optional(
    v.intersect([
      DataSourceCredentialsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The credentials that Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        ),
      ),
    ]),
  ),
  VpcConnectionProperties: v.optional(
    v.intersect([
      VpcConnectionPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        ),
      ),
    ]),
  ),
  SslProperties: v.optional(
    v.intersect([
      SslPropertiesSchema,
      v.pipe(
        v.any(),
        v.description(
          'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        ),
      ),
    ]),
  ),
})

export type UpdateDataSourceRequestSchema = v.InferOutput<typeof UpdateDataSourceRequestSchema>

export const UpdateFolderPermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('The permissions that you want to grant on a resource.')),
    ]),
    RevokePermissions: v.intersect([
      ResourcePermissionListSchema,
      v.pipe(v.any(), v.description('The permissions that you want to revoke from a resource.')),
    ]),
  }),
)

export type UpdateFolderPermissionsRequestSchema = v.InferOutput<
  typeof UpdateFolderPermissionsRequestSchema
>

export const UpdateFolderRequestSchema = v.object({
  Name: v.intersect([FolderNameSchema, v.pipe(v.any(), v.description('The name of the folder.'))]),
})

export type UpdateFolderRequestSchema = v.InferOutput<typeof UpdateFolderRequestSchema>

export const UpdateGroupRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      GroupDescriptionSchema,
      v.pipe(v.any(), v.description('The description for the group that you want to update.')),
    ]),
  }),
)

export type UpdateGroupRequestSchema = v.InferOutput<typeof UpdateGroupRequestSchema>

export const UpdateIAMPolicyAssignmentRequestSchema = v.partial(
  v.object({
    AssignmentStatus: v.intersect([
      AssignmentStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        ),
      ),
    ]),
    PolicyArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        ),
      ),
    ]),
    Identities: v.intersect([
      IdentityMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        ),
      ),
    ]),
  }),
)

export type UpdateIAMPolicyAssignmentRequestSchema = v.InferOutput<
  typeof UpdateIAMPolicyAssignmentRequestSchema
>

export const UpdateIpRestrictionRequestSchema = v.partial(
  v.object({
    IpRestrictionRuleMap: v.intersect([
      IpRestrictionRuleMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'A map that describes the updated IP rules with CIDR ranges and descriptions.',
        ),
      ),
    ]),
    Enabled: v.intersect([
      NullableBooleanSchema,
      v.pipe(v.any(), v.description('A value that specifies whether IP rules are turned on.')),
    ]),
  }),
)

export type UpdateIpRestrictionRequestSchema = v.InferOutput<
  typeof UpdateIpRestrictionRequestSchema
>

export const UpdatePublicSharingSettingsRequestSchema = v.partial(
  v.object({
    PublicSharingEnabled: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
        ),
      ),
    ]),
  }),
)

export type UpdatePublicSharingSettingsRequestSchema = v.InferOutput<
  typeof UpdatePublicSharingSettingsRequestSchema
>

export const UpdateRefreshScheduleRequestSchema = v.object({
  Schedule: v.intersect([
    RefreshScheduleSchema,
    v.pipe(v.any(), v.description('The refresh schedule.')),
  ]),
})

export type UpdateRefreshScheduleRequestSchema = v.InferOutput<
  typeof UpdateRefreshScheduleRequestSchema
>

export const UpdateTemplateAliasRequestSchema = v.object({
  TemplateVersionNumber: v.intersect([
    VersionNumberSchema,
    v.pipe(v.any(), v.description('The version number of the template.')),
  ]),
})

export type UpdateTemplateAliasRequestSchema = v.InferOutput<
  typeof UpdateTemplateAliasRequestSchema
>

export const UpdateTemplatePermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of resource permissions to be granted on the template. '),
      ),
    ]),
    RevokePermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of resource permissions to be revoked from the template. '),
      ),
    ]),
  }),
)

export type UpdateTemplatePermissionsRequestSchema = v.InferOutput<
  typeof UpdateTemplatePermissionsRequestSchema
>

export const UpdateTemplateRequestSchema = v.partial(
  v.object({
    SourceEntity: v.intersect([
      TemplateSourceEntitySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The entity that you are using as a source when you update the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region;. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>",
        ),
      ),
    ]),
    VersionDescription: v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        ),
      ),
    ]),
    Name: v.intersect([
      TemplateNameSchema,
      v.pipe(v.any(), v.description('The name for the template.')),
    ]),
    Definition: v.intersect([
      TemplateVersionDefinitionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateTemplateRequestSchema = v.InferOutput<typeof UpdateTemplateRequestSchema>

export const UpdateThemeAliasRequestSchema = v.object({
  ThemeVersionNumber: v.intersect([
    VersionNumberSchema,
    v.pipe(
      v.any(),
      v.description('The version number of the theme that the alias should reference.'),
    ),
  ]),
})

export type UpdateThemeAliasRequestSchema = v.InferOutput<typeof UpdateThemeAliasRequestSchema>

export const UpdateThemePermissionsRequestSchema = v.partial(
  v.object({
    GrantPermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(v.any(), v.description('A list of resource permissions to be granted for the theme.')),
    ]),
    RevokePermissions: v.intersect([
      UpdateResourcePermissionListSchema,
      v.pipe(
        v.any(),
        v.description('A list of resource permissions to be revoked from the theme.'),
      ),
    ]),
  }),
)

export type UpdateThemePermissionsRequestSchema = v.InferOutput<
  typeof UpdateThemePermissionsRequestSchema
>

export const UpdateThemeRequestSchema = v.object({
  Name: v.optional(
    v.intersect([ThemeNameSchema, v.pipe(v.any(), v.description('The name for the theme.'))]),
  ),
  BaseThemeId: v.intersect([
    ShortRestrictiveResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
      ),
    ),
  ]),
  VersionDescription: v.optional(
    v.intersect([
      VersionDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
        ),
      ),
    ]),
  ),
  Configuration: v.optional(
    v.intersect([
      ThemeConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('The theme configuration, which contains the theme display properties.'),
      ),
    ]),
  ),
})

export type UpdateThemeRequestSchema = v.InferOutput<typeof UpdateThemeRequestSchema>

export const UpdateUserRequestSchema = v.object({
  Email: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('The email address of the user that you want to update.')),
  ]),
  Role: v.intersect([
    UserRoleSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
      ),
    ),
  ]),
  CustomPermissionsName: v.optional(
    v.intersect([
      RoleNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
        ),
      ),
    ]),
  ),
  UnapplyCustomPermissions: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
        ),
      ),
    ]),
  ),
  ExternalLoginFederationProviderType: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  CustomFederationProviderUrl: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        ),
      ),
    ]),
  ),
  ExternalLoginId: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The identity ID for a user in the external login provider.')),
    ]),
  ),
})

export type UpdateUserRequestSchema = v.InferOutput<typeof UpdateUserRequestSchema>
