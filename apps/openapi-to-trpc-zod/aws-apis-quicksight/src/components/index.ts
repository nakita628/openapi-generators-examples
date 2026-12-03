import * as z from 'zod'

export const ArnSchema = z.string()

export type ArnSchema = z.infer<typeof ArnSchema>

export const IngestionIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]+$/)
  .min(1)
  .max(128)

export type IngestionIdSchema = z.infer<typeof IngestionIdSchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const StatusCodeSchema = z.int()

export type StatusCodeSchema = z.infer<typeof StatusCodeSchema>

export const CancelIngestionResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the data ingestion.' }),
    )
    .exactOptional(),
  IngestionId: z
    .intersection(IngestionIdSchema, z.any().meta({ description: 'An ID for the ingestion.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CancelIngestionResponseSchema = z.infer<typeof CancelIngestionResponseSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const InvalidParameterValueExceptionSchema = z.any()

export type InvalidParameterValueExceptionSchema = z.infer<
  typeof InvalidParameterValueExceptionSchema
>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const ResourceExistsExceptionSchema = z.any()

export type ResourceExistsExceptionSchema = z.infer<typeof ResourceExistsExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureExceptionSchema = z.infer<typeof InternalFailureExceptionSchema>

export const AwsAccountIdSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .length(12)

export type AwsAccountIdSchema = z.infer<typeof AwsAccountIdSchema>

export const NamespaceSchema = z
  .string()
  .regex(/^[a-zA-Z0-9._-]*$/)
  .max(64)

export type NamespaceSchema = z.infer<typeof NamespaceSchema>

export const AccountCustomizationSchema = z
  .object({
    DefaultTheme: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The default theme for this Amazon QuickSight subscription.' }),
      )
      .exactOptional(),
    DefaultEmailCustomizationTemplate: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The default email customization template.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Amazon QuickSight customizations associated with your Amazon Web Services account or a QuickSight namespace in a specific Amazon Web Services Region.',
  })

export type AccountCustomizationSchema = z.infer<typeof AccountCustomizationSchema>

export const CreateAccountCustomizationResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the customization that you created for this Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  AwsAccountId: z
    .intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the Amazon Web Services account that you want to customize Amazon QuickSight for.',
        }),
    )
    .exactOptional(),
  Namespace: z
    .intersection(
      NamespaceSchema,
      z
        .any()
        .meta({ description: "The namespace associated with the customization you're creating. " }),
    )
    .exactOptional(),
  AccountCustomization: z
    .intersection(
      AccountCustomizationSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon QuickSight customizations you're adding in the current Amazon Web Services Region. ",
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateAccountCustomizationResponseSchema = z.infer<
  typeof CreateAccountCustomizationResponseSchema
>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(TagKeySchema, z.any().meta({ description: 'Tag key.' })),
    Value: z.intersection(TagValueSchema, z.any().meta({ description: 'Tag value.' })),
  })
  .meta({
    description:
      'The key or keys of the key-value pairs for the resource tag or tags assigned to the resource.',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const ResourceUnavailableExceptionSchema = z.any()

export type ResourceUnavailableExceptionSchema = z.infer<typeof ResourceUnavailableExceptionSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const SignupResponseSchema = z
  .object({
    IAMUser: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean that is <code>TRUE</code> if the Amazon QuickSight uses IAM as an authentication method.',
          }),
      )
      .exactOptional(),
    userLoginName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The user login name for your Amazon QuickSight account.' }),
      )
      .exactOptional(),
    accountName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of your Amazon QuickSight account.' }),
      )
      .exactOptional(),
    directoryType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The type of Active Directory that is being used to authenticate the Amazon QuickSight account. Valid values are <code>SIMPLE_AD</code>, <code>AD_CONNECTOR</code>, and <code>MICROSOFT_AD</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>SignupResponse</code> object that contains a summary of a newly created account.',
  })

export type SignupResponseSchema = z.infer<typeof SignupResponseSchema>

export const CreateAccountSubscriptionResponseSchema = z.object({
  SignupResponse: z
    .intersection(
      SignupResponseSchema,
      z
        .any()
        .meta({
          description:
            'A <code>SignupResponse</code> object that returns information about a newly created Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateAccountSubscriptionResponseSchema = z.infer<
  typeof CreateAccountSubscriptionResponseSchema
>

export const PreconditionNotMetExceptionSchema = z.any()

export type PreconditionNotMetExceptionSchema = z.infer<typeof PreconditionNotMetExceptionSchema>

export const ShortRestrictiveResourceIdSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(512)

export type ShortRestrictiveResourceIdSchema = z.infer<typeof ShortRestrictiveResourceIdSchema>

export const ResourceStatusSchema = z.enum([
  'CREATION_IN_PROGRESS',
  'CREATION_SUCCESSFUL',
  'CREATION_FAILED',
  'UPDATE_IN_PROGRESS',
  'UPDATE_SUCCESSFUL',
  'UPDATE_FAILED',
  'DELETED',
])

export type ResourceStatusSchema = z.infer<typeof ResourceStatusSchema>

export const CreateAnalysisResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the analysis.' }))
    .exactOptional(),
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the analysis.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The status of the creation of the analysis. ' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateAnalysisResponseSchema = z.infer<typeof CreateAnalysisResponseSchema>

export const NonEmptyStringSchema = z.string().regex(/.*\S.*/)

export type NonEmptyStringSchema = z.infer<typeof NonEmptyStringSchema>

export const SensitiveStringSchema = z.string()

export type SensitiveStringSchema = z.infer<typeof SensitiveStringSchema>

export const SensitiveStringListSchema = z.array(SensitiveStringSchema)

export type SensitiveStringListSchema = z.infer<typeof SensitiveStringListSchema>

export const StringParameterSchema = z
  .object({
    Name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'A display name for a string parameter.' }),
    ),
    Values: z.intersection(
      SensitiveStringListSchema,
      z.any().meta({ description: 'The values of a string parameter.' }),
    ),
  })
  .meta({ description: 'A string parameter.' })

export type StringParameterSchema = z.infer<typeof StringParameterSchema>

export const StringParameterListSchema = z.array(StringParameterSchema).max(100)

export type StringParameterListSchema = z.infer<typeof StringParameterListSchema>

export const SensitiveLongSchema = z.int()

export type SensitiveLongSchema = z.infer<typeof SensitiveLongSchema>

export const SensitiveLongListSchema = z.array(SensitiveLongSchema)

export type SensitiveLongListSchema = z.infer<typeof SensitiveLongListSchema>

export const IntegerParameterSchema = z
  .object({
    Name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The name of the integer parameter.' }),
    ),
    Values: z.intersection(
      SensitiveLongListSchema,
      z.any().meta({ description: 'The values for the integer parameter.' }),
    ),
  })
  .meta({ description: 'An integer parameter.' })

export type IntegerParameterSchema = z.infer<typeof IntegerParameterSchema>

export const IntegerParameterListSchema = z.array(IntegerParameterSchema).max(100)

export type IntegerParameterListSchema = z.infer<typeof IntegerParameterListSchema>

export const SensitiveDoubleSchema = z.number()

export type SensitiveDoubleSchema = z.infer<typeof SensitiveDoubleSchema>

export const SensitiveDoubleListSchema = z.array(SensitiveDoubleSchema)

export type SensitiveDoubleListSchema = z.infer<typeof SensitiveDoubleListSchema>

export const DecimalParameterSchema = z
  .object({
    Name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'A display name for the decimal parameter.' }),
    ),
    Values: z.intersection(
      SensitiveDoubleListSchema,
      z.any().meta({ description: 'The values for the decimal parameter.' }),
    ),
  })
  .meta({ description: 'A decimal parameter.' })

export type DecimalParameterSchema = z.infer<typeof DecimalParameterSchema>

export const DecimalParameterListSchema = z.array(DecimalParameterSchema).max(100)

export type DecimalParameterListSchema = z.infer<typeof DecimalParameterListSchema>

export const SensitiveTimestampSchema = z.iso.datetime({ offset: true })

export type SensitiveTimestampSchema = z.infer<typeof SensitiveTimestampSchema>

export const SensitiveTimestampListSchema = z.array(SensitiveTimestampSchema)

export type SensitiveTimestampListSchema = z.infer<typeof SensitiveTimestampListSchema>

export const DateTimeParameterSchema = z
  .object({
    Name: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'A display name for the date-time parameter.' }),
    ),
    Values: z.intersection(
      SensitiveTimestampListSchema,
      z.any().meta({ description: 'The values for the date-time parameter.' }),
    ),
  })
  .meta({ description: 'A date-time parameter.' })

export type DateTimeParameterSchema = z.infer<typeof DateTimeParameterSchema>

export const DateTimeParameterListSchema = z.array(DateTimeParameterSchema).max(100)

export type DateTimeParameterListSchema = z.infer<typeof DateTimeParameterListSchema>

export const PrincipalSchema = z.string().min(1).max(256)

export type PrincipalSchema = z.infer<typeof PrincipalSchema>

export const ActionListSchema = z.array(StringSchema).min(1).max(16)

export type ActionListSchema = z.infer<typeof ActionListSchema>

export const ResourcePermissionSchema = z
  .object({
    Principal: z.intersection(
      PrincipalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the principal. This can be one of the following:</p> <ul> <li> <p>The ARN of an Amazon QuickSight user or group associated with a data source or dataset. (This is common.)</p> </li> <li> <p>The ARN of an Amazon QuickSight user, group, or namespace associated with an analysis, dashboard, template, or theme. (This is common.)</p> </li> <li> <p>The ARN of an Amazon Web Services account root: This is an IAM ARN rather than a QuickSight ARN. Use this option only to share resources (templates) across Amazon Web Services accounts. (This is less common.) </p> </li> </ul>',
        }),
    ),
    Actions: z.intersection(
      ActionListSchema,
      z.any().meta({ description: 'The IAM action to grant or revoke permissions on.' }),
    ),
  })
  .meta({ description: 'Permission for the resource.' })

export type ResourcePermissionSchema = z.infer<typeof ResourcePermissionSchema>

export const DataSetReferenceSchema = z
  .object({
    DataSetPlaceholder: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'Dataset placeholder.' }),
    ),
    DataSetArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Dataset Amazon Resource Name (ARN).' }),
    ),
  })
  .meta({ description: 'Dataset reference.' })

export type DataSetReferenceSchema = z.infer<typeof DataSetReferenceSchema>

export const DataSetReferenceListSchema = z.array(DataSetReferenceSchema).min(1)

export type DataSetReferenceListSchema = z.infer<typeof DataSetReferenceListSchema>

export const AnalysisSourceTemplateSchema = z
  .object({
    DataSetReferences: z.intersection(
      DataSetReferenceListSchema,
      z
        .any()
        .meta({ description: 'The dataset references of the source template of an analysis.' }),
    ),
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the source template of an analysis.',
        }),
    ),
  })
  .meta({ description: 'The source template of an analysis.' })

export type AnalysisSourceTemplateSchema = z.infer<typeof AnalysisSourceTemplateSchema>

export const DataSetIdentifierSchema = z.string().min(1).max(2048)

export type DataSetIdentifierSchema = z.infer<typeof DataSetIdentifierSchema>

export const DataSetIdentifierDeclarationSchema = z
  .object({
    Identifier: z.intersection(
      DataSetIdentifierSchema,
      z
        .any()
        .meta({ description: "The identifier of the data set, typically the data set's name." }),
    ),
    DataSetArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data set.' }),
    ),
  })
  .meta({ description: 'A data set.' })

export type DataSetIdentifierDeclarationSchema = z.infer<typeof DataSetIdentifierDeclarationSchema>

export const DataSetIdentifierDeclarationListSchema = z
  .array(DataSetIdentifierDeclarationSchema)
  .min(1)
  .max(50)

export type DataSetIdentifierDeclarationListSchema = z.infer<
  typeof DataSetIdentifierDeclarationListSchema
>

export const SheetTitleSchema = z.string().min(1).max(1024)

export type SheetTitleSchema = z.infer<typeof SheetTitleSchema>

export const SheetDescriptionSchema = z.string().min(1).max(1024)

export type SheetDescriptionSchema = z.infer<typeof SheetDescriptionSchema>

export const SheetNameSchema = z.string().min(1).max(2048)

export type SheetNameSchema = z.infer<typeof SheetNameSchema>

export const SheetControlTitleSchema = z.string().min(1).max(2048)

export type SheetControlTitleSchema = z.infer<typeof SheetControlTitleSchema>

export const ParameterNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]+$/)
  .min(1)
  .max(2048)

export type ParameterNameSchema = z.infer<typeof ParameterNameSchema>

export const VisibilitySchema = z.enum(['HIDDEN', 'VISIBLE'])

export type VisibilitySchema = z.infer<typeof VisibilitySchema>

export const RelativeFontSizeSchema = z.enum([
  'EXTRA_SMALL',
  'SMALL',
  'MEDIUM',
  'LARGE',
  'EXTRA_LARGE',
])

export type RelativeFontSizeSchema = z.infer<typeof RelativeFontSizeSchema>

export const FontSizeSchema = z
  .object({
    Relative: z
      .intersection(
        RelativeFontSizeSchema,
        z
          .any()
          .meta({
            description:
              'The lexical name for the text size, proportional to its surrounding context.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The option that determines the text display size.' })

export type FontSizeSchema = z.infer<typeof FontSizeSchema>

export const FontDecorationSchema = z.enum(['UNDERLINE', 'NONE'])

export type FontDecorationSchema = z.infer<typeof FontDecorationSchema>

export const HexColorSchema = z.string().regex(/^#[A-F0-9]{6}$/)

export type HexColorSchema = z.infer<typeof HexColorSchema>

export const FontWeightNameSchema = z.enum(['NORMAL', 'BOLD'])

export type FontWeightNameSchema = z.infer<typeof FontWeightNameSchema>

export const FontWeightSchema = z
  .object({
    Name: z
      .intersection(
        FontWeightNameSchema,
        z
          .any()
          .meta({ description: 'The lexical name for the level of boldness of the text display.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The option that determines the text display weight, or boldness.' })

export type FontWeightSchema = z.infer<typeof FontWeightSchema>

export const FontStyleSchema = z.enum(['NORMAL', 'ITALIC'])

export type FontStyleSchema = z.infer<typeof FontStyleSchema>

export const FontConfigurationSchema = z
  .object({
    FontSize: z
      .intersection(
        FontSizeSchema,
        z.any().meta({ description: 'The option that determines the text display size.' }),
      )
      .exactOptional(),
    FontDecoration: z
      .intersection(
        FontDecorationSchema,
        z.any().meta({ description: 'Determines the appearance of decorative lines on the text.' }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'Determines the color of the text.' }),
      )
      .exactOptional(),
    FontWeight: z
      .intersection(
        FontWeightSchema,
        z
          .any()
          .meta({
            description: 'The option that determines the text display weight, or boldness.',
          }),
      )
      .exactOptional(),
    FontStyle: z
      .intersection(
        FontStyleSchema,
        z
          .any()
          .meta({
            description:
              'Determines the text display face that is inherited by the given font family.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configures the display properties of the given text.' })

export type FontConfigurationSchema = z.infer<typeof FontConfigurationSchema>

export const LabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not the label is visible.' }),
      )
      .exactOptional(),
    FontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z.any().meta({ description: 'The font configuration of the label.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(StringSchema, z.any().meta({ description: 'The text for the label.' }))
      .exactOptional(),
  })
  .meta({ description: 'The share label options for the labels.' })

export type LabelOptionsSchema = z.infer<typeof LabelOptionsSchema>

export const DateTimeFormatSchema = z.string().min(1).max(128)

export type DateTimeFormatSchema = z.infer<typeof DateTimeFormatSchema>

export const DateTimePickerControlDisplayOptionsSchema = z
  .object({
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
    DateTimeFormat: z
      .intersection(
        DateTimeFormatSchema,
        z.any().meta({ description: 'Customize how dates are formatted in controls.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type DateTimePickerControlDisplayOptionsSchema = z.infer<
  typeof DateTimePickerControlDisplayOptionsSchema
>

export const ParameterDateTimePickerControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterDateTimePickerControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z
        .any()
        .meta({ description: 'The title of the <code>ParameterDateTimePickerControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'The name of the <code>ParameterDateTimePickerControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        DateTimePickerControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control from a date parameter that specifies date and time.' })

export type ParameterDateTimePickerControlSchema = z.infer<
  typeof ParameterDateTimePickerControlSchema
>

export const ListControlSearchOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description: 'The visibility configuration of the search options in a list control.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the search options in a list control.' })

export type ListControlSearchOptionsSchema = z.infer<typeof ListControlSearchOptionsSchema>

export const ListControlSelectAllOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'The visibility configuration of the <code>Select all</code> options in a list control.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configuration of the <code>Select all</code> options in a list control.',
  })

export type ListControlSelectAllOptionsSchema = z.infer<typeof ListControlSelectAllOptionsSchema>

export const ListControlDisplayOptionsSchema = z
  .object({
    SearchOptions: z
      .intersection(
        ListControlSearchOptionsSchema,
        z.any().meta({ description: 'The configuration of the search options in a list control.' }),
      )
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        ListControlSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the <code>Select all</code> options in a list control.',
          }),
      )
      .exactOptional(),
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type ListControlDisplayOptionsSchema = z.infer<typeof ListControlDisplayOptionsSchema>

export const SheetControlListTypeSchema = z.enum(['MULTI_SELECT', 'SINGLE_SELECT'])

export type SheetControlListTypeSchema = z.infer<typeof SheetControlListTypeSchema>

export const ParameterSelectableValueListSchema = z.array(StringSchema).max(50000)

export type ParameterSelectableValueListSchema = z.infer<typeof ParameterSelectableValueListSchema>

export const ColumnNameSchema = z.string().min(1).max(128)

export type ColumnNameSchema = z.infer<typeof ColumnNameSchema>

export const ColumnIdentifierSchema = z
  .object({
    DataSetIdentifier: z.intersection(
      DataSetIdentifierSchema,
      z.any().meta({ description: 'The data set that the column belongs to.' }),
    ),
    ColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the column.' }),
    ),
  })
  .meta({ description: 'A column of a data set.' })

export type ColumnIdentifierSchema = z.infer<typeof ColumnIdentifierSchema>

export const ParameterSelectableValuesSchema = z
  .object({
    Values: z
      .intersection(
        ParameterSelectableValueListSchema,
        z
          .any()
          .meta({
            description: 'The values that are used in <code>ParameterSelectableValues</code>.',
          }),
      )
      .exactOptional(),
    LinkToDataSetColumn: z
      .intersection(
        ColumnIdentifierSchema,
        z
          .any()
          .meta({ description: 'The column identifier that fetches values from the data set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of selectable values that are used in a control.' })

export type ParameterSelectableValuesSchema = z.infer<typeof ParameterSelectableValuesSchema>

export const CascadingControlSourceSchema = z
  .object({
    SourceSheetControlId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The source sheet control ID of a <code>CascadingControlSource</code>.',
          }),
      )
      .exactOptional(),
    ColumnToMatch: z
      .intersection(
        ColumnIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The column identifier that determines which column to look up for the source sheet control.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The source controls that are used in a <code>CascadingControlConfiguration</code>.',
  })

export type CascadingControlSourceSchema = z.infer<typeof CascadingControlSourceSchema>

export const CascadingControlSourceListSchema = z.array(CascadingControlSourceSchema).max(200)

export type CascadingControlSourceListSchema = z.infer<typeof CascadingControlSourceListSchema>

export const CascadingControlConfigurationSchema = z
  .object({
    SourceControls: z
      .intersection(
        CascadingControlSourceListSchema,
        z
          .any()
          .meta({
            description:
              'A list of source controls that determine the values that are used in the current control.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
  })

export type CascadingControlConfigurationSchema = z.infer<
  typeof CascadingControlConfigurationSchema
>

export const ParameterListControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterListControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>ParameterListControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description: 'The source parameter name of the <code>ParameterListControl</code>.',
        }),
    ),
    DisplayOptions: z
      .intersection(
        ListControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlListTypeSchema,
        z.any().meta({ description: 'The type of <code>ParameterListControl</code>.' }),
      )
      .exactOptional(),
    SelectableValues: z
      .intersection(
        ParameterSelectableValuesSchema,
        z.any().meta({ description: 'A list of selectable values that are used in a control.' }),
      )
      .exactOptional(),
    CascadingControlConfiguration: z
      .intersection(
        CascadingControlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
  })

export type ParameterListControlSchema = z.infer<typeof ParameterListControlSchema>

export const DropDownControlDisplayOptionsSchema = z
  .object({
    SelectAllOptions: z
      .intersection(
        ListControlSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the <code>Select all</code> options in a dropdown control.',
          }),
      )
      .exactOptional(),
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type DropDownControlDisplayOptionsSchema = z.infer<
  typeof DropDownControlDisplayOptionsSchema
>

export const ParameterDropDownControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterDropDownControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>ParameterDropDownControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description: 'The source parameter name of the <code>ParameterDropDownControl</code>.',
        }),
    ),
    DisplayOptions: z
      .intersection(
        DropDownControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlListTypeSchema,
        z
          .any()
          .meta({
            description: 'The type parameter name of the <code>ParameterDropDownControl</code>.',
          }),
      )
      .exactOptional(),
    SelectableValues: z
      .intersection(
        ParameterSelectableValuesSchema,
        z.any().meta({ description: 'A list of selectable values that are used in a control.' }),
      )
      .exactOptional(),
    CascadingControlConfiguration: z
      .intersection(
        CascadingControlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  })

export type ParameterDropDownControlSchema = z.infer<typeof ParameterDropDownControlSchema>

export const TextControlPlaceholderOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'The visibility configuration of the placeholder options in a text control.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of the placeholder options in a text control.' })

export type TextControlPlaceholderOptionsSchema = z.infer<
  typeof TextControlPlaceholderOptionsSchema
>

export const TextFieldControlDisplayOptionsSchema = z
  .object({
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
    PlaceholderOptions: z
      .intersection(
        TextControlPlaceholderOptionsSchema,
        z
          .any()
          .meta({
            description: 'The configuration of the placeholder options in a text field control.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type TextFieldControlDisplayOptionsSchema = z.infer<
  typeof TextFieldControlDisplayOptionsSchema
>

export const ParameterTextFieldControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterTextFieldControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>ParameterTextFieldControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description: 'The source parameter name of the <code>ParameterTextFieldControl</code>.',
        }),
    ),
    DisplayOptions: z
      .intersection(
        TextFieldControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control to display a text box that is used to enter a single entry.' })

export type ParameterTextFieldControlSchema = z.infer<typeof ParameterTextFieldControlSchema>

export const TextAreaControlDelimiterSchema = z.string().min(1).max(2048)

export type TextAreaControlDelimiterSchema = z.infer<typeof TextAreaControlDelimiterSchema>

export const TextAreaControlDisplayOptionsSchema = z
  .object({
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
    PlaceholderOptions: z
      .intersection(
        TextControlPlaceholderOptionsSchema,
        z
          .any()
          .meta({
            description: 'The configuration of the placeholder options in a text area control.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type TextAreaControlDisplayOptionsSchema = z.infer<
  typeof TextAreaControlDisplayOptionsSchema
>

export const ParameterTextAreaControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterTextAreaControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>ParameterTextAreaControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description: 'The source parameter name of the <code>ParameterTextAreaControl</code>.',
        }),
    ),
    Delimiter: z
      .intersection(
        TextAreaControlDelimiterSchema,
        z.any().meta({ description: 'The delimiter that is used to separate the lines in text.' }),
      )
      .exactOptional(),
    DisplayOptions: z
      .intersection(
        TextAreaControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control to display a text box that is used to enter multiple entries.' })

export type ParameterTextAreaControlSchema = z.infer<typeof ParameterTextAreaControlSchema>

export const SliderControlDisplayOptionsSchema = z
  .object({
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type SliderControlDisplayOptionsSchema = z.infer<typeof SliderControlDisplayOptionsSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const ParameterSliderControlSchema = z
  .object({
    ParameterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>ParameterSliderControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>ParameterSliderControl</code>.' }),
    ),
    SourceParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description: 'The source parameter name of the <code>ParameterSliderControl</code>.',
        }),
    ),
    DisplayOptions: z
      .intersection(
        SliderControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    MaximumValue: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The smaller value that is displayed at the left of the slider.' }),
    ),
    MinimumValue: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The larger value that is displayed at the right of the slider.' }),
    ),
    StepSize: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The number of increments that the slider bar is divided into.' }),
    ),
  })
  .meta({
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  })

export type ParameterSliderControlSchema = z.infer<typeof ParameterSliderControlSchema>

export const ParameterControlSchema = z
  .object({
    DateTimePicker: z
      .intersection(
        ParameterDateTimePickerControlSchema,
        z
          .any()
          .meta({ description: 'A control from a date parameter that specifies date and time.' }),
      )
      .exactOptional(),
    List: z
      .intersection(
        ParameterListControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a list with buttons or boxes that are used to select either a single value or multiple values.',
          }),
      )
      .exactOptional(),
    Dropdown: z
      .intersection(
        ParameterDropDownControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a dropdown list with buttons that are used to select a single value.',
          }),
      )
      .exactOptional(),
    TextField: z
      .intersection(
        ParameterTextFieldControlSchema,
        z
          .any()
          .meta({
            description: 'A control to display a text box that is used to enter a single entry.',
          }),
      )
      .exactOptional(),
    TextArea: z
      .intersection(
        ParameterTextAreaControlSchema,
        z
          .any()
          .meta({
            description: 'A control to display a text box that is used to enter multiple entries.',
          }),
      )
      .exactOptional(),
    Slider: z
      .intersection(
        ParameterSliderControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The control of a parameter that users can interact with in a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ParameterControlSchema = z.infer<typeof ParameterControlSchema>

export const ParameterControlListSchema = z.array(ParameterControlSchema).max(200)

export type ParameterControlListSchema = z.infer<typeof ParameterControlListSchema>

export const SheetControlDateTimePickerTypeSchema = z.enum(['SINGLE_VALUED', 'DATE_RANGE'])

export type SheetControlDateTimePickerTypeSchema = z.infer<
  typeof SheetControlDateTimePickerTypeSchema
>

export const FilterDateTimePickerControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterDateTimePickerControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterDateTimePickerControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The source filter ID of the <code>FilterDateTimePickerControl</code>.',
        }),
    ),
    DisplayOptions: z
      .intersection(
        DateTimePickerControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlDateTimePickerTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The date time picker type of a <code>FilterDateTimePickerControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_VALUED</code>: The filter condition is a fixed date.</p> </li> <li> <p> <code>DATE_RANGE</code>: The filter condition is a date time range.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control from a date filter that is used to specify date and time.' })

export type FilterDateTimePickerControlSchema = z.infer<typeof FilterDateTimePickerControlSchema>

export const FilterSelectableValuesSchema = z
  .object({
    Values: z
      .intersection(
        ParameterSelectableValueListSchema,
        z
          .any()
          .meta({
            description: 'The values that are used in the <code>FilterSelectableValues</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of selectable values that are used in a control.' })

export type FilterSelectableValuesSchema = z.infer<typeof FilterSelectableValuesSchema>

export const FilterListControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterListControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterListControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The source filter ID of the <code>FilterListControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        ListControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of <code>FilterListControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from the list.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from the list.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SelectableValues: z
      .intersection(
        FilterSelectableValuesSchema,
        z.any().meta({ description: 'A list of selectable values that are used in a control.' }),
      )
      .exactOptional(),
    CascadingControlConfiguration: z
      .intersection(
        CascadingControlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
  })

export type FilterListControlSchema = z.infer<typeof FilterListControlSchema>

export const FilterDropDownControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterDropDownControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterDropDownControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The source filter ID of the <code>FilterDropDownControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        DropDownControlDisplayOptionsSchema,
        z
          .any()
          .meta({ description: 'The display options of the <code>FilterDropDownControl</code>.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlListTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the <code>FilterDropDownControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>MULTI_SELECT</code>: The user can select multiple entries from a dropdown menu.</p> </li> <li> <p> <code>SINGLE_SELECT</code>: The user can select a single entry from a dropdown menu.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SelectableValues: z
      .intersection(
        FilterSelectableValuesSchema,
        z.any().meta({ description: 'A list of selectable values that are used in a control.' }),
      )
      .exactOptional(),
    CascadingControlConfiguration: z
      .intersection(
        CascadingControlConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The values that are displayed in a control can be configured to only show values that are valid based on what's selected in other controls.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A control to display a dropdown list with buttons that are used to select a single value.',
  })

export type FilterDropDownControlSchema = z.infer<typeof FilterDropDownControlSchema>

export const FilterTextFieldControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterTextFieldControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterTextFieldControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The source filter ID of the <code>FilterTextFieldControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        TextFieldControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control to display a text box that is used to enter a single entry.' })

export type FilterTextFieldControlSchema = z.infer<typeof FilterTextFieldControlSchema>

export const FilterTextAreaControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterTextAreaControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterTextAreaControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The source filter ID of the <code>FilterTextAreaControl</code>.' }),
    ),
    Delimiter: z
      .intersection(
        TextAreaControlDelimiterSchema,
        z.any().meta({ description: 'The delimiter that is used to separate the lines in text.' }),
      )
      .exactOptional(),
    DisplayOptions: z
      .intersection(
        TextAreaControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control to display a text box that is used to enter multiple entries.' })

export type FilterTextAreaControlSchema = z.infer<typeof FilterTextAreaControlSchema>

export const SheetControlSliderTypeSchema = z.enum(['SINGLE_POINT', 'RANGE'])

export type SheetControlSliderTypeSchema = z.infer<typeof SheetControlSliderTypeSchema>

export const FilterSliderControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterSliderControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterSliderControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The source filter ID of the <code>FilterSliderControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        SliderControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        SheetControlSliderTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of <code>FilterSliderControl</code>. Choose one of the following options:</p> <ul> <li> <p> <code>SINGLE_POINT</code>: Filter against(equals) a single data point.</p> </li> <li> <p> <code>RANGE</code>: Filter data that is in a specified range.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MaximumValue: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The smaller value that is displayed at the left of the slider.' }),
    ),
    MinimumValue: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The larger value that is displayed at the right of the slider.' }),
    ),
    StepSize: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The number of increments that the slider bar is divided into.' }),
    ),
  })
  .meta({
    description:
      'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
  })

export type FilterSliderControlSchema = z.infer<typeof FilterSliderControlSchema>

export const RelativeDateTimeControlDisplayOptionsSchema = z
  .object({
    TitleOptions: z
      .intersection(
        LabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options to configure the title visibility, name, and font size.',
          }),
      )
      .exactOptional(),
    DateTimeFormat: z
      .intersection(
        DateTimeFormatSchema,
        z.any().meta({ description: 'Customize how dates are formatted in controls.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options of a control.' })

export type RelativeDateTimeControlDisplayOptionsSchema = z.infer<
  typeof RelativeDateTimeControlDisplayOptionsSchema
>

export const FilterRelativeDateTimeControlSchema = z
  .object({
    FilterControlId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>FilterTextAreaControl</code>.' }),
    ),
    Title: z.intersection(
      SheetControlTitleSchema,
      z.any().meta({ description: 'The title of the <code>FilterTextAreaControl</code>.' }),
    ),
    SourceFilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The source filter ID of the <code>FilterTextAreaControl</code>.' }),
    ),
    DisplayOptions: z
      .intersection(
        RelativeDateTimeControlDisplayOptionsSchema,
        z.any().meta({ description: 'The display options of a control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A control from a date filter that is used to specify the relative date.' })

export type FilterRelativeDateTimeControlSchema = z.infer<
  typeof FilterRelativeDateTimeControlSchema
>

export const FilterControlSchema = z
  .object({
    DateTimePicker: z
      .intersection(
        FilterDateTimePickerControlSchema,
        z
          .any()
          .meta({
            description: 'A control from a date filter that is used to specify date and time.',
          }),
      )
      .exactOptional(),
    List: z
      .intersection(
        FilterListControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a list of buttons or boxes. This is used to select either a single value or multiple values.',
          }),
      )
      .exactOptional(),
    Dropdown: z
      .intersection(
        FilterDropDownControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a dropdown list with buttons that are used to select a single value.',
          }),
      )
      .exactOptional(),
    TextField: z
      .intersection(
        FilterTextFieldControlSchema,
        z
          .any()
          .meta({
            description: 'A control to display a text box that is used to enter a single entry.',
          }),
      )
      .exactOptional(),
    TextArea: z
      .intersection(
        FilterTextAreaControlSchema,
        z
          .any()
          .meta({
            description: 'A control to display a text box that is used to enter multiple entries.',
          }),
      )
      .exactOptional(),
    Slider: z
      .intersection(
        FilterSliderControlSchema,
        z
          .any()
          .meta({
            description:
              'A control to display a horizontal toggle bar. This is used to change a value by sliding the toggle.',
          }),
      )
      .exactOptional(),
    RelativeDateTime: z
      .intersection(
        FilterRelativeDateTimeControlSchema,
        z
          .any()
          .meta({
            description: 'A control from a date filter that is used to specify the relative date.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The control of a filter that is used to interact with a dashboard or an analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilterControlSchema = z.infer<typeof FilterControlSchema>

export const FilterControlListSchema = z.array(FilterControlSchema).max(200)

export type FilterControlListSchema = z.infer<typeof FilterControlListSchema>

export const ShortPlainTextSchema = z.string().min(1).max(512)

export type ShortPlainTextSchema = z.infer<typeof ShortPlainTextSchema>

export const ShortRichTextSchema = z.string().min(1).max(1024)

export type ShortRichTextSchema = z.infer<typeof ShortRichTextSchema>

export const ShortFormatTextSchema = z
  .object({
    PlainText: z
      .intersection(ShortPlainTextSchema, z.any().meta({ description: 'Plain text format.' }))
      .exactOptional(),
    RichText: z
      .intersection(
        ShortRichTextSchema,
        z
          .any()
          .meta({
            description: 'Rich text. Examples of rich text include bold, underline, and italics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The text format for the title.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ShortFormatTextSchema = z.infer<typeof ShortFormatTextSchema>

export const VisualTitleLabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the title label.' }),
      )
      .exactOptional(),
    FormatText: z
      .intersection(
        ShortFormatTextSchema,
        z
          .any()
          .meta({
            description:
              'The short text format of the title label, such as plain text or rich text.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The title label options for a visual.' })

export type VisualTitleLabelOptionsSchema = z.infer<typeof VisualTitleLabelOptionsSchema>

export const LongPlainTextSchema = z.string().min(1).max(1024)

export type LongPlainTextSchema = z.infer<typeof LongPlainTextSchema>

export const LongRichTextSchema = z.string().min(1).max(2048)

export type LongRichTextSchema = z.infer<typeof LongRichTextSchema>

export const LongFormatTextSchema = z
  .object({
    PlainText: z
      .intersection(LongPlainTextSchema, z.any().meta({ description: 'Plain text format.' }))
      .exactOptional(),
    RichText: z
      .intersection(
        LongRichTextSchema,
        z
          .any()
          .meta({
            description: 'Rich text. Examples of rich text include bold, underline, and italics.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The text format for a subtitle.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type LongFormatTextSchema = z.infer<typeof LongFormatTextSchema>

export const VisualSubtitleLabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the subtitle label.' }),
      )
      .exactOptional(),
    FormatText: z
      .intersection(
        LongFormatTextSchema,
        z
          .any()
          .meta({
            description:
              'The long text format of the subtitle label, such as plain text or rich text.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The subtitle label options for a visual.' })

export type VisualSubtitleLabelOptionsSchema = z.infer<typeof VisualSubtitleLabelOptionsSchema>

export const FieldIdSchema = z.string().min(1).max(512)

export type FieldIdSchema = z.infer<typeof FieldIdSchema>

export const HierarchyIdSchema = z.string().min(1).max(512)

export type HierarchyIdSchema = z.infer<typeof HierarchyIdSchema>

export const PrefixSchema = z.string().min(1).max(128)

export type PrefixSchema = z.infer<typeof PrefixSchema>

export const SuffixSchema = z.string().min(1).max(128)

export type SuffixSchema = z.infer<typeof SuffixSchema>

export const NumericSeparatorSymbolSchema = z.enum(['COMMA', 'DOT', 'SPACE'])

export type NumericSeparatorSymbolSchema = z.infer<typeof NumericSeparatorSymbolSchema>

export const ThousandSeparatorOptionsSchema = z
  .object({
    Symbol: z
      .intersection(
        NumericSeparatorSymbolSchema,
        z.any().meta({ description: 'Determines the thousands separator symbol.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the thousands separator.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the thousands separator configuration.' })

export type ThousandSeparatorOptionsSchema = z.infer<typeof ThousandSeparatorOptionsSchema>

export const NumericSeparatorConfigurationSchema = z
  .object({
    DecimalSeparator: z
      .intersection(
        NumericSeparatorSymbolSchema,
        z.any().meta({ description: 'Determines the decimal separator.' }),
      )
      .exactOptional(),
    ThousandsSeparator: z
      .intersection(
        ThousandSeparatorOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the thousands separator configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the numeric separator configuration.' })

export type NumericSeparatorConfigurationSchema = z.infer<
  typeof NumericSeparatorConfigurationSchema
>

export const DecimalPlacesSchema = z.int().min(0).max(20)

export type DecimalPlacesSchema = z.infer<typeof DecimalPlacesSchema>

export const DecimalPlacesConfigurationSchema = z
  .object({
    DecimalPlaces: z.intersection(
      DecimalPlacesSchema,
      z.any().meta({ description: 'The values of the decimal places.' }),
    ),
  })
  .meta({ description: 'The option that determines the decimal places configuration.' })

export type DecimalPlacesConfigurationSchema = z.infer<typeof DecimalPlacesConfigurationSchema>

export const NumberScaleSchema = z.enum([
  'NONE',
  'AUTO',
  'THOUSANDS',
  'MILLIONS',
  'BILLIONS',
  'TRILLIONS',
])

export type NumberScaleSchema = z.infer<typeof NumberScaleSchema>

export const NegativeValueDisplayModeSchema = z.enum(['POSITIVE', 'NEGATIVE'])

export type NegativeValueDisplayModeSchema = z.infer<typeof NegativeValueDisplayModeSchema>

export const NegativeValueConfigurationSchema = z
  .object({
    DisplayMode: z.intersection(
      NegativeValueDisplayModeSchema,
      z
        .any()
        .meta({ description: 'Determines the display mode of the negative value configuration.' }),
    ),
  })
  .meta({ description: 'The options that determine the negative value configuration.' })

export type NegativeValueConfigurationSchema = z.infer<typeof NegativeValueConfigurationSchema>

export const NullStringSchema = z.string().min(1).max(128)

export type NullStringSchema = z.infer<typeof NullStringSchema>

export const NullValueFormatConfigurationSchema = z
  .object({
    NullString: z.intersection(
      NullStringSchema,
      z.any().meta({ description: 'Determines the null string of null values.' }),
    ),
  })
  .meta({ description: 'The options that determine the null value format configuration.' })

export type NullValueFormatConfigurationSchema = z.infer<typeof NullValueFormatConfigurationSchema>

export const NumberDisplayFormatConfigurationSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'Determines the prefix value of the number format.' }),
      )
      .exactOptional(),
    Suffix: z
      .intersection(
        SuffixSchema,
        z.any().meta({ description: 'Determines the suffix value of the number format.' }),
      )
      .exactOptional(),
    SeparatorConfiguration: z
      .intersection(
        NumericSeparatorConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the numeric separator configuration.' }),
      )
      .exactOptional(),
    DecimalPlacesConfiguration: z
      .intersection(
        DecimalPlacesConfigurationSchema,
        z
          .any()
          .meta({ description: 'The option that determines the decimal places configuration.' }),
      )
      .exactOptional(),
    NumberScale: z
      .intersection(
        NumberScaleSchema,
        z.any().meta({ description: 'Determines the number scale value of the number format.' }),
      )
      .exactOptional(),
    NegativeValueConfiguration: z
      .intersection(
        NegativeValueConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the negative value configuration.' }),
      )
      .exactOptional(),
    NullValueFormatConfiguration: z
      .intersection(
        NullValueFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the null value format configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the number display format configuration.' })

export type NumberDisplayFormatConfigurationSchema = z.infer<
  typeof NumberDisplayFormatConfigurationSchema
>

export const CurrencyCodeSchema = z.string().regex(/[A-Z]{3}/)

export type CurrencyCodeSchema = z.infer<typeof CurrencyCodeSchema>

export const CurrencyDisplayFormatConfigurationSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'Determines the prefix value of the currency format.' }),
      )
      .exactOptional(),
    Suffix: z
      .intersection(
        SuffixSchema,
        z.any().meta({ description: 'Determines the suffix value of the currency format.' }),
      )
      .exactOptional(),
    SeparatorConfiguration: z
      .intersection(
        NumericSeparatorConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the numeric separator configuration.' }),
      )
      .exactOptional(),
    Symbol: z
      .intersection(
        CurrencyCodeSchema,
        z.any().meta({ description: 'Determines the symbol for the currency format.' }),
      )
      .exactOptional(),
    DecimalPlacesConfiguration: z
      .intersection(
        DecimalPlacesConfigurationSchema,
        z
          .any()
          .meta({ description: 'The option that determines the decimal places configuration.' }),
      )
      .exactOptional(),
    NumberScale: z
      .intersection(
        NumberScaleSchema,
        z.any().meta({ description: 'Determines the number scale value for the currency format.' }),
      )
      .exactOptional(),
    NegativeValueConfiguration: z
      .intersection(
        NegativeValueConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the negative value configuration.' }),
      )
      .exactOptional(),
    NullValueFormatConfiguration: z
      .intersection(
        NullValueFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the null value format configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the currency display format configuration.' })

export type CurrencyDisplayFormatConfigurationSchema = z.infer<
  typeof CurrencyDisplayFormatConfigurationSchema
>

export const PercentageDisplayFormatConfigurationSchema = z
  .object({
    Prefix: z
      .intersection(
        PrefixSchema,
        z.any().meta({ description: 'Determines the prefix value of the percentage format.' }),
      )
      .exactOptional(),
    Suffix: z
      .intersection(
        SuffixSchema,
        z.any().meta({ description: 'Determines the suffix value of the percentage format.' }),
      )
      .exactOptional(),
    SeparatorConfiguration: z
      .intersection(
        NumericSeparatorConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the numeric separator configuration.' }),
      )
      .exactOptional(),
    DecimalPlacesConfiguration: z
      .intersection(
        DecimalPlacesConfigurationSchema,
        z
          .any()
          .meta({ description: 'The option that determines the decimal places configuration.' }),
      )
      .exactOptional(),
    NegativeValueConfiguration: z
      .intersection(
        NegativeValueConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the negative value configuration.' }),
      )
      .exactOptional(),
    NullValueFormatConfiguration: z
      .intersection(
        NullValueFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the null value format configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the percentage display format configuration.' })

export type PercentageDisplayFormatConfigurationSchema = z.infer<
  typeof PercentageDisplayFormatConfigurationSchema
>

export const NumericFormatConfigurationSchema = z
  .object({
    NumberDisplayFormatConfiguration: z
      .intersection(
        NumberDisplayFormatConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the number display format configuration.',
          }),
      )
      .exactOptional(),
    CurrencyDisplayFormatConfiguration: z
      .intersection(
        CurrencyDisplayFormatConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the currency display format configuration.',
          }),
      )
      .exactOptional(),
    PercentageDisplayFormatConfiguration: z
      .intersection(
        PercentageDisplayFormatConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the percentage display format configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The options that determine the numeric format configuration.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type NumericFormatConfigurationSchema = z.infer<typeof NumericFormatConfigurationSchema>

export const NumberFormatConfigurationSchema = z
  .object({
    FormatConfiguration: z
      .intersection(
        NumericFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the numeric format configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Formatting configuration for number fields.' })

export type NumberFormatConfigurationSchema = z.infer<typeof NumberFormatConfigurationSchema>

export const NumericalDimensionFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The column that is used in the <code>NumericalDimensionField</code>.',
        }),
    ),
    HierarchyId: z
      .intersection(HierarchyIdSchema, z.any().meta({ description: 'The custom hierarchy ID.' }))
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        NumberFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension type field with numerical type columns.' })

export type NumericalDimensionFieldSchema = z.infer<typeof NumericalDimensionFieldSchema>

export const StringFormatConfigurationSchema = z
  .object({
    NullValueFormatConfiguration: z
      .intersection(
        NullValueFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the null value format configuration.' }),
      )
      .exactOptional(),
    NumericFormatConfiguration: z
      .intersection(
        NumericFormatConfigurationSchema,
        z.any().meta({ description: 'The formatting configuration for numeric strings.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Formatting configuration for string fields.' })

export type StringFormatConfigurationSchema = z.infer<typeof StringFormatConfigurationSchema>

export const CategoricalDimensionFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The column that is used in the <code>CategoricalDimensionField</code>.',
        }),
    ),
    HierarchyId: z
      .intersection(HierarchyIdSchema, z.any().meta({ description: 'The custom hierarchy ID.' }))
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        StringFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension type field with categorical type columns..' })

export type CategoricalDimensionFieldSchema = z.infer<typeof CategoricalDimensionFieldSchema>

export const TimeGranularitySchema = z.enum([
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

export type TimeGranularitySchema = z.infer<typeof TimeGranularitySchema>

export const DateTimeFormatConfigurationSchema = z
  .object({
    DateTimeFormat: z
      .intersection(
        DateTimeFormatSchema,
        z.any().meta({ description: 'Determines the <code>DateTime</code> format.' }),
      )
      .exactOptional(),
    NullValueFormatConfiguration: z
      .intersection(
        NullValueFormatConfigurationSchema,
        z
          .any()
          .meta({ description: 'The options that determine the null value format configuration.' }),
      )
      .exactOptional(),
    NumericFormatConfiguration: z
      .intersection(
        NumericFormatConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The formatting configuration for numeric <code>DateTime</code> fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Formatting configuration for <code>DateTime</code> fields.' })

export type DateTimeFormatConfigurationSchema = z.infer<typeof DateTimeFormatConfigurationSchema>

export const DateDimensionFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({ description: 'The column that is used in the <code>DateDimensionField</code>.' }),
    ),
    DateGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The date granularity of the <code>DateDimensionField</code>. Choose one of the following options:</p> <ul> <li> <p> <code>YEAR</code> </p> </li> <li> <p> <code>QUARTER</code> </p> </li> <li> <p> <code>MONTH</code> </p> </li> <li> <p> <code>WEEK</code> </p> </li> <li> <p> <code>DAY</code> </p> </li> <li> <p> <code>HOUR</code> </p> </li> <li> <p> <code>MINUTE</code> </p> </li> <li> <p> <code>SECOND</code> </p> </li> <li> <p> <code>MILLISECOND</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    HierarchyId: z
      .intersection(HierarchyIdSchema, z.any().meta({ description: 'The custom hierarchy ID.' }))
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        DateTimeFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension type field with date type columns.' })

export type DateDimensionFieldSchema = z.infer<typeof DateDimensionFieldSchema>

export const DimensionFieldSchema = z
  .object({
    NumericalDimensionField: z
      .intersection(
        NumericalDimensionFieldSchema,
        z.any().meta({ description: 'The dimension type field with numerical type columns.' }),
      )
      .exactOptional(),
    CategoricalDimensionField: z
      .intersection(
        CategoricalDimensionFieldSchema,
        z.any().meta({ description: 'The dimension type field with categorical type columns.' }),
      )
      .exactOptional(),
    DateDimensionField: z
      .intersection(
        DateDimensionFieldSchema,
        z.any().meta({ description: 'The dimension type field with date type columns.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The dimension type field.' })

export type DimensionFieldSchema = z.infer<typeof DimensionFieldSchema>

export const DimensionFieldListSchema = z.array(DimensionFieldSchema).max(200)

export type DimensionFieldListSchema = z.infer<typeof DimensionFieldListSchema>

export const SimpleNumericalAggregationFunctionSchema = z.enum([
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

export type SimpleNumericalAggregationFunctionSchema = z.infer<
  typeof SimpleNumericalAggregationFunctionSchema
>

export const PercentileValueSchema = z.number().min(0).max(100)

export type PercentileValueSchema = z.infer<typeof PercentileValueSchema>

export const PercentileAggregationSchema = z
  .object({
    PercentileValue: z
      .intersection(
        PercentileValueSchema,
        z
          .any()
          .meta({
            description:
              'The percentile value. This value can be any numeric constant 0–100. A percentile value of 50 computes the median value of the measure.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An aggregation based on the percentile of values in a dimension or measure.',
  })

export type PercentileAggregationSchema = z.infer<typeof PercentileAggregationSchema>

export const NumericalAggregationFunctionSchema = z
  .object({
    SimpleNumericalAggregation: z
      .intersection(
        SimpleNumericalAggregationFunctionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Built-in aggregation functions for numerical values.</p> <ul> <li> <p> <code>SUM</code>: The sum of a dimension or measure. </p> </li> <li> <p> <code>AVERAGE</code>: The average of a dimension or measure.</p> </li> <li> <p> <code>MIN</code>: The minimum value of a dimension or measure.</p> </li> <li> <p> <code>MAX</code>: The maximum value of a dimension or measure.</p> </li> <li> <p> <code>COUNT</code>: The count of a dimension or measure.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: The count of distinct values in a dimension or measure.</p> </li> <li> <p> <code>VAR</code>: The variance of a dimension or measure.</p> </li> <li> <p> <code>VARP</code>: The partitioned variance of a dimension or measure.</p> </li> <li> <p> <code>STDEV</code>: The standard deviation of a dimension or measure.</p> </li> <li> <p> <code>STDEVP</code>: The partitioned standard deviation of a dimension or measure.</p> </li> <li> <p> <code>MEDIAN</code>: The median value of a dimension or measure.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PercentileAggregation: z
      .intersection(
        PercentileAggregationSchema,
        z
          .any()
          .meta({
            description:
              'An aggregation based on the percentile of values in a dimension or measure.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Aggregation for numerical values.' })

export type NumericalAggregationFunctionSchema = z.infer<typeof NumericalAggregationFunctionSchema>

export const NumericalMeasureFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The column that is used in the <code>NumericalMeasureField</code>.',
        }),
    ),
    AggregationFunction: z
      .intersection(
        NumericalAggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the measure field.' }),
      )
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        NumberFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The measure type field with numerical type columns.' })

export type NumericalMeasureFieldSchema = z.infer<typeof NumericalMeasureFieldSchema>

export const CategoricalAggregationFunctionSchema = z.enum(['COUNT', 'DISTINCT_COUNT'])

export type CategoricalAggregationFunctionSchema = z.infer<
  typeof CategoricalAggregationFunctionSchema
>

export const CategoricalMeasureFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({
          description: 'The column that is used in the <code>CategoricalMeasureField</code>.',
        }),
    ),
    AggregationFunction: z
      .intersection(
        CategoricalAggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the measure field.' }),
      )
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        StringFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The measure type field with categorical type columns.' })

export type CategoricalMeasureFieldSchema = z.infer<typeof CategoricalMeasureFieldSchema>

export const DateAggregationFunctionSchema = z.enum(['COUNT', 'DISTINCT_COUNT', 'MIN', 'MAX'])

export type DateAggregationFunctionSchema = z.infer<typeof DateAggregationFunctionSchema>

export const DateMeasureFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({ description: 'The column that is used in the <code>DateMeasureField</code>.' }),
    ),
    AggregationFunction: z
      .intersection(
        DateAggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the measure field.' }),
      )
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        DateTimeFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The measure type field with date type columns.' })

export type DateMeasureFieldSchema = z.infer<typeof DateMeasureFieldSchema>

export const ExpressionSchema = z.string().min(1).max(4096)

export type ExpressionSchema = z.infer<typeof ExpressionSchema>

export const CalculatedMeasureFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression in the table calculation.' }),
    ),
  })
  .meta({ description: 'The table calculation measure field for pivot tables.' })

export type CalculatedMeasureFieldSchema = z.infer<typeof CalculatedMeasureFieldSchema>

export const MeasureFieldSchema = z
  .object({
    NumericalMeasureField: z
      .intersection(
        NumericalMeasureFieldSchema,
        z.any().meta({ description: 'The measure type field with numerical type columns.' }),
      )
      .exactOptional(),
    CategoricalMeasureField: z
      .intersection(
        CategoricalMeasureFieldSchema,
        z.any().meta({ description: 'The measure type field with categorical type columns.' }),
      )
      .exactOptional(),
    DateMeasureField: z
      .intersection(
        DateMeasureFieldSchema,
        z.any().meta({ description: 'The measure type field with date type columns.' }),
      )
      .exactOptional(),
    CalculatedMeasureField: z
      .intersection(
        CalculatedMeasureFieldSchema,
        z.any().meta({ description: 'The calculated measure field only used in pivot tables.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The measure (metric) type field.' })

export type MeasureFieldSchema = z.infer<typeof MeasureFieldSchema>

export const MeasureFieldListSchema = z.array(MeasureFieldSchema).max(200)

export type MeasureFieldListSchema = z.infer<typeof MeasureFieldListSchema>

export const TableAggregatedFieldWellsSchema = z
  .object({
    GroupBy: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The group by field well for a pivot table. Values are grouped by group by fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The values field well for a pivot table. Values are aggregated based on group by fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field well for the table.' })

export type TableAggregatedFieldWellsSchema = z.infer<typeof TableAggregatedFieldWellsSchema>

export const FormatConfigurationSchema = z
  .object({
    StringFormatConfiguration: z
      .intersection(
        StringFormatConfigurationSchema,
        z.any().meta({ description: 'Formatting configuration for string fields.' }),
      )
      .exactOptional(),
    NumberFormatConfiguration: z
      .intersection(
        NumberFormatConfigurationSchema,
        z.any().meta({ description: 'Formatting configuration for number fields.' }),
      )
      .exactOptional(),
    DateTimeFormatConfiguration: z
      .intersection(
        DateTimeFormatConfigurationSchema,
        z.any().meta({ description: 'Formatting configuration for <code>DateTime</code> fields.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The formatting configuration for all types of field.' })

export type FormatConfigurationSchema = z.infer<typeof FormatConfigurationSchema>

export const UnaggregatedFieldSchema = z
  .object({
    FieldId: z.intersection(FieldIdSchema, z.any().meta({ description: 'The custom field ID.' })),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({ description: 'The column that is used in the <code>UnaggregatedField</code>.' }),
    ),
    FormatConfiguration: z
      .intersection(
        FormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The unaggregated field for a table.' })

export type UnaggregatedFieldSchema = z.infer<typeof UnaggregatedFieldSchema>

export const UnaggregatedFieldListSchema = z.array(UnaggregatedFieldSchema).max(200)

export type UnaggregatedFieldListSchema = z.infer<typeof UnaggregatedFieldListSchema>

export const TableUnaggregatedFieldWellsSchema = z
  .object({
    Values: z
      .intersection(
        UnaggregatedFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The values field well for a pivot table. Values are unaggregated for an unaggregated table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The unaggregated field well for the table.' })

export type TableUnaggregatedFieldWellsSchema = z.infer<typeof TableUnaggregatedFieldWellsSchema>

export const TableFieldWellsSchema = z
  .object({
    TableAggregatedFieldWells: z
      .intersection(
        TableAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field well for the table.' }),
      )
      .exactOptional(),
    TableUnaggregatedFieldWells: z
      .intersection(
        TableUnaggregatedFieldWellsSchema,
        z.any().meta({ description: 'The unaggregated field well for the table.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells for a table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type TableFieldWellsSchema = z.infer<typeof TableFieldWellsSchema>

export const SortDirectionSchema = z.enum(['ASC', 'DESC'])

export type SortDirectionSchema = z.infer<typeof SortDirectionSchema>

export const FieldSortSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The sort configuration target field.' }),
    ),
    Direction: z.intersection(
      SortDirectionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The sort direction. Choose one of the following options:</p> <ul> <li> <p> <code>ASC</code>: Ascending</p> </li> <li> <p> <code>DESC</code>: Descending</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The sort configuration for a field in a field well.' })

export type FieldSortSchema = z.infer<typeof FieldSortSchema>

export const AggregationFunctionSchema = z
  .object({
    NumericalAggregationFunction: z
      .intersection(
        NumericalAggregationFunctionSchema,
        z.any().meta({ description: 'Aggregation for numerical values.' }),
      )
      .exactOptional(),
    CategoricalAggregationFunction: z
      .intersection(
        CategoricalAggregationFunctionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Aggregation for categorical values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DateAggregationFunction: z
      .intersection(
        DateAggregationFunctionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Aggregation for date values.</p> <ul> <li> <p> <code>COUNT</code>: Aggregate by the total number of values, including duplicates.</p> </li> <li> <p> <code>DISTINCT_COUNT</code>: Aggregate by the total number of distinct values.</p> </li> <li> <p> <code>MIN</code>: Select the smallest date value.</p> </li> <li> <p> <code>MAX</code>: Select the largest date value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An aggregation function aggregates values from a dimension or measure.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type AggregationFunctionSchema = z.infer<typeof AggregationFunctionSchema>

export const ColumnSortSchema = z
  .object({
    SortBy: ColumnIdentifierSchema,
    Direction: z.intersection(
      SortDirectionSchema,
      z.any().meta({ description: 'The sort direction.' }),
    ),
    AggregationFunction: z
      .intersection(
        AggregationFunctionSchema,
        z
          .any()
          .meta({ description: 'The aggregation function that is defined in the column sort.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration for a column that is not used in a field well.' })

export type ColumnSortSchema = z.infer<typeof ColumnSortSchema>

export const FieldSortOptionsSchema = z
  .object({
    FieldSort: z
      .intersection(
        FieldSortSchema,
        z.any().meta({ description: 'The sort configuration for a field in a field well.' }),
      )
      .exactOptional(),
    ColumnSort: z
      .intersection(
        ColumnSortSchema,
        z
          .any()
          .meta({
            description: 'The sort configuration for a column that is not used in a field well.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field sort options in a chart configuration.' })

export type FieldSortOptionsSchema = z.infer<typeof FieldSortOptionsSchema>

export const RowSortListSchema = z.array(FieldSortOptionsSchema).max(100)

export type RowSortListSchema = z.infer<typeof RowSortListSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const PageNumberSchema = z.int().min(0)

export type PageNumberSchema = z.infer<typeof PageNumberSchema>

export const PaginationConfigurationSchema = z
  .object({
    PageSize: z.intersection(
      LongSchema,
      z.any().meta({ description: 'Indicates how many items render in one page.' }),
    ),
    PageNumber: z.intersection(
      PageNumberSchema,
      z.any().meta({ description: 'Indicates the page number.' }),
    ),
  })
  .meta({ description: 'The pagination configuration for a table visual or boxplot.' })

export type PaginationConfigurationSchema = z.infer<typeof PaginationConfigurationSchema>

export const TableSortConfigurationSchema = z
  .object({
    RowSort: z
      .intersection(
        RowSortListSchema,
        z.any().meta({ description: 'The field sort options for rows in the table.' }),
      )
      .exactOptional(),
    PaginationConfiguration: z
      .intersection(
        PaginationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The pagination configuration (page size, page number) for the table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration for a <code>TableVisual</code>.' })

export type TableSortConfigurationSchema = z.infer<typeof TableSortConfigurationSchema>

export const TableOrientationSchema = z.enum(['VERTICAL', 'HORIZONTAL'])

export type TableOrientationSchema = z.infer<typeof TableOrientationSchema>

export const TextWrapSchema = z.enum(['NONE', 'WRAP'])

export type TextWrapSchema = z.infer<typeof TextWrapSchema>

export const HorizontalTextAlignmentSchema = z.enum(['LEFT', 'CENTER', 'RIGHT', 'AUTO'])

export type HorizontalTextAlignmentSchema = z.infer<typeof HorizontalTextAlignmentSchema>

export const VerticalTextAlignmentSchema = z.enum(['TOP', 'MIDDLE', 'BOTTOM'])

export type VerticalTextAlignmentSchema = z.infer<typeof VerticalTextAlignmentSchema>

export const TableFieldHeightSchema = z.int().min(8).max(500)

export type TableFieldHeightSchema = z.infer<typeof TableFieldHeightSchema>

export const TableBorderThicknessSchema = z.int().min(1).max(4)

export type TableBorderThicknessSchema = z.infer<typeof TableBorderThicknessSchema>

export const TableBorderStyleSchema = z.enum(['NONE', 'SOLID'])

export type TableBorderStyleSchema = z.infer<typeof TableBorderStyleSchema>

export const TableBorderOptionsSchema = z
  .object({
    Color: z
      .intersection(HexColorSchema, z.any().meta({ description: 'The color of a table border.' }))
      .exactOptional(),
    Thickness: z
      .intersection(
        TableBorderThicknessSchema,
        z.any().meta({ description: 'The thickness of a table border.' }),
      )
      .exactOptional(),
    Style: z
      .intersection(
        TableBorderStyleSchema,
        z.any().meta({ description: 'The style (none, solid) of a table border.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The border options for a table border.' })

export type TableBorderOptionsSchema = z.infer<typeof TableBorderOptionsSchema>

export const TableSideBorderOptionsSchema = z
  .object({
    InnerVertical: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the inner vertical border.' }),
      )
      .exactOptional(),
    InnerHorizontal: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the inner horizontal border.' }),
      )
      .exactOptional(),
    Left: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the left border.' }),
      )
      .exactOptional(),
    Right: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the right border.' }),
      )
      .exactOptional(),
    Top: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the top border.' }),
      )
      .exactOptional(),
    Bottom: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'The table border options of the bottom border.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The side border options for a table.' })

export type TableSideBorderOptionsSchema = z.infer<typeof TableSideBorderOptionsSchema>

export const GlobalTableBorderOptionsSchema = z
  .object({
    UniformBorder: z
      .intersection(
        TableBorderOptionsSchema,
        z.any().meta({ description: 'Determines the options for uniform border.' }),
      )
      .exactOptional(),
    SideSpecificBorder: z
      .intersection(
        TableSideBorderOptionsSchema,
        z.any().meta({ description: 'Determines the options for side specific border.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the border options for a table visual.' })

export type GlobalTableBorderOptionsSchema = z.infer<typeof GlobalTableBorderOptionsSchema>

export const TableCellStyleSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the table cells.' }),
      )
      .exactOptional(),
    FontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z.any().meta({ description: 'The font configuration of the table cells.' }),
      )
      .exactOptional(),
    TextWrap: z
      .intersection(
        TextWrapSchema,
        z.any().meta({ description: 'The text wrap (none, wrap) for the table cells.' }),
      )
      .exactOptional(),
    HorizontalTextAlignment: z
      .intersection(
        HorizontalTextAlignmentSchema,
        z
          .any()
          .meta({
            description:
              'The horizontal text alignment (left, center, right, auto) for the table cells.',
          }),
      )
      .exactOptional(),
    VerticalTextAlignment: z
      .intersection(
        VerticalTextAlignmentSchema,
        z
          .any()
          .meta({
            description: 'The vertical text alignment (top, middle, bottom) for the table cells.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The background color for the table cells.' }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        TableFieldHeightSchema,
        z.any().meta({ description: 'The height color for the table cells.' }),
      )
      .exactOptional(),
    Border: z
      .intersection(
        GlobalTableBorderOptionsSchema,
        z.any().meta({ description: 'The borders for the table cells.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The table cell style for a cell in pivot table or table visual.' })

export type TableCellStyleSchema = z.infer<typeof TableCellStyleSchema>

export const WidgetStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type WidgetStatusSchema = z.infer<typeof WidgetStatusSchema>

export const RowAlternateColorListSchema = z.array(HexColorSchema).max(1)

export type RowAlternateColorListSchema = z.infer<typeof RowAlternateColorListSchema>

export const RowAlternateColorOptionsSchema = z
  .object({
    Status: z
      .intersection(
        WidgetStatusSchema,
        z.any().meta({ description: 'Determines the widget status.' }),
      )
      .exactOptional(),
    RowAlternateColors: z
      .intersection(
        RowAlternateColorListSchema,
        z.any().meta({ description: 'Determines the list of row alternate colors.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the row alternate color options.' })

export type RowAlternateColorOptionsSchema = z.infer<typeof RowAlternateColorOptionsSchema>

export const TableOptionsSchema = z
  .object({
    Orientation: z
      .intersection(
        TableOrientationSchema,
        z.any().meta({ description: 'The orientation (vertical, horizontal) for a table.' }),
      )
      .exactOptional(),
    HeaderStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of a table header.' }),
      )
      .exactOptional(),
    CellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of table cells.' }),
      )
      .exactOptional(),
    RowAlternateColorOptions: z
      .intersection(
        RowAlternateColorOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The row alternate color options (widget status, row alternate colors) for a table.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The table options for a table visual.' })

export type TableOptionsSchema = z.infer<typeof TableOptionsSchema>

export const TableTotalsPlacementSchema = z.enum(['START', 'END'])

export type TableTotalsPlacementSchema = z.infer<typeof TableTotalsPlacementSchema>

export const TableTotalsScrollStatusSchema = z.enum(['PINNED', 'SCROLLED'])

export type TableTotalsScrollStatusSchema = z.infer<typeof TableTotalsScrollStatusSchema>

export const TotalOptionsSchema = z
  .object({
    TotalsVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility configuration for the total cells.' }),
      )
      .exactOptional(),
    Placement: z
      .intersection(
        TableTotalsPlacementSchema,
        z.any().meta({ description: 'The placement (start, end) for the total cells.' }),
      )
      .exactOptional(),
    ScrollStatus: z
      .intersection(
        TableTotalsScrollStatusSchema,
        z.any().meta({ description: 'The scroll status (pinned, scrolled) for the total cells.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom label string for the total cells.' }),
      )
      .exactOptional(),
    TotalCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'Cell styling options for the total cells.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The total options for a table visual.' })

export type TotalOptionsSchema = z.infer<typeof TotalOptionsSchema>

export const PixelLengthSchema = z
  .string()
  .meta({ description: 'String based length that is composed of value and unit in px' })

export type PixelLengthSchema = z.infer<typeof PixelLengthSchema>

export const CustomLabelSchema = z.string().min(1).max(2048)

export type CustomLabelSchema = z.infer<typeof CustomLabelSchema>

export const URLTargetConfigurationSchema = z.enum(['NEW_TAB', 'NEW_WINDOW', 'SAME_TAB'])

export type URLTargetConfigurationSchema = z.infer<typeof URLTargetConfigurationSchema>

export const TableFieldCustomTextContentSchema = z
  .object({
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The string value of the custom text content for the table URL link content.',
          }),
      )
      .exactOptional(),
    FontConfiguration: z.intersection(
      FontConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The font configuration of the custom text content for the table URL link content.',
        }),
    ),
  })
  .meta({
    description:
      'The custom text content (value, font configuration) for the table link content configuration.',
  })

export type TableFieldCustomTextContentSchema = z.infer<typeof TableFieldCustomTextContentSchema>

export const TableFieldIconSetTypeSchema = z.literal('LINK')

export type TableFieldIconSetTypeSchema = z.infer<typeof TableFieldIconSetTypeSchema>

export const TableFieldCustomIconContentSchema = z
  .object({
    Icon: z
      .intersection(
        TableFieldIconSetTypeSchema,
        z
          .any()
          .meta({
            description:
              'The icon set type (link) of the custom icon content for table URL link content.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The custom icon content for the table link content configuration.' })

export type TableFieldCustomIconContentSchema = z.infer<typeof TableFieldCustomIconContentSchema>

export const TableFieldLinkContentConfigurationSchema = z
  .object({
    CustomTextContent: z
      .intersection(
        TableFieldCustomTextContentSchema,
        z
          .any()
          .meta({
            description:
              'The custom text content (value, font configuration) for the table link content configuration.',
          }),
      )
      .exactOptional(),
    CustomIconContent: z
      .intersection(
        TableFieldCustomIconContentSchema,
        z
          .any()
          .meta({
            description: 'The custom icon content for the table link content configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The URL content (text, icon) for the table link configuration.' })

export type TableFieldLinkContentConfigurationSchema = z.infer<
  typeof TableFieldLinkContentConfigurationSchema
>

export const TableFieldLinkConfigurationSchema = z
  .object({
    Target: z.intersection(
      URLTargetConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The URL target (new tab, new window, same tab) for the table link configuration.',
        }),
    ),
    Content: z.intersection(
      TableFieldLinkContentConfigurationSchema,
      z
        .any()
        .meta({ description: 'The URL content (text, icon) for the table link configuration.' }),
    ),
  })
  .meta({ description: 'The link configuration of a table field URL.' })

export type TableFieldLinkConfigurationSchema = z.infer<typeof TableFieldLinkConfigurationSchema>

export const TableCellImageScalingConfigurationSchema = z.enum([
  'FIT_TO_CELL_HEIGHT',
  'FIT_TO_CELL_WIDTH',
  'DO_NOT_SCALE',
])

export type TableCellImageScalingConfigurationSchema = z.infer<
  typeof TableCellImageScalingConfigurationSchema
>

export const TableCellImageSizingConfigurationSchema = z
  .object({
    TableCellImageScalingConfiguration: z
      .intersection(
        TableCellImageScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The cell scaling configuration of the sizing options for the table image configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sizing options for the table image configuration.' })

export type TableCellImageSizingConfigurationSchema = z.infer<
  typeof TableCellImageSizingConfigurationSchema
>

export const TableFieldImageConfigurationSchema = z
  .object({
    SizingOptions: z
      .intersection(
        TableCellImageSizingConfigurationSchema,
        z.any().meta({ description: 'The sizing options for the table image configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The image configuration of a table field URL.' })

export type TableFieldImageConfigurationSchema = z.infer<typeof TableFieldImageConfigurationSchema>

export const TableFieldURLConfigurationSchema = z
  .object({
    LinkConfiguration: z
      .intersection(
        TableFieldLinkConfigurationSchema,
        z.any().meta({ description: 'The link configuration of a table field URL.' }),
      )
      .exactOptional(),
    ImageConfiguration: z
      .intersection(
        TableFieldImageConfigurationSchema,
        z.any().meta({ description: 'The image configuration of a table field URL.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The URL configuration for a table field.' })

export type TableFieldURLConfigurationSchema = z.infer<typeof TableFieldURLConfigurationSchema>

export const TableFieldOptionSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID for a table field.' }),
    ),
    Width: z
      .intersection(
        PixelLengthSchema,
        z.any().meta({ description: 'The width for a table field.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(
        CustomLabelSchema,
        z.any().meta({ description: 'The custom label for a table field.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of a table field.' }),
      )
      .exactOptional(),
    URLStyling: z
      .intersection(
        TableFieldURLConfigurationSchema,
        z.any().meta({ description: 'The URL configuration for a table field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for a table field.' })

export type TableFieldOptionSchema = z.infer<typeof TableFieldOptionSchema>

export const TableFieldOptionListSchema = z.array(TableFieldOptionSchema).max(100)

export type TableFieldOptionListSchema = z.infer<typeof TableFieldOptionListSchema>

export const FieldOrderListSchema = z.array(FieldIdSchema).max(100)

export type FieldOrderListSchema = z.infer<typeof FieldOrderListSchema>

export const TableFieldOptionsSchema = z
  .object({
    SelectedFieldOptions: z
      .intersection(
        TableFieldOptionListSchema,
        z.any().meta({ description: 'The selected field options for the table field options.' }),
      )
      .exactOptional(),
    Order: z
      .intersection(
        FieldOrderListSchema,
        z
          .any()
          .meta({ description: 'The order of field IDs of the field options for a table visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field options for a table visual.' })

export type TableFieldOptionsSchema = z.infer<typeof TableFieldOptionsSchema>

export const TablePaginatedReportOptionsSchema = z
  .object({
    VerticalOverflowVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of printing table overflow across pages.' }),
      )
      .exactOptional(),
    OverflowColumnHeaderVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of repeating header rows on each page.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The paginated report options for a table visual.' })

export type TablePaginatedReportOptionsSchema = z.infer<typeof TablePaginatedReportOptionsSchema>

export const DataBarsOptionsSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID for the data bars options.' }),
    ),
    PositiveColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color of the positive data bar.' }),
      )
      .exactOptional(),
    NegativeColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color of the negative data bar.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for data bars.' })

export type DataBarsOptionsSchema = z.infer<typeof DataBarsOptionsSchema>

export const TableInlineVisualizationSchema = z
  .object({
    DataBars: z
      .intersection(
        DataBarsOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the inline visualization of the data bars within a chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The inline visualization of a specific type to display within a chart.' })

export type TableInlineVisualizationSchema = z.infer<typeof TableInlineVisualizationSchema>

export const TableInlineVisualizationListSchema = z.array(TableInlineVisualizationSchema).max(200)

export type TableInlineVisualizationListSchema = z.infer<typeof TableInlineVisualizationListSchema>

export const TableConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        TableFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        TableSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration for a <code>TableVisual</code>.' }),
      )
      .exactOptional(),
    TableOptions: z
      .intersection(
        TableOptionsSchema,
        z.any().meta({ description: 'The table options for a table visual.' }),
      )
      .exactOptional(),
    TotalOptions: z
      .intersection(
        TotalOptionsSchema,
        z.any().meta({ description: 'The total options for a table visual.' }),
      )
      .exactOptional(),
    FieldOptions: z
      .intersection(
        TableFieldOptionsSchema,
        z.any().meta({ description: 'The field options for a table visual.' }),
      )
      .exactOptional(),
    PaginatedReportOptions: z
      .intersection(
        TablePaginatedReportOptionsSchema,
        z.any().meta({ description: 'The paginated report options for a table visual.' }),
      )
      .exactOptional(),
    TableInlineVisualizations: z
      .intersection(
        TableInlineVisualizationListSchema,
        z
          .any()
          .meta({
            description: 'A collection of inline visualizations to display within a chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a <code>TableVisual</code>.' })

export type TableConfigurationSchema = z.infer<typeof TableConfigurationSchema>

export const ConditionalFormattingSolidColorSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The expression that determines the formatting configuration for solid color.',
        }),
    ),
    Color: z
      .intersection(HexColorSchema, z.any().meta({ description: 'Determines the color.' }))
      .exactOptional(),
  })
  .meta({ description: 'Formatting configuration for solid color.' })

export type ConditionalFormattingSolidColorSchema = z.infer<
  typeof ConditionalFormattingSolidColorSchema
>

export const GradientStopSchema = z
  .object({
    GradientOffset: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'Determines gradient offset value.' }),
    ),
    DataValue: z
      .intersection(DoubleSchema, z.any().meta({ description: 'Determines the data value.' }))
      .exactOptional(),
    Color: z
      .intersection(HexColorSchema, z.any().meta({ description: 'Determines the color.' }))
      .exactOptional(),
  })
  .meta({ description: 'Determines the gradient stop configuration.' })

export type GradientStopSchema = z.infer<typeof GradientStopSchema>

export const GradientStopListSchema = z.array(GradientStopSchema).max(100)

export type GradientStopListSchema = z.infer<typeof GradientStopListSchema>

export const GradientColorSchema = z
  .object({
    Stops: z
      .intersection(
        GradientStopListSchema,
        z.any().meta({ description: 'The list of gradient color stops.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the gradient color settings.' })

export type GradientColorSchema = z.infer<typeof GradientColorSchema>

export const ConditionalFormattingGradientColorSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The expression that determines the formatting configuration for gradient color.',
        }),
    ),
    Color: z.intersection(
      GradientColorSchema,
      z.any().meta({ description: 'Determines the color.' }),
    ),
  })
  .meta({ description: 'Formatting configuration for gradient color.' })

export type ConditionalFormattingGradientColorSchema = z.infer<
  typeof ConditionalFormattingGradientColorSchema
>

export const ConditionalFormattingColorSchema = z
  .object({
    Solid: z
      .intersection(
        ConditionalFormattingSolidColorSchema,
        z.any().meta({ description: 'Formatting configuration for solid color.' }),
      )
      .exactOptional(),
    Gradient: z
      .intersection(
        ConditionalFormattingGradientColorSchema,
        z.any().meta({ description: 'Formatting configuration for gradient color.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The formatting configuration for the color.' })

export type ConditionalFormattingColorSchema = z.infer<typeof ConditionalFormattingColorSchema>

export const ConditionalFormattingIconSetTypeSchema = z.enum([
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

export type ConditionalFormattingIconSetTypeSchema = z.infer<
  typeof ConditionalFormattingIconSetTypeSchema
>

export const ConditionalFormattingIconSetSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The expression that determines the formatting configuration for the icon set.',
        }),
    ),
    IconSetType: z
      .intersection(
        ConditionalFormattingIconSetTypeSchema,
        z.any().meta({ description: 'Determines the icon set type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Formatting configuration for icon set.' })

export type ConditionalFormattingIconSetSchema = z.infer<typeof ConditionalFormattingIconSetSchema>

export const IconSchema = z.enum([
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

export type IconSchema = z.infer<typeof IconSchema>

export const UnicodeIconSchema = z.string().regex(/^[^\u0000-\u00FF]$/)

export type UnicodeIconSchema = z.infer<typeof UnicodeIconSchema>

export const ConditionalFormattingCustomIconOptionsSchema = z
  .object({
    Icon: z
      .intersection(IconSchema, z.any().meta({ description: 'Determines the type of icon.' }))
      .exactOptional(),
    UnicodeIcon: z
      .intersection(
        UnicodeIconSchema,
        z.any().meta({ description: 'Determines the Unicode icon type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Custom icon options for an icon set.' })

export type ConditionalFormattingCustomIconOptionsSchema = z.infer<
  typeof ConditionalFormattingCustomIconOptionsSchema
>

export const ConditionalFormattingIconDisplayOptionSchema = z.literal('ICON_ONLY')

export type ConditionalFormattingIconDisplayOptionSchema = z.infer<
  typeof ConditionalFormattingIconDisplayOptionSchema
>

export const ConditionalFormattingIconDisplayConfigurationSchema = z
  .object({
    IconDisplayOption: z
      .intersection(
        ConditionalFormattingIconDisplayOptionSchema,
        z.any().meta({ description: 'Determines the icon display configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the icon display configuration.' })

export type ConditionalFormattingIconDisplayConfigurationSchema = z.infer<
  typeof ConditionalFormattingIconDisplayConfigurationSchema
>

export const ConditionalFormattingCustomIconConditionSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({ description: 'The expression that determines the condition of the icon set.' }),
    ),
    IconOptions: z.intersection(
      ConditionalFormattingCustomIconOptionsSchema,
      z.any().meta({ description: 'Custom icon options for an icon set.' }),
    ),
    Color: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'Determines the color of the icon.' }),
      )
      .exactOptional(),
    DisplayConfiguration: z
      .intersection(
        ConditionalFormattingIconDisplayConfigurationSchema,
        z.any().meta({ description: 'Determines the icon display configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the custom condition for an icon set.' })

export type ConditionalFormattingCustomIconConditionSchema = z.infer<
  typeof ConditionalFormattingCustomIconConditionSchema
>

export const ConditionalFormattingIconSchema = z
  .object({
    IconSet: z
      .intersection(
        ConditionalFormattingIconSetSchema,
        z.any().meta({ description: 'Formatting configuration for icon set.' }),
      )
      .exactOptional(),
    CustomCondition: z
      .intersection(
        ConditionalFormattingCustomIconConditionSchema,
        z.any().meta({ description: 'Determines the custom condition for an icon set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The formatting configuration for the icon.' })

export type ConditionalFormattingIconSchema = z.infer<typeof ConditionalFormattingIconSchema>

export const TextConditionalFormatSchema = z
  .object({
    BackgroundColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z.any().meta({ description: 'The conditional formatting for the text background color.' }),
      )
      .exactOptional(),
    TextColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z.any().meta({ description: 'The conditional formatting for the text color.' }),
      )
      .exactOptional(),
    Icon: z
      .intersection(
        ConditionalFormattingIconSchema,
        z.any().meta({ description: 'The conditional formatting for the icon.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting for the text.' })

export type TextConditionalFormatSchema = z.infer<typeof TextConditionalFormatSchema>

export const TableCellConditionalFormattingSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID of the cell for conditional formatting.' }),
    ),
    TextFormat: z
      .intersection(
        TextConditionalFormatSchema,
        z.any().meta({ description: 'The text format of the cell for conditional formatting.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The cell conditional formatting option for a table.' })

export type TableCellConditionalFormattingSchema = z.infer<
  typeof TableCellConditionalFormattingSchema
>

export const TableRowConditionalFormattingSchema = z
  .object({
    BackgroundColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z
          .any()
          .meta({
            description:
              'The conditional formatting color (solid, gradient) of the background for a table row.',
          }),
      )
      .exactOptional(),
    TextColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z
          .any()
          .meta({
            description:
              'The conditional formatting color (solid, gradient) of the text for a table row.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting of a table row.' })

export type TableRowConditionalFormattingSchema = z.infer<
  typeof TableRowConditionalFormattingSchema
>

export const TableConditionalFormattingOptionSchema = z
  .object({
    Cell: z
      .intersection(
        TableCellConditionalFormattingSchema,
        z.any().meta({ description: 'The cell conditional formatting option for a table.' }),
      )
      .exactOptional(),
    Row: z
      .intersection(
        TableRowConditionalFormattingSchema,
        z.any().meta({ description: 'The row conditional formatting option for a table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Conditional formatting options for a <code>PivotTableVisual</code>.' })

export type TableConditionalFormattingOptionSchema = z.infer<
  typeof TableConditionalFormattingOptionSchema
>

export const TableConditionalFormattingOptionListSchema = z
  .array(TableConditionalFormattingOptionSchema)
  .max(100)

export type TableConditionalFormattingOptionListSchema = z.infer<
  typeof TableConditionalFormattingOptionListSchema
>

export const TableConditionalFormattingSchema = z
  .object({
    ConditionalFormattingOptions: z
      .intersection(
        TableConditionalFormattingOptionListSchema,
        z
          .any()
          .meta({
            description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting for a <code>PivotTableVisual</code>.' })

export type TableConditionalFormattingSchema = z.infer<typeof TableConditionalFormattingSchema>

export const VisualCustomActionNameSchema = z.string().min(1).max(256)

export type VisualCustomActionNameSchema = z.infer<typeof VisualCustomActionNameSchema>

export const VisualCustomActionTriggerSchema = z.enum(['DATA_POINT_CLICK', 'DATA_POINT_MENU'])

export type VisualCustomActionTriggerSchema = z.infer<typeof VisualCustomActionTriggerSchema>

export const SelectedFieldListSchema = z.array(FieldIdSchema).min(1).max(20)

export type SelectedFieldListSchema = z.infer<typeof SelectedFieldListSchema>

export const SelectedFieldOptionsSchema = z.literal('ALL_FIELDS')

export type SelectedFieldOptionsSchema = z.infer<typeof SelectedFieldOptionsSchema>

export const FilterOperationSelectedFieldsConfigurationSchema = z
  .object({
    SelectedFields: z
      .intersection(
        SelectedFieldListSchema,
        z
          .any()
          .meta({
            description:
              'Chooses the fields that are filtered in <code>CustomActionFilterOperation</code>.',
          }),
      )
      .exactOptional(),
    SelectedFieldOptions: z
      .intersection(
        SelectedFieldOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A structure that contains the options that choose which fields are filtered in the <code>CustomActionFilterOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_FIELDS</code>: Applies the filter operation to all fields.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration of selected fields in the<code>CustomActionFilterOperation</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilterOperationSelectedFieldsConfigurationSchema = z.infer<
  typeof FilterOperationSelectedFieldsConfigurationSchema
>

export const TargetVisualListSchema = z.array(ShortRestrictiveResourceIdSchema).min(1).max(30)

export type TargetVisualListSchema = z.infer<typeof TargetVisualListSchema>

export const TargetVisualOptionsSchema = z.literal('ALL_VISUALS')

export type TargetVisualOptionsSchema = z.infer<typeof TargetVisualOptionsSchema>

export const SameSheetTargetVisualConfigurationSchema = z
  .object({
    TargetVisuals: z
      .intersection(
        TargetVisualListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the target visual IDs that are located in the same sheet of the analysis.',
          }),
      )
      .exactOptional(),
    TargetVisualOptions: z
      .intersection(
        TargetVisualOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The options that choose the target visual in the same sheet.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>ALL_VISUALS</code>: Applies the filter operation to all visuals in the same sheet.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration of the same-sheet target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type SameSheetTargetVisualConfigurationSchema = z.infer<
  typeof SameSheetTargetVisualConfigurationSchema
>

export const FilterOperationTargetVisualsConfigurationSchema = z
  .object({
    SameSheetTargetVisualConfiguration: z
      .intersection(
        SameSheetTargetVisualConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of the same-sheet target visuals that you want to be filtered.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration of target visuals that you want to be filtered.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilterOperationTargetVisualsConfigurationSchema = z.infer<
  typeof FilterOperationTargetVisualsConfigurationSchema
>

export const CustomActionFilterOperationSchema = z
  .object({
    SelectedFieldsConfiguration: z.intersection(
      FilterOperationSelectedFieldsConfigurationSchema,
      z.any().meta({ description: 'The configuration that chooses the fields to be filtered.' }),
    ),
    TargetVisualsConfiguration: z.intersection(
      FilterOperationTargetVisualsConfigurationSchema,
      z
        .any()
        .meta({ description: 'The configuration that chooses the target visuals to be filtered.' }),
    ),
  })
  .meta({
    description:
      'The filter operation that filters data included in a visual or in an entire sheet.',
  })

export type CustomActionFilterOperationSchema = z.infer<typeof CustomActionFilterOperationSchema>

export const LocalNavigationConfigurationSchema = z
  .object({
    TargetSheetId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'The sheet that is targeted for navigation in the same analysis.' }),
    ),
  })
  .meta({
    description: 'The navigation configuration for <code>CustomActionNavigationOperation</code>.',
  })

export type LocalNavigationConfigurationSchema = z.infer<typeof LocalNavigationConfigurationSchema>

export const CustomActionNavigationOperationSchema = z
  .object({
    LocalNavigationConfiguration: z
      .intersection(
        LocalNavigationConfigurationSchema,
        z.any().meta({ description: 'The configuration that chooses the navigation target.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The navigation operation that navigates between different sheets in the same analysis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type CustomActionNavigationOperationSchema = z.infer<
  typeof CustomActionNavigationOperationSchema
>

export const URLOperationTemplateSchema = z.string().min(1).max(2048)

export type URLOperationTemplateSchema = z.infer<typeof URLOperationTemplateSchema>

export const CustomActionURLOperationSchema = z
  .object({
    URLTemplate: z.intersection(
      URLOperationTemplateSchema,
      z.any().meta({ description: 'THe URL link of the <code>CustomActionURLOperation</code>.' }),
    ),
    URLTarget: z.intersection(
      URLTargetConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The target of the <code>CustomActionURLOperation</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>NEW_TAB</code>: Opens the target URL in a new browser tab.</p> </li> <li> <p> <code>NEW_WINDOW</code>: Opens the target URL in a new browser window.</p> </li> <li> <p> <code>SAME_TAB</code>: Opens the target URL in the same browser tab.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The URL operation that opens a link to another webpage.' })

export type CustomActionURLOperationSchema = z.infer<typeof CustomActionURLOperationSchema>

export const BooleanObjectSchema = z.boolean()

export type BooleanObjectSchema = z.infer<typeof BooleanObjectSchema>

export const SensitiveStringObjectSchema = z.string()

export type SensitiveStringObjectSchema = z.infer<typeof SensitiveStringObjectSchema>

export const StringDefaultValueListSchema = z.array(SensitiveStringObjectSchema).max(50000)

export type StringDefaultValueListSchema = z.infer<typeof StringDefaultValueListSchema>

export const SensitiveLongObjectSchema = z.int()

export type SensitiveLongObjectSchema = z.infer<typeof SensitiveLongObjectSchema>

export const IntegerDefaultValueListSchema = z.array(SensitiveLongObjectSchema).max(50000)

export type IntegerDefaultValueListSchema = z.infer<typeof IntegerDefaultValueListSchema>

export const SensitiveDoubleObjectSchema = z.number()

export type SensitiveDoubleObjectSchema = z.infer<typeof SensitiveDoubleObjectSchema>

export const DecimalDefaultValueListSchema = z.array(SensitiveDoubleObjectSchema).max(50000)

export type DecimalDefaultValueListSchema = z.infer<typeof DecimalDefaultValueListSchema>

export const DateTimeDefaultValueListSchema = z.array(SensitiveTimestampSchema).max(50000)

export type DateTimeDefaultValueListSchema = z.infer<typeof DateTimeDefaultValueListSchema>

export const CustomParameterValuesSchema = z
  .object({
    StringValues: z
      .intersection(
        StringDefaultValueListSchema,
        z.any().meta({ description: 'A list of string-type parameter values.' }),
      )
      .exactOptional(),
    IntegerValues: z
      .intersection(
        IntegerDefaultValueListSchema,
        z.any().meta({ description: 'A list of integer-type parameter values.' }),
      )
      .exactOptional(),
    DecimalValues: z
      .intersection(
        DecimalDefaultValueListSchema,
        z.any().meta({ description: 'A list of decimal-type parameter values.' }),
      )
      .exactOptional(),
    DateTimeValues: z
      .intersection(
        DateTimeDefaultValueListSchema,
        z.any().meta({ description: 'A list of datetime-type parameter values.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The customized parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type CustomParameterValuesSchema = z.infer<typeof CustomParameterValuesSchema>

export const CustomValuesConfigurationSchema = z
  .object({
    IncludeNullValue: z
      .intersection(
        BooleanObjectSchema,
        z.any().meta({ description: 'Includes the null value in custom action parameter values.' }),
      )
      .exactOptional(),
    CustomValues: CustomParameterValuesSchema,
  })
  .meta({
    description:
      'The configuration of custom values for the destination parameter in <code>DestinationParameterValueConfiguration</code>.',
  })

export type CustomValuesConfigurationSchema = z.infer<typeof CustomValuesConfigurationSchema>

export const SelectAllValueOptionsSchema = z.literal('ALL_VALUES')

export type SelectAllValueOptionsSchema = z.infer<typeof SelectAllValueOptionsSchema>

export const DestinationParameterValueConfigurationSchema = z
  .object({
    CustomValuesConfiguration: z
      .intersection(
        CustomValuesConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration of custom values for destination parameter in <code>DestinationParameterValueConfiguration</code>.',
          }),
      )
      .exactOptional(),
    SelectAllValueOptions: z
      .intersection(
        SelectAllValueOptionsSchema,
        z.any().meta({ description: 'The configuration that selects all options.' }),
      )
      .exactOptional(),
    SourceParameterName: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The source parameter name of the destination parameter.' }),
      )
      .exactOptional(),
    SourceField: z
      .intersection(
        FieldIdSchema,
        z.any().meta({ description: 'The source field ID of the destination parameter.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration of destination parameter values.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type DestinationParameterValueConfigurationSchema = z.infer<
  typeof DestinationParameterValueConfigurationSchema
>

export const SetParameterValueConfigurationSchema = z
  .object({
    DestinationParameterName: z.intersection(
      ParameterNameSchema,
      z
        .any()
        .meta({
          description:
            'The destination parameter name of the <code>SetParameterValueConfiguration</code>.',
        }),
    ),
    Value: DestinationParameterValueConfigurationSchema,
  })
  .meta({ description: 'The configuration of adding parameters in action.' })

export type SetParameterValueConfigurationSchema = z.infer<
  typeof SetParameterValueConfigurationSchema
>

export const SetParameterValueConfigurationListSchema = z
  .array(SetParameterValueConfigurationSchema)
  .min(1)
  .max(200)

export type SetParameterValueConfigurationListSchema = z.infer<
  typeof SetParameterValueConfigurationListSchema
>

export const CustomActionSetParametersOperationSchema = z
  .object({
    ParameterValueConfigurations: z.intersection(
      SetParameterValueConfigurationListSchema,
      z.any().meta({ description: 'The parameter that determines the value configuration.' }),
    ),
  })
  .meta({ description: 'The set parameter operation that sets parameters in custom action.' })

export type CustomActionSetParametersOperationSchema = z.infer<
  typeof CustomActionSetParametersOperationSchema
>

export const VisualCustomActionOperationSchema = z
  .object({
    FilterOperation: z
      .intersection(
        CustomActionFilterOperationSchema,
        z
          .any()
          .meta({
            description:
              'The filter operation that filters data included in a visual or in an entire sheet.',
          }),
      )
      .exactOptional(),
    NavigationOperation: z
      .intersection(
        CustomActionNavigationOperationSchema,
        z
          .any()
          .meta({
            description:
              'The navigation operation that navigates between different sheets in the same analysis.',
          }),
      )
      .exactOptional(),
    URLOperation: z
      .intersection(
        CustomActionURLOperationSchema,
        z.any().meta({ description: 'The URL operation that opens a link to another webpage.' }),
      )
      .exactOptional(),
    SetParametersOperation: z
      .intersection(
        CustomActionSetParametersOperationSchema,
        z
          .any()
          .meta({
            description: 'The set parameter operation that sets parameters in custom action.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The operation that is defined by the custom action.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type VisualCustomActionOperationSchema = z.infer<typeof VisualCustomActionOperationSchema>

export const VisualCustomActionOperationListSchema = z
  .array(VisualCustomActionOperationSchema)
  .min(1)
  .max(2)

export type VisualCustomActionOperationListSchema = z.infer<
  typeof VisualCustomActionOperationListSchema
>

export const VisualCustomActionSchema = z
  .object({
    CustomActionId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the <code>VisualCustomAction</code>.' }),
    ),
    Name: z.intersection(
      VisualCustomActionNameSchema,
      z.any().meta({ description: 'The name of the <code>VisualCustomAction</code>.' }),
    ),
    Status: z
      .intersection(
        WidgetStatusSchema,
        z.any().meta({ description: 'The status of the <code>VisualCustomAction</code>.' }),
      )
      .exactOptional(),
    Trigger: z.intersection(
      VisualCustomActionTriggerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The trigger of the <code>VisualCustomAction</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DATA_POINT_CLICK</code>: Initiates a custom action by a left pointer click on a data point.</p> </li> <li> <p> <code>DATA_POINT_MENU</code>: Initiates a custom action by right pointer click from the menu.</p> </li> </ul>',
        }),
    ),
    ActionOperations: z.intersection(
      VisualCustomActionOperationListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of <code>VisualCustomActionOperations</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
        }),
    ),
  })
  .meta({ description: 'A custom action defined on a visual.' })

export type VisualCustomActionSchema = z.infer<typeof VisualCustomActionSchema>

export const VisualCustomActionListSchema = z.array(VisualCustomActionSchema).max(10)

export type VisualCustomActionListSchema = z.infer<typeof VisualCustomActionListSchema>

export const TableVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        TableConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    ConditionalFormatting: z
      .intersection(
        TableConditionalFormattingSchema,
        z
          .any()
          .meta({ description: 'The conditional formatting for a <code>PivotTableVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type TableVisualSchema = z.infer<typeof TableVisualSchema>

export const PivotTableDimensionListSchema = z.array(DimensionFieldSchema).max(40)

export type PivotTableDimensionListSchema = z.infer<typeof PivotTableDimensionListSchema>

export const PivotMeasureFieldListSchema = z.array(MeasureFieldSchema).max(40)

export type PivotMeasureFieldListSchema = z.infer<typeof PivotMeasureFieldListSchema>

export const PivotTableAggregatedFieldWellsSchema = z
  .object({
    Rows: z
      .intersection(
        PivotTableDimensionListSchema,
        z
          .any()
          .meta({
            description:
              'The rows field well for a pivot table. Values are grouped by rows fields.',
          }),
      )
      .exactOptional(),
    Columns: z
      .intersection(
        PivotTableDimensionListSchema,
        z
          .any()
          .meta({
            description:
              'The columns field well for a pivot table. Values are grouped by columns fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        PivotMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The values field well for a pivot table. Values are aggregated based on rows and columns fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field well for the pivot table.' })

export type PivotTableAggregatedFieldWellsSchema = z.infer<
  typeof PivotTableAggregatedFieldWellsSchema
>

export const PivotTableFieldWellsSchema = z
  .object({
    PivotTableAggregatedFieldWells: z
      .intersection(
        PivotTableAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field well for the pivot table.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells for a pivot table visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type PivotTableFieldWellsSchema = z.infer<typeof PivotTableFieldWellsSchema>

export const FieldValueSchema = z.string().max(2048)

export type FieldValueSchema = z.infer<typeof FieldValueSchema>

export const DataPathValueSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID of the field that needs to be sorted.' }),
    ),
    FieldValue: z.intersection(
      FieldValueSchema,
      z.any().meta({ description: 'The actual value of the field that needs to be sorted.' }),
    ),
  })
  .meta({ description: 'The data path that needs to be sorted.' })

export type DataPathValueSchema = z.infer<typeof DataPathValueSchema>

export const DataPathValueListSchema = z.array(DataPathValueSchema).max(20)

export type DataPathValueListSchema = z.infer<typeof DataPathValueListSchema>

export const DataPathSortSchema = z
  .object({
    Direction: z.intersection(
      SortDirectionSchema,
      z.any().meta({ description: 'Determines the sort direction.' }),
    ),
    SortPaths: z.intersection(
      DataPathValueListSchema,
      z.any().meta({ description: 'The list of data paths that need to be sorted.' }),
    ),
  })
  .meta({ description: 'Allows data paths to be sorted by a specific data value.' })

export type DataPathSortSchema = z.infer<typeof DataPathSortSchema>

export const PivotTableSortBySchema = z
  .object({
    Field: z
      .intersection(
        FieldSortSchema,
        z
          .any()
          .meta({
            description:
              'The field sort (field id, direction) for the pivot table sort by options.',
          }),
      )
      .exactOptional(),
    Column: z
      .intersection(
        ColumnSortSchema,
        z
          .any()
          .meta({
            description:
              'The column sort (field id, direction) for the pivot table sort by options.',
          }),
      )
      .exactOptional(),
    DataPath: z
      .intersection(
        DataPathSortSchema,
        z
          .any()
          .meta({
            description:
              'The data path sort (data path value, direction) for the pivot table sort by options.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort by field for the field sort options.' })

export type PivotTableSortBySchema = z.infer<typeof PivotTableSortBySchema>

export const PivotFieldSortOptionsSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID for the field sort options.' }),
    ),
    SortBy: z.intersection(
      PivotTableSortBySchema,
      z.any().meta({ description: 'The sort by field for the field sort options.' }),
    ),
  })
  .meta({ description: 'The field sort options for a pivot table sort configuration.' })

export type PivotFieldSortOptionsSchema = z.infer<typeof PivotFieldSortOptionsSchema>

export const PivotFieldSortOptionsListSchema = z.array(PivotFieldSortOptionsSchema).max(200)

export type PivotFieldSortOptionsListSchema = z.infer<typeof PivotFieldSortOptionsListSchema>

export const PivotTableSortConfigurationSchema = z
  .object({
    FieldSortOptions: z
      .intersection(
        PivotFieldSortOptionsListSchema,
        z
          .any()
          .meta({ description: 'The field sort options for a pivot table sort configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration for a <code>PivotTableVisual</code>.' })

export type PivotTableSortConfigurationSchema = z.infer<typeof PivotTableSortConfigurationSchema>

export const PivotTableMetricPlacementSchema = z.enum(['ROW', 'COLUMN'])

export type PivotTableMetricPlacementSchema = z.infer<typeof PivotTableMetricPlacementSchema>

export const PivotTableOptionsSchema = z
  .object({
    MetricPlacement: z
      .intersection(
        PivotTableMetricPlacementSchema,
        z.any().meta({ description: 'The metric placement (row, column) options.' }),
      )
      .exactOptional(),
    SingleMetricVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the single metric options.' }),
      )
      .exactOptional(),
    ColumnNamesVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the column names.' }),
      )
      .exactOptional(),
    ToggleButtonsVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the pivot table.' }),
      )
      .exactOptional(),
    ColumnHeaderStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of the column header.' }),
      )
      .exactOptional(),
    RowHeaderStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of the row headers.' }),
      )
      .exactOptional(),
    CellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of cells.' }),
      )
      .exactOptional(),
    RowFieldNamesStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The table cell style of row field names.' }),
      )
      .exactOptional(),
    RowAlternateColorOptions: z
      .intersection(
        RowAlternateColorOptionsSchema,
        z
          .any()
          .meta({
            description: 'The row alternate color options (widget status, row alternate colors).',
          }),
      )
      .exactOptional(),
    CollapsedRowDimensionsVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              "The visibility setting of a pivot table's collapsed row dimension fields. If the value of this structure is <code>HIDDEN</code>, all collapsed columns in a pivot table are automatically hidden. The default value is <code>VISIBLE</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The table options for a pivot table visual.' })

export type PivotTableOptionsSchema = z.infer<typeof PivotTableOptionsSchema>

export const PivotTableSubtotalLevelSchema = z.enum(['ALL', 'CUSTOM', 'LAST'])

export type PivotTableSubtotalLevelSchema = z.infer<typeof PivotTableSubtotalLevelSchema>

export const PivotTableFieldSubtotalOptionsSchema = z
  .object({
    FieldId: z
      .intersection(
        FieldIdSchema,
        z.any().meta({ description: 'The field ID of the subtotal options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The optional configuration of subtotals cells.' })

export type PivotTableFieldSubtotalOptionsSchema = z.infer<
  typeof PivotTableFieldSubtotalOptionsSchema
>

export const PivotTableFieldSubtotalOptionsListSchema = z
  .array(PivotTableFieldSubtotalOptionsSchema)
  .max(100)

export type PivotTableFieldSubtotalOptionsListSchema = z.infer<
  typeof PivotTableFieldSubtotalOptionsListSchema
>

export const SubtotalOptionsSchema = z
  .object({
    TotalsVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility configuration for the subtotal cells.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom label string for the subtotal cells.' }),
      )
      .exactOptional(),
    FieldLevel: z
      .intersection(
        PivotTableSubtotalLevelSchema,
        z
          .any()
          .meta({ description: 'The field level (all, custom, last) for the subtotal cells.' }),
      )
      .exactOptional(),
    FieldLevelOptions: z
      .intersection(
        PivotTableFieldSubtotalOptionsListSchema,
        z.any().meta({ description: 'The optional configuration of subtotal cells.' }),
      )
      .exactOptional(),
    TotalCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The cell styling options for the subtotal cells.' }),
      )
      .exactOptional(),
    ValueCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The cell styling options for the subtotals of value cells.' }),
      )
      .exactOptional(),
    MetricHeaderCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z
          .any()
          .meta({ description: 'The cell styling options for the subtotals of header cells.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The subtotal options.' })

export type SubtotalOptionsSchema = z.infer<typeof SubtotalOptionsSchema>

export const PivotTotalOptionsSchema = z
  .object({
    TotalsVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility configuration for the total cells.' }),
      )
      .exactOptional(),
    Placement: z
      .intersection(
        TableTotalsPlacementSchema,
        z.any().meta({ description: 'The placement (start, end) for the total cells.' }),
      )
      .exactOptional(),
    ScrollStatus: z
      .intersection(
        TableTotalsScrollStatusSchema,
        z.any().meta({ description: 'The scroll status (pinned, scrolled) for the total cells.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The custom label string for the total cells.' }),
      )
      .exactOptional(),
    TotalCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The cell styling options for the total cells.' }),
      )
      .exactOptional(),
    ValueCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The cell styling options for the totals of value cells.' }),
      )
      .exactOptional(),
    MetricHeaderCellStyle: z
      .intersection(
        TableCellStyleSchema,
        z.any().meta({ description: 'The cell styling options for the total of header cells.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The optional configuration of totals cells in a <code>PivotTableVisual</code>.',
  })

export type PivotTotalOptionsSchema = z.infer<typeof PivotTotalOptionsSchema>

export const PivotTableTotalOptionsSchema = z
  .object({
    RowSubtotalOptions: z
      .intersection(
        SubtotalOptionsSchema,
        z.any().meta({ description: 'The row subtotal options.' }),
      )
      .exactOptional(),
    ColumnSubtotalOptions: z
      .intersection(
        SubtotalOptionsSchema,
        z.any().meta({ description: 'The column subtotal options.' }),
      )
      .exactOptional(),
    RowTotalOptions: z
      .intersection(
        PivotTotalOptionsSchema,
        z.any().meta({ description: 'The row total options.' }),
      )
      .exactOptional(),
    ColumnTotalOptions: z
      .intersection(
        PivotTotalOptionsSchema,
        z.any().meta({ description: 'The column total options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The total options for a pivot table visual.' })

export type PivotTableTotalOptionsSchema = z.infer<typeof PivotTableTotalOptionsSchema>

export const PivotTableFieldOptionSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID of the pivot table field.' }),
    ),
    CustomLabel: z
      .intersection(
        CustomLabelSchema,
        z.any().meta({ description: 'The custom label of the pivot table field.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the pivot table field.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The selected field options for the pivot table field options.' })

export type PivotTableFieldOptionSchema = z.infer<typeof PivotTableFieldOptionSchema>

export const PivotTableFieldOptionListSchema = z.array(PivotTableFieldOptionSchema).max(100)

export type PivotTableFieldOptionListSchema = z.infer<typeof PivotTableFieldOptionListSchema>

export const PivotTableDataPathOptionSchema = z
  .object({
    DataPathList: z.intersection(
      DataPathValueListSchema,
      z.any().meta({ description: 'The list of data path values for the data path options.' }),
    ),
    Width: z
      .intersection(
        PixelLengthSchema,
        z.any().meta({ description: 'The width of the data path option.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data path options for the pivot table field options.' })

export type PivotTableDataPathOptionSchema = z.infer<typeof PivotTableDataPathOptionSchema>

export const PivotTableDataPathOptionListSchema = z.array(PivotTableDataPathOptionSchema).max(100)

export type PivotTableDataPathOptionListSchema = z.infer<typeof PivotTableDataPathOptionListSchema>

export const PivotTableFieldOptionsSchema = z
  .object({
    SelectedFieldOptions: z
      .intersection(
        PivotTableFieldOptionListSchema,
        z
          .any()
          .meta({ description: 'The selected field options for the pivot table field options.' }),
      )
      .exactOptional(),
    DataPathOptions: z
      .intersection(
        PivotTableDataPathOptionListSchema,
        z.any().meta({ description: 'The data path options for the pivot table field options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field options for a pivot table visual.' })

export type PivotTableFieldOptionsSchema = z.infer<typeof PivotTableFieldOptionsSchema>

export const PivotTablePaginatedReportOptionsSchema = z
  .object({
    VerticalOverflowVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({ description: 'The visibility of the printing table overflow across pages.' }),
      )
      .exactOptional(),
    OverflowColumnHeaderVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the repeating header rows on each page.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The paginated report options for a pivot table visual.' })

export type PivotTablePaginatedReportOptionsSchema = z.infer<
  typeof PivotTablePaginatedReportOptionsSchema
>

export const PivotTableConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        PivotTableFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        PivotTableSortConfigurationSchema,
        z
          .any()
          .meta({ description: 'The sort configuration for a <code>PivotTableVisual</code>.' }),
      )
      .exactOptional(),
    TableOptions: z
      .intersection(
        PivotTableOptionsSchema,
        z.any().meta({ description: 'The table options for a pivot table visual.' }),
      )
      .exactOptional(),
    TotalOptions: z
      .intersection(
        PivotTableTotalOptionsSchema,
        z.any().meta({ description: 'The total options for a pivot table visual.' }),
      )
      .exactOptional(),
    FieldOptions: z
      .intersection(
        PivotTableFieldOptionsSchema,
        z.any().meta({ description: 'The field options for a pivot table visual.' }),
      )
      .exactOptional(),
    PaginatedReportOptions: z
      .intersection(
        PivotTablePaginatedReportOptionsSchema,
        z.any().meta({ description: 'The paginated report options for a pivot table visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a <code>PivotTableVisual</code>.' })

export type PivotTableConfigurationSchema = z.infer<typeof PivotTableConfigurationSchema>

export const PivotTableConditionalFormattingScopeRoleSchema = z.enum([
  'FIELD',
  'FIELD_TOTAL',
  'GRAND_TOTAL',
])

export type PivotTableConditionalFormattingScopeRoleSchema = z.infer<
  typeof PivotTableConditionalFormattingScopeRoleSchema
>

export const PivotTableConditionalFormattingScopeSchema = z
  .object({
    Role: z
      .intersection(
        PivotTableConditionalFormattingScopeRoleSchema,
        z
          .any()
          .meta({
            description:
              'The role (field, field total, grand total) of the cell for conditional formatting.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The scope of the cell for conditional formatting.' })

export type PivotTableConditionalFormattingScopeSchema = z.infer<
  typeof PivotTableConditionalFormattingScopeSchema
>

export const PivotTableCellConditionalFormattingSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID of the cell for conditional formatting.' }),
    ),
    TextFormat: z
      .intersection(
        TextConditionalFormatSchema,
        z.any().meta({ description: 'The text format of the cell for conditional formatting.' }),
      )
      .exactOptional(),
    Scope: z
      .intersection(
        PivotTableConditionalFormattingScopeSchema,
        z.any().meta({ description: 'The scope of the cell for conditional formatting.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The cell conditional formatting option for a pivot table.' })

export type PivotTableCellConditionalFormattingSchema = z.infer<
  typeof PivotTableCellConditionalFormattingSchema
>

export const PivotTableConditionalFormattingOptionSchema = z
  .object({
    Cell: z
      .intersection(
        PivotTableCellConditionalFormattingSchema,
        z.any().meta({ description: 'The cell conditional formatting option for a pivot table.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Conditional formatting options for a <code>PivotTableVisual</code>.' })

export type PivotTableConditionalFormattingOptionSchema = z.infer<
  typeof PivotTableConditionalFormattingOptionSchema
>

export const PivotTableConditionalFormattingOptionListSchema = z
  .array(PivotTableConditionalFormattingOptionSchema)
  .max(100)

export type PivotTableConditionalFormattingOptionListSchema = z.infer<
  typeof PivotTableConditionalFormattingOptionListSchema
>

export const PivotTableConditionalFormattingSchema = z
  .object({
    ConditionalFormattingOptions: z
      .intersection(
        PivotTableConditionalFormattingOptionListSchema,
        z
          .any()
          .meta({
            description: 'Conditional formatting options for a <code>PivotTableVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting for a <code>PivotTableVisual</code>.' })

export type PivotTableConditionalFormattingSchema = z.infer<
  typeof PivotTableConditionalFormattingSchema
>

export const PivotTableVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        PivotTableConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    ConditionalFormatting: z
      .intersection(
        PivotTableConditionalFormattingSchema,
        z
          .any()
          .meta({ description: 'The conditional formatting for a <code>PivotTableVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type PivotTableVisualSchema = z.infer<typeof PivotTableVisualSchema>

export const SmallMultiplesDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type SmallMultiplesDimensionFieldListSchema = z.infer<
  typeof SmallMultiplesDimensionFieldListSchema
>

export const BarChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The category (y-axis) field well of a bar chart.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description: 'The value field wells of a bar chart. Values are aggregated by category.',
          }),
      )
      .exactOptional(),
    Colors: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The color (group/color) field well of a bar chart.' }),
      )
      .exactOptional(),
    SmallMultiples: z
      .intersection(
        SmallMultiplesDimensionFieldListSchema,
        z.any().meta({ description: 'The small multiples field well of a bar chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field wells of a bar chart.' })

export type BarChartAggregatedFieldWellsSchema = z.infer<typeof BarChartAggregatedFieldWellsSchema>

export const BarChartFieldWellsSchema = z
  .object({
    BarChartAggregatedFieldWells: z
      .intersection(
        BarChartAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a bar chart.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a <code>BarChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type BarChartFieldWellsSchema = z.infer<typeof BarChartFieldWellsSchema>

export const FieldSortOptionsListSchema = z.array(FieldSortOptionsSchema).max(100)

export type FieldSortOptionsListSchema = z.infer<typeof FieldSortOptionsListSchema>

export const OtherCategoriesSchema = z.enum(['INCLUDE', 'EXCLUDE'])

export type OtherCategoriesSchema = z.infer<typeof OtherCategoriesSchema>

export const ItemsLimitConfigurationSchema = z
  .object({
    ItemsLimit: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The limit on how many items of a field are showed in the chart. For example, the number of slices that are displayed in a pie chart.',
          }),
      )
      .exactOptional(),
    OtherCategories: z
      .intersection(
        OtherCategoriesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>Show other</code> of an axis in the chart. Choose one of the following options:</p> <ul> <li> <p> <code>INCLUDE</code> </p> </li> <li> <p> <code>EXCLUDE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The limit configuration of the visual display for an axis.' })

export type ItemsLimitConfigurationSchema = z.infer<typeof ItemsLimitConfigurationSchema>

export const BarChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of category fields.' }),
      )
      .exactOptional(),
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({ description: 'The limit on the number of categories displayed in a bar chart.' }),
      )
      .exactOptional(),
    ColorSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of color fields in a bar chart.' }),
      )
      .exactOptional(),
    ColorItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({ description: 'The limit on the number of values displayed in a bar chart.' }),
      )
      .exactOptional(),
    SmallMultiplesSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the small multiples field.' }),
      )
      .exactOptional(),
    SmallMultiplesLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of small multiples panels that are displayed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'sort-configuration-description' })

export type BarChartSortConfigurationSchema = z.infer<typeof BarChartSortConfigurationSchema>

export const BarChartOrientationSchema = z.enum(['HORIZONTAL', 'VERTICAL'])

export type BarChartOrientationSchema = z.infer<typeof BarChartOrientationSchema>

export const BarsArrangementSchema = z.enum(['CLUSTERED', 'STACKED', 'STACKED_PERCENT'])

export type BarsArrangementSchema = z.infer<typeof BarsArrangementSchema>

export const DataPathColorSchema = z
  .object({
    Element: z.intersection(
      DataPathValueSchema,
      z.any().meta({ description: 'The element that the color needs to be applied to.' }),
    ),
    Color: z.intersection(
      HexColorSchema,
      z.any().meta({ description: 'The color that needs to be applied to the element.' }),
    ),
    TimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description: 'The time granularity of the field that the color needs to be applied to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The color map that determines the color options for a particular element.',
  })

export type DataPathColorSchema = z.infer<typeof DataPathColorSchema>

export const DataPathColorListSchema = z.array(DataPathColorSchema).max(5000)

export type DataPathColorListSchema = z.infer<typeof DataPathColorListSchema>

export const VisualPaletteSchema = z
  .object({
    ChartColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The chart color options for the visual palette.' }),
      )
      .exactOptional(),
    ColorMap: z
      .intersection(
        DataPathColorListSchema,
        z.any().meta({ description: 'The color map options for the visual palette.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The visual display options for the visual palette.' })

export type VisualPaletteSchema = z.infer<typeof VisualPaletteSchema>

export const VisiblePanelRowsSchema = z.int().min(1).max(10)

export type VisiblePanelRowsSchema = z.infer<typeof VisiblePanelRowsSchema>

export const VisiblePanelColumnsSchema = z.int().min(1).max(10)

export type VisiblePanelColumnsSchema = z.infer<typeof VisiblePanelColumnsSchema>

export const PanelTitleOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not panel titles are displayed.' }),
      )
      .exactOptional(),
    FontConfiguration: FontConfigurationSchema.exactOptional(),
    HorizontalTextAlignment: z
      .intersection(
        HorizontalTextAlignmentSchema,
        z
          .any()
          .meta({
            description: 'Sets the horizontal text alignment of the title within each panel.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the title styles for each small multiples panel.',
  })

export type PanelTitleOptionsSchema = z.infer<typeof PanelTitleOptionsSchema>

export const PanelBorderStyleSchema = z.enum(['SOLID', 'DASHED', 'DOTTED'])

export type PanelBorderStyleSchema = z.infer<typeof PanelBorderStyleSchema>

export const HexColorWithTransparencySchema = z.string().regex(/^#[A-F0-9]{6}(?:[A-F0-9]{2})?$/)

export type HexColorWithTransparencySchema = z.infer<typeof HexColorWithTransparencySchema>

export const PanelConfigurationSchema = z
  .object({
    Title: z
      .intersection(
        PanelTitleOptionsSchema,
        z
          .any()
          .meta({ description: 'Configures the title display within each small multiples panel.' }),
      )
      .exactOptional(),
    BorderVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not each panel displays a border.' }),
      )
      .exactOptional(),
    BorderThickness: z
      .intersection(
        PixelLengthSchema,
        z.any().meta({ description: 'Sets the line thickness of panel borders.' }),
      )
      .exactOptional(),
    BorderStyle: z
      .intersection(
        PanelBorderStyleSchema,
        z.any().meta({ description: 'Sets the line style of panel borders.' }),
      )
      .exactOptional(),
    BorderColor: z
      .intersection(
        HexColorWithTransparencySchema,
        z.any().meta({ description: 'Sets the line color of panel borders.' }),
      )
      .exactOptional(),
    GutterVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'Determines whether or not negative space between sibling panels is rendered.',
          }),
      )
      .exactOptional(),
    GutterSpacing: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              'Sets the total amount of negative space to display between sibling panels.',
          }),
      )
      .exactOptional(),
    BackgroundVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'Determines whether or not a background for each small multiples panel is rendered.',
          }),
      )
      .exactOptional(),
    BackgroundColor: z
      .intersection(
        HexColorWithTransparencySchema,
        z.any().meta({ description: 'Sets the background color for each panel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of options that configure how each panel displays in a small multiples chart.',
  })

export type PanelConfigurationSchema = z.infer<typeof PanelConfigurationSchema>

export const SmallMultiplesOptionsSchema = z
  .object({
    MaxVisibleRows: z
      .intersection(
        VisiblePanelRowsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the maximum number of visible rows to display in the grid of small multiples panels.</p> <p>The default value is <code>Auto</code>, which automatically adjusts the rows in the grid to fit the overall layout and size of the given chart.</p>',
          }),
      )
      .exactOptional(),
    MaxVisibleColumns: z
      .intersection(
        VisiblePanelColumnsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Sets the maximum number of visible columns to display in the grid of small multiples panels.</p> <p>The default is <code>Auto</code>, which automatically adjusts the columns in the grid to fit the overall layout and size of the given chart.</p>',
          }),
      )
      .exactOptional(),
    PanelConfiguration: z
      .intersection(
        PanelConfigurationSchema,
        z
          .any()
          .meta({ description: 'Configures the display options for each small multiples panel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Options that determine the layout and display options of a chart's small multiples.",
  })

export type SmallMultiplesOptionsSchema = z.infer<typeof SmallMultiplesOptionsSchema>

export const AxisTickLabelOptionsSchema = z
  .object({
    LabelOptions: z
      .intersection(
        LabelOptionsSchema,
        z.any().meta({ description: 'Determines whether or not the axis ticks are visible.' }),
      )
      .exactOptional(),
    RotationAngle: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The rotation angle of the axis tick labels.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The tick label options of an axis.' })

export type AxisTickLabelOptionsSchema = z.infer<typeof AxisTickLabelOptionsSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const AxisLinearScaleSchema = z
  .object({
    StepCount: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The step count setup of a linear axis.' }),
      )
      .exactOptional(),
    StepSize: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The step size setup of a linear axis.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The liner axis scale setup.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type AxisLinearScaleSchema = z.infer<typeof AxisLinearScaleSchema>

export const AxisLogarithmicScaleSchema = z
  .object({
    Base: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The base setup of a logarithmic axis scale.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The logarithmic axis scale setup.' })

export type AxisLogarithmicScaleSchema = z.infer<typeof AxisLogarithmicScaleSchema>

export const AxisScaleSchema = z
  .object({
    Linear: z
      .intersection(
        AxisLinearScaleSchema,
        z.any().meta({ description: 'The linear axis scale setup.' }),
      )
      .exactOptional(),
    Logarithmic: z
      .intersection(
        AxisLogarithmicScaleSchema,
        z.any().meta({ description: 'The logarithmic axis scale setup.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The scale setup options for a numeric axis display.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type AxisScaleSchema = z.infer<typeof AxisScaleSchema>

export const AxisDisplayMinMaxRangeSchema = z
  .object({
    Minimum: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The minimum setup for an axis display range.' }),
      )
      .exactOptional(),
    Maximum: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The maximum setup for an axis display range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The minimum and maximum setup for an axis display range.' })

export type AxisDisplayMinMaxRangeSchema = z.infer<typeof AxisDisplayMinMaxRangeSchema>

export const AxisDisplayDataDrivenRangeSchema = z
  .object({})
  .meta({ description: 'The options that are saved for future extension.' })

export type AxisDisplayDataDrivenRangeSchema = z.infer<typeof AxisDisplayDataDrivenRangeSchema>

export const AxisDisplayRangeSchema = z
  .object({
    MinMax: z
      .intersection(
        AxisDisplayMinMaxRangeSchema,
        z.any().meta({ description: 'The minimum and maximum setup of an axis display range.' }),
      )
      .exactOptional(),
    DataDriven: z
      .intersection(
        AxisDisplayDataDrivenRangeSchema,
        z.any().meta({ description: 'The data-driven setup of an axis display range.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The range setup of a numeric axis display range.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type AxisDisplayRangeSchema = z.infer<typeof AxisDisplayRangeSchema>

export const NumericAxisOptionsSchema = z
  .object({
    Scale: z
      .intersection(
        AxisScaleSchema,
        z.any().meta({ description: 'The scale setup of a numeric axis.' }),
      )
      .exactOptional(),
    Range: z
      .intersection(
        AxisDisplayRangeSchema,
        z.any().meta({ description: 'The range setup of a numeric axis.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for an axis with a numeric field.' })

export type NumericAxisOptionsSchema = z.infer<typeof NumericAxisOptionsSchema>

export const DateAxisOptionsSchema = z
  .object({
    MissingDateVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not missing dates are displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine how a date axis is displayed.' })

export type DateAxisOptionsSchema = z.infer<typeof DateAxisOptionsSchema>

export const AxisDataOptionsSchema = z
  .object({
    NumericAxisOptions: z
      .intersection(
        NumericAxisOptionsSchema,
        z.any().meta({ description: 'The options for an axis with a numeric field.' }),
      )
      .exactOptional(),
    DateAxisOptions: z
      .intersection(
        DateAxisOptionsSchema,
        z.any().meta({ description: 'The options for an axis with a date field.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The data options for an axis.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type AxisDataOptionsSchema = z.infer<typeof AxisDataOptionsSchema>

export const PercentNumberSchema = z.number().min(0).max(100)

export type PercentNumberSchema = z.infer<typeof PercentNumberSchema>

export const PercentVisibleRangeSchema = z
  .object({
    From: z
      .intersection(
        PercentNumberSchema,
        z.any().meta({ description: 'The lower bound of the range.' }),
      )
      .exactOptional(),
    To: z
      .intersection(
        PercentNumberSchema,
        z.any().meta({ description: 'The top bound of the range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The percent range in the visible range.' })

export type PercentVisibleRangeSchema = z.infer<typeof PercentVisibleRangeSchema>

export const VisibleRangeOptionsSchema = z
  .object({
    PercentRange: z
      .intersection(
        PercentVisibleRangeSchema,
        z.any().meta({ description: 'The percent range in the visible range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The range options for the data zoom scroll bar.' })

export type VisibleRangeOptionsSchema = z.infer<typeof VisibleRangeOptionsSchema>

export const ScrollBarOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the data zoom scroll bar.' }),
      )
      .exactOptional(),
    VisibleRange: z
      .intersection(
        VisibleRangeOptionsSchema,
        z.any().meta({ description: 'The visibility range for the data zoom scroll bar.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The visual display options for a data zoom scroll bar.' })

export type ScrollBarOptionsSchema = z.infer<typeof ScrollBarOptionsSchema>

export const AxisDisplayOptionsSchema = z
  .object({
    TickLabelOptions: z
      .intersection(
        AxisTickLabelOptionsSchema,
        z.any().meta({ description: 'The tick label options of an axis.' }),
      )
      .exactOptional(),
    AxisLineVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not the axis line is visible.' }),
      )
      .exactOptional(),
    GridLineVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not the grid line is visible.' }),
      )
      .exactOptional(),
    DataOptions: z
      .intersection(
        AxisDataOptionsSchema,
        z.any().meta({ description: 'The data options for an axis.' }),
      )
      .exactOptional(),
    ScrollbarOptions: z
      .intersection(
        ScrollBarOptionsSchema,
        z.any().meta({ description: 'The scroll bar options for an axis.' }),
      )
      .exactOptional(),
    AxisOffset: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              "The offset value that determines the starting placement of the axis within a visual's bounds.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for the axis label.' })

export type AxisDisplayOptionsSchema = z.infer<typeof AxisDisplayOptionsSchema>

export const AxisLabelReferenceOptionsSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field that the axis label is targeted to.' }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the axis label is targeted to.' }),
    ),
  })
  .meta({ description: 'The reference that specifies where the axis label is applied to.' })

export type AxisLabelReferenceOptionsSchema = z.infer<typeof AxisLabelReferenceOptionsSchema>

export const AxisLabelOptionsSchema = z
  .object({
    FontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z.any().meta({ description: 'The font configuration of the axis label.' }),
      )
      .exactOptional(),
    CustomLabel: z
      .intersection(StringSchema, z.any().meta({ description: 'The text for the axis label.' }))
      .exactOptional(),
    ApplyTo: z
      .intersection(
        AxisLabelReferenceOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that indicate which field the label belongs to.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The label options for a chart axis. You must specify the field that the label is targeted to.',
  })

export type AxisLabelOptionsSchema = z.infer<typeof AxisLabelOptionsSchema>

export const AxisLabelOptionsListSchema = z.array(AxisLabelOptionsSchema).max(100)

export type AxisLabelOptionsListSchema = z.infer<typeof AxisLabelOptionsListSchema>

export const ChartAxisLabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The visibility of an axis label on a chart. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code>: Shows the axis.</p> </li> <li> <p> <code>HIDDEN</code>: Hides the axis.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    SortIconVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description: "The visibility configuration of the sort icon on a chart's axis label.",
          }),
      )
      .exactOptional(),
    AxisLabelOptions: z
      .intersection(
        AxisLabelOptionsListSchema,
        z.any().meta({ description: 'The label options for a chart axis.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The label options for an axis on a chart.' })

export type ChartAxisLabelOptionsSchema = z.infer<typeof ChartAxisLabelOptionsSchema>

export const LegendPositionSchema = z.enum(['AUTO', 'RIGHT', 'BOTTOM', 'TOP'])

export type LegendPositionSchema = z.infer<typeof LegendPositionSchema>

export const LegendOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not the legend is visible.' }),
      )
      .exactOptional(),
    Title: z
      .intersection(
        LabelOptionsSchema,
        z.any().meta({ description: 'The custom title for the legend.' }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        LegendPositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The positions for the legend. Choose one of the following options:</p> <ul> <li> <p> <code>AUTO</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> <li> <p> <code>BOTTOM</code> </p> </li> <li> <p> <code>LEFT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Width: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              'The width of the legend. If this value is omitted, a default width is used when rendering.',
          }),
      )
      .exactOptional(),
    Height: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              'The height of the legend. If this value is omitted, a default height is used when rendering.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for the legend setup of a visual.' })

export type LegendOptionsSchema = z.infer<typeof LegendOptionsSchema>

export const FieldLabelTypeSchema = z
  .object({
    FieldId: z
      .intersection(
        FieldIdSchema,
        z.any().meta({ description: 'Indicates the field that is targeted by the field label.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the field label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field label type.' })

export type FieldLabelTypeSchema = z.infer<typeof FieldLabelTypeSchema>

export const DataPathLabelTypeSchema = z
  .object({
    FieldId: z
      .intersection(
        FieldIdSchema,
        z
          .any()
          .meta({
            description: 'The field ID of the field that the data label needs to be applied to.',
          }),
      )
      .exactOptional(),
    FieldValue: z
      .intersection(
        FieldValueSchema,
        z.any().meta({ description: 'The actual value of the field that is labeled.' }),
      )
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the data label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The option that specifies individual data values for labels.' })

export type DataPathLabelTypeSchema = z.infer<typeof DataPathLabelTypeSchema>

export const RangeEndsLabelTypeSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the range ends label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The range ends label type of a data path label.' })

export type RangeEndsLabelTypeSchema = z.infer<typeof RangeEndsLabelTypeSchema>

export const MinimumLabelTypeSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the minimum label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The minimum label of a data path label.' })

export type MinimumLabelTypeSchema = z.infer<typeof MinimumLabelTypeSchema>

export const MaximumLabelTypeSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the maximum label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The maximum label of a data path label.' })

export type MaximumLabelTypeSchema = z.infer<typeof MaximumLabelTypeSchema>

export const DataLabelTypeSchema = z
  .object({
    FieldLabelType: z
      .intersection(
        FieldLabelTypeSchema,
        z.any().meta({ description: 'Determines the label configuration for the entire field.' }),
      )
      .exactOptional(),
    DataPathLabelType: z
      .intersection(
        DataPathLabelTypeSchema,
        z
          .any()
          .meta({ description: 'The option that specifies individual data values for labels.' }),
      )
      .exactOptional(),
    RangeEndsLabelType: z
      .intersection(
        RangeEndsLabelTypeSchema,
        z
          .any()
          .meta({
            description: 'Determines the label configuration for range end value in a visual.',
          }),
      )
      .exactOptional(),
    MinimumLabelType: z
      .intersection(
        MinimumLabelTypeSchema,
        z
          .any()
          .meta({
            description: 'Determines the label configuration for the minimum value in a visual.',
          }),
      )
      .exactOptional(),
    MaximumLabelType: z
      .intersection(
        MaximumLabelTypeSchema,
        z
          .any()
          .meta({
            description: 'Determines the label configuration for the maximum value in a visual.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The option that determines the data label type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type DataLabelTypeSchema = z.infer<typeof DataLabelTypeSchema>

export const DataLabelTypesSchema = z.array(DataLabelTypeSchema).max(100)

export type DataLabelTypesSchema = z.infer<typeof DataLabelTypesSchema>

export const DataLabelPositionSchema = z.enum([
  'INSIDE',
  'OUTSIDE',
  'LEFT',
  'TOP',
  'BOTTOM',
  'RIGHT',
])

export type DataLabelPositionSchema = z.infer<typeof DataLabelPositionSchema>

export const DataLabelContentSchema = z.enum(['VALUE', 'PERCENT', 'VALUE_AND_PERCENT'])

export type DataLabelContentSchema = z.infer<typeof DataLabelContentSchema>

export const DataLabelOverlapSchema = z.enum(['DISABLE_OVERLAP', 'ENABLE_OVERLAP'])

export type DataLabelOverlapSchema = z.infer<typeof DataLabelOverlapSchema>

export const DataLabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the data labels.' }),
      )
      .exactOptional(),
    CategoryLabelVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the category field labels.' }),
      )
      .exactOptional(),
    MeasureLabelVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the measure field labels.' }),
      )
      .exactOptional(),
    DataLabelTypes: z
      .intersection(
        DataLabelTypesSchema,
        z.any().meta({ description: 'The option that determines the data label type.' }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        DataLabelPositionSchema,
        z.any().meta({ description: 'Determines the position of the data labels.' }),
      )
      .exactOptional(),
    LabelContent: z
      .intersection(
        DataLabelContentSchema,
        z.any().meta({ description: 'Determines the content of the data labels.' }),
      )
      .exactOptional(),
    LabelFontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z.any().meta({ description: 'Determines the font configuration of the data labels.' }),
      )
      .exactOptional(),
    LabelColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'Determines the color of the data labels.' }),
      )
      .exactOptional(),
    Overlap: z
      .intersection(
        DataLabelOverlapSchema,
        z
          .any()
          .meta({
            description: 'Determines whether overlap is enabled or disabled for the data labels.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the presentation of the data labels.' })

export type DataLabelOptionsSchema = z.infer<typeof DataLabelOptionsSchema>

export const SelectedTooltipTypeSchema = z.enum(['BASIC', 'DETAILED'])

export type SelectedTooltipTypeSchema = z.infer<typeof SelectedTooltipTypeSchema>

export const TooltipTitleTypeSchema = z.enum(['NONE', 'PRIMARY_VALUE'])

export type TooltipTitleTypeSchema = z.infer<typeof TooltipTitleTypeSchema>

export const FieldTooltipItemSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The unique ID of the field that is targeted by the tooltip.' }),
    ),
    Label: z
      .intersection(StringSchema, z.any().meta({ description: 'The label of the tooltip item.' }))
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the tooltip item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The tooltip item for the fields.' })

export type FieldTooltipItemSchema = z.infer<typeof FieldTooltipItemSchema>

export const ColumnTooltipItemSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The target column of the tooltip item.' }),
    ),
    Label: z
      .intersection(StringSchema, z.any().meta({ description: 'The label of the tooltip item.' }))
      .exactOptional(),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the tooltip item.' }),
      )
      .exactOptional(),
    Aggregation: z
      .intersection(
        AggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the column tooltip item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The tooltip item for the columns that are not part of a field well.' })

export type ColumnTooltipItemSchema = z.infer<typeof ColumnTooltipItemSchema>

export const TooltipItemSchema = z
  .object({
    FieldTooltipItem: z
      .intersection(
        FieldTooltipItemSchema,
        z.any().meta({ description: 'The tooltip item for the fields.' }),
      )
      .exactOptional(),
    ColumnTooltipItem: z
      .intersection(
        ColumnTooltipItemSchema,
        z
          .any()
          .meta({
            description: 'The tooltip item for the columns that are not part of a field well.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The tooltip.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type TooltipItemSchema = z.infer<typeof TooltipItemSchema>

export const TooltipItemListSchema = z.array(TooltipItemSchema).max(100)

export type TooltipItemListSchema = z.infer<typeof TooltipItemListSchema>

export const FieldBasedTooltipSchema = z
  .object({
    AggregationVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of <code>Show aggregations</code>.' }),
      )
      .exactOptional(),
    TooltipTitleType: z
      .intersection(
        TooltipTitleTypeSchema,
        z
          .any()
          .meta({
            description:
              "<p>The type for the &gt;tooltip title. Choose one of the following options:</p> <ul> <li> <p> <code>NONE</code>: Doesn't use the primary value as the title.</p> </li> <li> <p> <code>PRIMARY_VALUE</code>: Uses primary value as the title.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    TooltipFields: z
      .intersection(
        TooltipItemListSchema,
        z.any().meta({ description: 'The fields configuration in the tooltip.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The setup for the detailed tooltip.' })

export type FieldBasedTooltipSchema = z.infer<typeof FieldBasedTooltipSchema>

export const TooltipOptionsSchema = z
  .object({
    TooltipVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines whether or not the tooltip is visible.' }),
      )
      .exactOptional(),
    SelectedTooltipType: z
      .intersection(
        SelectedTooltipTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The selected type for the tooltip. Choose one of the following options:</p> <ul> <li> <p> <code>BASIC</code>: A basic tooltip.</p> </li> <li> <p> <code>DETAILED</code>: A detailed tooltip.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FieldBasedTooltip: z
      .intersection(
        FieldBasedTooltipSchema,
        z
          .any()
          .meta({
            description:
              'The setup for the detailed tooltip. The tooltip setup is always saved. The display type is decided based on the tooltip type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for the visual tooltip.' })

export type TooltipOptionsSchema = z.infer<typeof TooltipOptionsSchema>

export const ReferenceLineStaticDataConfigurationSchema = z
  .object({
    Value: z.intersection(
      SensitiveDoubleSchema,
      z.any().meta({ description: 'The double input of the static data.' }),
    ),
  })
  .meta({ description: 'The static data configuration of the reference line data configuration.' })

export type ReferenceLineStaticDataConfigurationSchema = z.infer<
  typeof ReferenceLineStaticDataConfigurationSchema
>

export const ReferenceLineDynamicDataConfigurationSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the dynamic data targets.' }),
    ),
    MeasureAggregationFunction: z.intersection(
      AggregationFunctionSchema,
      z.any().meta({ description: 'The aggregation function that is used in the dynamic data.' }),
    ),
    Calculation: z.intersection(
      NumericalAggregationFunctionSchema,
      z.any().meta({ description: 'The calculation that is used in the dynamic data.' }),
    ),
  })
  .meta({ description: 'The dynamic configuration of the reference line data configuration.' })

export type ReferenceLineDynamicDataConfigurationSchema = z.infer<
  typeof ReferenceLineDynamicDataConfigurationSchema
>

export const AxisBindingSchema = z.enum(['PRIMARY_YAXIS', 'SECONDARY_YAXIS'])

export type AxisBindingSchema = z.infer<typeof AxisBindingSchema>

export const ReferenceLineDataConfigurationSchema = z
  .object({
    StaticConfiguration: z
      .intersection(
        ReferenceLineStaticDataConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The static data configuration of the reference line data configuration.',
          }),
      )
      .exactOptional(),
    DynamicConfiguration: z
      .intersection(
        ReferenceLineDynamicDataConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The dynamic configuration of the reference line data configuration.',
          }),
      )
      .exactOptional(),
    AxisBinding: z
      .intersection(
        AxisBindingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The axis binding type of the reference line. Choose one of the following options:</p> <ul> <li> <p>PrimaryY</p> </li> <li> <p>SecondaryY</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data configuration of the reference line.' })

export type ReferenceLineDataConfigurationSchema = z.infer<
  typeof ReferenceLineDataConfigurationSchema
>

export const ReferenceLinePatternTypeSchema = z.enum(['SOLID', 'DASHED', 'DOTTED'])

export type ReferenceLinePatternTypeSchema = z.infer<typeof ReferenceLinePatternTypeSchema>

export const ReferenceLineStyleConfigurationSchema = z
  .object({
    Pattern: z
      .intersection(
        ReferenceLinePatternTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The pattern type of the line style. Choose one of the following options:</p> <ul> <li> <p> <code>SOLID</code> </p> </li> <li> <p> <code>DASHED</code> </p> </li> <li> <p> <code>DOTTED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The hex color of the reference line.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The style configuration of the reference line.' })

export type ReferenceLineStyleConfigurationSchema = z.infer<
  typeof ReferenceLineStyleConfigurationSchema
>

export const ReferenceLineValueLabelRelativePositionSchema = z.enum([
  'BEFORE_CUSTOM_LABEL',
  'AFTER_CUSTOM_LABEL',
])

export type ReferenceLineValueLabelRelativePositionSchema = z.infer<
  typeof ReferenceLineValueLabelRelativePositionSchema
>

export const ReferenceLineValueLabelConfigurationSchema = z
  .object({
    RelativePosition: z
      .intersection(
        ReferenceLineValueLabelRelativePositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The relative position of the value label. Choose one of the following options:</p> <ul> <li> <p> <code>BEFORE_CUSTOM_LABEL</code> </p> </li> <li> <p> <code>AFTER_CUSTOM_LABEL</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FormatConfiguration: z
      .intersection(
        NumericFormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of the value label.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The value label configuration of the label in a reference line.' })

export type ReferenceLineValueLabelConfigurationSchema = z.infer<
  typeof ReferenceLineValueLabelConfigurationSchema
>

export const ReferenceLineCustomLabelConfigurationSchema = z
  .object({
    CustomLabel: z.intersection(
      NonEmptyStringSchema,
      z.any().meta({ description: 'The string text of the custom label.' }),
    ),
  })
  .meta({ description: 'The configuration for a custom label on a <code>ReferenceLine</code>.' })

export type ReferenceLineCustomLabelConfigurationSchema = z.infer<
  typeof ReferenceLineCustomLabelConfigurationSchema
>

export const ReferenceLineLabelHorizontalPositionSchema = z.enum(['LEFT', 'CENTER', 'RIGHT'])

export type ReferenceLineLabelHorizontalPositionSchema = z.infer<
  typeof ReferenceLineLabelHorizontalPositionSchema
>

export const ReferenceLineLabelVerticalPositionSchema = z.enum(['ABOVE', 'BELOW'])

export type ReferenceLineLabelVerticalPositionSchema = z.infer<
  typeof ReferenceLineLabelVerticalPositionSchema
>

export const ReferenceLineLabelConfigurationSchema = z
  .object({
    ValueLabelConfiguration: z
      .intersection(
        ReferenceLineValueLabelConfigurationSchema,
        z
          .any()
          .meta({ description: 'The value label configuration of the label in a reference line.' }),
      )
      .exactOptional(),
    CustomLabelConfiguration: z
      .intersection(
        ReferenceLineCustomLabelConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The custom label configuration of the label in a reference line.',
          }),
      )
      .exactOptional(),
    FontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z.any().meta({ description: 'The font configuration of the label in a reference line.' }),
      )
      .exactOptional(),
    FontColor: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({ description: 'The font color configuration of the label in a reference line.' }),
      )
      .exactOptional(),
    HorizontalPosition: z
      .intersection(
        ReferenceLineLabelHorizontalPositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The horizontal position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>LEFT</code> </p> </li> <li> <p> <code>CENTER</code> </p> </li> <li> <p> <code>RIGHT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    VerticalPosition: z
      .intersection(
        ReferenceLineLabelVerticalPositionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The vertical position configuration of the label in a reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ABOVE</code> </p> </li> <li> <p> <code>BELOW</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The label configuration of a reference line.' })

export type ReferenceLineLabelConfigurationSchema = z.infer<
  typeof ReferenceLineLabelConfigurationSchema
>

export const ReferenceLineSchema = z
  .object({
    Status: z
      .intersection(
        WidgetStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the reference line. Choose one of the following options:</p> <ul> <li> <p> <code>ENABLE</code> </p> </li> <li> <p> <code>DISABLE</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DataConfiguration: z.intersection(
      ReferenceLineDataConfigurationSchema,
      z.any().meta({ description: 'The data configuration of the reference line.' }),
    ),
    StyleConfiguration: z
      .intersection(
        ReferenceLineStyleConfigurationSchema,
        z.any().meta({ description: 'The style configuration of the reference line.' }),
      )
      .exactOptional(),
    LabelConfiguration: z
      .intersection(
        ReferenceLineLabelConfigurationSchema,
        z.any().meta({ description: 'The label configuration of the reference line.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The reference line visual display options.' })

export type ReferenceLineSchema = z.infer<typeof ReferenceLineSchema>

export const ReferenceLineListSchema = z.array(ReferenceLineSchema).max(20)

export type ReferenceLineListSchema = z.infer<typeof ReferenceLineListSchema>

export const ContributorDimensionListSchema = z.array(ColumnIdentifierSchema).min(1).max(4)

export type ContributorDimensionListSchema = z.infer<typeof ContributorDimensionListSchema>

export const ContributionAnalysisDefaultSchema = z
  .object({
    MeasureFieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The measure field that is used in the contribution analysis.' }),
    ),
    ContributorDimensions: z.intersection(
      ContributorDimensionListSchema,
      z
        .any()
        .meta({
          description:
            'The dimensions columns that are used in the contribution analysis, usually a list of <code>ColumnIdentifiers</code>.',
        }),
    ),
  })
  .meta({ description: 'The contribution analysis visual display for a line, pie, or bar chart.' })

export type ContributionAnalysisDefaultSchema = z.infer<typeof ContributionAnalysisDefaultSchema>

export const ContributionAnalysisDefaultListSchema = z
  .array(ContributionAnalysisDefaultSchema)
  .min(1)
  .max(200)

export type ContributionAnalysisDefaultListSchema = z.infer<
  typeof ContributionAnalysisDefaultListSchema
>

export const BarChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        BarChartFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        BarChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a <code>BarChartVisual</code>.' }),
      )
      .exactOptional(),
    Orientation: z
      .intersection(
        BarChartOrientationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The orientation of the bars in a bar chart visual. There are two valid values in this structure:</p> <ul> <li> <p> <code>HORIZONTAL</code>: Used for charts that have horizontal bars. Visuals that use this value are horizontal bar charts, horizontal stacked bar charts, and horizontal stacked 100% bar charts.</p> </li> <li> <p> <code>VERTICAL</code>: Used for charts that have vertical bars. Visuals that use this value are vertical bar charts, vertical stacked bar charts, and vertical stacked 100% bar charts.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    BarsArrangement: z
      .intersection(
        BarsArrangementSchema,
        z
          .any()
          .meta({
            description:
              'Determines the arrangement of the bars. The orientation and arrangement of bars determine the type of bar that is used in the visual.',
          }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
    SmallMultiplesOptions: z
      .intersection(
        SmallMultiplesOptionsSchema,
        z.any().meta({ description: 'The small multiples setup for the visual.' }),
      )
      .exactOptional(),
    CategoryAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label display options (grid line, range, scale, axis step) for bar chart category.',
          }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility and sort icon visibility) for a bar chart.',
          }),
      )
      .exactOptional(),
    ValueAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label display options (grid line, range, scale, axis step) for a bar chart value.',
          }),
      )
      .exactOptional(),
    ValueLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility and sort icon visibility) for a bar chart value.',
          }),
      )
      .exactOptional(),
    ColorLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility and sort icon visibility) for a color that is used in a bar chart.',
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine if visual data labels are displayed.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
    ReferenceLines: z
      .intersection(
        ReferenceLineListSchema,
        z.any().meta({ description: 'The reference line setup of the visual.' }),
      )
      .exactOptional(),
    ContributionAnalysisDefaults: z
      .intersection(
        ContributionAnalysisDefaultListSchema,
        z
          .any()
          .meta({
            description: 'The contribution analysis (anomaly configuration) setup of the visual.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>BarChartVisual</code>.' })

export type BarChartConfigurationSchema = z.infer<typeof BarChartConfigurationSchema>

export const ExplicitHierarchyColumnListSchema = z.array(ColumnIdentifierSchema).min(2).max(10)

export type ExplicitHierarchyColumnListSchema = z.infer<typeof ExplicitHierarchyColumnListSchema>

export const NumericEqualityDrillDownFilterSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    Value: z.intersection(
      DoubleSchema,
      z.any().meta({ description: 'The value of the double input numeric drill down filter.' }),
    ),
  })
  .meta({ description: 'The category drill down filter.' })

export type NumericEqualityDrillDownFilterSchema = z.infer<
  typeof NumericEqualityDrillDownFilterSchema
>

export const CategoryValueSchema = z.string().max(512)

export type CategoryValueSchema = z.infer<typeof CategoryValueSchema>

export const CategoryValueListSchema = z.array(CategoryValueSchema).max(100000)

export type CategoryValueListSchema = z.infer<typeof CategoryValueListSchema>

export const CategoryDrillDownFilterSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    CategoryValues: z.intersection(
      CategoryValueListSchema,
      z
        .any()
        .meta({
          description:
            'A list of the string inputs that are the values of the category drill down filter.',
        }),
    ),
  })
  .meta({ description: 'The numeric equality type drill down filter.' })

export type CategoryDrillDownFilterSchema = z.infer<typeof CategoryDrillDownFilterSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const TimeRangeDrillDownFilterSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    RangeMinimum: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The minimum value for the filter value range.' }),
    ),
    RangeMaximum: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The maximum value for the filter value range.' }),
    ),
    TimeGranularity: z.intersection(
      TimeGranularitySchema,
      z
        .any()
        .meta({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
    ),
  })
  .meta({ description: 'The time range drill down filter.' })

export type TimeRangeDrillDownFilterSchema = z.infer<typeof TimeRangeDrillDownFilterSchema>

export const DrillDownFilterSchema = z
  .object({
    NumericEqualityFilter: z
      .intersection(
        NumericEqualityDrillDownFilterSchema,
        z
          .any()
          .meta({
            description:
              'The numeric equality type drill down filter. This filter is used for number type columns.',
          }),
      )
      .exactOptional(),
    CategoryFilter: z
      .intersection(
        CategoryDrillDownFilterSchema,
        z
          .any()
          .meta({
            description:
              'The category type drill down filter. This filter is used for string type columns.',
          }),
      )
      .exactOptional(),
    TimeRangeFilter: z
      .intersection(
        TimeRangeDrillDownFilterSchema,
        z
          .any()
          .meta({
            description:
              'The time range drill down filter. This filter is used for date time columns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The drill down filter for the column hierarchies.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type DrillDownFilterSchema = z.infer<typeof DrillDownFilterSchema>

export const DrillDownFilterListSchema = z.array(DrillDownFilterSchema).max(10)

export type DrillDownFilterListSchema = z.infer<typeof DrillDownFilterListSchema>

export const ExplicitHierarchySchema = z
  .object({
    HierarchyId: z.intersection(
      HierarchyIdSchema,
      z.any().meta({ description: 'The hierarchy ID of the explicit hierarchy.' }),
    ),
    Columns: z.intersection(
      ExplicitHierarchyColumnListSchema,
      z.any().meta({ description: 'The list of columns that define the explicit hierarchy.' }),
    ),
    DrillDownFilters: z
      .intersection(
        DrillDownFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the drill down filters for the explicit hierarchy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
  })

export type ExplicitHierarchySchema = z.infer<typeof ExplicitHierarchySchema>

export const DateTimeHierarchySchema = z
  .object({
    HierarchyId: z.intersection(
      HierarchyIdSchema,
      z.any().meta({ description: 'The hierarchy ID of the <code>DateTime</code> hierarchy.' }),
    ),
    DrillDownFilters: z
      .intersection(
        DrillDownFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the drill down filters for the <code>DateTime</code> hierarchy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The option that determines the hierarchy of any <code>DateTime</code> fields.',
  })

export type DateTimeHierarchySchema = z.infer<typeof DateTimeHierarchySchema>

export const PredefinedHierarchyColumnListSchema = z.array(ColumnIdentifierSchema).min(1).max(10)

export type PredefinedHierarchyColumnListSchema = z.infer<
  typeof PredefinedHierarchyColumnListSchema
>

export const PredefinedHierarchySchema = z
  .object({
    HierarchyId: z.intersection(
      HierarchyIdSchema,
      z.any().meta({ description: 'The hierarchy ID of the predefined hierarchy.' }),
    ),
    Columns: z.intersection(
      PredefinedHierarchyColumnListSchema,
      z.any().meta({ description: 'The list of columns that define the predefined hierarchy.' }),
    ),
    DrillDownFilters: z
      .intersection(
        DrillDownFilterListSchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the drill down filters for the predefined hierarchy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
  })

export type PredefinedHierarchySchema = z.infer<typeof PredefinedHierarchySchema>

export const ColumnHierarchySchema = z
  .object({
    ExplicitHierarchy: z
      .intersection(
        ExplicitHierarchySchema,
        z
          .any()
          .meta({
            description:
              "The option that determines the hierarchy of the fields that are built within a visual's field wells. These fields can't be duplicated to other visuals.",
          }),
      )
      .exactOptional(),
    DateTimeHierarchy: z
      .intersection(
        DateTimeHierarchySchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the hierarchy of any <code>DateTime</code> fields.',
          }),
      )
      .exactOptional(),
    PredefinedHierarchy: z
      .intersection(
        PredefinedHierarchySchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the hierarchy of the fields that are defined during data preparation. These fields are available to use in any analysis that uses the data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The option that determines the hierarchy of the fields for a visual element.',
  })

export type ColumnHierarchySchema = z.infer<typeof ColumnHierarchySchema>

export const ColumnHierarchyListSchema = z.array(ColumnHierarchySchema).max(2)

export type ColumnHierarchyListSchema = z.infer<typeof ColumnHierarchyListSchema>

export const BarChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        BarChartConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A bar chart.</p> <p>The <code>BarChartVisual</code> structure describes a visual that is a member of the bar chart family. The following charts can be described using this structure:</p> <ul> <li> <p>Horizontal bar chart</p> </li> <li> <p>Vertical bar chart</p> </li> <li> <p>Horizontal stacked bar chart</p> </li> <li> <p>Vertical stacked bar chart</p> </li> <li> <p>Horizontal stacked 100% bar chart</p> </li> <li> <p>Vertical stacked 100% bar chart</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type BarChartVisualSchema = z.infer<typeof BarChartVisualSchema>

export const KPIFieldWellsSchema = z
  .object({
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The value field wells of a KPI visual.' }),
      )
      .exactOptional(),
    TargetValues: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The target value field wells of a KPI visual.' }),
      )
      .exactOptional(),
    TrendGroups: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The trend group field wells of a KPI visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a KPI visual.' })

export type KPIFieldWellsSchema = z.infer<typeof KPIFieldWellsSchema>

export const KPISortConfigurationSchema = z
  .object({
    TrendGroupSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the trend group fields.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a KPI visual.' })

export type KPISortConfigurationSchema = z.infer<typeof KPISortConfigurationSchema>

export const ProgressBarOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the progress bar.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the presentation of the progress bar of a KPI visual.',
  })

export type ProgressBarOptionsSchema = z.infer<typeof ProgressBarOptionsSchema>

export const TrendArrowOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of the trend arrows.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the presentation of trend arrows in a KPI visual.',
  })

export type TrendArrowOptionsSchema = z.infer<typeof TrendArrowOptionsSchema>

export const SecondaryValueOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the secondary value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the presentation of the secondary value of a KPI visual.',
  })

export type SecondaryValueOptionsSchema = z.infer<typeof SecondaryValueOptionsSchema>

export const ComparisonMethodSchema = z.enum(['DIFFERENCE', 'PERCENT_DIFFERENCE', 'PERCENT'])

export type ComparisonMethodSchema = z.infer<typeof ComparisonMethodSchema>

export const ComparisonFormatConfigurationSchema = z
  .object({
    NumberDisplayFormatConfiguration: z
      .intersection(
        NumberDisplayFormatConfigurationSchema,
        z.any().meta({ description: 'The number display format.' }),
      )
      .exactOptional(),
    PercentageDisplayFormatConfiguration: z
      .intersection(
        PercentageDisplayFormatConfigurationSchema,
        z.any().meta({ description: 'The percentage display format.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The format of the comparison.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ComparisonFormatConfigurationSchema = z.infer<
  typeof ComparisonFormatConfigurationSchema
>

export const ComparisonConfigurationSchema = z
  .object({
    ComparisonMethod: z
      .intersection(
        ComparisonMethodSchema,
        z
          .any()
          .meta({
            description:
              '<p>The method of the comparison. Choose from the following options:</p> <ul> <li> <p> <code>DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT_DIFFERENCE</code> </p> </li> <li> <p> <code>PERCENT</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ComparisonFormat: z
      .intersection(
        ComparisonFormatConfigurationSchema,
        z.any().meta({ description: 'The format of the comparison.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The comparison display configuration of a KPI or gauge chart.' })

export type ComparisonConfigurationSchema = z.infer<typeof ComparisonConfigurationSchema>

export const PrimaryValueDisplayTypeSchema = z.enum(['HIDDEN', 'COMPARISON', 'ACTUAL'])

export type PrimaryValueDisplayTypeSchema = z.infer<typeof PrimaryValueDisplayTypeSchema>

export const KPIOptionsSchema = z
  .object({
    ProgressBar: z
      .intersection(
        ProgressBarOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of the progress bar of a KPI visual.',
          }),
      )
      .exactOptional(),
    TrendArrows: z
      .intersection(
        TrendArrowOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of trend arrows in a KPI visual.',
          }),
      )
      .exactOptional(),
    SecondaryValue: z
      .intersection(
        SecondaryValueOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of the secondary value of a KPI visual.',
          }),
      )
      .exactOptional(),
    Comparison: z
      .intersection(
        ComparisonConfigurationSchema,
        z.any().meta({ description: 'The comparison configuration of a KPI visual.' }),
      )
      .exactOptional(),
    PrimaryValueDisplayType: z
      .intersection(
        PrimaryValueDisplayTypeSchema,
        z.any().meta({ description: 'The options that determine the primary value display type.' }),
      )
      .exactOptional(),
    PrimaryValueFontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the primary value font configuration.',
          }),
      )
      .exactOptional(),
    SecondaryValueFontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the secondary value font configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the presentation of a KPI visual.' })

export type KPIOptionsSchema = z.infer<typeof KPIOptionsSchema>

export const KPIConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        KPIFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a KPI visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        KPISortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a KPI visual.' }),
      )
      .exactOptional(),
    KPIOptions: z
      .intersection(
        KPIOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine the presentation of a KPI visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a KPI visual.' })

export type KPIConfigurationSchema = z.infer<typeof KPIConfigurationSchema>

export const KPIPrimaryValueConditionalFormattingSchema = z
  .object({
    TextColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z
          .any()
          .meta({ description: "The conditional formatting of the primary value's text color." }),
      )
      .exactOptional(),
    Icon: z
      .intersection(
        ConditionalFormattingIconSchema,
        z.any().meta({ description: "The conditional formatting of the primary value's icon." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting for the primary value of a KPI visual.' })

export type KPIPrimaryValueConditionalFormattingSchema = z.infer<
  typeof KPIPrimaryValueConditionalFormattingSchema
>

export const KPIProgressBarConditionalFormattingSchema = z
  .object({
    ForegroundColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z
          .any()
          .meta({
            description: "The conditional formatting of the progress bar's foreground color.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting for the progress bar of a KPI visual.' })

export type KPIProgressBarConditionalFormattingSchema = z.infer<
  typeof KPIProgressBarConditionalFormattingSchema
>

export const KPIConditionalFormattingOptionSchema = z
  .object({
    PrimaryValue: z
      .intersection(
        KPIPrimaryValueConditionalFormattingSchema,
        z
          .any()
          .meta({
            description: 'The conditional formatting for the primary value of a KPI visual.',
          }),
      )
      .exactOptional(),
    ProgressBar: z
      .intersection(
        KPIProgressBarConditionalFormattingSchema,
        z
          .any()
          .meta({
            description: 'The conditional formatting for the progress bar of a KPI visual.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting options of a KPI visual.' })

export type KPIConditionalFormattingOptionSchema = z.infer<
  typeof KPIConditionalFormattingOptionSchema
>

export const KPIConditionalFormattingOptionListSchema = z
  .array(KPIConditionalFormattingOptionSchema)
  .max(100)

export type KPIConditionalFormattingOptionListSchema = z.infer<
  typeof KPIConditionalFormattingOptionListSchema
>

export const KPIConditionalFormattingSchema = z
  .object({
    ConditionalFormattingOptions: z
      .intersection(
        KPIConditionalFormattingOptionListSchema,
        z.any().meta({ description: 'The conditional formatting options of a KPI visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting of a KPI visual.' })

export type KPIConditionalFormattingSchema = z.infer<typeof KPIConditionalFormattingSchema>

export const KPIVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        KPIConfigurationSchema,
        z.any().meta({ description: 'The configuration of a KPI visual.' }),
      )
      .exactOptional(),
    ConditionalFormatting: z
      .intersection(
        KPIConditionalFormattingSchema,
        z.any().meta({ description: 'The conditional formatting of a KPI visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type KPIVisualSchema = z.infer<typeof KPIVisualSchema>

export const PieChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The category (group/color) field wells of a pie chart.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The value field wells of a pie chart. Values are aggregated based on categories.',
          }),
      )
      .exactOptional(),
    SmallMultiples: z
      .intersection(
        SmallMultiplesDimensionFieldListSchema,
        z.any().meta({ description: 'The small multiples field well of a pie chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a pie chart.' })

export type PieChartAggregatedFieldWellsSchema = z.infer<typeof PieChartAggregatedFieldWellsSchema>

export const PieChartFieldWellsSchema = z
  .object({
    PieChartAggregatedFieldWells: z
      .intersection(
        PieChartAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a pie chart.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field well configuration of a pie chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type PieChartFieldWellsSchema = z.infer<typeof PieChartFieldWellsSchema>

export const PieChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the category fields.' }),
      )
      .exactOptional(),
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of categories that are displayed in a pie chart.',
          }),
      )
      .exactOptional(),
    SmallMultiplesSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the small multiples field.' }),
      )
      .exactOptional(),
    SmallMultiplesLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of small multiples panels that are displayed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a pie chart.' })

export type PieChartSortConfigurationSchema = z.infer<typeof PieChartSortConfigurationSchema>

export const ArcThicknessSchema = z.enum(['SMALL', 'MEDIUM', 'LARGE', 'WHOLE'])

export type ArcThicknessSchema = z.infer<typeof ArcThicknessSchema>

export const ArcOptionsSchema = z
  .object({
    ArcThickness: z
      .intersection(
        ArcThicknessSchema,
        z.any().meta({ description: 'The arc thickness of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
  })

export type ArcOptionsSchema = z.infer<typeof ArcOptionsSchema>

export const DonutCenterOptionsSchema = z
  .object({
    LabelVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              "Determines the visibility of the label in a donut chart. In the Amazon QuickSight console, this option is called <code>'Show total'</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
  })

export type DonutCenterOptionsSchema = z.infer<typeof DonutCenterOptionsSchema>

export const DonutOptionsSchema = z
  .object({
    ArcOptions: z
      .intersection(
        ArcOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The option for define the arc of the chart shape. Valid values are as follows:</p> <ul> <li> <p> <code>WHOLE</code> - A pie chart</p> </li> <li> <p> <code>SMALL</code>- A small-sized donut chart</p> </li> <li> <p> <code>MEDIUM</code>- A medium-sized donut chart</p> </li> <li> <p> <code>LARGE</code>- A large-sized donut chart</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DonutCenterOptions: z
      .intersection(
        DonutCenterOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options of the label that is displayed in the center of a donut chart. This option isn't available for pie charts.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for configuring a donut chart or pie chart.' })

export type DonutOptionsSchema = z.infer<typeof DonutOptionsSchema>

export const PieChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        PieChartFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        PieChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a pie chart.' }),
      )
      .exactOptional(),
    DonutOptions: z
      .intersection(
        DonutOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the shape of the chart. This option determines whether the chart is a pie chart or a donut chart.',
          }),
      )
      .exactOptional(),
    SmallMultiplesOptions: z
      .intersection(
        SmallMultiplesOptionsSchema,
        z.any().meta({ description: 'The small multiples setup for the visual.' }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The label options of the group/color that is displayed in a pie chart.',
          }),
      )
      .exactOptional(),
    ValueLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The label options for the value that is displayed in a pie chart.',
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine if visual data labels are displayed.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
    ContributionAnalysisDefaults: z
      .intersection(
        ContributionAnalysisDefaultListSchema,
        z
          .any()
          .meta({
            description: 'The contribution analysis (anomaly configuration) setup of the visual.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a pie chart.' })

export type PieChartConfigurationSchema = z.infer<typeof PieChartConfigurationSchema>

export const PieChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        PieChartConfigurationSchema,
        z.any().meta({ description: 'The configuration of a pie chart.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A pie or donut chart.</p> <p>The <code>PieChartVisual</code> structure describes a visual that is a member of the pie chart family.</p> <p>The following charts can be described by using this structure:</p> <ul> <li> <p>Pie charts</p> </li> <li> <p>Donut charts</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/donut-chart.html">Using donut charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type PieChartVisualSchema = z.infer<typeof PieChartVisualSchema>

export const GaugeChartFieldWellsSchema = z
  .object({
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The value field wells of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    TargetValues: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description: 'The target value field wells of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a <code>GaugeChartVisual</code>.' })

export type GaugeChartFieldWellsSchema = z.infer<typeof GaugeChartFieldWellsSchema>

export const ArcAxisDisplayRangeSchema = z
  .object({
    Min: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The minimum value of the arc axis range.' }),
      )
      .exactOptional(),
    Max: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The maximum value of the arc axis range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The arc axis range of a <code>GaugeChartVisual</code>.' })

export type ArcAxisDisplayRangeSchema = z.infer<typeof ArcAxisDisplayRangeSchema>

export const ArcAxisConfigurationSchema = z
  .object({
    Range: z
      .intersection(
        ArcAxisDisplayRangeSchema,
        z.any().meta({ description: 'The arc axis range of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    ReserveRange: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The reserved range of the arc axis.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The arc axis configuration of a <code>GaugeChartVisual</code>.' })

export type ArcAxisConfigurationSchema = z.infer<typeof ArcAxisConfigurationSchema>

export const ArcThicknessOptionsSchema = z.enum(['SMALL', 'MEDIUM', 'LARGE'])

export type ArcThicknessOptionsSchema = z.infer<typeof ArcThicknessOptionsSchema>

export const ArcConfigurationSchema = z
  .object({
    ArcAngle: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'The option that determines the arc angle of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    ArcThickness: z
      .intersection(
        ArcThicknessOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the arc thickness of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The arc configuration of a <code>GaugeChartVisual</code>.' })

export type ArcConfigurationSchema = z.infer<typeof ArcConfigurationSchema>

export const GaugeChartOptionsSchema = z
  .object({
    PrimaryValueDisplayType: z
      .intersection(
        PrimaryValueDisplayTypeSchema,
        z.any().meta({ description: 'The options that determine the primary value display type.' }),
      )
      .exactOptional(),
    Comparison: z
      .intersection(
        ComparisonConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The comparison configuration of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    ArcAxis: z
      .intersection(
        ArcAxisConfigurationSchema,
        z
          .any()
          .meta({ description: 'The arc axis configuration of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    Arc: z
      .intersection(
        ArcConfigurationSchema,
        z.any().meta({ description: 'The arc configuration of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    PrimaryValueFontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the primary value font configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
  })

export type GaugeChartOptionsSchema = z.infer<typeof GaugeChartOptionsSchema>

export const GaugeChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        GaugeChartFieldWellsSchema,
        z
          .any()
          .meta({
            description: 'The field well configuration of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    GaugeChartOptions: z
      .intersection(
        GaugeChartOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of the <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The data label configuration of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    TooltipOptions: z
      .intersection(
        TooltipOptionsSchema,
        z
          .any()
          .meta({ description: 'The tooltip configuration of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z
          .any()
          .meta({
            description: 'The visual palette configuration of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>GaugeChartVisual</code>.' })

export type GaugeChartConfigurationSchema = z.infer<typeof GaugeChartConfigurationSchema>

export const GaugeChartPrimaryValueConditionalFormattingSchema = z
  .object({
    TextColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z
          .any()
          .meta({ description: 'The conditional formatting of the primary value text color.' }),
      )
      .exactOptional(),
    Icon: z
      .intersection(
        ConditionalFormattingIconSchema,
        z.any().meta({ description: 'The conditional formatting of the primary value icon.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
  })

export type GaugeChartPrimaryValueConditionalFormattingSchema = z.infer<
  typeof GaugeChartPrimaryValueConditionalFormattingSchema
>

export const GaugeChartArcConditionalFormattingSchema = z
  .object({
    ForegroundColor: z
      .intersection(
        ConditionalFormattingColorSchema,
        z.any().meta({ description: 'The conditional formatting of the arc foreground color.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
  })

export type GaugeChartArcConditionalFormattingSchema = z.infer<
  typeof GaugeChartArcConditionalFormattingSchema
>

export const GaugeChartConditionalFormattingOptionSchema = z
  .object({
    PrimaryValue: z
      .intersection(
        GaugeChartPrimaryValueConditionalFormattingSchema,
        z
          .any()
          .meta({
            description:
              'The conditional formatting for the primary value of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
    Arc: z
      .intersection(
        GaugeChartArcConditionalFormattingSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of the arc of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Conditional formatting options of a <code>GaugeChartVisual</code>.' })

export type GaugeChartConditionalFormattingOptionSchema = z.infer<
  typeof GaugeChartConditionalFormattingOptionSchema
>

export const GaugeChartConditionalFormattingOptionListSchema = z
  .array(GaugeChartConditionalFormattingOptionSchema)
  .max(100)

export type GaugeChartConditionalFormattingOptionListSchema = z.infer<
  typeof GaugeChartConditionalFormattingOptionListSchema
>

export const GaugeChartConditionalFormattingSchema = z
  .object({
    ConditionalFormattingOptions: z
      .intersection(
        GaugeChartConditionalFormattingOptionListSchema,
        z
          .any()
          .meta({
            description: 'Conditional formatting options of a <code>GaugeChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting of a <code>GaugeChartVisual</code>.' })

export type GaugeChartConditionalFormattingSchema = z.infer<
  typeof GaugeChartConditionalFormattingSchema
>

export const GaugeChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        GaugeChartConfigurationSchema,
        z.any().meta({ description: 'The configuration of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    ConditionalFormatting: z
      .intersection(
        GaugeChartConditionalFormattingSchema,
        z
          .any()
          .meta({ description: 'The conditional formatting of a <code>GaugeChartVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type GaugeChartVisualSchema = z.infer<typeof GaugeChartVisualSchema>

export const LineChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The category field wells of a line chart. Values are grouped by category fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The value field wells of a line chart. Values are aggregated based on categories.',
          }),
      )
      .exactOptional(),
    Colors: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The color field wells of a line chart. Values are grouped by category fields.',
          }),
      )
      .exactOptional(),
    SmallMultiples: z
      .intersection(
        SmallMultiplesDimensionFieldListSchema,
        z.any().meta({ description: 'The small multiples field well of a line chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a line chart.' })

export type LineChartAggregatedFieldWellsSchema = z.infer<
  typeof LineChartAggregatedFieldWellsSchema
>

export const LineChartFieldWellsSchema = z
  .object({
    LineChartAggregatedFieldWells: z
      .intersection(
        LineChartAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a line chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a line chart.' })

export type LineChartFieldWellsSchema = z.infer<typeof LineChartFieldWellsSchema>

export const LineChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the category fields.' }),
      )
      .exactOptional(),
    CategoryItemsLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The limit on the number of categories that are displayed in a line chart.',
          }),
      )
      .exactOptional(),
    ColorItemsLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of lines that are displayed in a line chart.',
          }),
      )
      .exactOptional(),
    SmallMultiplesSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the small multiples field.' }),
      )
      .exactOptional(),
    SmallMultiplesLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of small multiples panels that are displayed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a line chart.' })

export type LineChartSortConfigurationSchema = z.infer<typeof LineChartSortConfigurationSchema>

export const PeriodsForwardSchema = z.int().min(1).max(1000)

export type PeriodsForwardSchema = z.infer<typeof PeriodsForwardSchema>

export const PeriodsBackwardSchema = z.int().min(0).max(1000)

export type PeriodsBackwardSchema = z.infer<typeof PeriodsBackwardSchema>

export const PredictionIntervalSchema = z.int().min(50).max(95)

export type PredictionIntervalSchema = z.infer<typeof PredictionIntervalSchema>

export const SeasonalitySchema = z.int().min(1).max(180)

export type SeasonalitySchema = z.infer<typeof SeasonalitySchema>

export const TimeBasedForecastPropertiesSchema = z
  .object({
    PeriodsForward: z
      .intersection(
        PeriodsForwardSchema,
        z.any().meta({ description: 'The periods forward setup of a forecast computation.' }),
      )
      .exactOptional(),
    PeriodsBackward: z
      .intersection(
        PeriodsBackwardSchema,
        z.any().meta({ description: 'The periods backward setup of a forecast computation.' }),
      )
      .exactOptional(),
    UpperBoundary: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The upper boundary setup of a forecast computation.' }),
      )
      .exactOptional(),
    LowerBoundary: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The lower boundary setup of a forecast computation.' }),
      )
      .exactOptional(),
    PredictionInterval: z
      .intersection(
        PredictionIntervalSchema,
        z.any().meta({ description: 'The prediction interval setup of a forecast computation.' }),
      )
      .exactOptional(),
    Seasonality: z
      .intersection(
        SeasonalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>NULL</code>: The input is set to <code>NULL</code>.</p> </li> <li> <p> <code>NON_NULL</code>: The input is set to a custom value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The forecast properties setup of a forecast in the line chart.' })

export type TimeBasedForecastPropertiesSchema = z.infer<typeof TimeBasedForecastPropertiesSchema>

export const WhatIfPointScenarioSchema = z
  .object({
    Date: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date that you need the forecast results for.' }),
    ),
    Value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({ description: 'The target value that you want to meet for the provided date.' }),
    ),
  })
  .meta({ description: 'Provides the forecast to meet the target for a particular date.' })

export type WhatIfPointScenarioSchema = z.infer<typeof WhatIfPointScenarioSchema>

export const WhatIfRangeScenarioSchema = z
  .object({
    StartDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The start date in the date range that you need the forecast results for.',
        }),
    ),
    EndDate: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The end date in the date range that you need the forecast results for.',
        }),
    ),
    Value: z.intersection(
      DoubleSchema,
      z
        .any()
        .meta({
          description: 'The target value that you want to meet for the provided date range.',
        }),
    ),
  })
  .meta({ description: 'Provides the forecast to meet the target for a particular date range.' })

export type WhatIfRangeScenarioSchema = z.infer<typeof WhatIfRangeScenarioSchema>

export const ForecastScenarioSchema = z
  .object({
    WhatIfPointScenario: z
      .intersection(
        WhatIfPointScenarioSchema,
        z.any().meta({ description: 'The what-if analysis forecast setup with the target date.' }),
      )
      .exactOptional(),
    WhatIfRangeScenario: z
      .intersection(
        WhatIfRangeScenarioSchema,
        z.any().meta({ description: 'The what-if analysis forecast setup with the date range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The forecast scenario of a forecast in the line chart.' })

export type ForecastScenarioSchema = z.infer<typeof ForecastScenarioSchema>

export const ForecastConfigurationSchema = z
  .object({
    ForecastProperties: z
      .intersection(
        TimeBasedForecastPropertiesSchema,
        z
          .any()
          .meta({ description: 'The forecast properties setup of a forecast in the line chart.' }),
      )
      .exactOptional(),
    Scenario: z
      .intersection(
        ForecastScenarioSchema,
        z.any().meta({ description: 'The forecast scenario of a forecast in the line chart.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: "The forecast configuration that is used in a line chart's display properties.",
  })

export type ForecastConfigurationSchema = z.infer<typeof ForecastConfigurationSchema>

export const ForecastConfigurationListSchema = z.array(ForecastConfigurationSchema).max(10)

export type ForecastConfigurationListSchema = z.infer<typeof ForecastConfigurationListSchema>

export const LineChartTypeSchema = z.enum(['LINE', 'AREA', 'STACKED_AREA'])

export type LineChartTypeSchema = z.infer<typeof LineChartTypeSchema>

export const MissingDataTreatmentOptionSchema = z.enum([
  'INTERPOLATE',
  'SHOW_AS_ZERO',
  'SHOW_AS_BLANK',
])

export type MissingDataTreatmentOptionSchema = z.infer<typeof MissingDataTreatmentOptionSchema>

export const MissingDataConfigurationSchema = z
  .object({
    TreatmentOption: z
      .intersection(
        MissingDataTreatmentOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The treatment option that determines how missing data should be rendered. Choose from the following options:</p> <ul> <li> <p> <code>INTERPOLATE</code>: Interpolate missing values between the prior and the next known value.</p> </li> <li> <p> <code>SHOW_AS_ZERO</code>: Show missing values as the value <code>0</code>.</p> </li> <li> <p> <code>SHOW_AS_BLANK</code>: Display a blank space when rendering missing data.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration options that determine how missing data is treated during the rendering of a line chart.',
  })

export type MissingDataConfigurationSchema = z.infer<typeof MissingDataConfigurationSchema>

export const MissingDataConfigurationListSchema = z.array(MissingDataConfigurationSchema).max(100)

export type MissingDataConfigurationListSchema = z.infer<typeof MissingDataConfigurationListSchema>

export const LineSeriesAxisDisplayOptionsSchema = z
  .object({
    AxisOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the line series axis.',
          }),
      )
      .exactOptional(),
    MissingDataConfigurations: z
      .intersection(
        MissingDataConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'The configuration options that determine how missing data is treated during the rendering of a line chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The series axis configuration of a line chart.' })

export type LineSeriesAxisDisplayOptionsSchema = z.infer<typeof LineSeriesAxisDisplayOptionsSchema>

export const LineInterpolationSchema = z.enum(['LINEAR', 'SMOOTH', 'STEPPED'])

export type LineInterpolationSchema = z.infer<typeof LineInterpolationSchema>

export const LineChartLineStyleSchema = z.enum(['SOLID', 'DOTTED', 'DASHED'])

export type LineChartLineStyleSchema = z.infer<typeof LineChartLineStyleSchema>

export const LineChartLineStyleSettingsSchema = z
  .object({
    LineVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'Configuration option that determines whether to show the line for the series.',
          }),
      )
      .exactOptional(),
    LineInterpolation: z
      .intersection(
        LineInterpolationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Interpolation style for line series.</p> <ul> <li> <p> <code>LINEAR</code>: Show as default, linear style.</p> </li> <li> <p> <code>SMOOTH</code>: Show as a smooth curve.</p> </li> <li> <p> <code>STEPPED</code>: Show steps in line.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LineStyle: z
      .intersection(
        LineChartLineStyleSchema,
        z
          .any()
          .meta({
            description:
              '<p>Line style for line series.</p> <ul> <li> <p> <code>SOLID</code>: Show as a solid line.</p> </li> <li> <p> <code>DOTTED</code>: Show as a dotted line.</p> </li> <li> <p> <code>DASHED</code>: Show as a dashed line.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LineWidth: z
      .intersection(
        PixelLengthSchema,
        z.any().meta({ description: 'Width that determines the line thickness.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Line styles options for a line series in <code>LineChartVisual</code>.' })

export type LineChartLineStyleSettingsSchema = z.infer<typeof LineChartLineStyleSettingsSchema>

export const LineChartMarkerShapeSchema = z.enum([
  'CIRCLE',
  'TRIANGLE',
  'SQUARE',
  'DIAMOND',
  'ROUNDED_SQUARE',
])

export type LineChartMarkerShapeSchema = z.infer<typeof LineChartMarkerShapeSchema>

export const LineChartMarkerStyleSettingsSchema = z
  .object({
    MarkerVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'Configuration option that determines whether to show the markers in the series.',
          }),
      )
      .exactOptional(),
    MarkerShape: z
      .intersection(
        LineChartMarkerShapeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Shape option for markers in the series.</p> <ul> <li> <p> <code>CIRCLE</code>: Show marker as a circle.</p> </li> <li> <p> <code>TRIANGLE</code>: Show marker as a triangle.</p> </li> <li> <p> <code>SQUARE</code>: Show marker as a square.</p> </li> <li> <p> <code>DIAMOND</code>: Show marker as a diamond.</p> </li> <li> <p> <code>ROUNDED_SQUARE</code>: Show marker as a rounded square.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MarkerSize: z
      .intersection(
        PixelLengthSchema,
        z.any().meta({ description: 'Size of marker in the series.' }),
      )
      .exactOptional(),
    MarkerColor: z
      .intersection(HexColorSchema, z.any().meta({ description: 'Color of marker in the series.' }))
      .exactOptional(),
  })
  .meta({ description: 'Marker styles options for a line series in <code>LineChartVisual</code>.' })

export type LineChartMarkerStyleSettingsSchema = z.infer<typeof LineChartMarkerStyleSettingsSchema>

export const LineChartDefaultSeriesSettingsSchema = z
  .object({
    AxisBinding: z
      .intersection(
        AxisBindingSchema,
        z.any().meta({ description: 'The axis to which you are binding all line series to.' }),
      )
      .exactOptional(),
    LineStyleSettings: z
      .intersection(
        LineChartLineStyleSettingsSchema,
        z.any().meta({ description: 'Line styles options for all line series in the visual.' }),
      )
      .exactOptional(),
    MarkerStyleSettings: z
      .intersection(
        LineChartMarkerStyleSettingsSchema,
        z.any().meta({ description: 'Marker styles options for all line series in the visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
  })

export type LineChartDefaultSeriesSettingsSchema = z.infer<
  typeof LineChartDefaultSeriesSettingsSchema
>

export const LineChartSeriesSettingsSchema = z
  .object({
    LineStyleSettings: z
      .intersection(
        LineChartLineStyleSettingsSchema,
        z
          .any()
          .meta({
            description: 'Line styles options for a line series in <code>LineChartVisual</code>.',
          }),
      )
      .exactOptional(),
    MarkerStyleSettings: z
      .intersection(
        LineChartMarkerStyleSettingsSchema,
        z
          .any()
          .meta({
            description: 'Marker styles options for a line series in <code>LineChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the presentation of a line series in the visual',
  })

export type LineChartSeriesSettingsSchema = z.infer<typeof LineChartSeriesSettingsSchema>

export const FieldSeriesItemSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z
        .any()
        .meta({
          description: 'The field ID of the field for which you are setting the axis binding.',
        }),
    ),
    AxisBinding: z.intersection(
      AxisBindingSchema,
      z.any().meta({ description: 'The axis that you are binding the field to.' }),
    ),
    Settings: z
      .intersection(
        LineChartSeriesSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of line series associated to the field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field series item configuration of a line chart.' })

export type FieldSeriesItemSchema = z.infer<typeof FieldSeriesItemSchema>

export const DataFieldSeriesItemSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z
        .any()
        .meta({
          description: 'The field ID of the field that you are setting the axis binding to.',
        }),
    ),
    FieldValue: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description: 'The field value of the field that you are setting the axis binding to.',
          }),
      )
      .exactOptional(),
    AxisBinding: z.intersection(
      AxisBindingSchema,
      z.any().meta({ description: 'The axis that you are binding the field to.' }),
    ),
    Settings: z
      .intersection(
        LineChartSeriesSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of line series associated to the field.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data field series item configuration of a line chart.' })

export type DataFieldSeriesItemSchema = z.infer<typeof DataFieldSeriesItemSchema>

export const SeriesItemSchema = z
  .object({
    FieldSeriesItem: z
      .intersection(
        FieldSeriesItemSchema,
        z.any().meta({ description: 'The field series item configuration of a line chart.' }),
      )
      .exactOptional(),
    DataFieldSeriesItem: z
      .intersection(
        DataFieldSeriesItemSchema,
        z.any().meta({ description: 'The data field series item configuration of a line chart.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The series item configuration of a line chart.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type SeriesItemSchema = z.infer<typeof SeriesItemSchema>

export const SeriesItemListSchema = z.array(SeriesItemSchema).max(10)

export type SeriesItemListSchema = z.infer<typeof SeriesItemListSchema>

export const LineChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        LineChartFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a line chart.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        LineChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a line chart.' }),
      )
      .exactOptional(),
    ForecastConfigurations: z
      .intersection(
        ForecastConfigurationListSchema,
        z.any().meta({ description: 'The forecast configuration of a line chart.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        LineChartTypeSchema,
        z.any().meta({ description: 'Determines the type of the line chart.' }),
      )
      .exactOptional(),
    SmallMultiplesOptions: z
      .intersection(
        SmallMultiplesOptionsSchema,
        z.any().meta({ description: 'The small multiples setup for the visual.' }),
      )
      .exactOptional(),
    XAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The options that determine the presentation of the x-axis.' }),
      )
      .exactOptional(),
    XAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the x-axis label.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisDisplayOptions: z
      .intersection(
        LineSeriesAxisDisplayOptionsSchema,
        z.any().meta({ description: 'The series axis configuration of a line chart.' }),
      )
      .exactOptional(),
    PrimaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the y-axis label.',
          }),
      )
      .exactOptional(),
    SecondaryYAxisDisplayOptions: z
      .intersection(
        LineSeriesAxisDisplayOptionsSchema,
        z.any().meta({ description: 'The series axis configuration of a line chart.' }),
      )
      .exactOptional(),
    SecondaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the presentation of the secondary y-axis label.',
          }),
      )
      .exactOptional(),
    DefaultSeriesSettings: z
      .intersection(
        LineChartDefaultSeriesSettingsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default presentation of all line series in <code>LineChartVisual</code>.',
          }),
      )
      .exactOptional(),
    Series: z
      .intersection(
        SeriesItemListSchema,
        z.any().meta({ description: 'The series item configuration of a line chart.' }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend configuration of a line chart.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z.any().meta({ description: 'The data label configuration of a line chart.' }),
      )
      .exactOptional(),
    ReferenceLines: z
      .intersection(
        ReferenceLineListSchema,
        z.any().meta({ description: 'The reference lines configuration of a line chart.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip configuration of a line chart.' }),
      )
      .exactOptional(),
    ContributionAnalysisDefaults: z
      .intersection(
        ContributionAnalysisDefaultListSchema,
        z
          .any()
          .meta({
            description: "The default configuration of a line chart's contribution analysis.",
          }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The visual palette configuration of a line chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a line chart.' })

export type LineChartConfigurationSchema = z.infer<typeof LineChartConfigurationSchema>

export const LineChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        LineChartConfigurationSchema,
        z.any().meta({ description: 'The configuration of a line chart.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type LineChartVisualSchema = z.infer<typeof LineChartVisualSchema>

export const HeatMapDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type HeatMapDimensionFieldListSchema = z.infer<typeof HeatMapDimensionFieldListSchema>

export const HeatMapMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type HeatMapMeasureFieldListSchema = z.infer<typeof HeatMapMeasureFieldListSchema>

export const HeatMapAggregatedFieldWellsSchema = z
  .object({
    Rows: z
      .intersection(
        HeatMapDimensionFieldListSchema,
        z.any().meta({ description: 'The rows field well of a heat map.' }),
      )
      .exactOptional(),
    Columns: z
      .intersection(
        HeatMapDimensionFieldListSchema,
        z.any().meta({ description: 'The columns field well of a heat map.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        HeatMapMeasureFieldListSchema,
        z.any().meta({ description: 'The values field well of a heat map.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field wells of a heat map.' })

export type HeatMapAggregatedFieldWellsSchema = z.infer<typeof HeatMapAggregatedFieldWellsSchema>

export const HeatMapFieldWellsSchema = z
  .object({
    HeatMapAggregatedFieldWells: z
      .intersection(
        HeatMapAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a heat map.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field well configuration of a heat map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type HeatMapFieldWellsSchema = z.infer<typeof HeatMapFieldWellsSchema>

export const HeatMapSortConfigurationSchema = z
  .object({
    HeatMapRowSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The field sort configuration of the rows fields.' }),
      )
      .exactOptional(),
    HeatMapColumnSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z
          .any()
          .meta({
            description:
              "The column sort configuration for heat map for columns that aren't a part of a field well.",
          }),
      )
      .exactOptional(),
    HeatMapRowItemsLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of rows that are displayed in a heat map.',
          }),
      )
      .exactOptional(),
    HeatMapColumnItemsLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of columns that are displayed in a heat map.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a heat map.' })

export type HeatMapSortConfigurationSchema = z.infer<typeof HeatMapSortConfigurationSchema>

export const DataColorSchema = z
  .object({
    Color: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color that is applied to the data value.' }),
      )
      .exactOptional(),
    DataValue: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The data value that the color is applied to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the color that is applied to a particular data value.' })

export type DataColorSchema = z.infer<typeof DataColorSchema>

export const ColorScaleColorListSchema = z.array(DataColorSchema).min(2).max(3)

export type ColorScaleColorListSchema = z.infer<typeof ColorScaleColorListSchema>

export const ColorFillTypeSchema = z.enum(['DISCRETE', 'GRADIENT'])

export type ColorFillTypeSchema = z.infer<typeof ColorFillTypeSchema>

export const ColorScaleSchema = z
  .object({
    Colors: z.intersection(
      ColorScaleColorListSchema,
      z
        .any()
        .meta({ description: 'Determines the list of colors that are applied to the visual.' }),
    ),
    ColorFillType: z.intersection(
      ColorFillTypeSchema,
      z.any().meta({ description: 'Determines the color fill type.' }),
    ),
    NullValueColor: z
      .intersection(
        DataColorSchema,
        z.any().meta({ description: 'Determines the color that is applied to null values.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the color scale that is applied to the visual.' })

export type ColorScaleSchema = z.infer<typeof ColorScaleSchema>

export const HeatMapConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        HeatMapFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        HeatMapSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a heat map.' }),
      )
      .exactOptional(),
    RowLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options of the row that is displayed in a <code>heat map</code>.',
          }),
      )
      .exactOptional(),
    ColumnLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The label options of the column that is displayed in a heat map.',
          }),
      )
      .exactOptional(),
    ColorScale: z
      .intersection(
        ColorScaleSchema,
        z
          .any()
          .meta({
            description: 'The color options (gradient color, point of divergence) in a heat map.',
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine if visual data labels are displayed.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a heat map.' })

export type HeatMapConfigurationSchema = z.infer<typeof HeatMapConfigurationSchema>

export const HeatMapVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        HeatMapConfigurationSchema,
        z.any().meta({ description: 'The configuration of a heat map.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type HeatMapVisualSchema = z.infer<typeof HeatMapVisualSchema>

export const TreeMapDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type TreeMapDimensionFieldListSchema = z.infer<typeof TreeMapDimensionFieldListSchema>

export const TreeMapMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type TreeMapMeasureFieldListSchema = z.infer<typeof TreeMapMeasureFieldListSchema>

export const TreeMapAggregatedFieldWellsSchema = z
  .object({
    Groups: z
      .intersection(
        TreeMapDimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The group by field well of a tree map. Values are grouped based on group by fields.',
          }),
      )
      .exactOptional(),
    Sizes: z
      .intersection(
        TreeMapMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The size field well of a tree map. Values are aggregated based on group by fields.',
          }),
      )
      .exactOptional(),
    Colors: z
      .intersection(
        TreeMapMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The color field well of a tree map. Values are grouped by aggregations based on group by fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Aggregated field wells of a tree map.' })

export type TreeMapAggregatedFieldWellsSchema = z.infer<typeof TreeMapAggregatedFieldWellsSchema>

export const TreeMapFieldWellsSchema = z
  .object({
    TreeMapAggregatedFieldWells: z
      .intersection(
        TreeMapAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a tree map.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a tree map.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type TreeMapFieldWellsSchema = z.infer<typeof TreeMapFieldWellsSchema>

export const TreeMapSortConfigurationSchema = z
  .object({
    TreeMapSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of group by fields.' }),
      )
      .exactOptional(),
    TreeMapGroupItemsLimitConfiguration: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z.any().meta({ description: 'The limit on the number of groups that are displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a tree map.' })

export type TreeMapSortConfigurationSchema = z.infer<typeof TreeMapSortConfigurationSchema>

export const TreeMapConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        TreeMapFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        TreeMapSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a tree map.' }),
      )
      .exactOptional(),
    GroupLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility) of the groups that are displayed in a tree map.',
          }),
      )
      .exactOptional(),
    SizeLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility) of the sizes that are displayed in a tree map.',
          }),
      )
      .exactOptional(),
    ColorLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility) for the colors displayed in a tree map.',
          }),
      )
      .exactOptional(),
    ColorScale: z
      .intersection(
        ColorScaleSchema,
        z
          .any()
          .meta({
            description: 'The color options (gradient color, point of divergence) of a tree map.',
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine if visual data labels are displayed.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a tree map.' })

export type TreeMapConfigurationSchema = z.infer<typeof TreeMapConfigurationSchema>

export const TreeMapVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        TreeMapConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type TreeMapVisualSchema = z.infer<typeof TreeMapVisualSchema>

export const GeospatialMapAggregatedFieldWellsSchema = z
  .object({
    Geospatial: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The geospatial field wells of a geospatial map. Values are grouped by geospatial fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The size field wells of a geospatial map. Values are aggregated based on geospatial fields.',
          }),
      )
      .exactOptional(),
    Colors: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The color field wells of a geospatial map.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field wells for a geospatial map.' })

export type GeospatialMapAggregatedFieldWellsSchema = z.infer<
  typeof GeospatialMapAggregatedFieldWellsSchema
>

export const GeospatialMapFieldWellsSchema = z
  .object({
    GeospatialMapAggregatedFieldWells: z
      .intersection(
        GeospatialMapAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field well for a geospatial map.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a <code>GeospatialMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type GeospatialMapFieldWellsSchema = z.infer<typeof GeospatialMapFieldWellsSchema>

export const LatitudeSchema = z.number().min(-90).max(90)

export type LatitudeSchema = z.infer<typeof LatitudeSchema>

export const LongitudeSchema = z.number().min(-1800).max(1800)

export type LongitudeSchema = z.infer<typeof LongitudeSchema>

export const GeospatialCoordinateBoundsSchema = z
  .object({
    North: z.intersection(
      LatitudeSchema,
      z
        .any()
        .meta({
          description: 'The latitude of the north bound of the geospatial coordinate bounds.',
        }),
    ),
    South: z.intersection(
      LatitudeSchema,
      z
        .any()
        .meta({
          description: 'The latitude of the south bound of the geospatial coordinate bounds.',
        }),
    ),
    West: z.intersection(
      LongitudeSchema,
      z
        .any()
        .meta({
          description: 'The longitude of the west bound of the geospatial coordinate bounds.',
        }),
    ),
    East: z.intersection(
      LongitudeSchema,
      z
        .any()
        .meta({
          description: 'The longitude of the east bound of the geospatial coordinate bounds.',
        }),
    ),
  })
  .meta({
    description: 'The bound options (north, south, west, east) of the geospatial window options.',
  })

export type GeospatialCoordinateBoundsSchema = z.infer<typeof GeospatialCoordinateBoundsSchema>

export const MapZoomModeSchema = z.enum(['AUTO', 'MANUAL'])

export type MapZoomModeSchema = z.infer<typeof MapZoomModeSchema>

export const GeospatialWindowOptionsSchema = z
  .object({
    Bounds: z
      .intersection(
        GeospatialCoordinateBoundsSchema,
        z
          .any()
          .meta({
            description:
              'The bounds options (north, south, west, east) of the geospatial window options.',
          }),
      )
      .exactOptional(),
    MapZoomMode: z
      .intersection(
        MapZoomModeSchema,
        z
          .any()
          .meta({
            description: 'The map zoom modes (manual, auto) of the geospatial window options.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The window options of the geospatial map visual.' })

export type GeospatialWindowOptionsSchema = z.infer<typeof GeospatialWindowOptionsSchema>

export const BaseMapStyleTypeSchema = z.enum(['LIGHT_GRAY', 'DARK_GRAY', 'STREET', 'IMAGERY'])

export type BaseMapStyleTypeSchema = z.infer<typeof BaseMapStyleTypeSchema>

export const GeospatialMapStyleOptionsSchema = z
  .object({
    BaseMapStyle: z
      .intersection(
        BaseMapStyleTypeSchema,
        z.any().meta({ description: 'The base map style of the geospatial map.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The map style options of the geospatial map.' })

export type GeospatialMapStyleOptionsSchema = z.infer<typeof GeospatialMapStyleOptionsSchema>

export const GeospatialSelectedPointStyleSchema = z.enum(['POINT', 'CLUSTER'])

export type GeospatialSelectedPointStyleSchema = z.infer<typeof GeospatialSelectedPointStyleSchema>

export const SimpleClusterMarkerSchema = z
  .object({
    Color: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color of the simple cluster marker.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The simple cluster marker of the cluster marker.' })

export type SimpleClusterMarkerSchema = z.infer<typeof SimpleClusterMarkerSchema>

export const ClusterMarkerSchema = z
  .object({
    SimpleClusterMarker: z
      .intersection(
        SimpleClusterMarkerSchema,
        z.any().meta({ description: 'The simple cluster marker of the cluster marker.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The cluster marker that is a part of the cluster marker configuration.' })

export type ClusterMarkerSchema = z.infer<typeof ClusterMarkerSchema>

export const ClusterMarkerConfigurationSchema = z
  .object({
    ClusterMarker: z
      .intersection(
        ClusterMarkerSchema,
        z
          .any()
          .meta({
            description: 'The cluster marker that is a part of the cluster marker configuration',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The cluster marker configuration of the geospatial map selected point style.',
  })

export type ClusterMarkerConfigurationSchema = z.infer<typeof ClusterMarkerConfigurationSchema>

export const GeospatialPointStyleOptionsSchema = z
  .object({
    SelectedPointStyle: z
      .intersection(
        GeospatialSelectedPointStyleSchema,
        z
          .any()
          .meta({
            description: 'The selected point styles (point, cluster) of the geospatial map.',
          }),
      )
      .exactOptional(),
    ClusterMarkerConfiguration: z
      .intersection(
        ClusterMarkerConfigurationSchema,
        z
          .any()
          .meta({ description: 'The cluster marker configuration of the geospatial point style.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The point style of the geospatial map.' })

export type GeospatialPointStyleOptionsSchema = z.infer<typeof GeospatialPointStyleOptionsSchema>

export const GeospatialMapConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        GeospatialMapFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
    WindowOptions: z
      .intersection(
        GeospatialWindowOptionsSchema,
        z.any().meta({ description: 'The window options of the geospatial map.' }),
      )
      .exactOptional(),
    MapStyleOptions: z
      .intersection(
        GeospatialMapStyleOptionsSchema,
        z.any().meta({ description: 'The map style options of the geospatial map.' }),
      )
      .exactOptional(),
    PointStyleOptions: z
      .intersection(
        GeospatialPointStyleOptionsSchema,
        z.any().meta({ description: 'The point style options of the geospatial map.' }),
      )
      .exactOptional(),
    VisualPalette: VisualPaletteSchema.exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>GeospatialMapVisual</code>.' })

export type GeospatialMapConfigurationSchema = z.infer<typeof GeospatialMapConfigurationSchema>

export const GeospatialMapVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        GeospatialMapConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type GeospatialMapVisualSchema = z.infer<typeof GeospatialMapVisualSchema>

export const FilledMapDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type FilledMapDimensionFieldListSchema = z.infer<typeof FilledMapDimensionFieldListSchema>

export const FilledMapMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type FilledMapMeasureFieldListSchema = z.infer<typeof FilledMapMeasureFieldListSchema>

export const FilledMapAggregatedFieldWellsSchema = z
  .object({
    Geospatial: z
      .intersection(
        FilledMapDimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated location field well of the filled map. Values are grouped by location fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        FilledMapMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated color field well of a filled map. Values are aggregated based on location fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field well of the filled map.' })

export type FilledMapAggregatedFieldWellsSchema = z.infer<
  typeof FilledMapAggregatedFieldWellsSchema
>

export const FilledMapFieldWellsSchema = z
  .object({
    FilledMapAggregatedFieldWells: z
      .intersection(
        FilledMapAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field well of the filled map.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a <code>FilledMapVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilledMapFieldWellsSchema = z.infer<typeof FilledMapFieldWellsSchema>

export const FilledMapSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the location fields.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a <code>FilledMapVisual</code>.' })

export type FilledMapSortConfigurationSchema = z.infer<typeof FilledMapSortConfigurationSchema>

export const FilledMapConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        FilledMapFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        FilledMapSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a <code>FilledMapVisual</code>.' }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
    WindowOptions: z
      .intersection(
        GeospatialWindowOptionsSchema,
        z.any().meta({ description: 'The window options of the filled map visual.' }),
      )
      .exactOptional(),
    MapStyleOptions: z
      .intersection(
        GeospatialMapStyleOptionsSchema,
        z.any().meta({ description: 'The map style options of the filled map visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a <code>FilledMapVisual</code>.' })

export type FilledMapConfigurationSchema = z.infer<typeof FilledMapConfigurationSchema>

export const ShapeConditionalFormatSchema = z
  .object({
    BackgroundColor: z.intersection(
      ConditionalFormattingColorSchema,
      z
        .any()
        .meta({
          description:
            'The conditional formatting for the shape background color of a filled map visual.',
        }),
    ),
  })
  .meta({ description: 'The shape conditional formatting of a filled map visual.' })

export type ShapeConditionalFormatSchema = z.infer<typeof ShapeConditionalFormatSchema>

export const FilledMapShapeConditionalFormattingSchema = z
  .object({
    FieldId: z.intersection(
      FieldIdSchema,
      z.any().meta({ description: 'The field ID of the filled map shape.' }),
    ),
    Format: z
      .intersection(
        ShapeConditionalFormatSchema,
        z
          .any()
          .meta({
            description:
              "The conditional formatting that determines the background color of a filled map's shape.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The conditional formatting that determines the shape of the filled map.' })

export type FilledMapShapeConditionalFormattingSchema = z.infer<
  typeof FilledMapShapeConditionalFormattingSchema
>

export const FilledMapConditionalFormattingOptionSchema = z
  .object({
    Shape: z.intersection(
      FilledMapShapeConditionalFormattingSchema,
      z
        .any()
        .meta({
          description: 'The conditional formatting that determines the shape of the filled map.',
        }),
    ),
  })
  .meta({ description: 'Conditional formatting options of a <code>FilledMapVisual</code>.' })

export type FilledMapConditionalFormattingOptionSchema = z.infer<
  typeof FilledMapConditionalFormattingOptionSchema
>

export const FilledMapConditionalFormattingOptionListSchema = z
  .array(FilledMapConditionalFormattingOptionSchema)
  .max(200)

export type FilledMapConditionalFormattingOptionListSchema = z.infer<
  typeof FilledMapConditionalFormattingOptionListSchema
>

export const FilledMapConditionalFormattingSchema = z
  .object({
    ConditionalFormattingOptions: z.intersection(
      FilledMapConditionalFormattingOptionListSchema,
      z
        .any()
        .meta({ description: 'Conditional formatting options of a <code>FilledMapVisual</code>.' }),
    ),
  })
  .meta({ description: 'The conditional formatting of a <code>FilledMapVisual</code>.' })

export type FilledMapConditionalFormattingSchema = z.infer<
  typeof FilledMapConditionalFormattingSchema
>

export const FilledMapVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        FilledMapConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    ConditionalFormatting: z
      .intersection(
        FilledMapConditionalFormattingSchema,
        z
          .any()
          .meta({ description: 'The conditional formatting of a <code>FilledMapVisual</code>.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type FilledMapVisualSchema = z.infer<typeof FilledMapVisualSchema>

export const FunnelChartDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type FunnelChartDimensionFieldListSchema = z.infer<
  typeof FunnelChartDimensionFieldListSchema
>

export const FunnelChartMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type FunnelChartMeasureFieldListSchema = z.infer<typeof FunnelChartMeasureFieldListSchema>

export const FunnelChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        FunnelChartDimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The category field wells of a funnel chart. Values are grouped by category fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        FunnelChartMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The value field wells of a funnel chart. Values are aggregated based on categories.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a <code>FunnelChartVisual</code>.' })

export type FunnelChartAggregatedFieldWellsSchema = z.infer<
  typeof FunnelChartAggregatedFieldWellsSchema
>

export const FunnelChartFieldWellsSchema = z
  .object({
    FunnelChartAggregatedFieldWells: z
      .intersection(
        FunnelChartAggregatedFieldWellsSchema,
        z
          .any()
          .meta({
            description: 'The field well configuration of a <code>FunnelChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field well configuration of a <code>FunnelChartVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FunnelChartFieldWellsSchema = z.infer<typeof FunnelChartFieldWellsSchema>

export const FunnelChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the category fields.' }),
      )
      .exactOptional(),
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z.any().meta({ description: 'The limit on the number of categories displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a <code>FunnelChartVisual</code>.' })

export type FunnelChartSortConfigurationSchema = z.infer<typeof FunnelChartSortConfigurationSchema>

export const FunnelChartMeasureDataLabelStyleSchema = z.enum([
  'VALUE_ONLY',
  'PERCENTAGE_BY_FIRST_STAGE',
  'PERCENTAGE_BY_PREVIOUS_STAGE',
  'VALUE_AND_PERCENTAGE_BY_FIRST_STAGE',
  'VALUE_AND_PERCENTAGE_BY_PREVIOUS_STAGE',
])

export type FunnelChartMeasureDataLabelStyleSchema = z.infer<
  typeof FunnelChartMeasureDataLabelStyleSchema
>

export const FunnelChartDataLabelOptionsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description: 'The visibility option that determines if data labels are displayed.',
          }),
      )
      .exactOptional(),
    CategoryLabelVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({ description: 'The visibility of the category labels within the data labels.' }),
      )
      .exactOptional(),
    MeasureLabelVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({ description: 'The visibility of the measure labels within the data labels.' }),
      )
      .exactOptional(),
    Position: z
      .intersection(
        DataLabelPositionSchema,
        z
          .any()
          .meta({
            description:
              'Determines the positioning of the data label relative to a section of the funnel.',
          }),
      )
      .exactOptional(),
    LabelFontConfiguration: z
      .intersection(
        FontConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The font configuration for the data labels.</p> <p>Only the <code>FontSize</code> attribute of the font configuration is used for data labels.</p>',
          }),
      )
      .exactOptional(),
    LabelColor: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color of the data label text.' }),
      )
      .exactOptional(),
    MeasureDataLabelStyle: z
      .intersection(
        FunnelChartMeasureDataLabelStyleSchema,
        z.any().meta({ description: 'Determines the style of the metric labels.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the presentation of the data labels.' })

export type FunnelChartDataLabelOptionsSchema = z.infer<typeof FunnelChartDataLabelOptionsSchema>

export const FunnelChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        FunnelChartFieldWellsSchema,
        z
          .any()
          .meta({
            description: 'The field well configuration of a <code>FunnelChartVisual</code>.',
          }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        FunnelChartSortConfigurationSchema,
        z
          .any()
          .meta({ description: 'The sort configuration of a <code>FunnelChartVisual</code>.' }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options of the categories that are displayed in a <code>FunnelChartVisual</code>.',
          }),
      )
      .exactOptional(),
    ValueLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options for the values that are displayed in a <code>FunnelChartVisual</code>.',
          }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z
          .any()
          .meta({ description: 'The tooltip configuration of a <code>FunnelChartVisual</code>.' }),
      )
      .exactOptional(),
    DataLabelOptions: z
      .intersection(
        FunnelChartDataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine the presentation of the data labels.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z
          .any()
          .meta({
            description: 'The visual palette configuration of a <code>FunnelChartVisual</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>FunnelChartVisual</code>.' })

export type FunnelChartConfigurationSchema = z.infer<typeof FunnelChartConfigurationSchema>

export const FunnelChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        FunnelChartConfigurationSchema,
        z.any().meta({ description: 'The configuration of a <code>FunnelChartVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type FunnelChartVisualSchema = z.infer<typeof FunnelChartVisualSchema>

export const ScatterPlotCategoricallyAggregatedFieldWellsSchema = z
  .object({
    XAxis: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is aggregated by category.</p>',
          }),
      )
      .exactOptional(),
    YAxis: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is aggregated by category.</p>',
          }),
      )
      .exactOptional(),
    Category: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The category field well of a scatter plot.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The size field well of a scatter plot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field well of a scatter plot.' })

export type ScatterPlotCategoricallyAggregatedFieldWellsSchema = z.infer<
  typeof ScatterPlotCategoricallyAggregatedFieldWellsSchema
>

export const ScatterPlotUnaggregatedFieldWellsSchema = z
  .object({
    XAxis: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The x-axis field well of a scatter plot.</p> <p>The x-axis is a dimension field and cannot be aggregated.</p>',
          }),
      )
      .exactOptional(),
    YAxis: z
      .intersection(
        DimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The y-axis field well of a scatter plot.</p> <p>The y-axis is a dimension field and cannot be aggregated.</p>',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The size field well of a scatter plot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The unaggregated field wells of a scatter plot.' })

export type ScatterPlotUnaggregatedFieldWellsSchema = z.infer<
  typeof ScatterPlotUnaggregatedFieldWellsSchema
>

export const ScatterPlotFieldWellsSchema = z
  .object({
    ScatterPlotCategoricallyAggregatedFieldWells: z
      .intersection(
        ScatterPlotCategoricallyAggregatedFieldWellsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated field wells of a scatter plot. Scatter plots that have a field in the category (group/color) field will have aggregated field wells. The x and y-axes of these scatter plots are aggregated by category.',
          }),
      )
      .exactOptional(),
    ScatterPlotUnaggregatedFieldWells: z
      .intersection(
        ScatterPlotUnaggregatedFieldWellsSchema,
        z
          .any()
          .meta({
            description:
              'The unaggregated field wells of a scatter plot. Scatter plots without a category field well have unaggregated field wells. The x and y-axes of these scatter plots are unaggregated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field well configuration of a scatter plot.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ScatterPlotFieldWellsSchema = z.infer<typeof ScatterPlotFieldWellsSchema>

export const ScatterPlotConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        ScatterPlotFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    XAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's x-axis.",
          }),
      )
      .exactOptional(),
    XAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label display options (grid line, range, scale, and axis step) of the scatter plot's x-axis.",
          }),
      )
      .exactOptional(),
    YAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options (label text, label visibility, and sort icon visibility) of the scatter plot's y-axis.",
          }),
      )
      .exactOptional(),
    YAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label display options (grid line, range, scale, and axis step) of the scatter plot's y-axis.",
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine if visual data labels are displayed.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a scatter plot.' })

export type ScatterPlotConfigurationSchema = z.infer<typeof ScatterPlotConfigurationSchema>

export const ScatterPlotVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        ScatterPlotConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type ScatterPlotVisualSchema = z.infer<typeof ScatterPlotVisualSchema>

export const ComboChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The aggregated category field wells of a combo chart.' }),
      )
      .exactOptional(),
    BarValues: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description: 'The aggregated <code>BarValues</code> field well of a combo chart.',
          }),
      )
      .exactOptional(),
    Colors: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The aggregated colors field well of a combo chart.' }),
      )
      .exactOptional(),
    LineValues: z
      .intersection(
        MeasureFieldListSchema,
        z
          .any()
          .meta({
            description: 'The aggregated <code>LineValues</code> field well of a combo chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field wells of a combo chart.' })

export type ComboChartAggregatedFieldWellsSchema = z.infer<
  typeof ComboChartAggregatedFieldWellsSchema
>

export const ComboChartFieldWellsSchema = z
  .object({
    ComboChartAggregatedFieldWells: z
      .intersection(
        ComboChartAggregatedFieldWellsSchema,
        z
          .any()
          .meta({
            description:
              'The aggregated field wells of a combo chart. Combo charts only have aggregated field wells. Columns in a combo chart are aggregated by category.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of the visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ComboChartFieldWellsSchema = z.infer<typeof ComboChartFieldWellsSchema>

export const ComboChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z
          .any()
          .meta({
            description: 'The sort configuration of the category field well in a combo chart.',
          }),
      )
      .exactOptional(),
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The item limit configuration for the category field well of a combo chart.',
          }),
      )
      .exactOptional(),
    ColorSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z
          .any()
          .meta({
            description: 'The sort configuration of the color field well in a combo chart.',
          }),
      )
      .exactOptional(),
    ColorItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The item limit configuration of the color field well in a combo chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a <code>ComboChartVisual</code>.' })

export type ComboChartSortConfigurationSchema = z.infer<typeof ComboChartSortConfigurationSchema>

export const ComboChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        ComboChartFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        ComboChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a <code>ComboChartVisual</code>.' }),
      )
      .exactOptional(),
    BarsArrangement: z
      .intersection(
        BarsArrangementSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines the bar arrangement in a combo chart. The following are valid values in this structure:</p> <ul> <li> <p> <code>CLUSTERED</code>: For clustered bar combo charts.</p> </li> <li> <p> <code>STACKED</code>: For stacked bar combo charts.</p> </li> <li> <p> <code>STACKED_PERCENT</code>: Do not use. If you use this value, the operation returns a validation error.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CategoryAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The category axis of a combo chart.' }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility, and sort icon visibility) of a combo chart category (group/color) field well.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label display options (grid line, range, scale, and axis step) of a combo chart's primary y-axis (bar) field well.",
          }),
      )
      .exactOptional(),
    PrimaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options (label text, label visibility, and sort icon visibility) of a combo chart's primary y-axis (bar) field well.",
          }),
      )
      .exactOptional(),
    SecondaryYAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label display options (grid line, range, scale, axis step) of a combo chart's secondary y-axis (line) field well.",
          }),
      )
      .exactOptional(),
    SecondaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options (label text, label visibility, and sort icon visibility) of a combo chart's secondary y-axis(line) field well.",
          }),
      )
      .exactOptional(),
    ColorLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              "The label options (label text, label visibility, and sort icon visibility) of a combo chart's color field well.",
          }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    BarDataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a bar in a combo chart.</p>',
          }),
      )
      .exactOptional(),
    LineDataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The options that determine if visual data labels are displayed.</p> <p>The data label options for a line in a combo chart.</p>',
          }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
    ReferenceLines: z
      .intersection(
        ReferenceLineListSchema,
        z.any().meta({ description: 'The reference line setup of the visual.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>ComboChartVisual</code>.' })

export type ComboChartConfigurationSchema = z.infer<typeof ComboChartConfigurationSchema>

export const ComboChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        ComboChartConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A combo chart.</p> <p>The <code>ComboChartVisual</code> includes stacked bar combo charts and clustered bar combo charts</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type ComboChartVisualSchema = z.infer<typeof ComboChartVisualSchema>

export const BoxPlotDimensionFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type BoxPlotDimensionFieldListSchema = z.infer<typeof BoxPlotDimensionFieldListSchema>

export const BoxPlotMeasureFieldListSchema = z.array(MeasureFieldSchema).max(5)

export type BoxPlotMeasureFieldListSchema = z.infer<typeof BoxPlotMeasureFieldListSchema>

export const BoxPlotAggregatedFieldWellsSchema = z
  .object({
    GroupBy: z
      .intersection(
        BoxPlotDimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The group by field well of a box plot chart. Values are grouped based on group by fields.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        BoxPlotMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The value field well of a box plot chart. Values are aggregated based on group by fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field well for a box plot.' })

export type BoxPlotAggregatedFieldWellsSchema = z.infer<typeof BoxPlotAggregatedFieldWellsSchema>

export const BoxPlotFieldWellsSchema = z
  .object({
    BoxPlotAggregatedFieldWells: z
      .intersection(
        BoxPlotAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a box plot.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a <code>BoxPlotVisual</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type BoxPlotFieldWellsSchema = z.infer<typeof BoxPlotFieldWellsSchema>

export const BoxPlotSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of a group by fields.' }),
      )
      .exactOptional(),
    PaginationConfiguration: z
      .intersection(
        PaginationConfigurationSchema,
        z
          .any()
          .meta({ description: 'The pagination configuration of a table visual or box plot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a <code>BoxPlotVisual</code>.' })

export type BoxPlotSortConfigurationSchema = z.infer<typeof BoxPlotSortConfigurationSchema>

export const BoxPlotFillStyleSchema = z.enum(['SOLID', 'TRANSPARENT'])

export type BoxPlotFillStyleSchema = z.infer<typeof BoxPlotFillStyleSchema>

export const BoxPlotStyleOptionsSchema = z
  .object({
    FillStyle: z
      .intersection(
        BoxPlotFillStyleSchema,
        z.any().meta({ description: 'The fill styles (solid, transparent) of the box plot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The style options of the box plot.' })

export type BoxPlotStyleOptionsSchema = z.infer<typeof BoxPlotStyleOptionsSchema>

export const BoxPlotOptionsSchema = z
  .object({
    StyleOptions: z
      .intersection(
        BoxPlotStyleOptionsSchema,
        z.any().meta({ description: 'The style options of the box plot.' }),
      )
      .exactOptional(),
    OutlierVisibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'Determines the visibility of the outlier in a box plot.' }),
      )
      .exactOptional(),
    AllDataPointsVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({ description: 'Determines the visibility of all data points of the box plot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options of a box plot visual.' })

export type BoxPlotOptionsSchema = z.infer<typeof BoxPlotOptionsSchema>

export const BoxPlotChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        BoxPlotFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        BoxPlotSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a <code>BoxPlotVisual</code>.' }),
      )
      .exactOptional(),
    BoxPlotOptions: z
      .intersection(
        BoxPlotOptionsSchema,
        z.any().meta({ description: 'The box plot chart options for a box plot visual' }),
      )
      .exactOptional(),
    CategoryAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label display options (grid line, range, scale, axis step) of a box plot category.',
          }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility and sort Icon visibility) of a box plot category.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label display options (grid line, range, scale, axis step) of a box plot category.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility and sort icon visibility) of a box plot value.',
          }),
      )
      .exactOptional(),
    Legend: LegendOptionsSchema.exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip display setup of the visual.' }),
      )
      .exactOptional(),
    ReferenceLines: z
      .intersection(
        ReferenceLineListSchema,
        z.any().meta({ description: 'The reference line setup of the visual.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>BoxPlotVisual</code>.' })

export type BoxPlotChartConfigurationSchema = z.infer<typeof BoxPlotChartConfigurationSchema>

export const BoxPlotVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        BoxPlotChartConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type BoxPlotVisualSchema = z.infer<typeof BoxPlotVisualSchema>

export const WaterfallChartAggregatedFieldWellsSchema = z
  .object({
    Categories: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The category field wells of a waterfall visual.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The value field wells of a waterfall visual.' }),
      )
      .exactOptional(),
    Breakdowns: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The breakdown field wells of a waterfall visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a waterfall visual.' })

export type WaterfallChartAggregatedFieldWellsSchema = z.infer<
  typeof WaterfallChartAggregatedFieldWellsSchema
>

export const WaterfallChartFieldWellsSchema = z
  .object({
    WaterfallChartAggregatedFieldWells: z
      .intersection(
        WaterfallChartAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a waterfall visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a waterfall visual.' })

export type WaterfallChartFieldWellsSchema = z.infer<typeof WaterfallChartFieldWellsSchema>

export const WaterfallChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the category fields.' }),
      )
      .exactOptional(),
    BreakdownItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z.any().meta({ description: 'The limit on the number of bar groups that are displayed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a waterfall visual.' })

export type WaterfallChartSortConfigurationSchema = z.infer<
  typeof WaterfallChartSortConfigurationSchema
>

export const WaterfallChartOptionsSchema = z
  .object({
    TotalBarLabel: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'This option determines the total bar label of a waterfall visual.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the presentation of a waterfall visual.' })

export type WaterfallChartOptionsSchema = z.infer<typeof WaterfallChartOptionsSchema>

export const WaterfallChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        WaterfallChartFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a waterfall visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        WaterfallChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a waterfall visual.' }),
      )
      .exactOptional(),
    WaterfallChartOptions: z
      .intersection(
        WaterfallChartOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of a waterfall visual.',
          }),
      )
      .exactOptional(),
    CategoryAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the category axis label.',
          }),
      )
      .exactOptional(),
    CategoryAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the category axis.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the y-axis label.',
          }),
      )
      .exactOptional(),
    PrimaryYAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The options that determine the presentation of the y-axis.' }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend configuration of a waterfall visual.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z.any().meta({ description: 'The data label configuration of a waterfall visual.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The visual palette configuration of a waterfall visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a waterfall visual.' })

export type WaterfallChartConfigurationSchema = z.infer<typeof WaterfallChartConfigurationSchema>

export const WaterfallVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        WaterfallChartConfigurationSchema,
        z.any().meta({ description: 'The configuration for a waterfall visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type WaterfallVisualSchema = z.infer<typeof WaterfallVisualSchema>

export const HistogramMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type HistogramMeasureFieldListSchema = z.infer<typeof HistogramMeasureFieldListSchema>

export const HistogramAggregatedFieldWellsSchema = z
  .object({
    Values: z
      .intersection(
        HistogramMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The value field wells of a histogram. Values are aggregated by <code>COUNT</code> or <code>DISTINCT_COUNT</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a histogram.' })

export type HistogramAggregatedFieldWellsSchema = z.infer<
  typeof HistogramAggregatedFieldWellsSchema
>

export const HistogramFieldWellsSchema = z
  .object({
    HistogramAggregatedFieldWells: z
      .intersection(
        HistogramAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a histogram.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a histogram.' })

export type HistogramFieldWellsSchema = z.infer<typeof HistogramFieldWellsSchema>

export const HistogramBinTypeSchema = z.enum(['BIN_COUNT', 'BIN_WIDTH'])

export type HistogramBinTypeSchema = z.infer<typeof HistogramBinTypeSchema>

export const BinCountValueSchema = z.int().min(0)

export type BinCountValueSchema = z.infer<typeof BinCountValueSchema>

export const BinCountOptionsSchema = z
  .object({
    Value: z
      .intersection(
        BinCountValueSchema,
        z.any().meta({ description: 'The options that determine the bin count value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the bin count of a histogram.' })

export type BinCountOptionsSchema = z.infer<typeof BinCountOptionsSchema>

export const BinWidthValueSchema = z.number().min(0)

export type BinWidthValueSchema = z.infer<typeof BinWidthValueSchema>

export const BinCountLimitSchema = z.int().min(0).max(1000)

export type BinCountLimitSchema = z.infer<typeof BinCountLimitSchema>

export const BinWidthOptionsSchema = z
  .object({
    Value: z
      .intersection(
        BinWidthValueSchema,
        z.any().meta({ description: 'The options that determine the bin width value.' }),
      )
      .exactOptional(),
    BinCountLimit: z
      .intersection(
        BinCountLimitSchema,
        z.any().meta({ description: 'The options that determine the bin count limit.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the bin width of a histogram.' })

export type BinWidthOptionsSchema = z.infer<typeof BinWidthOptionsSchema>

export const HistogramBinOptionsSchema = z
  .object({
    SelectedBinType: z
      .intersection(
        HistogramBinTypeSchema,
        z.any().meta({ description: 'The options that determine the selected bin type.' }),
      )
      .exactOptional(),
    BinCount: z
      .intersection(
        BinCountOptionsSchema,
        z.any().meta({ description: 'The options that determine the bin count of a histogram.' }),
      )
      .exactOptional(),
    BinWidth: z
      .intersection(
        BinWidthOptionsSchema,
        z.any().meta({ description: 'The options that determine the bin width of a histogram.' }),
      )
      .exactOptional(),
    StartValue: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The options that determine the bin start value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that determine the presentation of histogram bins.' })

export type HistogramBinOptionsSchema = z.infer<typeof HistogramBinOptionsSchema>

export const HistogramConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        HistogramFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a histogram.' }),
      )
      .exactOptional(),
    XAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The options that determine the presentation of the x-axis.' }),
      )
      .exactOptional(),
    XAxisLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description: 'The options that determine the presentation of the x-axis label.',
          }),
      )
      .exactOptional(),
    YAxisDisplayOptions: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The options that determine the presentation of the y-axis.' }),
      )
      .exactOptional(),
    BinOptions: z
      .intersection(
        HistogramBinOptionsSchema,
        z
          .any()
          .meta({ description: 'The options that determine the presentation of histogram bins.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z.any().meta({ description: 'The data label configuration of a histogram.' }),
      )
      .exactOptional(),
    Tooltip: z
      .intersection(
        TooltipOptionsSchema,
        z.any().meta({ description: 'The tooltip configuration of a histogram.' }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The visual palette configuration of a histogram.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for a <code>HistogramVisual</code>.' })

export type HistogramConfigurationSchema = z.infer<typeof HistogramConfigurationSchema>

export const HistogramVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        HistogramConfigurationSchema,
        z.any().meta({ description: 'The configuration for a <code>HistogramVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type HistogramVisualSchema = z.infer<typeof HistogramVisualSchema>

export const WordCloudDimensionFieldListSchema = z.array(DimensionFieldSchema).max(10)

export type WordCloudDimensionFieldListSchema = z.infer<typeof WordCloudDimensionFieldListSchema>

export const WordCloudMeasureFieldListSchema = z.array(MeasureFieldSchema).max(1)

export type WordCloudMeasureFieldListSchema = z.infer<typeof WordCloudMeasureFieldListSchema>

export const WordCloudAggregatedFieldWellsSchema = z
  .object({
    GroupBy: z
      .intersection(
        WordCloudDimensionFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The group by field well of a word cloud. Values are grouped by group by fields.',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        WordCloudMeasureFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The size field well of a word cloud. Values are aggregated based on group by fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The aggregated field wells of a word cloud.' })

export type WordCloudAggregatedFieldWellsSchema = z.infer<
  typeof WordCloudAggregatedFieldWellsSchema
>

export const WordCloudFieldWellsSchema = z
  .object({
    WordCloudAggregatedFieldWells: z
      .intersection(
        WordCloudAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a word cloud.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The field wells of a word cloud visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type WordCloudFieldWellsSchema = z.infer<typeof WordCloudFieldWellsSchema>

export const WordCloudSortConfigurationSchema = z
  .object({
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The limit on the number of groups that are displayed in a word cloud.',
          }),
      )
      .exactOptional(),
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of group by fields.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a word cloud visual.' })

export type WordCloudSortConfigurationSchema = z.infer<typeof WordCloudSortConfigurationSchema>

export const WordCloudWordOrientationSchema = z.enum(['HORIZONTAL', 'HORIZONTAL_AND_VERTICAL'])

export type WordCloudWordOrientationSchema = z.infer<typeof WordCloudWordOrientationSchema>

export const WordCloudWordScalingSchema = z.enum(['EMPHASIZE', 'NORMAL'])

export type WordCloudWordScalingSchema = z.infer<typeof WordCloudWordScalingSchema>

export const WordCloudCloudLayoutSchema = z.enum(['FLUID', 'NORMAL'])

export type WordCloudCloudLayoutSchema = z.infer<typeof WordCloudCloudLayoutSchema>

export const WordCloudWordCasingSchema = z.enum(['LOWER_CASE', 'EXISTING_CASE'])

export type WordCloudWordCasingSchema = z.infer<typeof WordCloudWordCasingSchema>

export const WordCloudWordPaddingSchema = z.enum(['NONE', 'SMALL', 'MEDIUM', 'LARGE'])

export type WordCloudWordPaddingSchema = z.infer<typeof WordCloudWordPaddingSchema>

export const WordCloudMaximumStringLengthSchema = z.int().min(1).max(100)

export type WordCloudMaximumStringLengthSchema = z.infer<typeof WordCloudMaximumStringLengthSchema>

export const WordCloudOptionsSchema = z
  .object({
    WordOrientation: z
      .intersection(
        WordCloudWordOrientationSchema,
        z
          .any()
          .meta({
            description:
              'The word orientation options (horizontal, horizontal_and_vertical) for the words in a word cloud.',
          }),
      )
      .exactOptional(),
    WordScaling: z
      .intersection(
        WordCloudWordScalingSchema,
        z
          .any()
          .meta({
            description:
              'The word scaling options (emphasize, normal) for the words in a word cloud.',
          }),
      )
      .exactOptional(),
    CloudLayout: z
      .intersection(
        WordCloudCloudLayoutSchema,
        z.any().meta({ description: 'The cloud layout options (fluid, normal) of a word cloud.' }),
      )
      .exactOptional(),
    WordCasing: z
      .intersection(
        WordCloudWordCasingSchema,
        z
          .any()
          .meta({
            description:
              'The word casing options (lower_case, existing_case) for the words in a word cloud.',
          }),
      )
      .exactOptional(),
    WordPadding: z
      .intersection(
        WordCloudWordPaddingSchema,
        z
          .any()
          .meta({
            description:
              'The word padding options (none, small, medium, large) for the words in a word cloud.',
          }),
      )
      .exactOptional(),
    MaximumStringLength: z
      .intersection(
        WordCloudMaximumStringLengthSchema,
        z.any().meta({ description: 'The length limit of each word from 1-100.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The word cloud options for a word cloud visual.' })

export type WordCloudOptionsSchema = z.infer<typeof WordCloudOptionsSchema>

export const WordCloudChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        WordCloudFieldWellsSchema,
        z.any().meta({ description: 'The field wells of the visual.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        WordCloudSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a word cloud visual.' }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The label options (label text, label visibility, and sort icon visibility) for the word cloud category.',
          }),
      )
      .exactOptional(),
    WordCloudOptions: z
      .intersection(
        WordCloudOptionsSchema,
        z.any().meta({ description: 'The options for a word cloud visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a word cloud visual.' })

export type WordCloudChartConfigurationSchema = z.infer<typeof WordCloudChartConfigurationSchema>

export const WordCloudVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers..',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        WordCloudChartConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type WordCloudVisualSchema = z.infer<typeof WordCloudVisualSchema>

export const TopBottomRankedComputationResultSizeSchema = z.int().min(1).max(20)

export type TopBottomRankedComputationResultSizeSchema = z.infer<
  typeof TopBottomRankedComputationResultSizeSchema
>

export const TopBottomComputationTypeSchema = z.enum(['TOP', 'BOTTOM'])

export type TopBottomComputationTypeSchema = z.infer<typeof TopBottomComputationTypeSchema>

export const TopBottomRankedComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Category: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The category field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    ResultSize: z
      .intersection(
        TopBottomRankedComputationResultSizeSchema,
        z.any().meta({ description: 'The result size of a top and bottom ranked computation.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      TopBottomComputationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The computation type. Choose one of the following options:</p> <ul> <li> <p>TOP: A top ranked computation.</p> </li> <li> <p>BOTTOM: A bottom ranked computation.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The top ranked and bottom ranked computation configuration.' })

export type TopBottomRankedComputationSchema = z.infer<typeof TopBottomRankedComputationSchema>

export const TopBottomMoversComputationMoverSizeSchema = z.int().min(1).max(20)

export type TopBottomMoversComputationMoverSizeSchema = z.infer<
  typeof TopBottomMoversComputationMoverSizeSchema
>

export const TopBottomSortOrderSchema = z.enum(['PERCENT_DIFFERENCE', 'ABSOLUTE_DIFFERENCE'])

export type TopBottomSortOrderSchema = z.infer<typeof TopBottomSortOrderSchema>

export const TopBottomMoversComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Category: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The category field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    MoverSize: z
      .intersection(
        TopBottomMoversComputationMoverSizeSchema,
        z
          .any()
          .meta({ description: 'The mover size setup of the top and bottom movers computation.' }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        TopBottomSortOrderSchema,
        z
          .any()
          .meta({ description: 'The sort order setup of the top and bottom movers computation.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      TopBottomComputationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The computation type. Choose from the following options:</p> <ul> <li> <p>TOP: Top movers computation.</p> </li> <li> <p>BOTTOM: Bottom movers computation.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The top movers and bottom movers computation setup.' })

export type TopBottomMoversComputationSchema = z.infer<typeof TopBottomMoversComputationSchema>

export const TotalAggregationComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Value: z.intersection(
      MeasureFieldSchema,
      z.any().meta({ description: 'The value field that is used in a computation.' }),
    ),
  })
  .meta({ description: 'The total aggregation computation configuration.' })

export type TotalAggregationComputationSchema = z.infer<typeof TotalAggregationComputationSchema>

export const MaximumMinimumComputationTypeSchema = z.enum(['MAXIMUM', 'MINIMUM'])

export type MaximumMinimumComputationTypeSchema = z.infer<
  typeof MaximumMinimumComputationTypeSchema
>

export const MaximumMinimumComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      MaximumMinimumComputationTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of computation. Choose one of the following options:</p> <ul> <li> <p>MAXIMUM: A maximum computation.</p> </li> <li> <p>MINIMUM: A minimum computation.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'The maximum and minimum computation configuration.' })

export type MaximumMinimumComputationSchema = z.infer<typeof MaximumMinimumComputationSchema>

export const MetricComparisonComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    FromValue: z.intersection(
      MeasureFieldSchema,
      z
        .any()
        .meta({ description: 'The field that is used in a metric comparison from value setup.' }),
    ),
    TargetValue: z.intersection(
      MeasureFieldSchema,
      z
        .any()
        .meta({ description: 'The field that is used in a metric comparison to value setup.' }),
    ),
  })
  .meta({ description: 'The metric comparison computation configuration.' })

export type MetricComparisonComputationSchema = z.infer<typeof MetricComparisonComputationSchema>

export const PeriodOverPeriodComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The period over period computation configuration.' })

export type PeriodOverPeriodComputationSchema = z.infer<typeof PeriodOverPeriodComputationSchema>

export const PeriodToDateComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    PeriodTimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The time granularity setup of period to date computation. Choose from the following options:</p> <ul> <li> <p>YEAR: Year to date.</p> </li> <li> <p>MONTH: Month to date.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The period to date computation configuration.' })

export type PeriodToDateComputationSchema = z.infer<typeof PeriodToDateComputationSchema>

export const GrowthRatePeriodSizeSchema = z.int().min(2).max(52)

export type GrowthRatePeriodSizeSchema = z.infer<typeof GrowthRatePeriodSizeSchema>

export const GrowthRateComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    PeriodSize: z
      .intersection(
        GrowthRatePeriodSizeSchema,
        z.any().meta({ description: 'The period size setup of a growth rate computation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The growth rate computation configuration.' })

export type GrowthRateComputationSchema = z.infer<typeof GrowthRateComputationSchema>

export const UniqueValuesComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Category: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The category field that is used in a computation.' }),
    ),
  })
  .meta({ description: 'The unique values computation configuration.' })

export type UniqueValuesComputationSchema = z.infer<typeof UniqueValuesComputationSchema>

export const ForecastComputationSeasonalitySchema = z.enum(['AUTOMATIC', 'CUSTOM'])

export type ForecastComputationSeasonalitySchema = z.infer<
  typeof ForecastComputationSeasonalitySchema
>

export const ForecastComputationCustomSeasonalityValueSchema = z.int().min(1).max(180)

export type ForecastComputationCustomSeasonalityValueSchema = z.infer<
  typeof ForecastComputationCustomSeasonalityValueSchema
>

export const ForecastComputationSchema = z
  .object({
    ComputationId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for a computation.' }),
    ),
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of a computation.' }))
      .exactOptional(),
    Time: z.intersection(
      DimensionFieldSchema,
      z.any().meta({ description: 'The time field that is used in a computation.' }),
    ),
    Value: z
      .intersection(
        MeasureFieldSchema,
        z.any().meta({ description: 'The value field that is used in a computation.' }),
      )
      .exactOptional(),
    PeriodsForward: z
      .intersection(
        PeriodsForwardSchema,
        z.any().meta({ description: 'The periods forward setup of a forecast computation.' }),
      )
      .exactOptional(),
    PeriodsBackward: z
      .intersection(
        PeriodsBackwardSchema,
        z.any().meta({ description: 'The periods backward setup of a forecast computation.' }),
      )
      .exactOptional(),
    UpperBoundary: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The upper boundary setup of a forecast computation.' }),
      )
      .exactOptional(),
    LowerBoundary: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The lower boundary setup of a forecast computation.' }),
      )
      .exactOptional(),
    PredictionInterval: z
      .intersection(
        PredictionIntervalSchema,
        z.any().meta({ description: 'The prediction interval setup of a forecast computation.' }),
      )
      .exactOptional(),
    Seasonality: z
      .intersection(
        ForecastComputationSeasonalitySchema,
        z
          .any()
          .meta({
            description:
              '<p>The seasonality setup of a forecast computation. Choose one of the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> </p> </li> <li> <p> <code>CUSTOM</code>: Checks the custom seasonality value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomSeasonalityValue: z
      .intersection(
        ForecastComputationCustomSeasonalityValueSchema,
        z
          .any()
          .meta({ description: 'The custom seasonality value setup of a forecast computation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The forecast computation configuration.' })

export type ForecastComputationSchema = z.infer<typeof ForecastComputationSchema>

export const ComputationSchema = z
  .object({
    TopBottomRanked: z
      .intersection(
        TopBottomRankedComputationSchema,
        z
          .any()
          .meta({ description: 'The top ranked and bottom ranked computation configuration.' }),
      )
      .exactOptional(),
    TopBottomMovers: z
      .intersection(
        TopBottomMoversComputationSchema,
        z
          .any()
          .meta({ description: 'The top movers and bottom movers computation configuration.' }),
      )
      .exactOptional(),
    TotalAggregation: z
      .intersection(
        TotalAggregationComputationSchema,
        z.any().meta({ description: 'The total aggregation computation configuration.' }),
      )
      .exactOptional(),
    MaximumMinimum: z
      .intersection(
        MaximumMinimumComputationSchema,
        z.any().meta({ description: 'The maximum and minimum computation configuration.' }),
      )
      .exactOptional(),
    MetricComparison: z
      .intersection(
        MetricComparisonComputationSchema,
        z.any().meta({ description: 'The metric comparison computation configuration.' }),
      )
      .exactOptional(),
    PeriodOverPeriod: z
      .intersection(
        PeriodOverPeriodComputationSchema,
        z.any().meta({ description: 'The period over period computation configuration.' }),
      )
      .exactOptional(),
    PeriodToDate: z
      .intersection(
        PeriodToDateComputationSchema,
        z
          .any()
          .meta({
            description: 'The period to <code>DataSetIdentifier</code> computation configuration.',
          }),
      )
      .exactOptional(),
    GrowthRate: z
      .intersection(
        GrowthRateComputationSchema,
        z.any().meta({ description: 'The growth rate computation configuration.' }),
      )
      .exactOptional(),
    UniqueValues: z
      .intersection(
        UniqueValuesComputationSchema,
        z.any().meta({ description: 'The unique values computation configuration.' }),
      )
      .exactOptional(),
    Forecast: z
      .intersection(
        ForecastComputationSchema,
        z.any().meta({ description: 'The forecast computation configuration.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The computation union that is used in an insight visual.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ComputationSchema = z.infer<typeof ComputationSchema>

export const ComputationListSchema = z.array(ComputationSchema).max(100)

export type ComputationListSchema = z.infer<typeof ComputationListSchema>

export const NarrativeStringSchema = z.string().max(150000)

export type NarrativeStringSchema = z.infer<typeof NarrativeStringSchema>

export const CustomNarrativeOptionsSchema = z
  .object({
    Narrative: z.intersection(
      NarrativeStringSchema,
      z.any().meta({ description: 'The string input of custom narrative.' }),
    ),
  })
  .meta({ description: 'The custom narrative options.' })

export type CustomNarrativeOptionsSchema = z.infer<typeof CustomNarrativeOptionsSchema>

export const InsightConfigurationSchema = z
  .object({
    Computations: z
      .intersection(
        ComputationListSchema,
        z.any().meta({ description: 'The computations configurations of the insight visual' }),
      )
      .exactOptional(),
    CustomNarrative: z
      .intersection(
        CustomNarrativeOptionsSchema,
        z.any().meta({ description: 'The custom narrative of the insight visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of an insight visual.' })

export type InsightConfigurationSchema = z.infer<typeof InsightConfigurationSchema>

export const InsightVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    InsightConfiguration: z
      .intersection(
        InsightConfigurationSchema,
        z.any().meta({ description: 'The configuration of an insight visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    DataSetIdentifier: z.intersection(
      DataSetIdentifierSchema,
      z.any().meta({ description: 'The dataset that is used in the insight visual.' }),
    ),
  })
  .meta({
    description:
      '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type InsightVisualSchema = z.infer<typeof InsightVisualSchema>

export const SankeyDiagramAggregatedFieldWellsSchema = z
  .object({
    Source: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The source field wells of a sankey diagram.' }),
      )
      .exactOptional(),
    Destination: z
      .intersection(
        DimensionFieldListSchema,
        z.any().meta({ description: 'The destination field wells of a sankey diagram.' }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        MeasureFieldListSchema,
        z.any().meta({ description: 'The weight field wells of a sankey diagram.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a sankey diagram.' })

export type SankeyDiagramAggregatedFieldWellsSchema = z.infer<
  typeof SankeyDiagramAggregatedFieldWellsSchema
>

export const SankeyDiagramFieldWellsSchema = z
  .object({
    SankeyDiagramAggregatedFieldWells: z
      .intersection(
        SankeyDiagramAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a sankey diagram.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field well configuration of a sankey diagram.' })

export type SankeyDiagramFieldWellsSchema = z.infer<typeof SankeyDiagramFieldWellsSchema>

export const SankeyDiagramSortConfigurationSchema = z
  .object({
    WeightSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The sort configuration of the weight fields.' }),
      )
      .exactOptional(),
    SourceItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The limit on the number of source nodes that are displayed in a sankey diagram.',
          }),
      )
      .exactOptional(),
    DestinationItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The limit on the number of destination nodes that are displayed in a sankey diagram.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a sankey diagram.' })

export type SankeyDiagramSortConfigurationSchema = z.infer<
  typeof SankeyDiagramSortConfigurationSchema
>

export const SankeyDiagramChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        SankeyDiagramFieldWellsSchema,
        z.any().meta({ description: 'The field well configuration of a sankey diagram.' }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        SankeyDiagramSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a sankey diagram.' }),
      )
      .exactOptional(),
    DataLabels: z
      .intersection(
        DataLabelOptionsSchema,
        z.any().meta({ description: 'The data label configuration of a sankey diagram.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a sankey diagram.' })

export type SankeyDiagramChartConfigurationSchema = z.infer<
  typeof SankeyDiagramChartConfigurationSchema
>

export const SankeyDiagramVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        SankeyDiagramChartConfigurationSchema,
        z.any().meta({ description: 'The configuration of a sankey diagram.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type SankeyDiagramVisualSchema = z.infer<typeof SankeyDiagramVisualSchema>

export const CustomContentTypeSchema = z.enum(['IMAGE', 'OTHER_EMBEDDED_CONTENT'])

export type CustomContentTypeSchema = z.infer<typeof CustomContentTypeSchema>

export const CustomContentImageScalingConfigurationSchema = z.enum([
  'FIT_TO_HEIGHT',
  'FIT_TO_WIDTH',
  'DO_NOT_SCALE',
  'SCALE_TO_VISUAL',
])

export type CustomContentImageScalingConfigurationSchema = z.infer<
  typeof CustomContentImageScalingConfigurationSchema
>

export const CustomContentConfigurationSchema = z
  .object({
    ContentUrl: z
      .intersection(
        URLOperationTemplateSchema,
        z
          .any()
          .meta({
            description:
              'The input URL that links to the custom content that you want in the custom visual.',
          }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        CustomContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The content type of the custom content visual. You can use this to have the visual render as an image.',
          }),
      )
      .exactOptional(),
    ImageScaling: z
      .intersection(
        CustomContentImageScalingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              "The sizing options for the size of the custom content visual. This structure is required when the <code>ContentType</code> of the visual is <code>'IMAGE'</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>CustomContentVisual</code>.' })

export type CustomContentConfigurationSchema = z.infer<typeof CustomContentConfigurationSchema>

export const CustomContentVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        CustomContentConfigurationSchema,
        z.any().meta({ description: 'The configuration of a <code>CustomContentVisual</code>.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    DataSetIdentifier: z.intersection(
      DataSetIdentifierSchema,
      z
        .any()
        .meta({
          description:
            "The dataset that is used to create the custom content visual. You can't create a visual without a dataset.",
        }),
    ),
  })
  .meta({
    description:
      '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type CustomContentVisualSchema = z.infer<typeof CustomContentVisualSchema>

export const EmptyVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    DataSetIdentifier: z.intersection(
      DataSetIdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The data set that is used in the empty visual. Every visual requires a dataset to render.',
        }),
    ),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An empty visual.</p> <p>Empty visuals are used in layouts but have not been configured to show any data. A new visual created in the Amazon QuickSight console is considered an <code>EmptyVisual</code> until a visual type is selected.</p>',
  })

export type EmptyVisualSchema = z.infer<typeof EmptyVisualSchema>

export const RadarChartCategoryFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type RadarChartCategoryFieldListSchema = z.infer<typeof RadarChartCategoryFieldListSchema>

export const RadarChartColorFieldListSchema = z.array(DimensionFieldSchema).max(1)

export type RadarChartColorFieldListSchema = z.infer<typeof RadarChartColorFieldListSchema>

export const RadarChartValuesFieldListSchema = z.array(MeasureFieldSchema).max(20)

export type RadarChartValuesFieldListSchema = z.infer<typeof RadarChartValuesFieldListSchema>

export const RadarChartAggregatedFieldWellsSchema = z
  .object({
    Category: z
      .intersection(
        RadarChartCategoryFieldListSchema,
        z.any().meta({ description: 'The aggregated field well categories of a radar chart.' }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        RadarChartColorFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The color that are assigned to the aggregated field wells of a radar chart.',
          }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        RadarChartValuesFieldListSchema,
        z
          .any()
          .meta({
            description:
              'The values that are assigned to the aggregated field wells of a radar chart.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The aggregated field well configuration of a <code>RadarChartVisual</code>.',
  })

export type RadarChartAggregatedFieldWellsSchema = z.infer<
  typeof RadarChartAggregatedFieldWellsSchema
>

export const RadarChartFieldWellsSchema = z
  .object({
    RadarChartAggregatedFieldWells: z
      .intersection(
        RadarChartAggregatedFieldWellsSchema,
        z.any().meta({ description: 'The aggregated field wells of a radar chart visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field wells of a radar chart visual.' })

export type RadarChartFieldWellsSchema = z.infer<typeof RadarChartFieldWellsSchema>

export const RadarChartSortConfigurationSchema = z
  .object({
    CategorySort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The category sort options of a radar chart.' }),
      )
      .exactOptional(),
    CategoryItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z.any().meta({ description: 'The category items limit for a radar chart.' }),
      )
      .exactOptional(),
    ColorSort: z
      .intersection(
        FieldSortOptionsListSchema,
        z.any().meta({ description: 'The color sort configuration of a radar chart.' }),
      )
      .exactOptional(),
    ColorItemsLimit: z
      .intersection(
        ItemsLimitConfigurationSchema,
        z.any().meta({ description: 'The color items limit of a radar chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sort configuration of a <code>RadarChartVisual</code>.' })

export type RadarChartSortConfigurationSchema = z.infer<typeof RadarChartSortConfigurationSchema>

export const RadarChartShapeSchema = z.enum(['CIRCLE', 'POLYGON'])

export type RadarChartShapeSchema = z.infer<typeof RadarChartShapeSchema>

export const RadarChartAreaStyleSettingsSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility settings of a radar chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configured style settings of a radar chart.' })

export type RadarChartAreaStyleSettingsSchema = z.infer<typeof RadarChartAreaStyleSettingsSchema>

export const RadarChartSeriesSettingsSchema = z
  .object({
    AreaStyleSettings: z
      .intersection(
        RadarChartAreaStyleSettingsSchema,
        z.any().meta({ description: 'The area style settings of a radar chart.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The series settings of a radar chart.' })

export type RadarChartSeriesSettingsSchema = z.infer<typeof RadarChartSeriesSettingsSchema>

export const RadarChartStartAngleSchema = z.number().min(-360).max(360)

export type RadarChartStartAngleSchema = z.infer<typeof RadarChartStartAngleSchema>

export const RadarChartConfigurationSchema = z
  .object({
    FieldWells: z
      .intersection(
        RadarChartFieldWellsSchema,
        z
          .any()
          .meta({
            description: 'The field well configuration of a <code>RadarChartVisual</code>.',
          }),
      )
      .exactOptional(),
    SortConfiguration: z
      .intersection(
        RadarChartSortConfigurationSchema,
        z.any().meta({ description: 'The sort configuration of a <code>RadarChartVisual</code>.' }),
      )
      .exactOptional(),
    Shape: z
      .intersection(
        RadarChartShapeSchema,
        z.any().meta({ description: 'The shape of the radar chart.' }),
      )
      .exactOptional(),
    BaseSeriesSettings: z
      .intersection(
        RadarChartSeriesSettingsSchema,
        z.any().meta({ description: 'The base sreies settings of a radar chart.' }),
      )
      .exactOptional(),
    StartAngle: z
      .intersection(
        RadarChartStartAngleSchema,
        z.any().meta({ description: "The start angle of a radar chart's axis." }),
      )
      .exactOptional(),
    VisualPalette: z
      .intersection(
        VisualPaletteSchema,
        z.any().meta({ description: 'The palette (chart color) display setup of the visual.' }),
      )
      .exactOptional(),
    AlternateBandColorsVisibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              'Determines the visibility of the colors of alternatign bands in a radar chart.',
          }),
      )
      .exactOptional(),
    AlternateBandEvenColor: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description: 'The color of the even-numbered alternate bands of a radar chart.',
          }),
      )
      .exactOptional(),
    AlternateBandOddColor: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({ description: 'The color of the odd-numbered alternate bands of a radar chart.' }),
      )
      .exactOptional(),
    CategoryAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The category axis of a radar chart.' }),
      )
      .exactOptional(),
    CategoryLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z.any().meta({ description: 'The category label options of a radar chart.' }),
      )
      .exactOptional(),
    ColorAxis: z
      .intersection(
        AxisDisplayOptionsSchema,
        z.any().meta({ description: 'The color axis of a radar chart.' }),
      )
      .exactOptional(),
    ColorLabelOptions: z
      .intersection(
        ChartAxisLabelOptionsSchema,
        z.any().meta({ description: 'The color label options of a radar chart.' }),
      )
      .exactOptional(),
    Legend: z
      .intersection(
        LegendOptionsSchema,
        z.any().meta({ description: 'The legend display setup of the visual.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a <code>RadarChartVisual</code>.' })

export type RadarChartConfigurationSchema = z.infer<typeof RadarChartConfigurationSchema>

export const RadarChartVisualSchema = z
  .object({
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier of a visual. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have visuals with the same identifiers.',
        }),
    ),
    Title: z
      .intersection(
        VisualTitleLabelOptionsSchema,
        z.any().meta({ description: 'The title that is displayed on the visual.' }),
      )
      .exactOptional(),
    Subtitle: z
      .intersection(
        VisualSubtitleLabelOptionsSchema,
        z.any().meta({ description: 'The subtitle that is displayed on the visual.' }),
      )
      .exactOptional(),
    ChartConfiguration: z
      .intersection(
        RadarChartConfigurationSchema,
        z.any().meta({ description: 'The configuration settings of the visual.' }),
      )
      .exactOptional(),
    Actions: z
      .intersection(
        VisualCustomActionListSchema,
        z
          .any()
          .meta({ description: 'The list of custom actions that are configured for a visual.' }),
      )
      .exactOptional(),
    ColumnHierarchies: z
      .intersection(
        ColumnHierarchyListSchema,
        z
          .any()
          .meta({
            description: 'The column hierarchy that is used during drill-downs and drill-ups.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A radar chart visual.' })

export type RadarChartVisualSchema = z.infer<typeof RadarChartVisualSchema>

export const VisualSchema = z
  .object({
    TableVisual: z
      .intersection(
        TableVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A table visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tabular.html">Using tables as visuals</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PivotTableVisual: z
      .intersection(
        PivotTableVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A pivot table.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pivot-table.html">Using pivot tables</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    BarChartVisual: z
      .intersection(
        BarChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A bar chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/bar-charts.html">Using bar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    KPIVisual: z
      .intersection(
        KPIVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A key performance indicator (KPI).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/kpi.html">Using KPIs</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PieChartVisual: z
      .intersection(
        PieChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A pie or donut chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/pie-chart.html">Using pie charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    GaugeChartVisual: z
      .intersection(
        GaugeChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A gauge chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/gauge-chart.html">Using gauge charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    LineChartVisual: z
      .intersection(
        LineChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A line chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/line-charts.html">Using line charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    HeatMapVisual: z
      .intersection(
        HeatMapVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A heat map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/heat-map.html">Using heat maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TreeMapVisual: z
      .intersection(
        TreeMapVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A tree map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/tree-map.html">Using tree maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    GeospatialMapVisual: z
      .intersection(
        GeospatialMapVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A geospatial map or a points on map visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/point-maps.html">Creating point maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilledMapVisual: z
      .intersection(
        FilledMapVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A filled map.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filled-maps.html">Creating filled maps</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FunnelChartVisual: z
      .intersection(
        FunnelChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A funnel chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/funnel-visual-content.html">Using funnel charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ScatterPlotVisual: z
      .intersection(
        ScatterPlotVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A scatter plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/scatter-plot.html">Using scatter plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ComboChartVisual: z
      .intersection(
        ComboChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A combo chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/combo-charts.html">Using combo charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    BoxPlotVisual: z
      .intersection(
        BoxPlotVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A box plot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/box-plots.html">Using box plots</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    WaterfallVisual: z
      .intersection(
        WaterfallVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A waterfall chart.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/waterfall-chart.html">Using waterfall charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    HistogramVisual: z
      .intersection(
        HistogramVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A histogram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/histogram-charts.html">Using histograms</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    WordCloudVisual: z
      .intersection(
        WordCloudVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A word cloud.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/word-cloud.html">Using word clouds</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    InsightVisual: z
      .intersection(
        InsightVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>An insight visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/computational-insights.html">Working with insights</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SankeyDiagramVisual: z
      .intersection(
        SankeyDiagramVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A sankey diagram.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sankey-diagram.html">Using Sankey diagrams</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomContentVisual: z
      .intersection(
        CustomContentVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A visual that contains custom content.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/custom-visual-content.html">Using custom visual content</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    EmptyVisual: z
      .intersection(EmptyVisualSchema, z.any().meta({ description: 'An empty visual.' }))
      .exactOptional(),
    RadarChartVisual: z
      .intersection(
        RadarChartVisualSchema,
        z
          .any()
          .meta({
            description:
              '<p>A radar chart visual.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/radar-chart.html">Using radar charts</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A visual displayed on a sheet in an analysis, dashboard, or template.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type VisualSchema = z.infer<typeof VisualSchema>

export const VisualListSchema = z.array(VisualSchema).max(30)

export type VisualListSchema = z.infer<typeof VisualListSchema>

export const SheetTextBoxContentSchema = z.string().max(150000)

export type SheetTextBoxContentSchema = z.infer<typeof SheetTextBoxContentSchema>

export const SheetTextBoxSchema = z
  .object({
    SheetTextBoxId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for a text box. This identifier must be unique within the context of a dashboard, template, or analysis. Two dashboards, analyses, or templates can have text boxes that share identifiers.',
        }),
    ),
    Content: z
      .intersection(
        SheetTextBoxContentSchema,
        z.any().meta({ description: 'The content that is displayed in the text box.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A text box.' })

export type SheetTextBoxSchema = z.infer<typeof SheetTextBoxSchema>

export const SheetTextBoxListSchema = z.array(SheetTextBoxSchema).max(100)

export type SheetTextBoxListSchema = z.infer<typeof SheetTextBoxListSchema>

export const LayoutElementTypeSchema = z.enum([
  'VISUAL',
  'FILTER_CONTROL',
  'PARAMETER_CONTROL',
  'TEXT_BOX',
])

export type LayoutElementTypeSchema = z.infer<typeof LayoutElementTypeSchema>

export const GridLayoutElementColumnIndexSchema = z.int().min(0).max(35)

export type GridLayoutElementColumnIndexSchema = z.infer<typeof GridLayoutElementColumnIndexSchema>

export const GridLayoutElementColumnSpanSchema = z.int().min(1).max(36)

export type GridLayoutElementColumnSpanSchema = z.infer<typeof GridLayoutElementColumnSpanSchema>

export const GridLayoutElementRowIndexSchema = z.int().min(0).max(9009)

export type GridLayoutElementRowIndexSchema = z.infer<typeof GridLayoutElementRowIndexSchema>

export const GridLayoutElementRowSpanSchema = z.int().min(1).max(21)

export type GridLayoutElementRowSpanSchema = z.infer<typeof GridLayoutElementRowSpanSchema>

export const GridLayoutElementSchema = z
  .object({
    ElementId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'A unique identifier for an element within a grid layout.' }),
    ),
    ElementType: z.intersection(
      LayoutElementTypeSchema,
      z.any().meta({ description: 'The type of element.' }),
    ),
    ColumnIndex: z
      .intersection(
        GridLayoutElementColumnIndexSchema,
        z.any().meta({ description: 'The column index for the upper left corner of an element.' }),
      )
      .exactOptional(),
    ColumnSpan: z.intersection(
      GridLayoutElementColumnSpanSchema,
      z
        .any()
        .meta({
          description: 'The width of a grid element expressed as a number of grid columns.',
        }),
    ),
    RowIndex: z
      .intersection(
        GridLayoutElementRowIndexSchema,
        z.any().meta({ description: 'The row index for the upper left corner of an element.' }),
      )
      .exactOptional(),
    RowSpan: z.intersection(
      GridLayoutElementRowSpanSchema,
      z
        .any()
        .meta({ description: 'The height of a grid element expressed as a number of grid rows.' }),
    ),
  })
  .meta({ description: 'An element within a grid layout.' })

export type GridLayoutElementSchema = z.infer<typeof GridLayoutElementSchema>

export const GridLayoutElementListSchema = z.array(GridLayoutElementSchema).max(430)

export type GridLayoutElementListSchema = z.infer<typeof GridLayoutElementListSchema>

export const ResizeOptionSchema = z.enum(['FIXED', 'RESPONSIVE'])

export type ResizeOptionSchema = z.infer<typeof ResizeOptionSchema>

export const GridLayoutScreenCanvasSizeOptionsSchema = z
  .object({
    ResizeOption: z.intersection(
      ResizeOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This value determines the layout behavior when the viewport is resized.</p> <ul> <li> <p> <code>FIXED</code>: A fixed width will be used when optimizing the layout. In the Amazon QuickSight console, this option is called <code>Classic</code>.</p> </li> <li> <p> <code>RESPONSIVE</code>: The width of the canvas will be responsive and optimized to the view port. In the Amazon QuickSight console, this option is called <code>Tiled</code>.</p> </li> </ul>',
        }),
    ),
    OptimizedViewPortWidth: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              'The width that the view port will be optimized for when the layout renders.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The options that determine the sizing of the canvas used in a grid layout.',
  })

export type GridLayoutScreenCanvasSizeOptionsSchema = z.infer<
  typeof GridLayoutScreenCanvasSizeOptionsSchema
>

export const GridLayoutCanvasSizeOptionsSchema = z
  .object({
    ScreenCanvasSizeOptions: z
      .intersection(
        GridLayoutScreenCanvasSizeOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the sizing of the canvas used in a grid layout.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for the canvas of a grid layout.' })

export type GridLayoutCanvasSizeOptionsSchema = z.infer<typeof GridLayoutCanvasSizeOptionsSchema>

export const GridLayoutConfigurationSchema = z
  .object({
    Elements: z.intersection(
      GridLayoutElementListSchema,
      z.any().meta({ description: 'The elements that are included in a grid layout.' }),
    ),
    CanvasSizeOptions: GridLayoutCanvasSizeOptionsSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for a grid layout. Also called a tiled layout.</p> <p>Visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size.</p>',
  })

export type GridLayoutConfigurationSchema = z.infer<typeof GridLayoutConfigurationSchema>

export const UnlimitedPixelLengthSchema = z
  .string()
  .meta({
    description:
      'String based length that is composed of value and unit in px with Integer.MAX_VALUE as maximum value',
  })

export type UnlimitedPixelLengthSchema = z.infer<typeof UnlimitedPixelLengthSchema>

export const SheetElementConfigurationOverridesSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether or not the overrides are visible. Choose one of the following options:</p> <ul> <li> <p> <code>VISIBLE</code> </p> </li> <li> <p> <code>HIDDEN</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The override configuration of the rendering rules of a sheet.' })

export type SheetElementConfigurationOverridesSchema = z.infer<
  typeof SheetElementConfigurationOverridesSchema
>

export const SheetElementRenderingRuleSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression of the rendering rules of a sheet.' }),
    ),
    ConfigurationOverrides: z.intersection(
      SheetElementConfigurationOverridesSchema,
      z
        .any()
        .meta({ description: 'The override configuration of the rendering rules of a sheet.' }),
    ),
  })
  .meta({ description: 'The rendering rules of a sheet that uses a free-form layout.' })

export type SheetElementRenderingRuleSchema = z.infer<typeof SheetElementRenderingRuleSchema>

export const SheetElementRenderingRuleListSchema = z
  .array(SheetElementRenderingRuleSchema)
  .max(10000)

export type SheetElementRenderingRuleListSchema = z.infer<
  typeof SheetElementRenderingRuleListSchema
>

export const FreeFormLayoutElementBorderStyleSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The border visibility of a free-form layout element.' }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        HexColorWithTransparencySchema,
        z.any().meta({ description: 'The border color of a free-form layout element.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The background style configuration of a free-form layout element.' })

export type FreeFormLayoutElementBorderStyleSchema = z.infer<
  typeof FreeFormLayoutElementBorderStyleSchema
>

export const FreeFormLayoutElementBackgroundStyleSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The background visibility of a free-form layout element.' }),
      )
      .exactOptional(),
    Color: z
      .intersection(
        HexColorWithTransparencySchema,
        z.any().meta({ description: 'The background color of a free-form layout element.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The background style configuration of a free-form layout element.' })

export type FreeFormLayoutElementBackgroundStyleSchema = z.infer<
  typeof FreeFormLayoutElementBackgroundStyleSchema
>

export const LoadingAnimationSchema = z
  .object({
    Visibility: z
      .intersection(
        VisibilitySchema,
        z
          .any()
          .meta({ description: 'The visibility configuration of <code>LoadingAnimation</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of loading animation in free-form layout. ' })

export type LoadingAnimationSchema = z.infer<typeof LoadingAnimationSchema>

export const FreeFormLayoutElementSchema = z
  .object({
    ElementId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({ description: 'A unique identifier for an element within a free-form layout.' }),
    ),
    ElementType: z.intersection(
      LayoutElementTypeSchema,
      z.any().meta({ description: 'The type of element.' }),
    ),
    XAxisLocation: z.intersection(
      PixelLengthSchema,
      z.any().meta({ description: 'The x-axis coordinate of the element.' }),
    ),
    YAxisLocation: z.intersection(
      UnlimitedPixelLengthSchema,
      z.any().meta({ description: 'The y-axis coordinate of the element.' }),
    ),
    Width: z.intersection(
      PixelLengthSchema,
      z.any().meta({ description: 'The width of an element within a free-form layout.' }),
    ),
    Height: z.intersection(
      PixelLengthSchema,
      z.any().meta({ description: 'The height of an element within a free-form layout.' }),
    ),
    Visibility: z
      .intersection(
        VisibilitySchema,
        z.any().meta({ description: 'The visibility of an element within a free-form layout.' }),
      )
      .exactOptional(),
    RenderingRules: z
      .intersection(
        SheetElementRenderingRuleListSchema,
        z
          .any()
          .meta({
            description:
              'The rendering rules that determine when an element should be displayed within a free-form layout.',
          }),
      )
      .exactOptional(),
    BorderStyle: z
      .intersection(
        FreeFormLayoutElementBorderStyleSchema,
        z
          .any()
          .meta({ description: 'The border style configuration of a free-form layout element.' }),
      )
      .exactOptional(),
    SelectedBorderStyle: z
      .intersection(
        FreeFormLayoutElementBorderStyleSchema,
        z
          .any()
          .meta({
            description:
              'The border style configuration of a free-form layout element. This border style is used when the element is selected.',
          }),
      )
      .exactOptional(),
    BackgroundStyle: z
      .intersection(
        FreeFormLayoutElementBackgroundStyleSchema,
        z
          .any()
          .meta({
            description: 'The background style configuration of a free-form layout element.',
          }),
      )
      .exactOptional(),
    LoadingAnimation: z
      .intersection(
        LoadingAnimationSchema,
        z
          .any()
          .meta({
            description: 'The loading animation configuration of a free-form layout element.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An element within a free-form layout.' })

export type FreeFormLayoutElementSchema = z.infer<typeof FreeFormLayoutElementSchema>

export const FreeFromLayoutElementListSchema = z.array(FreeFormLayoutElementSchema).max(430)

export type FreeFromLayoutElementListSchema = z.infer<typeof FreeFromLayoutElementListSchema>

export const FreeFormLayoutScreenCanvasSizeOptionsSchema = z
  .object({
    OptimizedViewPortWidth: z.intersection(
      PixelLengthSchema,
      z
        .any()
        .meta({
          description:
            'The width that the view port will be optimized for when the layout renders.',
        }),
    ),
  })
  .meta({
    description: 'The options that determine the sizing of the canvas used in a free-form layout.',
  })

export type FreeFormLayoutScreenCanvasSizeOptionsSchema = z.infer<
  typeof FreeFormLayoutScreenCanvasSizeOptionsSchema
>

export const FreeFormLayoutCanvasSizeOptionsSchema = z
  .object({
    ScreenCanvasSizeOptions: z
      .intersection(
        FreeFormLayoutScreenCanvasSizeOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the sizing of the canvas used in a free-form layout.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration options for the canvas of a free-form layout.' })

export type FreeFormLayoutCanvasSizeOptionsSchema = z.infer<
  typeof FreeFormLayoutCanvasSizeOptionsSchema
>

export const FreeFormLayoutConfigurationSchema = z
  .object({
    Elements: z.intersection(
      FreeFromLayoutElementListSchema,
      z.any().meta({ description: 'The elements that are included in a free-form layout.' }),
    ),
    CanvasSizeOptions: FreeFormLayoutCanvasSizeOptionsSchema.exactOptional(),
  })
  .meta({ description: 'The configuration of a free-form layout.' })

export type FreeFormLayoutConfigurationSchema = z.infer<typeof FreeFormLayoutConfigurationSchema>

export const FreeFormSectionLayoutConfigurationSchema = z
  .object({
    Elements: z.intersection(
      FreeFromLayoutElementListSchema,
      z.any().meta({ description: 'The elements that are included in the free-form layout.' }),
    ),
  })
  .meta({ description: 'The free-form layout configuration of a section.' })

export type FreeFormSectionLayoutConfigurationSchema = z.infer<
  typeof FreeFormSectionLayoutConfigurationSchema
>

export const SectionLayoutConfigurationSchema = z
  .object({
    FreeFormLayout: z.intersection(
      FreeFormSectionLayoutConfigurationSchema,
      z.any().meta({ description: 'The free-form layout configuration of a section.' }),
    ),
  })
  .meta({ description: 'The layout configuration of a section.' })

export type SectionLayoutConfigurationSchema = z.infer<typeof SectionLayoutConfigurationSchema>

export const LengthSchema = z
  .string()
  .meta({ description: 'String based length that is composed of value and unit' })

export type LengthSchema = z.infer<typeof LengthSchema>

export const SpacingSchema = z
  .object({
    Top: z
      .intersection(LengthSchema, z.any().meta({ description: 'Define the top spacing.' }))
      .exactOptional(),
    Bottom: z
      .intersection(LengthSchema, z.any().meta({ description: 'Define the bottom spacing.' }))
      .exactOptional(),
    Left: z
      .intersection(LengthSchema, z.any().meta({ description: 'Define the left spacing.' }))
      .exactOptional(),
    Right: z
      .intersection(LengthSchema, z.any().meta({ description: 'Define the right spacing.' }))
      .exactOptional(),
  })
  .meta({ description: 'The configuration of spacing (often a margin or padding).' })

export type SpacingSchema = z.infer<typeof SpacingSchema>

export const SectionStyleSchema = z
  .object({
    Height: z
      .intersection(
        PixelLengthSchema,
        z
          .any()
          .meta({
            description:
              '<p>The height of a section.</p> <p>Heights can only be defined for header and footer sections. The default height margin is 0.5 inches. </p>',
          }),
      )
      .exactOptional(),
    Padding: z
      .intersection(
        SpacingSchema,
        z
          .any()
          .meta({
            description:
              '<p>The spacing between section content and its top, bottom, left, and right edges.</p> <p>There is no padding by default.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options that style a section.' })

export type SectionStyleSchema = z.infer<typeof SectionStyleSchema>

export const HeaderFooterSectionConfigurationSchema = z
  .object({
    SectionId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The unique identifier of the header or footer section.' }),
    ),
    Layout: z.intersection(
      SectionLayoutConfigurationSchema,
      z.any().meta({ description: 'The layout configuration of the header or footer section.' }),
    ),
    Style: z
      .intersection(
        SectionStyleSchema,
        z.any().meta({ description: 'The style options of a header or footer section.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a header or footer section.' })

export type HeaderFooterSectionConfigurationSchema = z.infer<
  typeof HeaderFooterSectionConfigurationSchema
>

export const HeaderFooterSectionConfigurationListSchema = z
  .array(HeaderFooterSectionConfigurationSchema)
  .max(1)

export type HeaderFooterSectionConfigurationListSchema = z.infer<
  typeof HeaderFooterSectionConfigurationListSchema
>

export const BodySectionContentSchema = z
  .object({
    Layout: z
      .intersection(
        SectionLayoutConfigurationSchema,
        z.any().meta({ description: 'The layout configuration of a body section.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of content in a body section.' })

export type BodySectionContentSchema = z.infer<typeof BodySectionContentSchema>

export const SectionPageBreakStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type SectionPageBreakStatusSchema = z.infer<typeof SectionPageBreakStatusSchema>

export const SectionAfterPageBreakSchema = z
  .object({
    Status: z
      .intersection(
        SectionPageBreakStatusSchema,
        z
          .any()
          .meta({
            description:
              'The option that enables or disables a page break at the end of a section.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a page break after a section.' })

export type SectionAfterPageBreakSchema = z.infer<typeof SectionAfterPageBreakSchema>

export const SectionPageBreakConfigurationSchema = z
  .object({
    After: z
      .intersection(
        SectionAfterPageBreakSchema,
        z.any().meta({ description: 'The configuration of a page break after a section.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a page break for a section.' })

export type SectionPageBreakConfigurationSchema = z.infer<
  typeof SectionPageBreakConfigurationSchema
>

export const BodySectionConfigurationSchema = z
  .object({
    SectionId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The unique identifier of a body section.' }),
    ),
    Content: z.intersection(
      BodySectionContentSchema,
      z.any().meta({ description: 'The configuration of content in a body section.' }),
    ),
    Style: z
      .intersection(
        SectionStyleSchema,
        z.any().meta({ description: 'The style options of a body section.' }),
      )
      .exactOptional(),
    PageBreakConfiguration: z
      .intersection(
        SectionPageBreakConfigurationSchema,
        z.any().meta({ description: 'The configuration of a page break for a section.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a body section.' })

export type BodySectionConfigurationSchema = z.infer<typeof BodySectionConfigurationSchema>

export const BodySectionConfigurationListSchema = z.array(BodySectionConfigurationSchema).max(28)

export type BodySectionConfigurationListSchema = z.infer<typeof BodySectionConfigurationListSchema>

export const PaperSizeSchema = z.enum([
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

export type PaperSizeSchema = z.infer<typeof PaperSizeSchema>

export const PaperOrientationSchema = z.enum(['PORTRAIT', 'LANDSCAPE'])

export type PaperOrientationSchema = z.infer<typeof PaperOrientationSchema>

export const SectionBasedLayoutPaperCanvasSizeOptionsSchema = z
  .object({
    PaperSize: z
      .intersection(
        PaperSizeSchema,
        z.any().meta({ description: 'The paper size that is used to define canvas dimensions.' }),
      )
      .exactOptional(),
    PaperOrientation: z
      .intersection(
        PaperOrientationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The paper orientation that is used to define canvas dimensions. Choose one of the following options:</p> <ul> <li> <p>PORTRAIT</p> </li> <li> <p>LANDSCAPE</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    PaperMargin: z
      .intersection(
        SpacingSchema,
        z
          .any()
          .meta({
            description:
              'Defines the spacing between the canvas content and the top, bottom, left, and right edges.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for a paper canvas of a section-based layout.' })

export type SectionBasedLayoutPaperCanvasSizeOptionsSchema = z.infer<
  typeof SectionBasedLayoutPaperCanvasSizeOptionsSchema
>

export const SectionBasedLayoutCanvasSizeOptionsSchema = z
  .object({
    PaperCanvasSizeOptions: z
      .intersection(
        SectionBasedLayoutPaperCanvasSizeOptionsSchema,
        z.any().meta({ description: 'The options for a paper canvas of a section-based layout.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The options for the canvas of a section-based layout.' })

export type SectionBasedLayoutCanvasSizeOptionsSchema = z.infer<
  typeof SectionBasedLayoutCanvasSizeOptionsSchema
>

export const SectionBasedLayoutConfigurationSchema = z
  .object({
    HeaderSections: z.intersection(
      HeaderFooterSectionConfigurationListSchema,
      z.any().meta({ description: 'A list of header section configurations.' }),
    ),
    BodySections: z.intersection(
      BodySectionConfigurationListSchema,
      z.any().meta({ description: 'A list of body section configurations.' }),
    ),
    FooterSections: z.intersection(
      HeaderFooterSectionConfigurationListSchema,
      z.any().meta({ description: 'A list of footer section configurations.' }),
    ),
    CanvasSizeOptions: z.intersection(
      SectionBasedLayoutCanvasSizeOptionsSchema,
      z.any().meta({ description: 'The options for the canvas of a section-based layout.' }),
    ),
  })
  .meta({ description: 'The configuration for a section-based layout.' })

export type SectionBasedLayoutConfigurationSchema = z.infer<
  typeof SectionBasedLayoutConfigurationSchema
>

export const LayoutConfigurationSchema = z
  .object({
    GridLayout: z
      .intersection(
        GridLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A type of layout that can be used on a sheet. In a grid layout, visuals snap to a grid with standard spacing and alignment. Dashboards are displayed as designed, with options to fit to screen or view at actual size. A grid layout can be configured to behave in one of two ways when the viewport is resized: <code>FIXED</code> or <code>RESPONSIVE</code>.',
          }),
      )
      .exactOptional(),
    FreeFormLayout: z
      .intersection(
        FreeFormLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A free-form is optimized for a fixed width and has more control over the exact placement of layout elements.',
          }),
      )
      .exactOptional(),
    SectionBasedLayout: z
      .intersection(
        SectionBasedLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A section based layout organizes visuals into multiple sections and has customized header, footer and page break.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration that determines what the type of layout will be used on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type LayoutConfigurationSchema = z.infer<typeof LayoutConfigurationSchema>

export const LayoutSchema = z
  .object({
    Configuration: z.intersection(
      LayoutConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The configuration that determines what the type of layout for a sheet.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A <code>Layout</code> defines the placement of elements within a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type LayoutSchema = z.infer<typeof LayoutSchema>

export const LayoutListSchema = z.array(LayoutSchema).length(1)

export type LayoutListSchema = z.infer<typeof LayoutListSchema>

export const SheetControlLayoutConfigurationSchema = z
  .object({
    GridLayout: z
      .intersection(
        GridLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that determines the elements and canvas size options of sheet control.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that determines the elements and canvas size options of sheet control.',
  })

export type SheetControlLayoutConfigurationSchema = z.infer<
  typeof SheetControlLayoutConfigurationSchema
>

export const SheetControlLayoutSchema = z
  .object({
    Configuration: z.intersection(
      SheetControlLayoutConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that determines the elements and canvas size options of sheet control.',
        }),
    ),
  })
  .meta({ description: 'A grid layout to define the placement of sheet control.' })

export type SheetControlLayoutSchema = z.infer<typeof SheetControlLayoutSchema>

export const SheetControlLayoutListSchema = z.array(SheetControlLayoutSchema).min(0).max(1)

export type SheetControlLayoutListSchema = z.infer<typeof SheetControlLayoutListSchema>

export const SheetContentTypeSchema = z.enum(['PAGINATED', 'INTERACTIVE'])

export type SheetContentTypeSchema = z.infer<typeof SheetContentTypeSchema>

export const SheetDefinitionSchema = z
  .object({
    SheetId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The unique identifier of a sheet.' }),
    ),
    Title: z
      .intersection(SheetTitleSchema, z.any().meta({ description: 'The title of the sheet.' }))
      .exactOptional(),
    Description: z
      .intersection(
        SheetDescriptionSchema,
        z.any().meta({ description: 'A description of the sheet.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        SheetNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
          }),
      )
      .exactOptional(),
    ParameterControls: z
      .intersection(
        ParameterControlListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of parameter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-controls.html">Using a Control with a Parameter in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilterControls: z
      .intersection(
        FilterControlListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of filter controls that are on a sheet.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filter-controls.html">Adding filter controls to analysis sheets</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Visuals: z
      .intersection(
        VisualListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the visuals that are on a sheet. Visual placement is determined by the layout of the sheet.',
          }),
      )
      .exactOptional(),
    TextBoxes: z
      .intersection(
        SheetTextBoxListSchema,
        z.any().meta({ description: 'The text boxes that are on a sheet.' }),
      )
      .exactOptional(),
    Layouts: z
      .intersection(
        LayoutListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Layouts define how the components of a sheet are arranged.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/types-of-layout.html">Types of layout</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SheetControlLayouts: z
      .intersection(
        SheetControlLayoutListSchema,
        z.any().meta({ description: 'The control layouts of the sheet.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        SheetContentTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The layout content type of the sheet. Choose one of the following options:</p> <ul> <li> <p> <code>PAGINATED</code>: Creates a sheet for a paginated report.</p> </li> <li> <p> <code>INTERACTIVE</code>: Creates a sheet for an interactive dashboard.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A sheet is an object that contains a set of visuals that are viewed together on one page in a paginated report. Every analysis and dashboard must contain at least one sheet.',
  })

export type SheetDefinitionSchema = z.infer<typeof SheetDefinitionSchema>

export const SheetDefinitionListSchema = z.array(SheetDefinitionSchema).max(20)

export type SheetDefinitionListSchema = z.infer<typeof SheetDefinitionListSchema>

export const CalculatedFieldSchema = z
  .object({
    DataSetIdentifier: z.intersection(
      DataSetIdentifierSchema,
      z.any().meta({ description: 'The data set that is used in this calculated field.' }),
    ),
    Name: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the calculated field.' }),
    ),
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression of the calculated field.' }),
    ),
  })
  .meta({ description: 'The calculated field of an analysis.' })

export type CalculatedFieldSchema = z.infer<typeof CalculatedFieldSchema>

export const CalculatedFieldsSchema = z.array(CalculatedFieldSchema).max(100)

export type CalculatedFieldsSchema = z.infer<typeof CalculatedFieldsSchema>

export const ParameterValueTypeSchema = z.enum(['MULTI_VALUED', 'SINGLE_VALUED'])

export type ParameterValueTypeSchema = z.infer<typeof ParameterValueTypeSchema>

export const DynamicDefaultValueSchema = z
  .object({
    UserNameColumn: z
      .intersection(
        ColumnIdentifierSchema,
        z.any().meta({ description: 'The column that contains the username.' }),
      )
      .exactOptional(),
    GroupNameColumn: z
      .intersection(
        ColumnIdentifierSchema,
        z.any().meta({ description: 'The column that contains the group name.' }),
      )
      .exactOptional(),
    DefaultValueColumn: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({ description: 'The column that contains the default value of each user or group.' }),
    ),
  })
  .meta({ description: 'Defines different defaults to the users or groups based on mapping.' })

export type DynamicDefaultValueSchema = z.infer<typeof DynamicDefaultValueSchema>

export const StringDefaultValuesSchema = z
  .object({
    DynamicValue: z
      .intersection(
        DynamicDefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'The dynamic value of the <code>StringDefaultValues</code>. Different defaults displayed according to users, groups, and values mapping.',
          }),
      )
      .exactOptional(),
    StaticValues: z
      .intersection(
        StringDefaultValueListSchema,
        z
          .any()
          .meta({ description: 'The static values of the <code>DecimalDefaultValues</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The default values of the <code>StringParameterDeclaration</code>.' })

export type StringDefaultValuesSchema = z.infer<typeof StringDefaultValuesSchema>

export const ValueWhenUnsetOptionSchema = z.enum(['RECOMMENDED_VALUE', 'NULL'])

export type ValueWhenUnsetOptionSchema = z.infer<typeof ValueWhenUnsetOptionSchema>

export const StringValueWhenUnsetConfigurationSchema = z
  .object({
    ValueWhenUnsetOption: z
      .intersection(
        ValueWhenUnsetOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomValue: z
      .intersection(
        SensitiveStringSchema,
        z
          .any()
          .meta({
            description: "A custom value that's used when the value of a parameter isn't set.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
  })

export type StringValueWhenUnsetConfigurationSchema = z.infer<
  typeof StringValueWhenUnsetConfigurationSchema
>

export const StringParameterDeclarationSchema = z
  .object({
    ParameterValueType: z.intersection(
      ParameterValueTypeSchema,
      z
        .any()
        .meta({
          description:
            'The value type determines whether the parameter is a single-value or multi-value parameter.',
        }),
    ),
    Name: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'The name of the parameter that is being declared.' }),
    ),
    DefaultValues: z
      .intersection(
        StringDefaultValuesSchema,
        z
          .any()
          .meta({
            description:
              'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          }),
      )
      .exactOptional(),
    ValueWhenUnset: z
      .intersection(
        StringValueWhenUnsetConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that defines the default value of a <code>String</code> parameter when a value has not been set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A parameter declaration for the <code>String</code> data type.' })

export type StringParameterDeclarationSchema = z.infer<typeof StringParameterDeclarationSchema>

export const DecimalDefaultValuesSchema = z
  .object({
    DynamicValue: z
      .intersection(
        DynamicDefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'The dynamic value of the <code>DecimalDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          }),
      )
      .exactOptional(),
    StaticValues: z
      .intersection(
        DecimalDefaultValueListSchema,
        z
          .any()
          .meta({ description: 'The static values of the <code>DecimalDefaultValues</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The default values of the <code>DecimalParameterDeclaration</code>.' })

export type DecimalDefaultValuesSchema = z.infer<typeof DecimalDefaultValuesSchema>

export const DecimalValueWhenUnsetConfigurationSchema = z
  .object({
    ValueWhenUnsetOption: z
      .intersection(
        ValueWhenUnsetOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomValue: z
      .intersection(
        SensitiveDoubleSchema,
        z
          .any()
          .meta({
            description: "A custom value that's used when the value of a parameter isn't set.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
  })

export type DecimalValueWhenUnsetConfigurationSchema = z.infer<
  typeof DecimalValueWhenUnsetConfigurationSchema
>

export const DecimalParameterDeclarationSchema = z
  .object({
    ParameterValueType: z.intersection(
      ParameterValueTypeSchema,
      z
        .any()
        .meta({
          description:
            'The value type determines whether the parameter is a single-value or multi-value parameter.',
        }),
    ),
    Name: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'The name of the parameter that is being declared.' }),
    ),
    DefaultValues: z
      .intersection(
        DecimalDefaultValuesSchema,
        z
          .any()
          .meta({
            description:
              'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          }),
      )
      .exactOptional(),
    ValueWhenUnset: z
      .intersection(
        DecimalValueWhenUnsetConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that defines the default value of a <code>Decimal</code> parameter when a value has not been set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A parameter declaration for the <code>Decimal</code> data type.' })

export type DecimalParameterDeclarationSchema = z.infer<typeof DecimalParameterDeclarationSchema>

export const IntegerDefaultValuesSchema = z
  .object({
    DynamicValue: z
      .intersection(
        DynamicDefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'The dynamic value of the <code>IntegerDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          }),
      )
      .exactOptional(),
    StaticValues: z
      .intersection(
        IntegerDefaultValueListSchema,
        z
          .any()
          .meta({ description: 'The static values of the <code>IntegerDefaultValues</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The default values of the <code>IntegerParameterDeclaration</code>.' })

export type IntegerDefaultValuesSchema = z.infer<typeof IntegerDefaultValuesSchema>

export const IntegerValueWhenUnsetConfigurationSchema = z
  .object({
    ValueWhenUnsetOption: z
      .intersection(
        ValueWhenUnsetOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomValue: z
      .intersection(
        SensitiveLongSchema,
        z
          .any()
          .meta({
            description: "A custom value that's used when the value of a parameter isn't set.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A parameter declaration for the <code>Integer</code> data type.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type IntegerValueWhenUnsetConfigurationSchema = z.infer<
  typeof IntegerValueWhenUnsetConfigurationSchema
>

export const IntegerParameterDeclarationSchema = z
  .object({
    ParameterValueType: z.intersection(
      ParameterValueTypeSchema,
      z
        .any()
        .meta({
          description:
            'The value type determines whether the parameter is a single-value or multi-value parameter.',
        }),
    ),
    Name: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'The name of the parameter that is being declared.' }),
    ),
    DefaultValues: z
      .intersection(
        IntegerDefaultValuesSchema,
        z
          .any()
          .meta({
            description:
              'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          }),
      )
      .exactOptional(),
    ValueWhenUnset: z
      .intersection(
        IntegerValueWhenUnsetConfigurationSchema,
        z
          .any()
          .meta({ description: 'A parameter declaration for the <code>Integer</code> data type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A parameter declaration for the <code>Integer</code> data type.' })

export type IntegerParameterDeclarationSchema = z.infer<typeof IntegerParameterDeclarationSchema>

export const RollingDateConfigurationSchema = z
  .object({
    DataSetIdentifier: z
      .intersection(
        DataSetIdentifierSchema,
        z
          .any()
          .meta({ description: 'The data set that is used in the rolling date configuration.' }),
      )
      .exactOptional(),
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'The expression of the rolling date configuration.' }),
    ),
  })
  .meta({ description: 'The rolling date configuration of a date time filter.' })

export type RollingDateConfigurationSchema = z.infer<typeof RollingDateConfigurationSchema>

export const DateTimeDefaultValuesSchema = z
  .object({
    DynamicValue: z
      .intersection(
        DynamicDefaultValueSchema,
        z
          .any()
          .meta({
            description:
              'The dynamic value of the <code>DataTimeDefaultValues</code>. Different defaults are displayed according to users, groups, and values mapping.',
          }),
      )
      .exactOptional(),
    StaticValues: z
      .intersection(
        DateTimeDefaultValueListSchema,
        z
          .any()
          .meta({ description: 'The static values of the <code>DataTimeDefaultValues</code>.' }),
      )
      .exactOptional(),
    RollingDate: z
      .intersection(
        RollingDateConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The rolling date of the <code>DataTimeDefaultValues</code>. The date is determined from the dataset based on input expression.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The default values of the <code>DateTimeParameterDeclaration</code>.' })

export type DateTimeDefaultValuesSchema = z.infer<typeof DateTimeDefaultValuesSchema>

export const DateTimeValueWhenUnsetConfigurationSchema = z
  .object({
    ValueWhenUnsetOption: z
      .intersection(
        ValueWhenUnsetOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The built-in options for default values. The value can be one of the following:</p> <ul> <li> <p> <code>RECOMMENDED</code>: The recommended value.</p> </li> <li> <p> <code>NULL</code>: The <code>NULL</code> value.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomValue: z
      .intersection(
        SensitiveTimestampSchema,
        z
          .any()
          .meta({
            description: "A custom value that's used when the value of a parameter isn't set.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
  })

export type DateTimeValueWhenUnsetConfigurationSchema = z.infer<
  typeof DateTimeValueWhenUnsetConfigurationSchema
>

export const DateTimeParameterDeclarationSchema = z
  .object({
    Name: z.intersection(
      ParameterNameSchema,
      z.any().meta({ description: 'The name of the parameter that is being declared.' }),
    ),
    DefaultValues: z
      .intersection(
        DateTimeDefaultValuesSchema,
        z
          .any()
          .meta({
            description:
              'The default values of a parameter. If the parameter is a single-value parameter, a maximum of one default value can be provided.',
          }),
      )
      .exactOptional(),
    TimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          }),
      )
      .exactOptional(),
    ValueWhenUnset: z
      .intersection(
        DateTimeValueWhenUnsetConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that defines the default value of a <code>DateTime</code> parameter when a value has not been set.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A parameter declaration for the <code>DateTime</code> data type.' })

export type DateTimeParameterDeclarationSchema = z.infer<typeof DateTimeParameterDeclarationSchema>

export const ParameterDeclarationSchema = z
  .object({
    StringParameterDeclaration: z
      .intersection(
        StringParameterDeclarationSchema,
        z
          .any()
          .meta({ description: 'A parameter declaration for the <code>String</code> data type.' }),
      )
      .exactOptional(),
    DecimalParameterDeclaration: z
      .intersection(
        DecimalParameterDeclarationSchema,
        z
          .any()
          .meta({ description: 'A parameter declaration for the <code>Decimal</code> data type.' }),
      )
      .exactOptional(),
    IntegerParameterDeclaration: z
      .intersection(
        IntegerParameterDeclarationSchema,
        z
          .any()
          .meta({ description: 'A parameter declaration for the <code>Integer</code> data type.' }),
      )
      .exactOptional(),
    DateTimeParameterDeclaration: z
      .intersection(
        DateTimeParameterDeclarationSchema,
        z
          .any()
          .meta({
            description: 'A parameter declaration for the <code>DateTime</code> data type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The declaration definition of a parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type ParameterDeclarationSchema = z.infer<typeof ParameterDeclarationSchema>

export const ParameterDeclarationListSchema = z.array(ParameterDeclarationSchema).max(200)

export type ParameterDeclarationListSchema = z.infer<typeof ParameterDeclarationListSchema>

export const CategoryFilterMatchOperatorSchema = z.enum([
  'EQUALS',
  'DOES_NOT_EQUAL',
  'CONTAINS',
  'DOES_NOT_CONTAIN',
  'STARTS_WITH',
  'ENDS_WITH',
])

export type CategoryFilterMatchOperatorSchema = z.infer<typeof CategoryFilterMatchOperatorSchema>

export const CategoryFilterSelectAllOptionsSchema = z.literal('FILTER_ALL_VALUES')

export type CategoryFilterSelectAllOptionsSchema = z.infer<
  typeof CategoryFilterSelectAllOptionsSchema
>

export const FilterListConfigurationSchema = z
  .object({
    MatchOperator: z.intersection(
      CategoryFilterMatchOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The match operator that is used to determine if a filter should be applied.',
        }),
    ),
    CategoryValues: z
      .intersection(
        CategoryValueListSchema,
        z.any().meta({ description: 'The list of category values for the filter.' }),
      )
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        CategoryFilterSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of filter configurations.' })

export type FilterListConfigurationSchema = z.infer<typeof FilterListConfigurationSchema>

export const FilterNullOptionSchema = z.enum(['ALL_VALUES', 'NULLS_ONLY', 'NON_NULLS_ONLY'])

export type FilterNullOptionSchema = z.infer<typeof FilterNullOptionSchema>

export const CustomFilterListConfigurationSchema = z
  .object({
    MatchOperator: z.intersection(
      CategoryFilterMatchOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The match operator that is used to determine if a filter should be applied.',
        }),
    ),
    CategoryValues: z
      .intersection(
        CategoryValueListSchema,
        z.any().meta({ description: 'The list of category values for the filter.' }),
      )
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        CategoryFilterSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'A list of custom filter values.' })

export type CustomFilterListConfigurationSchema = z.infer<
  typeof CustomFilterListConfigurationSchema
>

export const CustomFilterConfigurationSchema = z
  .object({
    MatchOperator: z.intersection(
      CategoryFilterMatchOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The match operator that is used to determine if a filter should be applied.',
        }),
    ),
    CategoryValue: z
      .intersection(
        CategoryValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The category value for the filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
          }),
      )
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        CategoryFilterSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>CategoryValue</code>.</p>',
          }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'A custom filter that filters based on a single value. This filter can be partially matched.',
  })

export type CustomFilterConfigurationSchema = z.infer<typeof CustomFilterConfigurationSchema>

export const CategoryFilterConfigurationSchema = z
  .object({
    FilterListConfiguration: z
      .intersection(
        FilterListConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of filter configurations. In the Amazon QuickSight console, this filter type is called a filter list.',
          }),
      )
      .exactOptional(),
    CustomFilterListConfiguration: z
      .intersection(
        CustomFilterListConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A list of custom filter values. In the Amazon QuickSight console, this filter type is called a custom filter list.',
          }),
      )
      .exactOptional(),
    CustomFilterConfiguration: z
      .intersection(
        CustomFilterConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A custom filter that filters based on a single value. This filter can be partially matched.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for a <code>CategoryFilter</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type CategoryFilterConfigurationSchema = z.infer<typeof CategoryFilterConfigurationSchema>

export const CategoryFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    Configuration: z.intersection(
      CategoryFilterConfigurationSchema,
      z.any().meta({ description: 'The configuration for a <code>CategoryFilter</code>.' }),
    ),
  })
  .meta({
    description:
      '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type CategoryFilterSchema = z.infer<typeof CategoryFilterSchema>

export const NumericRangeFilterValueSchema = z
  .object({
    StaticValue: z
      .intersection(
        DoubleSchema,
        z.any().meta({ description: 'The static value of the numeric range filter.' }),
      )
      .exactOptional(),
    Parameter: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The parameter that is used in the numeric range.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The value input pf the numeric range filter.' })

export type NumericRangeFilterValueSchema = z.infer<typeof NumericRangeFilterValueSchema>

export const NumericFilterSelectAllOptionsSchema = z.literal('FILTER_ALL_VALUES')

export type NumericFilterSelectAllOptionsSchema = z.infer<
  typeof NumericFilterSelectAllOptionsSchema
>

export const NumericRangeFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    IncludeMinimum: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the minimum value in the filter value range should be included in the filtered results.',
          }),
      )
      .exactOptional(),
    IncludeMaximum: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the maximum value in the filter value range should be included in the filtered results.',
          }),
      )
      .exactOptional(),
    RangeMinimum: z
      .intersection(
        NumericRangeFilterValueSchema,
        z.any().meta({ description: 'The minimum value for the filter value range.' }),
      )
      .exactOptional(),
    RangeMaximum: z
      .intersection(
        NumericRangeFilterValueSchema,
        z.any().meta({ description: 'The maximum value for the filter value range.' }),
      )
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        NumericFilterSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    AggregationFunction: z
      .intersection(
        AggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the filter.' }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'A <code>NumericRangeFilter</code> filters values that are within the value range.',
  })

export type NumericRangeFilterSchema = z.infer<typeof NumericRangeFilterSchema>

export const NumericEqualityMatchOperatorSchema = z.enum(['EQUALS', 'DOES_NOT_EQUAL'])

export type NumericEqualityMatchOperatorSchema = z.infer<typeof NumericEqualityMatchOperatorSchema>

export const NumericEqualityFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    Value: z
      .intersection(DoubleSchema, z.any().meta({ description: 'The input value.' }))
      .exactOptional(),
    SelectAllOptions: z
      .intersection(
        NumericFilterSelectAllOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Select all of the values. Null is not the assigned value of select all.</p> <ul> <li> <p> <code>FILTER_ALL_VALUES</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MatchOperator: z.intersection(
      NumericEqualityMatchOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The match operator that is used to determine if a filter should be applied.',
        }),
    ),
    AggregationFunction: z
      .intersection(
        AggregationFunctionSchema,
        z.any().meta({ description: 'The aggregation function of the filter.' }),
      )
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({ description: 'The parameter whose value should be used for the filter value.' }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'A <code>NumericEqualityFilter</code> filters values that are equal to the specified value.',
  })

export type NumericEqualityFilterSchema = z.infer<typeof NumericEqualityFilterSchema>

export const TimeEqualityFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    Value: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of a <code>TimeEquality</code> filter.</p> <p>This field is mutually exclusive to <code>ParameterName</code>.</p>',
          }),
      )
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter whose value should be used for the filter value.</p> <p>This field is mutually exclusive to <code>Value</code>.</p>',
          }),
      )
      .exactOptional(),
    TimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>TimeEqualityFilter</code> filters values that are equal to a given value.',
  })

export type TimeEqualityFilterSchema = z.infer<typeof TimeEqualityFilterSchema>

export const TimeRangeFilterValueSchema = z
  .object({
    StaticValue: z
      .intersection(TimestampSchema, z.any().meta({ description: 'The static input value.' }))
      .exactOptional(),
    RollingDate: z
      .intersection(
        RollingDateConfigurationSchema,
        z.any().meta({ description: 'The rolling date input value.' }),
      )
      .exactOptional(),
    Parameter: z
      .intersection(
        ParameterNameSchema,
        z.any().meta({ description: 'The parameter type input value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The value of a time range filter.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type TimeRangeFilterValueSchema = z.infer<typeof TimeRangeFilterValueSchema>

export const ExcludePeriodConfigurationSchema = z
  .object({
    Amount: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The amount or number of the exclude period.' }),
    ),
    Granularity: z.intersection(
      TimeGranularitySchema,
      z
        .any()
        .meta({ description: 'The granularity or unit (day, month, year) of the exclude period.' }),
    ),
    Status: z
      .intersection(
        WidgetStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the exclude period. Choose from the following options:</p> <ul> <li> <p> <code>ENABLED</code> </p> </li> <li> <p> <code>DISABLED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The exclude period of <code>TimeRangeFilter</code> or <code>RelativeDatesFilter</code>.',
  })

export type ExcludePeriodConfigurationSchema = z.infer<typeof ExcludePeriodConfigurationSchema>

export const TimeRangeFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    IncludeMinimum: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the minimum value in the filter value range should be included in the filtered results.',
          }),
      )
      .exactOptional(),
    IncludeMaximum: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Determines whether the maximum value in the filter value range should be included in the filtered results.',
          }),
      )
      .exactOptional(),
    RangeMinimumValue: z
      .intersection(
        TimeRangeFilterValueSchema,
        z.any().meta({ description: 'The minimum value for the filter value range.' }),
      )
      .exactOptional(),
    RangeMaximumValue: z
      .intersection(
        TimeRangeFilterValueSchema,
        z.any().meta({ description: 'The maximum value for the filter value range.' }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
    ExcludePeriodConfiguration: z
      .intersection(
        ExcludePeriodConfigurationSchema,
        z.any().meta({ description: 'The exclude period of the time range filter.' }),
      )
      .exactOptional(),
    TimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>TimeRangeFilter</code> filters values that are between two specified values.',
  })

export type TimeRangeFilterSchema = z.infer<typeof TimeRangeFilterSchema>

export const AnchorOptionSchema = z.literal('NOW')

export type AnchorOptionSchema = z.infer<typeof AnchorOptionSchema>

export const AnchorDateConfigurationSchema = z
  .object({
    AnchorOption: z
      .intersection(
        AnchorOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The options for the date configuration. Choose one of the options below:</p> <ul> <li> <p> <code>NOW</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the parameter that is used for the anchor date configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The date configuration of the filter.' })

export type AnchorDateConfigurationSchema = z.infer<typeof AnchorDateConfigurationSchema>

export const RelativeDateTypeSchema = z.enum(['PREVIOUS', 'THIS', 'LAST', 'NOW', 'NEXT'])

export type RelativeDateTypeSchema = z.infer<typeof RelativeDateTypeSchema>

export const RelativeDatesFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    AnchorDateConfiguration: z.intersection(
      AnchorDateConfigurationSchema,
      z.any().meta({ description: 'The date configuration of the filter.' }),
    ),
    MinimumGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              'The minimum granularity (period granularity) of the relative dates filter.',
          }),
      )
      .exactOptional(),
    TimeGranularity: z.intersection(
      TimeGranularitySchema,
      z
        .any()
        .meta({
          description:
            'The level of time precision that is used to aggregate <code>DateTime</code> values.',
        }),
    ),
    RelativeDateType: z.intersection(
      RelativeDateTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The range date type of the filter. Choose one of the options below:</p> <ul> <li> <p> <code>PREVIOUS</code> </p> </li> <li> <p> <code>THIS</code> </p> </li> <li> <p> <code>LAST</code> </p> </li> <li> <p> <code>NOW</code> </p> </li> <li> <p> <code>NEXT</code> </p> </li> </ul>',
        }),
    ),
    RelativeDateValue: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The date value of the filter.' }))
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({ description: 'The parameter whose value should be used for the filter value.' }),
      )
      .exactOptional(),
    NullOption: z.intersection(
      FilterNullOptionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This option determines how null values should be treated when filtering data.</p> <ul> <li> <p> <code>ALL_VALUES</code>: Include null values in filtered results.</p> </li> <li> <p> <code>NULLS_ONLY</code>: Only include null values in filtered results.</p> </li> <li> <p> <code>NON_NULLS_ONLY</code>: Exclude null values from filtered results.</p> </li> </ul>',
        }),
    ),
    ExcludePeriodConfiguration: z
      .intersection(
        ExcludePeriodConfigurationSchema,
        z.any().meta({ description: 'The configuration for the exclude period of the filter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A <code>RelativeDatesFilter</code> filters relative dates values.' })

export type RelativeDatesFilterSchema = z.infer<typeof RelativeDatesFilterSchema>

export const AggregationSortConfigurationSchema = z
  .object({
    Column: z.intersection(
      ColumnIdentifierSchema,
      z
        .any()
        .meta({ description: 'The column that determines the sort order of aggregated values.' }),
    ),
    SortDirection: z.intersection(
      SortDirectionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The sort direction of values.</p> <ul> <li> <p> <code>ASC</code>: Sort in ascending order.</p> </li> <li> <p> <code>DESC</code>: Sort in descending order.</p> </li> </ul>',
        }),
    ),
    AggregationFunction: z.intersection(
      AggregationFunctionSchema,
      z
        .any()
        .meta({ description: 'The function that aggregates the values in <code>Column</code>.' }),
    ),
  })
  .meta({ description: 'The configuration options to sort aggregated values.' })

export type AggregationSortConfigurationSchema = z.infer<typeof AggregationSortConfigurationSchema>

export const AggregationSortConfigurationListSchema = z
  .array(AggregationSortConfigurationSchema)
  .max(100)

export type AggregationSortConfigurationListSchema = z.infer<
  typeof AggregationSortConfigurationListSchema
>

export const TopBottomFilterSchema = z
  .object({
    FilterId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'An identifier that uniquely identifies a filter within a dashboard, analysis, or template.',
        }),
    ),
    Column: z.intersection(
      ColumnIdentifierSchema,
      z.any().meta({ description: 'The column that the filter is applied to.' }),
    ),
    Limit: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description: 'The number of items to include in the top bottom filter results.',
          }),
      )
      .exactOptional(),
    AggregationSortConfigurations: z.intersection(
      AggregationSortConfigurationListSchema,
      z
        .any()
        .meta({ description: 'The aggregation and sort configuration of the top bottom filter.' }),
    ),
    TimeGranularity: z
      .intersection(
        TimeGranularitySchema,
        z
          .any()
          .meta({
            description:
              'The level of time precision that is used to aggregate <code>DateTime</code> values.',
          }),
      )
      .exactOptional(),
    ParameterName: z
      .intersection(
        ParameterNameSchema,
        z
          .any()
          .meta({ description: 'The parameter whose value should be used for the filter value.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A <code>TopBottomFilter</code> filters values that are at the top or the bottom.',
  })

export type TopBottomFilterSchema = z.infer<typeof TopBottomFilterSchema>

export const FilterSchema = z
  .object({
    CategoryFilter: z
      .intersection(
        CategoryFilterSchema,
        z
          .any()
          .meta({
            description:
              '<p>A <code>CategoryFilter</code> filters text values.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-text-filter-data-prep.html">Adding text filters</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    NumericRangeFilter: z
      .intersection(
        NumericRangeFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>NumericRangeFilter</code> filters numeric values that are either inside or outside a given numeric range.',
          }),
      )
      .exactOptional(),
    NumericEqualityFilter: z
      .intersection(
        NumericEqualityFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>NumericEqualityFilter</code> filters numeric values that equal or do not equal a given numeric value.',
          }),
      )
      .exactOptional(),
    TimeEqualityFilter: z
      .intersection(
        TimeEqualityFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TimeEqualityFilter</code> filters date-time values that equal or do not equal a given date/time value.',
          }),
      )
      .exactOptional(),
    TimeRangeFilter: z
      .intersection(
        TimeRangeFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TimeRangeFilter</code> filters date-time values that are either inside or outside a given date/time range.',
          }),
      )
      .exactOptional(),
    RelativeDatesFilter: z
      .intersection(
        RelativeDatesFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>RelativeDatesFilter</code> filters date values that are relative to a given date.',
          }),
      )
      .exactOptional(),
    TopBottomFilter: z
      .intersection(
        TopBottomFilterSchema,
        z
          .any()
          .meta({
            description:
              'A <code>TopBottomFilter</code> filters data to the top or bottom values for a given column.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>With a <code>Filter</code>, you can remove portions of data from a particular visual or view.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilterSchema = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema).max(20)

export type FilterListSchema = z.infer<typeof FilterListSchema>

export const FilterVisualScopeSchema = z.enum(['ALL_VISUALS', 'SELECTED_VISUALS'])

export type FilterVisualScopeSchema = z.infer<typeof FilterVisualScopeSchema>

export const FilteredVisualsListSchema = z.array(ShortRestrictiveResourceIdSchema).max(50)

export type FilteredVisualsListSchema = z.infer<typeof FilteredVisualsListSchema>

export const SheetVisualScopingConfigurationSchema = z
  .object({
    SheetId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The selected sheet that the filter is applied to.' }),
    ),
    Scope: z.intersection(
      FilterVisualScopeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The scope of the applied entities. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_VISUALS</code> </p> </li> <li> <p> <code>SELECTED_VISUALS</code> </p> </li> </ul>',
        }),
    ),
    VisualIds: z
      .intersection(
        FilteredVisualsListSchema,
        z.any().meta({ description: 'The selected visuals that the filter is applied to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The filter that is applied to the options.' })

export type SheetVisualScopingConfigurationSchema = z.infer<
  typeof SheetVisualScopingConfigurationSchema
>

export const SheetVisualScopingConfigurationsSchema = z
  .array(SheetVisualScopingConfigurationSchema)
  .min(1)
  .max(50)

export type SheetVisualScopingConfigurationsSchema = z.infer<
  typeof SheetVisualScopingConfigurationsSchema
>

export const SelectedSheetsFilterScopeConfigurationSchema = z
  .object({
    SheetVisualScopingConfigurations: z
      .intersection(
        SheetVisualScopingConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'The sheet ID and visual IDs of the sheet and visuals that the filter is applied to.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The configuration for applying a filter to specific sheets or visuals. You can apply this filter to multiple visuals that are on one sheet or to all visuals on a sheet.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type SelectedSheetsFilterScopeConfigurationSchema = z.infer<
  typeof SelectedSheetsFilterScopeConfigurationSchema
>

export const FilterScopeConfigurationSchema = z
  .object({
    SelectedSheets: z
      .intersection(
        SelectedSheetsFilterScopeConfigurationSchema,
        z
          .any()
          .meta({ description: 'The configuration for applying a filter to specific sheets.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The scope configuration for a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
  })

export type FilterScopeConfigurationSchema = z.infer<typeof FilterScopeConfigurationSchema>

export const CrossDatasetTypesSchema = z.enum(['ALL_DATASETS', 'SINGLE_DATASET'])

export type CrossDatasetTypesSchema = z.infer<typeof CrossDatasetTypesSchema>

export const FilterGroupSchema = z
  .object({
    FilterGroupId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The value that uniquely identifies a <code>FilterGroup</code> within a dashboard, template, or analysis.',
        }),
    ),
    Filters: z.intersection(
      FilterListSchema,
      z
        .any()
        .meta({
          description: 'The list of filters that are present in a <code>FilterGroup</code>.',
        }),
    ),
    ScopeConfiguration: z.intersection(
      FilterScopeConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>The configuration that specifies what scope to apply to a <code>FilterGroup</code>.</p> <p>This is a union type structure. For this structure to be valid, only one of the attributes can be defined.</p>',
        }),
    ),
    Status: z
      .intersection(
        WidgetStatusSchema,
        z.any().meta({ description: 'The status of the <code>FilterGroup</code>.' }),
      )
      .exactOptional(),
    CrossDataset: z.intersection(
      CrossDatasetTypesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The filter new feature which can apply filter group to all data sets. Choose one of the following options:</p> <ul> <li> <p> <code>ALL_DATASETS</code> </p> </li> <li> <p> <code>SINGLE_DATASET</code> </p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      '<p>A grouping of individual filters. Filter groups are applied to the same group of visuals.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/add-a-compound-filter.html">Adding filter conditions (group filters) with AND and OR operators</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
  })

export type FilterGroupSchema = z.infer<typeof FilterGroupSchema>

export const FilterGroupListSchema = z.array(FilterGroupSchema).max(2000)

export type FilterGroupListSchema = z.infer<typeof FilterGroupListSchema>

export const ColumnRoleSchema = z.enum(['DIMENSION', 'MEASURE'])

export type ColumnRoleSchema = z.infer<typeof ColumnRoleSchema>

export const ColumnConfigurationSchema = z
  .object({
    Column: z.intersection(ColumnIdentifierSchema, z.any().meta({ description: 'The column.' })),
    FormatConfiguration: z
      .intersection(
        FormatConfigurationSchema,
        z.any().meta({ description: 'The format configuration of a column.' }),
      )
      .exactOptional(),
    Role: z
      .intersection(ColumnRoleSchema, z.any().meta({ description: 'The role of the column.' }))
      .exactOptional(),
  })
  .meta({ description: 'The general configuration of a column.' })

export type ColumnConfigurationSchema = z.infer<typeof ColumnConfigurationSchema>

export const ColumnConfigurationListSchema = z.array(ColumnConfigurationSchema).max(200)

export type ColumnConfigurationListSchema = z.infer<typeof ColumnConfigurationListSchema>

export const DefaultGridLayoutConfigurationSchema = z
  .object({
    CanvasSizeOptions: z.intersection(
      GridLayoutCanvasSizeOptionsSchema,
      z.any().meta({ description: 'Determines the screen canvas size options for a grid layout.' }),
    ),
  })
  .meta({
    description: 'The options that determine the default settings for a grid layout configuration.',
  })

export type DefaultGridLayoutConfigurationSchema = z.infer<
  typeof DefaultGridLayoutConfigurationSchema
>

export const DefaultFreeFormLayoutConfigurationSchema = z
  .object({
    CanvasSizeOptions: z.intersection(
      FreeFormLayoutCanvasSizeOptionsSchema,
      z
        .any()
        .meta({ description: 'Determines the screen canvas size options for a free-form layout.' }),
    ),
  })
  .meta({
    description:
      'The options that determine the default settings of a free-form layout configuration.',
  })

export type DefaultFreeFormLayoutConfigurationSchema = z.infer<
  typeof DefaultFreeFormLayoutConfigurationSchema
>

export const DefaultInteractiveLayoutConfigurationSchema = z
  .object({
    Grid: z
      .intersection(
        DefaultGridLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default settings for a grid layout configuration.',
          }),
      )
      .exactOptional(),
    FreeForm: z
      .intersection(
        DefaultFreeFormLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default settings of a free-form layout configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the default settings for interactive layout configuration.',
  })

export type DefaultInteractiveLayoutConfigurationSchema = z.infer<
  typeof DefaultInteractiveLayoutConfigurationSchema
>

export const DefaultSectionBasedLayoutConfigurationSchema = z
  .object({
    CanvasSizeOptions: z.intersection(
      SectionBasedLayoutCanvasSizeOptionsSchema,
      z
        .any()
        .meta({
          description: 'Determines the screen canvas size options for a section-based layout.',
        }),
    ),
  })
  .meta({
    description:
      'The options that determine the default settings for a section-based layout configuration.',
  })

export type DefaultSectionBasedLayoutConfigurationSchema = z.infer<
  typeof DefaultSectionBasedLayoutConfigurationSchema
>

export const DefaultPaginatedLayoutConfigurationSchema = z
  .object({
    SectionBased: z
      .intersection(
        DefaultSectionBasedLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default settings for a section-based layout configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options that determine the default settings for a paginated layout configuration.',
  })

export type DefaultPaginatedLayoutConfigurationSchema = z.infer<
  typeof DefaultPaginatedLayoutConfigurationSchema
>

export const DefaultNewSheetConfigurationSchema = z
  .object({
    InteractiveLayoutConfiguration: z
      .intersection(
        DefaultInteractiveLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default settings for interactive layout configuration.',
          }),
      )
      .exactOptional(),
    PaginatedLayoutConfiguration: z
      .intersection(
        DefaultPaginatedLayoutConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The options that determine the default settings for a paginated layout configuration.',
          }),
      )
      .exactOptional(),
    SheetContentType: z
      .intersection(
        SheetContentTypeSchema,
        z.any().meta({ description: 'The option that determines the sheet content type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration for default new sheet settings.' })

export type DefaultNewSheetConfigurationSchema = z.infer<typeof DefaultNewSheetConfigurationSchema>

export const AnalysisDefaultsSchema = z
  .object({
    DefaultNewSheetConfiguration: z.intersection(
      DefaultNewSheetConfigurationSchema,
      z.any().meta({ description: 'The configuration for default new sheet settings.' }),
    ),
  })
  .meta({ description: 'The configuration for default analysis settings.' })

export type AnalysisDefaultsSchema = z.infer<typeof AnalysisDefaultsSchema>

export const UnsupportedUserEditionExceptionSchema = z.any()

export type UnsupportedUserEditionExceptionSchema = z.infer<
  typeof UnsupportedUserEditionExceptionSchema
>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const CreateDashboardResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the dashboard.' }))
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the dashboard, including the version number of the first version that is created.',
        }),
    )
    .exactOptional(),
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the dashboard.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The status of the dashboard creation request.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateDashboardResponseSchema = z.infer<typeof CreateDashboardResponseSchema>

export const DashboardSourceTemplateSchema = z
  .object({
    DataSetReferences: z.intersection(
      DataSetReferenceListSchema,
      z.any().meta({ description: 'Dataset references.' }),
    ),
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ description: 'Dashboard source template.' })

export type DashboardSourceTemplateSchema = z.infer<typeof DashboardSourceTemplateSchema>

export const DashboardBehaviorSchema = z.enum(['ENABLED', 'DISABLED'])

export type DashboardBehaviorSchema = z.infer<typeof DashboardBehaviorSchema>

export const AdHocFilteringOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(DashboardBehaviorSchema, z.any().meta({ description: 'Availability status.' }))
      .exactOptional(),
  })
  .meta({ description: 'An ad hoc (one-time) filtering option.' })

export type AdHocFilteringOptionSchema = z.infer<typeof AdHocFilteringOptionSchema>

export const ExportToCSVOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(DashboardBehaviorSchema, z.any().meta({ description: 'Availability status.' }))
      .exactOptional(),
  })
  .meta({ description: 'Export to .csv option.' })

export type ExportToCSVOptionSchema = z.infer<typeof ExportToCSVOptionSchema>

export const DashboardUIStateSchema = z.enum(['EXPANDED', 'COLLAPSED'])

export type DashboardUIStateSchema = z.infer<typeof DashboardUIStateSchema>

export const SheetControlsOptionSchema = z
  .object({
    VisibilityState: z
      .intersection(DashboardUIStateSchema, z.any().meta({ description: 'Visibility state.' }))
      .exactOptional(),
  })
  .meta({ description: 'Sheet controls option.' })

export type SheetControlsOptionSchema = z.infer<typeof SheetControlsOptionSchema>

export const ExportHiddenFieldsOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z
          .any()
          .meta({ description: 'The status of the export hidden fields options of a dashbaord.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines if hidden fields are included in an exported dashboard.' })

export type ExportHiddenFieldsOptionSchema = z.infer<typeof ExportHiddenFieldsOptionSchema>

export const DashboardVisualPublishOptionsSchema = z
  .object({
    ExportHiddenFieldsOption: z
      .intersection(
        ExportHiddenFieldsOptionSchema,
        z
          .any()
          .meta({
            description: 'Determines if hidden fields are included in an exported dashboard.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The visual publish options of a visual in a dashboard' })

export type DashboardVisualPublishOptionsSchema = z.infer<
  typeof DashboardVisualPublishOptionsSchema
>

export const SheetLayoutElementMaximizationOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z
          .any()
          .meta({
            description: 'The status of the sheet layout maximization options of a dashbaord.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The sheet layout maximization options of a dashbaord.' })

export type SheetLayoutElementMaximizationOptionSchema = z.infer<
  typeof SheetLayoutElementMaximizationOptionSchema
>

export const VisualMenuOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: "The availaiblity status of a visual's menu options." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The menu options for a visual.' })

export type VisualMenuOptionSchema = z.infer<typeof VisualMenuOptionSchema>

export const VisualAxisSortOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: "The availaiblity status of a visual's axis sort options." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The axis sort options for a visual.' })

export type VisualAxisSortOptionSchema = z.infer<typeof VisualAxisSortOptionSchema>

export const ExportWithHiddenFieldsOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: 'The status of the export with hidden fields options.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Determines whether or not hidden fields are visible on exported dashbaords.',
  })

export type ExportWithHiddenFieldsOptionSchema = z.infer<typeof ExportWithHiddenFieldsOptionSchema>

export const DataPointDrillUpDownOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: 'The status of the drill down options of data points.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The drill down options for data points in a dashbaord.' })

export type DataPointDrillUpDownOptionSchema = z.infer<typeof DataPointDrillUpDownOptionSchema>

export const DataPointMenuLabelOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: 'The status of the data point menu options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data point menu options of a dashboard.' })

export type DataPointMenuLabelOptionSchema = z.infer<typeof DataPointMenuLabelOptionSchema>

export const DataPointTooltipOptionSchema = z
  .object({
    AvailabilityStatus: z
      .intersection(
        DashboardBehaviorSchema,
        z.any().meta({ description: 'The status of the data point tool tip options.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The data point tooltip options.' })

export type DataPointTooltipOptionSchema = z.infer<typeof DataPointTooltipOptionSchema>

export const ResourceIdSchema = z.string()

export type ResourceIdSchema = z.infer<typeof ResourceIdSchema>

export const CreateDataSetResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  IngestionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
    )
    .exactOptional(),
  IngestionId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateDataSetResponseSchema = z.infer<typeof CreateDataSetResponseSchema>

export const RelationalTableCatalogSchema = z.string().max(256)

export type RelationalTableCatalogSchema = z.infer<typeof RelationalTableCatalogSchema>

export const RelationalTableSchemaSchema = z.string().max(64)

export type RelationalTableSchemaSchema = z.infer<typeof RelationalTableSchemaSchema>

export const RelationalTableNameSchema = z.string().min(1).max(64)

export type RelationalTableNameSchema = z.infer<typeof RelationalTableNameSchema>

export const InputColumnDataTypeSchema = z.enum([
  'STRING',
  'INTEGER',
  'DECIMAL',
  'DATETIME',
  'BIT',
  'BOOLEAN',
  'JSON',
])

export type InputColumnDataTypeSchema = z.infer<typeof InputColumnDataTypeSchema>

export const InputColumnSchema = z
  .object({
    Name: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of this column in the underlying data source.' }),
    ),
    Type: z.intersection(
      InputColumnDataTypeSchema,
      z.any().meta({ description: 'The data type of the column.' }),
    ),
  })
  .meta({
    description: 'Metadata for a column that is used as the input of a transform operation.',
  })

export type InputColumnSchema = z.infer<typeof InputColumnSchema>

export const InputColumnListSchema = z.array(InputColumnSchema).min(1).max(2048)

export type InputColumnListSchema = z.infer<typeof InputColumnListSchema>

export const RelationalTableSchema = z
  .object({
    DataSourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the data source.' }),
    ),
    Catalog: z
      .intersection(
        RelationalTableCatalogSchema,
        z.any().meta({ description: 'The catalog associated with a table.' }),
      )
      .exactOptional(),
    Schema: z
      .intersection(
        RelationalTableSchemaSchema,
        z
          .any()
          .meta({
            description:
              'The schema name. This name applies to certain relational database engines.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      RelationalTableNameSchema,
      z.any().meta({ description: 'The name of the relational table.' }),
    ),
    InputColumns: z.intersection(
      InputColumnListSchema,
      z.any().meta({ description: 'The column schema of the table.' }),
    ),
  })
  .meta({ description: 'A physical table type for relational data sources.' })

export type RelationalTableSchema = z.infer<typeof RelationalTableSchema>

export const CustomSqlNameSchema = z.string().min(1).max(64)

export type CustomSqlNameSchema = z.infer<typeof CustomSqlNameSchema>

export const SqlQuerySchema = z.string().min(1).max(65536)

export type SqlQuerySchema = z.infer<typeof SqlQuerySchema>

export const CustomSqlSchema = z
  .object({
    DataSourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    ),
    Name: z.intersection(
      CustomSqlNameSchema,
      z.any().meta({ description: 'A display name for the SQL query result.' }),
    ),
    SqlQuery: z.intersection(SqlQuerySchema, z.any().meta({ description: 'The SQL query.' })),
    Columns: z
      .intersection(
        InputColumnListSchema,
        z.any().meta({ description: 'The column schema from the SQL query result set.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A physical table type built from the results of the custom SQL query.' })

export type CustomSqlSchema = z.infer<typeof CustomSqlSchema>

export const FileFormatSchema = z.enum(['CSV', 'TSV', 'CLF', 'ELF', 'XLSX', 'JSON'])

export type FileFormatSchema = z.infer<typeof FileFormatSchema>

export const PositiveIntegerSchema = z.int().min(1)

export type PositiveIntegerSchema = z.infer<typeof PositiveIntegerSchema>

export const TextQualifierSchema = z.enum(['DOUBLE_QUOTE', 'SINGLE_QUOTE'])

export type TextQualifierSchema = z.infer<typeof TextQualifierSchema>

export const DelimiterSchema = z.string().length(1)

export type DelimiterSchema = z.infer<typeof DelimiterSchema>

export const UploadSettingsSchema = z
  .object({
    Format: z
      .intersection(FileFormatSchema, z.any().meta({ description: 'File format.' }))
      .exactOptional(),
    StartFromRow: z
      .intersection(
        PositiveIntegerSchema,
        z.any().meta({ description: 'A row number to start reading data from.' }),
      )
      .exactOptional(),
    ContainsHeader: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Whether the file has a header row, or the files each have a header row.',
          }),
      )
      .exactOptional(),
    TextQualifier: z
      .intersection(TextQualifierSchema, z.any().meta({ description: 'Text qualifier.' }))
      .exactOptional(),
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z.any().meta({ description: 'The delimiter between values in the file.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the format for a source file or files.' })

export type UploadSettingsSchema = z.infer<typeof UploadSettingsSchema>

export const S3SourceSchema = z
  .object({
    DataSourceArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the data source.' }),
    ),
    UploadSettings: z
      .intersection(
        UploadSettingsSchema,
        z
          .any()
          .meta({ description: 'Information about the format for the S3 source file or files.' }),
      )
      .exactOptional(),
    InputColumns: z.intersection(
      InputColumnListSchema,
      z
        .any()
        .meta({
          description:
            "<p>A physical table type for an S3 data source.</p> <note> <p>For files that aren't JSON, only <code>STRING</code> data types are supported in input columns.</p> </note>",
        }),
    ),
  })
  .meta({ description: 'A physical table type for an S3 data source.' })

export type S3SourceSchema = z.infer<typeof S3SourceSchema>

export const PhysicalTableSchema = z
  .object({
    RelationalTable: z
      .intersection(
        RelationalTableSchema,
        z.any().meta({ description: 'A physical table type for relational data sources.' }),
      )
      .exactOptional(),
    CustomSql: z
      .intersection(
        CustomSqlSchema,
        z
          .any()
          .meta({
            description: 'A physical table type built from the results of the custom SQL query.',
          }),
      )
      .exactOptional(),
    S3Source: z
      .intersection(
        S3SourceSchema,
        z.any().meta({ description: 'A physical table type for as S3 data source.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A view of a data source that contains information about the shape of the data in the underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type PhysicalTableSchema = z.infer<typeof PhysicalTableSchema>

export const LogicalTableAliasSchema = z.string().min(1).max(64)

export type LogicalTableAliasSchema = z.infer<typeof LogicalTableAliasSchema>

export const ProjectedColumnListSchema = z.array(StringSchema).min(1).max(2000)

export type ProjectedColumnListSchema = z.infer<typeof ProjectedColumnListSchema>

export const ProjectOperationSchema = z
  .object({
    ProjectedColumns: z.intersection(
      ProjectedColumnListSchema,
      z.any().meta({ description: 'Projected columns.' }),
    ),
  })
  .meta({
    description:
      'A transform operation that projects columns. Operations that come after a projection can only refer to projected columns.',
  })

export type ProjectOperationSchema = z.infer<typeof ProjectOperationSchema>

export const FilterOperationSchema = z
  .object({
    ConditionExpression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression that must evaluate to a Boolean value. Rows for which the expression evaluates to true are kept in the dataset.',
        }),
    ),
  })
  .meta({ description: 'A transform operation that filters rows based on a condition.' })

export type FilterOperationSchema = z.infer<typeof FilterOperationSchema>

export const ColumnIdSchema = z.string().min(1).max(64)

export type ColumnIdSchema = z.infer<typeof ColumnIdSchema>

export const CalculatedColumnSchema = z
  .object({
    ColumnName: z.intersection(ColumnNameSchema, z.any().meta({ description: 'Column name.' })),
    ColumnId: z.intersection(
      ColumnIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique ID to identify a calculated column. During a dataset update, if the column ID of a calculated column matches that of an existing calculated column, Amazon QuickSight preserves the existing calculated column.',
        }),
    ),
    Expression: z.intersection(
      ExpressionSchema,
      z.any().meta({ description: 'An expression that defines the calculated column.' }),
    ),
  })
  .meta({ description: 'A calculated column for a dataset.' })

export type CalculatedColumnSchema = z.infer<typeof CalculatedColumnSchema>

export const CalculatedColumnListSchema = z.array(CalculatedColumnSchema).min(1).max(128)

export type CalculatedColumnListSchema = z.infer<typeof CalculatedColumnListSchema>

export const CreateColumnsOperationSchema = z
  .object({
    Columns: z.intersection(
      CalculatedColumnListSchema,
      z.any().meta({ description: 'Calculated columns to create.' }),
    ),
  })
  .meta({
    description:
      'A transform operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
  })

export type CreateColumnsOperationSchema = z.infer<typeof CreateColumnsOperationSchema>

export const RenameColumnOperationSchema = z
  .object({
    ColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the column to be renamed.' }),
    ),
    NewColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The new name for the column.' }),
    ),
  })
  .meta({ description: 'A transform operation that renames a column.' })

export type RenameColumnOperationSchema = z.infer<typeof RenameColumnOperationSchema>

export const ColumnDataTypeSchema = z.enum(['STRING', 'INTEGER', 'DECIMAL', 'DATETIME'])

export type ColumnDataTypeSchema = z.infer<typeof ColumnDataTypeSchema>

export const TypeCastFormatSchema = z.string().max(32)

export type TypeCastFormatSchema = z.infer<typeof TypeCastFormatSchema>

export const CastColumnTypeOperationSchema = z
  .object({
    ColumnName: z.intersection(ColumnNameSchema, z.any().meta({ description: 'Column name.' })),
    NewColumnType: z.intersection(
      ColumnDataTypeSchema,
      z.any().meta({ description: 'New column data type.' }),
    ),
    Format: z
      .intersection(
        TypeCastFormatSchema,
        z
          .any()
          .meta({
            description:
              'When casting a column from string to datetime type, you can supply a string in a format supported by Amazon QuickSight to denote the source data format.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A transform operation that casts a column to a different type.' })

export type CastColumnTypeOperationSchema = z.infer<typeof CastColumnTypeOperationSchema>

export const GeoSpatialDataRoleSchema = z.enum([
  'COUNTRY',
  'STATE',
  'COUNTY',
  'CITY',
  'POSTCODE',
  'LONGITUDE',
  'LATITUDE',
])

export type GeoSpatialDataRoleSchema = z.infer<typeof GeoSpatialDataRoleSchema>

export const ColumnDescriptiveTextSchema = z.string().min(0).max(500)

export type ColumnDescriptiveTextSchema = z.infer<typeof ColumnDescriptiveTextSchema>

export const ColumnDescriptionSchema = z
  .object({
    Text: z
      .intersection(
        ColumnDescriptiveTextSchema,
        z.any().meta({ description: 'The text of a description for a column.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata that contains a description for a column.' })

export type ColumnDescriptionSchema = z.infer<typeof ColumnDescriptionSchema>

export const ColumnTagSchema = z
  .object({
    ColumnGeographicRole: z
      .intersection(
        GeoSpatialDataRoleSchema,
        z.any().meta({ description: 'A geospatial role for a column.' }),
      )
      .exactOptional(),
    ColumnDescription: z
      .intersection(
        ColumnDescriptionSchema,
        z.any().meta({ description: 'A description for a column.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A tag for a column in a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_TagColumnOperation.html">TagColumnOperation</a> </code> structure. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type ColumnTagSchema = z.infer<typeof ColumnTagSchema>

export const ColumnTagListSchema = z.array(ColumnTagSchema).min(1).max(16)

export type ColumnTagListSchema = z.infer<typeof ColumnTagListSchema>

export const TagColumnOperationSchema = z
  .object({
    ColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The column that this operation acts on.' }),
    ),
    Tags: z.intersection(
      ColumnTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dataset column tag, currently only used for geospatial type tagging.</p> <note> <p>This is not tags for the Amazon Web Services tagging feature.</p> </note>',
        }),
    ),
  })
  .meta({ description: 'A transform operation that tags a column with additional information.' })

export type TagColumnOperationSchema = z.infer<typeof TagColumnOperationSchema>

export const ColumnTagNameSchema = z.enum(['COLUMN_GEOGRAPHIC_ROLE', 'COLUMN_DESCRIPTION'])

export type ColumnTagNameSchema = z.infer<typeof ColumnTagNameSchema>

export const ColumnTagNamesSchema = z.array(ColumnTagNameSchema)

export type ColumnTagNamesSchema = z.infer<typeof ColumnTagNamesSchema>

export const UntagColumnOperationSchema = z
  .object({
    ColumnName: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The column that this operation acts on.' }),
    ),
    TagNames: z.intersection(
      ColumnTagNamesSchema,
      z.any().meta({ description: 'The column tags to remove from this column.' }),
    ),
  })
  .meta({ description: 'A transform operation that removes tags associated with a column.' })

export type UntagColumnOperationSchema = z.infer<typeof UntagColumnOperationSchema>

export const TransformOperationSchema = z
  .object({
    ProjectOperation: z
      .intersection(
        ProjectOperationSchema,
        z
          .any()
          .meta({
            description:
              'An operation that projects columns. Operations that come after a projection can only refer to projected columns.',
          }),
      )
      .exactOptional(),
    FilterOperation: z
      .intersection(
        FilterOperationSchema,
        z.any().meta({ description: 'An operation that filters rows based on some condition.' }),
      )
      .exactOptional(),
    CreateColumnsOperation: z
      .intersection(
        CreateColumnsOperationSchema,
        z
          .any()
          .meta({
            description:
              'An operation that creates calculated columns. Columns created in one such operation form a lexical closure.',
          }),
      )
      .exactOptional(),
    RenameColumnOperation: z
      .intersection(
        RenameColumnOperationSchema,
        z.any().meta({ description: 'An operation that renames a column.' }),
      )
      .exactOptional(),
    CastColumnTypeOperation: z
      .intersection(
        CastColumnTypeOperationSchema,
        z
          .any()
          .meta({ description: 'A transform operation that casts a column to a different type.' }),
      )
      .exactOptional(),
    TagColumnOperation: z
      .intersection(
        TagColumnOperationSchema,
        z
          .any()
          .meta({ description: 'An operation that tags a column with additional information.' }),
      )
      .exactOptional(),
    UntagColumnOperation: UntagColumnOperationSchema.exactOptional(),
  })
  .meta({
    description:
      'A data transformation on a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type TransformOperationSchema = z.infer<typeof TransformOperationSchema>

export const TransformOperationListSchema = z.array(TransformOperationSchema).min(1).max(2048)

export type TransformOperationListSchema = z.infer<typeof TransformOperationListSchema>

export const LogicalTableIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z-]*/)
  .min(1)
  .max(64)

export type LogicalTableIdSchema = z.infer<typeof LogicalTableIdSchema>

export const JoinKeyPropertiesSchema = z
  .object({
    UniqueKey: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates that a row in a table is uniquely identified by the columns in a join key. This is used by Amazon QuickSight to optimize query performance.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Properties associated with the columns participating in a join.' })

export type JoinKeyPropertiesSchema = z.infer<typeof JoinKeyPropertiesSchema>

export const JoinTypeSchema = z.enum(['INNER', 'OUTER', 'LEFT', 'RIGHT'])

export type JoinTypeSchema = z.infer<typeof JoinTypeSchema>

export const OnClauseSchema = z.string().min(1).max(512)

export type OnClauseSchema = z.infer<typeof OnClauseSchema>

export const JoinInstructionSchema = z
  .object({
    LeftOperand: z.intersection(
      LogicalTableIdSchema,
      z.any().meta({ description: 'The operand on the left side of a join.' }),
    ),
    RightOperand: z.intersection(
      LogicalTableIdSchema,
      z.any().meta({ description: 'The operand on the right side of a join.' }),
    ),
    LeftJoinKeyProperties: z
      .intersection(
        JoinKeyPropertiesSchema,
        z.any().meta({ description: 'Join key properties of the left operand.' }),
      )
      .exactOptional(),
    RightJoinKeyProperties: z
      .intersection(
        JoinKeyPropertiesSchema,
        z.any().meta({ description: 'Join key properties of the right operand.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      JoinTypeSchema,
      z.any().meta({ description: 'The type of join that it is.' }),
    ),
    OnClause: z.intersection(
      OnClauseSchema,
      z
        .any()
        .meta({
          description: 'The join instructions provided in the <code>ON</code> clause of a join.',
        }),
    ),
  })
  .meta({ description: 'The instructions associated with a join. ' })

export type JoinInstructionSchema = z.infer<typeof JoinInstructionSchema>

export const PhysicalTableIdSchema = z
  .string()
  .regex(/[0-9a-zA-Z-]*/)
  .min(1)
  .max(64)

export type PhysicalTableIdSchema = z.infer<typeof PhysicalTableIdSchema>

export const LogicalTableSourceSchema = z
  .object({
    JoinInstruction: z
      .intersection(
        JoinInstructionSchema,
        z.any().meta({ description: 'Specifies the result of a join of two logical tables.' }),
      )
      .exactOptional(),
    PhysicalTableId: z
      .intersection(PhysicalTableIdSchema, z.any().meta({ description: 'Physical table ID.' }))
      .exactOptional(),
    DataSetArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Number (ARN) of the parent dataset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about the source of a logical table. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type LogicalTableSourceSchema = z.infer<typeof LogicalTableSourceSchema>

export const LogicalTableSchema = z
  .object({
    Alias: z.intersection(
      LogicalTableAliasSchema,
      z.any().meta({ description: 'A display name for the logical table.' }),
    ),
    DataTransforms: z
      .intersection(
        TransformOperationListSchema,
        z
          .any()
          .meta({
            description:
              'Transform operations that act on this logical table. For this structure to be valid, only one of the attributes can be non-null. ',
          }),
      )
      .exactOptional(),
    Source: z.intersection(
      LogicalTableSourceSchema,
      z.any().meta({ description: 'Source of this logical table.' }),
    ),
  })
  .meta({
    description:
      'A <i>logical table</i> is a unit that joins and that data transformations operate on. A logical table has a source, which can be either a physical table or result of a join. When a logical table points to a physical table, the logical table acts as a mutable copy of that physical table through transform operations.',
  })

export type LogicalTableSchema = z.infer<typeof LogicalTableSchema>

export const ColumnGroupNameSchema = z.string().min(1).max(64)

export type ColumnGroupNameSchema = z.infer<typeof ColumnGroupNameSchema>

export const GeoSpatialCountryCodeSchema = z.literal('US')

export type GeoSpatialCountryCodeSchema = z.infer<typeof GeoSpatialCountryCodeSchema>

export const ColumnListSchema = z.array(ColumnNameSchema).min(1).max(16)

export type ColumnListSchema = z.infer<typeof ColumnListSchema>

export const GeoSpatialColumnGroupSchema = z
  .object({
    Name: z.intersection(
      ColumnGroupNameSchema,
      z.any().meta({ description: 'A display name for the hierarchy.' }),
    ),
    CountryCode: z
      .intersection(GeoSpatialCountryCodeSchema, z.any().meta({ description: 'Country code.' }))
      .exactOptional(),
    Columns: z.intersection(
      ColumnListSchema,
      z.any().meta({ description: 'Columns in this hierarchy.' }),
    ),
  })
  .meta({ description: 'Geospatial column group that denotes a hierarchy.' })

export type GeoSpatialColumnGroupSchema = z.infer<typeof GeoSpatialColumnGroupSchema>

export const ColumnGroupSchema = z
  .object({
    GeoSpatialColumnGroup: z
      .intersection(
        GeoSpatialColumnGroupSchema,
        z.any().meta({ description: 'Geospatial column group that denotes a hierarchy.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Groupings of columns that work together in certain Amazon QuickSight features. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type ColumnGroupSchema = z.infer<typeof ColumnGroupSchema>

export const FieldFolderDescriptionSchema = z.string().max(500)

export type FieldFolderDescriptionSchema = z.infer<typeof FieldFolderDescriptionSchema>

export const FolderColumnListSchema = z.array(StringSchema).max(5000)

export type FolderColumnListSchema = z.infer<typeof FolderColumnListSchema>

export const FieldFolderSchema = z
  .object({
    description: z
      .intersection(
        FieldFolderDescriptionSchema,
        z.any().meta({ description: 'The description for a field folder.' }),
      )
      .exactOptional(),
    columns: z
      .intersection(
        FolderColumnListSchema,
        z
          .any()
          .meta({
            description: 'A folder has a list of columns. A column can only be in one folder.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A FieldFolder element is a folder that contains fields and nested subfolders.',
  })

export type FieldFolderSchema = z.infer<typeof FieldFolderSchema>

export const RowLevelPermissionPolicySchema = z.enum(['GRANT_ACCESS', 'DENY_ACCESS'])

export type RowLevelPermissionPolicySchema = z.infer<typeof RowLevelPermissionPolicySchema>

export const RowLevelPermissionFormatVersionSchema = z.enum(['VERSION_1', 'VERSION_2'])

export type RowLevelPermissionFormatVersionSchema = z.infer<
  typeof RowLevelPermissionFormatVersionSchema
>

export const StatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type StatusSchema = z.infer<typeof StatusSchema>

export const SessionTagKeySchema = z.string().min(1).max(128)

export type SessionTagKeySchema = z.infer<typeof SessionTagKeySchema>

export const RowLevelPermissionTagDelimiterSchema = z.string().max(10)

export type RowLevelPermissionTagDelimiterSchema = z.infer<
  typeof RowLevelPermissionTagDelimiterSchema
>

export const SessionTagValueSchema = z.string().min(1).max(256)

export type SessionTagValueSchema = z.infer<typeof SessionTagValueSchema>

export const RowLevelPermissionTagRuleSchema = z
  .object({
    TagKey: z.intersection(
      SessionTagKeySchema,
      z.any().meta({ description: 'The unique key for a tag.' }),
    ),
    ColumnName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The column name that a tag key is assigned to.' }),
    ),
    TagMultiValueDelimiter: z
      .intersection(
        RowLevelPermissionTagDelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A string that you want to use to delimit the values when you pass the values at run time. For example, you can delimit the values with a comma.',
          }),
      )
      .exactOptional(),
    MatchAllValue: z
      .intersection(
        SessionTagValueSchema,
        z
          .any()
          .meta({
            description:
              'A string that you want to use to filter by all the values in a column in the dataset and don’t want to list the values one by one. For example, you can use an asterisk as your match all value.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A set of rules associated with a tag.' })

export type RowLevelPermissionTagRuleSchema = z.infer<typeof RowLevelPermissionTagRuleSchema>

export const RowLevelPermissionTagRuleListSchema = z
  .array(RowLevelPermissionTagRuleSchema)
  .min(1)
  .max(50)

export type RowLevelPermissionTagRuleListSchema = z.infer<
  typeof RowLevelPermissionTagRuleListSchema
>

export const RowLevelPermissionTagRuleConfigurationSchema = z
  .array(SessionTagKeySchema)
  .min(1)
  .max(50)

export type RowLevelPermissionTagRuleConfigurationSchema = z.infer<
  typeof RowLevelPermissionTagRuleConfigurationSchema
>

export const RowLevelPermissionTagRuleConfigurationListSchema = z
  .array(RowLevelPermissionTagRuleConfigurationSchema)
  .min(1)
  .max(50)

export type RowLevelPermissionTagRuleConfigurationListSchema = z.infer<
  typeof RowLevelPermissionTagRuleConfigurationListSchema
>

export const PrincipalListSchema = z.array(StringSchema).min(1).max(100)

export type PrincipalListSchema = z.infer<typeof PrincipalListSchema>

export const ColumnNameListSchema = z.array(StringSchema).min(1)

export type ColumnNameListSchema = z.infer<typeof ColumnNameListSchema>

export const ColumnLevelPermissionRuleSchema = z
  .object({
    Principals: z
      .intersection(
        PrincipalListSchema,
        z
          .any()
          .meta({
            description:
              'An array of Amazon Resource Names (ARNs) for Amazon QuickSight users or groups.',
          }),
      )
      .exactOptional(),
    ColumnNames: z
      .intersection(
        ColumnNameListSchema,
        z.any().meta({ description: 'An array of column names.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A rule defined to grant access on one or more restricted columns. Each dataset can have multiple rules. To create a restricted column, you add it to one or more rules. Each rule must contain at least one column and at least one user or group. To be able to see a restricted column, a user or group needs to be added to a rule for that column.',
  })

export type ColumnLevelPermissionRuleSchema = z.infer<typeof ColumnLevelPermissionRuleSchema>

export const CreateDataSourceResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The status of creating the data source.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateDataSourceResponseSchema = z.infer<typeof CreateDataSourceResponseSchema>

export const DomainSchema = z.string().min(1).max(64)

export type DomainSchema = z.infer<typeof DomainSchema>

export const AmazonElasticsearchParametersSchema = z
  .object({
    Domain: z.intersection(DomainSchema, z.any().meta({ description: 'The OpenSearch domain.' })),
  })
  .meta({ description: 'The parameters for OpenSearch.' })

export type AmazonElasticsearchParametersSchema = z.infer<
  typeof AmazonElasticsearchParametersSchema
>

export const WorkGroupSchema = z.string().min(1).max(128)

export type WorkGroupSchema = z.infer<typeof WorkGroupSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const AthenaParametersSchema = z
  .object({
    WorkGroup: z
      .intersection(
        WorkGroupSchema,
        z.any().meta({ description: 'The workgroup that Amazon Athena uses.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>RoleArn</code> structure to override an account-wide role for a specific Athena data source. For example, say an account administrator has turned off all Athena access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow Athena access for the single Athena data source that is specified in the structure, even if the account-wide role forbidding Athena access is still active.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Parameters for Amazon Athena.' })

export type AthenaParametersSchema = z.infer<typeof AthenaParametersSchema>

export const HostSchema = z.string().min(1).max(256)

export type HostSchema = z.infer<typeof HostSchema>

export const PortSchema = z.int().min(1).max(65535)

export type PortSchema = z.infer<typeof PortSchema>

export const DatabaseSchema = z.string().min(1).max(128)

export type DatabaseSchema = z.infer<typeof DatabaseSchema>

export const AuroraParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'Parameters for Amazon Aurora.' })

export type AuroraParametersSchema = z.infer<typeof AuroraParametersSchema>

export const AuroraPostgreSqlParametersSchema = z
  .object({
    Host: z.intersection(
      HostSchema,
      z.any().meta({ description: 'The Amazon Aurora PostgreSQL-Compatible host to connect to.' }),
    ),
    Port: z.intersection(
      PortSchema,
      z.any().meta({ description: 'The port that Amazon Aurora PostgreSQL is listening on.' }),
    ),
    Database: z.intersection(
      DatabaseSchema,
      z.any().meta({ description: 'The Amazon Aurora PostgreSQL database to connect to.' }),
    ),
  })
  .meta({ description: 'Parameters for Amazon Aurora PostgreSQL-Compatible Edition.' })

export type AuroraPostgreSqlParametersSchema = z.infer<typeof AuroraPostgreSqlParametersSchema>

export const DataSetNameSchema = z.string().min(1).max(128)

export type DataSetNameSchema = z.infer<typeof DataSetNameSchema>

export const AwsIotAnalyticsParametersSchema = z
  .object({
    DataSetName: z.intersection(DataSetNameSchema, z.any().meta({ description: 'Dataset name.' })),
  })
  .meta({ description: 'The parameters for IoT Analytics.' })

export type AwsIotAnalyticsParametersSchema = z.infer<typeof AwsIotAnalyticsParametersSchema>

export const SiteBaseUrlSchema = z.string().min(1).max(1024)

export type SiteBaseUrlSchema = z.infer<typeof SiteBaseUrlSchema>

export const JiraParametersSchema = z
  .object({
    SiteBaseUrl: z.intersection(
      SiteBaseUrlSchema,
      z.any().meta({ description: 'The base URL of the Jira site.' }),
    ),
  })
  .meta({ description: 'The parameters for Jira.' })

export type JiraParametersSchema = z.infer<typeof JiraParametersSchema>

export const MariaDbParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for MariaDB.' })

export type MariaDbParametersSchema = z.infer<typeof MariaDbParametersSchema>

export const MySqlParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for MySQL.' })

export type MySqlParametersSchema = z.infer<typeof MySqlParametersSchema>

export const OracleParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'An Oracle host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for Oracle.' })

export type OracleParametersSchema = z.infer<typeof OracleParametersSchema>

export const PostgreSqlParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for PostgreSQL.' })

export type PostgreSqlParametersSchema = z.infer<typeof PostgreSqlParametersSchema>

export const CatalogSchema = z.string().max(128)

export type CatalogSchema = z.infer<typeof CatalogSchema>

export const PrestoParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Catalog: z.intersection(CatalogSchema, z.any().meta({ description: 'Catalog.' })),
  })
  .meta({ description: 'The parameters for Presto.' })

export type PrestoParametersSchema = z.infer<typeof PrestoParametersSchema>

export const InstanceIdSchema = z.string().min(1).max(64)

export type InstanceIdSchema = z.infer<typeof InstanceIdSchema>

export const RdsParametersSchema = z
  .object({
    InstanceId: z.intersection(InstanceIdSchema, z.any().meta({ description: 'Instance ID.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for Amazon RDS.' })

export type RdsParametersSchema = z.infer<typeof RdsParametersSchema>

export const OptionalPortSchema = z.int().min(0).max(65535)

export type OptionalPortSchema = z.infer<typeof OptionalPortSchema>

export const ClusterIdSchema = z.string().min(1).max(64)

export type ClusterIdSchema = z.infer<typeof ClusterIdSchema>

export const RedshiftParametersSchema = z
  .object({
    Host: z
      .intersection(
        HostSchema,
        z
          .any()
          .meta({
            description: 'Host. This field can be blank if <code>ClusterId</code> is provided.',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        OptionalPortSchema,
        z
          .any()
          .meta({
            description: 'Port. This field can be blank if the <code>ClusterId</code> is provided.',
          }),
      )
      .exactOptional(),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
    ClusterId: z
      .intersection(
        ClusterIdSchema,
        z
          .any()
          .meta({
            description:
              'Cluster ID. This field can be blank if the <code>Host</code> and <code>Port</code> are provided.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The parameters for Amazon Redshift. The <code>ClusterId</code> field can be blank if <code>Host</code> and <code>Port</code> are both set. The <code>Host</code> and <code>Port</code> fields can be blank if the <code>ClusterId</code> field is set.',
  })

export type RedshiftParametersSchema = z.infer<typeof RedshiftParametersSchema>

export const S3BucketSchema = z.string().min(1).max(1024)

export type S3BucketSchema = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z.string().min(1).max(1024)

export type S3KeySchema = z.infer<typeof S3KeySchema>

export const ManifestFileLocationSchema = z
  .object({
    Bucket: z.intersection(S3BucketSchema, z.any().meta({ description: 'Amazon S3 bucket.' })),
    Key: z.intersection(
      S3KeySchema,
      z.any().meta({ description: 'Amazon S3 key that identifies an object.' }),
    ),
  })
  .meta({ description: 'Amazon S3 manifest file location.' })

export type ManifestFileLocationSchema = z.infer<typeof ManifestFileLocationSchema>

export const S3ParametersSchema = z
  .object({
    ManifestFileLocation: z.intersection(
      ManifestFileLocationSchema,
      z
        .any()
        .meta({
          description:
            'Location of the Amazon S3 manifest file. This is NULL if the manifest file was uploaded into Amazon QuickSight.',
        }),
    ),
    RoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Use the <code>RoleArn</code> structure to override an account-wide role for a specific S3 data source. For example, say an account administrator has turned off all S3 access with an account-wide role. The administrator can then use <code>RoleArn</code> to bypass the account-wide role and allow S3 access for the single S3 data source that is specified in the structure, even if the account-wide role forbidding S3 access is still active.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The parameters for S3.' })

export type S3ParametersSchema = z.infer<typeof S3ParametersSchema>

export const ServiceNowParametersSchema = z
  .object({
    SiteBaseUrl: z.intersection(
      SiteBaseUrlSchema,
      z.any().meta({ description: 'URL of the base site.' }),
    ),
  })
  .meta({ description: 'The parameters for ServiceNow.' })

export type ServiceNowParametersSchema = z.infer<typeof ServiceNowParametersSchema>

export const WarehouseSchema = z.string().max(128)

export type WarehouseSchema = z.infer<typeof WarehouseSchema>

export const SnowflakeParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
    Warehouse: z.intersection(WarehouseSchema, z.any().meta({ description: 'Warehouse.' })),
  })
  .meta({ description: 'The parameters for Snowflake.' })

export type SnowflakeParametersSchema = z.infer<typeof SnowflakeParametersSchema>

export const SparkParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
  })
  .meta({ description: 'The parameters for Spark.' })

export type SparkParametersSchema = z.infer<typeof SparkParametersSchema>

export const SqlServerParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for SQL Server.' })

export type SqlServerParametersSchema = z.infer<typeof SqlServerParametersSchema>

export const TeradataParametersSchema = z
  .object({
    Host: z.intersection(HostSchema, z.any().meta({ description: 'Host.' })),
    Port: z.intersection(PortSchema, z.any().meta({ description: 'Port.' })),
    Database: z.intersection(DatabaseSchema, z.any().meta({ description: 'Database.' })),
  })
  .meta({ description: 'The parameters for Teradata.' })

export type TeradataParametersSchema = z.infer<typeof TeradataParametersSchema>

export const QuerySchema = z.string().min(1).max(256)

export type QuerySchema = z.infer<typeof QuerySchema>

export const TwitterParametersSchema = z
  .object({
    Query: z.intersection(QuerySchema, z.any().meta({ description: 'Twitter query string.' })),
    MaxRows: z.intersection(
      PositiveIntegerSchema,
      z.any().meta({ description: 'Maximum number of rows to query Twitter.' }),
    ),
  })
  .meta({ description: 'The parameters for Twitter.' })

export type TwitterParametersSchema = z.infer<typeof TwitterParametersSchema>

export const AmazonOpenSearchParametersSchema = z
  .object({
    Domain: z.intersection(DomainSchema, z.any().meta({ description: 'The OpenSearch domain.' })),
  })
  .meta({ description: 'The parameters for OpenSearch.' })

export type AmazonOpenSearchParametersSchema = z.infer<typeof AmazonOpenSearchParametersSchema>

export const ExasolParametersSchema = z
  .object({
    Host: z.intersection(
      HostSchema,
      z.any().meta({ description: 'The hostname or IP address of the Exasol data source.' }),
    ),
    Port: z.intersection(
      PortSchema,
      z.any().meta({ description: 'The port for the Exasol data source.' }),
    ),
  })
  .meta({ description: 'The required parameters for connecting to an Exasol data source.' })

export type ExasolParametersSchema = z.infer<typeof ExasolParametersSchema>

export const SqlEndpointPathSchema = z.string().min(1).max(4096)

export type SqlEndpointPathSchema = z.infer<typeof SqlEndpointPathSchema>

export const DatabricksParametersSchema = z
  .object({
    Host: z.intersection(
      HostSchema,
      z.any().meta({ description: 'The host name of the Databricks data source.' }),
    ),
    Port: z.intersection(
      PortSchema,
      z.any().meta({ description: 'The port for the Databricks data source.' }),
    ),
    SqlEndpointPath: z.intersection(
      SqlEndpointPathSchema,
      z.any().meta({ description: 'The HTTP path of the Databricks data source.' }),
    ),
  })
  .meta({
    description: 'The required parameters that are needed to connect to a Databricks data source.',
  })

export type DatabricksParametersSchema = z.infer<typeof DatabricksParametersSchema>

export const UsernameSchema = z.string().min(1).max(64)

export type UsernameSchema = z.infer<typeof UsernameSchema>

export const PasswordSchema = z.string().min(1).max(1024)

export type PasswordSchema = z.infer<typeof PasswordSchema>

export const DataSourceParametersSchema = z
  .object({
    AmazonElasticsearchParameters: z
      .intersection(
        AmazonElasticsearchParametersSchema,
        z.any().meta({ description: 'The parameters for OpenSearch.' }),
      )
      .exactOptional(),
    AthenaParameters: z
      .intersection(
        AthenaParametersSchema,
        z.any().meta({ description: 'The parameters for Amazon Athena.' }),
      )
      .exactOptional(),
    AuroraParameters: z
      .intersection(
        AuroraParametersSchema,
        z.any().meta({ description: 'The parameters for Amazon Aurora MySQL.' }),
      )
      .exactOptional(),
    AuroraPostgreSqlParameters: z
      .intersection(
        AuroraPostgreSqlParametersSchema,
        z.any().meta({ description: 'The parameters for Amazon Aurora.' }),
      )
      .exactOptional(),
    AwsIotAnalyticsParameters: z
      .intersection(
        AwsIotAnalyticsParametersSchema,
        z.any().meta({ description: 'The parameters for IoT Analytics.' }),
      )
      .exactOptional(),
    JiraParameters: z
      .intersection(JiraParametersSchema, z.any().meta({ description: 'The parameters for Jira.' }))
      .exactOptional(),
    MariaDbParameters: z
      .intersection(
        MariaDbParametersSchema,
        z.any().meta({ description: 'The parameters for MariaDB.' }),
      )
      .exactOptional(),
    MySqlParameters: z
      .intersection(
        MySqlParametersSchema,
        z.any().meta({ description: 'The parameters for MySQL.' }),
      )
      .exactOptional(),
    OracleParameters: z
      .intersection(
        OracleParametersSchema,
        z.any().meta({ description: 'The parameters for Oracle.' }),
      )
      .exactOptional(),
    PostgreSqlParameters: z
      .intersection(
        PostgreSqlParametersSchema,
        z.any().meta({ description: 'The parameters for PostgreSQL.' }),
      )
      .exactOptional(),
    PrestoParameters: z
      .intersection(
        PrestoParametersSchema,
        z.any().meta({ description: 'The parameters for Presto.' }),
      )
      .exactOptional(),
    RdsParameters: z
      .intersection(
        RdsParametersSchema,
        z.any().meta({ description: 'The parameters for Amazon RDS.' }),
      )
      .exactOptional(),
    RedshiftParameters: z
      .intersection(
        RedshiftParametersSchema,
        z.any().meta({ description: 'The parameters for Amazon Redshift.' }),
      )
      .exactOptional(),
    S3Parameters: z
      .intersection(S3ParametersSchema, z.any().meta({ description: 'The parameters for S3.' }))
      .exactOptional(),
    ServiceNowParameters: z
      .intersection(
        ServiceNowParametersSchema,
        z.any().meta({ description: 'The parameters for ServiceNow.' }),
      )
      .exactOptional(),
    SnowflakeParameters: z
      .intersection(
        SnowflakeParametersSchema,
        z.any().meta({ description: 'The parameters for Snowflake.' }),
      )
      .exactOptional(),
    SparkParameters: z
      .intersection(
        SparkParametersSchema,
        z.any().meta({ description: 'The parameters for Spark.' }),
      )
      .exactOptional(),
    SqlServerParameters: z
      .intersection(
        SqlServerParametersSchema,
        z.any().meta({ description: 'The parameters for SQL Server.' }),
      )
      .exactOptional(),
    TeradataParameters: z
      .intersection(
        TeradataParametersSchema,
        z.any().meta({ description: 'The parameters for Teradata.' }),
      )
      .exactOptional(),
    TwitterParameters: z
      .intersection(
        TwitterParametersSchema,
        z.any().meta({ description: 'The parameters for Twitter.' }),
      )
      .exactOptional(),
    AmazonOpenSearchParameters: z
      .intersection(
        AmazonOpenSearchParametersSchema,
        z.any().meta({ description: 'The parameters for OpenSearch.' }),
      )
      .exactOptional(),
    ExasolParameters: z
      .intersection(
        ExasolParametersSchema,
        z.any().meta({ description: 'The parameters for Exasol.' }),
      )
      .exactOptional(),
    DatabricksParameters: z
      .intersection(
        DatabricksParametersSchema,
        z
          .any()
          .meta({
            description:
              'The required parameters that are needed to connect to a Databricks data source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The parameters that Amazon QuickSight uses to connect to your underlying data source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type DataSourceParametersSchema = z.infer<typeof DataSourceParametersSchema>

export const DataSourceParametersListSchema = z.array(DataSourceParametersSchema).min(1).max(50)

export type DataSourceParametersListSchema = z.infer<typeof DataSourceParametersListSchema>

export const CredentialPairSchema = z
  .object({
    Username: z.intersection(UsernameSchema, z.any().meta({ description: 'User name.' })),
    Password: z.intersection(PasswordSchema, z.any().meta({ description: 'Password.' })),
    AlternateDataSourceParameters: z
      .intersection(
        DataSourceParametersListSchema,
        z
          .any()
          .meta({
            description:
              "A set of alternate data source parameters that you want to share for these credentials. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the new data source with the existing credentials. If the <code>AlternateDataSourceParameters</code> list is null, the <code>DataSourceParameters</code> originally used with these <code>Credentials</code> is automatically allowed.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The combination of user name and password that are used as credentials.' })

export type CredentialPairSchema = z.infer<typeof CredentialPairSchema>

export const CopySourceArnSchema = z
  .string()
  .regex(/^arn:[-a-z0-9]*:quicksight:[-a-z0-9]*:[0-9]{12}:datasource\/.+/)

export type CopySourceArnSchema = z.infer<typeof CopySourceArnSchema>

export const SecretArnSchema = z
  .string()
  .regex(/^arn:[-a-z0-9]*:secretsmanager:[-a-z0-9]*:[0-9]{12}:secret:.+/)
  .min(1)
  .max(2048)

export type SecretArnSchema = z.infer<typeof SecretArnSchema>

export const RestrictiveResourceIdSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(2048)

export type RestrictiveResourceIdSchema = z.infer<typeof RestrictiveResourceIdSchema>

export const CreateFolderResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the newly created folder.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The folder ID for the newly created folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The request ID for the newly created folder.' }),
    )
    .exactOptional(),
})

export type CreateFolderResponseSchema = z.infer<typeof CreateFolderResponseSchema>

export const MemberTypeSchema = z.enum(['DASHBOARD', 'ANALYSIS', 'DATASET'])

export type MemberTypeSchema = z.infer<typeof MemberTypeSchema>

export const FolderMemberSchema = z
  .object({
    MemberId: z
      .intersection(
        RestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of an asset in the folder.' }),
      )
      .exactOptional(),
    MemberType: z
      .intersection(
        MemberTypeSchema,
        z.any().meta({ description: 'The type of asset that it is.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An asset in a Amazon QuickSight folder, such as a dashboard, analysis, or dataset.',
  })

export type FolderMemberSchema = z.infer<typeof FolderMemberSchema>

export const CreateFolderMembershipResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderMember: z
    .intersection(
      FolderMemberSchema,
      z.any().meta({ description: 'Information about the member in the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateFolderMembershipResponseSchema = z.infer<
  typeof CreateFolderMembershipResponseSchema
>

export const GroupNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)

export type GroupNameSchema = z.infer<typeof GroupNameSchema>

export const GroupDescriptionSchema = z.string().min(1).max(512)

export type GroupDescriptionSchema = z.infer<typeof GroupDescriptionSchema>

export const GroupSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the group.' }),
      )
      .exactOptional(),
    GroupName: z
      .intersection(GroupNameSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    Description: z
      .intersection(GroupDescriptionSchema, z.any().meta({ description: 'The group description.' }))
      .exactOptional(),
    PrincipalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The principal ID of the group.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A <i>group</i> in Amazon QuickSight consists of a set of users. You can use groups to make it easier to manage access and security. ',
  })

export type GroupSchema = z.infer<typeof GroupSchema>

export const CreateGroupResponseSchema = z
  .object({
    Group: z
      .intersection(GroupSchema, z.any().meta({ description: 'The name of the group.' }))
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: 'The HTTP status of the request.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The response object for this operation.' })

export type CreateGroupResponseSchema = z.infer<typeof CreateGroupResponseSchema>

export const GroupMemberNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)
  .max(256)

export type GroupMemberNameSchema = z.infer<typeof GroupMemberNameSchema>

export const GroupMemberSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) for the group member (user).' }),
      )
      .exactOptional(),
    MemberName: z
      .intersection(
        GroupMemberNameSchema,
        z.any().meta({ description: 'The name of the group member (user).' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A member of an Amazon QuickSight group. Currently, group members must be users. Groups can't be members of another group. .",
  })

export type GroupMemberSchema = z.infer<typeof GroupMemberSchema>

export const CreateGroupMembershipResponseSchema = z.object({
  GroupMember: z
    .intersection(GroupMemberSchema, z.any().meta({ description: 'The group member.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateGroupMembershipResponseSchema = z.infer<
  typeof CreateGroupMembershipResponseSchema
>

export const IAMPolicyAssignmentNameSchema = z
  .string()
  .regex(/(?=^.{2,256}$)(?!.*\s)[0-9a-zA-Z-_.:=+@]*$/)
  .min(1)

export type IAMPolicyAssignmentNameSchema = z.infer<typeof IAMPolicyAssignmentNameSchema>

export const AssignmentStatusSchema = z.enum(['ENABLED', 'DRAFT', 'DISABLED'])

export type AssignmentStatusSchema = z.infer<typeof AssignmentStatusSchema>

export const IdentityNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)

export type IdentityNameSchema = z.infer<typeof IdentityNameSchema>

export const IdentityNameListSchema = z.array(IdentityNameSchema)

export type IdentityNameListSchema = z.infer<typeof IdentityNameListSchema>

export const IdentityMapSchema = z.record(z.string(), IdentityNameListSchema)

export type IdentityMapSchema = z.infer<typeof IdentityMapSchema>

export const CreateIAMPolicyAssignmentResponseSchema = z.object({
  AssignmentName: z
    .intersection(
      IAMPolicyAssignmentNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the assignment. This name must be unique within the Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  AssignmentId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID for the assignment.' }))
    .exactOptional(),
  AssignmentStatus: z
    .intersection(
      AssignmentStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  PolicyArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the IAM policy that is applied to the Amazon QuickSight users and groups specified in this assignment.',
        }),
    )
    .exactOptional(),
  Identities: z
    .intersection(
      IdentityMapSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateIAMPolicyAssignmentResponseSchema = z.infer<
  typeof CreateIAMPolicyAssignmentResponseSchema
>

export const ConcurrentUpdatingExceptionSchema = z.any()

export type ConcurrentUpdatingExceptionSchema = z.infer<typeof ConcurrentUpdatingExceptionSchema>

export const IngestionStatusSchema = z.enum([
  'INITIALIZED',
  'QUEUED',
  'RUNNING',
  'FAILED',
  'COMPLETED',
  'CANCELLED',
])

export type IngestionStatusSchema = z.infer<typeof IngestionStatusSchema>

export const CreateIngestionResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the data ingestion.' }),
    )
    .exactOptional(),
  IngestionId: z
    .intersection(IngestionIdSchema, z.any().meta({ description: 'An ID for the ingestion.' }))
    .exactOptional(),
  IngestionStatus: z
    .intersection(IngestionStatusSchema, z.any().meta({ description: 'The ingestion status.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateIngestionResponseSchema = z.infer<typeof CreateIngestionResponseSchema>

export const NamespaceStatusSchema = z.enum([
  'CREATED',
  'CREATING',
  'DELETING',
  'RETRYABLE_FAILURE',
  'NON_RETRYABLE_FAILURE',
])

export type NamespaceStatusSchema = z.infer<typeof NamespaceStatusSchema>

export const IdentityStoreSchema = z.literal('QUICKSIGHT')

export type IdentityStoreSchema = z.infer<typeof IdentityStoreSchema>

export const CreateNamespaceResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the Amazon QuickSight namespace you created. ' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      NamespaceSchema,
      z.any().meta({ description: 'The name of the new namespace that you created.' }),
    )
    .exactOptional(),
  CapacityRegion: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Web Services Region; that you want to use for the free SPICE capacity for the new namespace. This is set to the region that you run CreateNamespace in. ',
        }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      NamespaceStatusSchema,
      z
        .any()
        .meta({
          description:
            'The status of the creation of the namespace. This is an asynchronous process. A status of <code>CREATED</code> means that your namespace is ready to use. If an error occurs, it indicates if the process is <code>retryable</code> or <code>non-retryable</code>. In the case of a non-retryable error, refer to the error message for follow-up tasks.',
        }),
    )
    .exactOptional(),
  IdentityStore: z
    .intersection(
      IdentityStoreSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type CreateNamespaceResponseSchema = z.infer<typeof CreateNamespaceResponseSchema>

export const CreateRefreshScheduleResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  ScheduleId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the refresh schedule.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
    )
    .exactOptional(),
})

export type CreateRefreshScheduleResponseSchema = z.infer<
  typeof CreateRefreshScheduleResponseSchema
>

export const RefreshIntervalSchema = z.enum([
  'MINUTE15',
  'MINUTE30',
  'HOURLY',
  'DAILY',
  'WEEKLY',
  'MONTHLY',
])

export type RefreshIntervalSchema = z.infer<typeof RefreshIntervalSchema>

export const DayOfWeekSchema = z.enum([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type DayOfWeekSchema = z.infer<typeof DayOfWeekSchema>

export const DayOfMonthSchema = z
  .string()
  .regex(/^(?:LAST_DAY_OF_MONTH|1[0-9]|2[0-8]|[12]|[3-9])$/)
  .min(1)
  .max(17)

export type DayOfMonthSchema = z.infer<typeof DayOfMonthSchema>

export const ScheduleRefreshOnEntitySchema = z
  .object({
    DayOfWeek: z
      .intersection(
        DayOfWeekSchema,
        z
          .any()
          .meta({ description: 'The day of the week that you want to schedule a refresh on.' }),
      )
      .exactOptional(),
    DayOfMonth: z
      .intersection(
        DayOfMonthSchema,
        z.any().meta({ description: 'The day of the month that you want to schedule refresh on.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The refresh on entity for weekly or monthly schedules.' })

export type ScheduleRefreshOnEntitySchema = z.infer<typeof ScheduleRefreshOnEntitySchema>

export const RefreshFrequencySchema = z
  .object({
    Interval: z.intersection(
      RefreshIntervalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The interval between scheduled refreshes. Valid values are as follows:</p> <ul> <li> <p> <code>MINUTE15</code>: The dataset refreshes every 15 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>MINUTE30</code>:The dataset refreshes every 30 minutes. This value is only supported for incremental refreshes. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>HOURLY</code>: The dataset refreshes every hour. This interval can only be used for one schedule per dataset.</p> </li> <li> <p> <code>DAILY</code>: The dataset refreshes every day.</p> </li> <li> <p> <code>WEEKLY</code>: The dataset refreshes every week.</p> </li> <li> <p> <code>MONTHLY</code>: The dataset refreshes every month.</p> </li> </ul>',
        }),
    ),
    RefreshOnDay: z
      .intersection(
        ScheduleRefreshOnEntitySchema,
        z
          .any()
          .meta({
            description:
              'The day of the week that you want to schedule the refresh on. This value is required for weekly and monthly refresh intervals.',
          }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The timezone that you want the refresh schedule to use. The timezone ID must match a corresponding ID found on <code>java.util.time.getAvailableIDs()</code>.',
          }),
      )
      .exactOptional(),
    TimeOfTheDay: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The time of day that you want the datset to refresh. This value is expressed in HH:MM format. This field is not required for schedules that refresh hourly.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the interval between each scheduled refresh of a dataset.' })

export type RefreshFrequencySchema = z.infer<typeof RefreshFrequencySchema>

export const IngestionTypeSchema = z
  .enum(['INCREMENTAL_REFRESH', 'FULL_REFRESH'])
  .meta({
    description:
      'This defines the type of ingestion user wants to trigger. This is part of create ingestion request.',
  })

export type IngestionTypeSchema = z.infer<typeof IngestionTypeSchema>

export const CreateTemplateResponseSchema = z.object({
  Arn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN for the template.' }))
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the template, including the version information of the first version.',
        }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the template.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The template creation status.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateTemplateResponseSchema = z.infer<typeof CreateTemplateResponseSchema>

export const TemplateSourceAnalysisSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    DataSetReferences: z.intersection(
      DataSetReferenceListSchema,
      z
        .any()
        .meta({
          description:
            'A structure containing information about the dataset references used as placeholders in the template.',
        }),
    ),
  })
  .meta({ description: 'The source analysis of the template.' })

export type TemplateSourceAnalysisSchema = z.infer<typeof TemplateSourceAnalysisSchema>

export const TemplateSourceTemplateSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ description: 'The source template of the template.' })

export type TemplateSourceTemplateSchema = z.infer<typeof TemplateSourceTemplateSchema>

export const ColumnSchemaSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the column schema.' }))
      .exactOptional(),
    DataType: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The data type of the column schema.' }),
      )
      .exactOptional(),
    GeographicRole: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The geographic role of the column schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The column schema.' })

export type ColumnSchemaSchema = z.infer<typeof ColumnSchemaSchema>

export const ColumnSchemaListSchema = z.array(ColumnSchemaSchema).max(500)

export type ColumnSchemaListSchema = z.infer<typeof ColumnSchemaListSchema>

export const DataSetSchemaSchema = z
  .object({
    ColumnSchemaList: z
      .intersection(
        ColumnSchemaListSchema,
        z.any().meta({ description: 'A structure containing the list of column schemas.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dataset schema.' })

export type DataSetSchemaSchema = z.infer<typeof DataSetSchemaSchema>

export const ColumnGroupColumnSchemaSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "The name of the column group's column schema." }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A structure describing the name, data type, and geographic role of the columns.',
  })

export type ColumnGroupColumnSchemaSchema = z.infer<typeof ColumnGroupColumnSchemaSchema>

export const ColumnGroupColumnSchemaListSchema = z.array(ColumnGroupColumnSchemaSchema).max(500)

export type ColumnGroupColumnSchemaListSchema = z.infer<typeof ColumnGroupColumnSchemaListSchema>

export const ColumnGroupSchemaSchema = z
  .object({
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The name of the column group schema.' }),
      )
      .exactOptional(),
    ColumnGroupColumnSchemaList: z
      .intersection(
        ColumnGroupColumnSchemaListSchema,
        z
          .any()
          .meta({
            description: 'A structure containing the list of schemas for column group columns.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The column group schema.' })

export type ColumnGroupSchemaSchema = z.infer<typeof ColumnGroupSchemaSchema>

export const ColumnGroupSchemaListSchema = z.array(ColumnGroupSchemaSchema).max(500)

export type ColumnGroupSchemaListSchema = z.infer<typeof ColumnGroupSchemaListSchema>

export const DataSetConfigurationSchema = z
  .object({
    Placeholder: z
      .intersection(StringSchema, z.any().meta({ description: 'Placeholder.' }))
      .exactOptional(),
    DataSetSchema: z
      .intersection(DataSetSchemaSchema, z.any().meta({ description: 'Dataset schema.' }))
      .exactOptional(),
    ColumnGroupSchemaList: z
      .intersection(
        ColumnGroupSchemaListSchema,
        z.any().meta({ description: 'A structure containing the list of column group schemas.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dataset configuration.' })

export type DataSetConfigurationSchema = z.infer<typeof DataSetConfigurationSchema>

export const DataSetConfigurationListSchema = z.array(DataSetConfigurationSchema).max(30)

export type DataSetConfigurationListSchema = z.infer<typeof DataSetConfigurationListSchema>

export const AliasNameSchema = z
  .string()
  .regex(/[\w\-]+|(\$LATEST)|(\$PUBLISHED)/)
  .min(1)
  .max(2048)

export type AliasNameSchema = z.infer<typeof AliasNameSchema>

export const VersionNumberSchema = z.int().min(1)

export type VersionNumberSchema = z.infer<typeof VersionNumberSchema>

export const TemplateAliasSchema = z
  .object({
    AliasName: z
      .intersection(
        AliasNameSchema,
        z.any().meta({ description: 'The display name of the template alias.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template alias.' }),
      )
      .exactOptional(),
    TemplateVersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the template alias.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The template alias.' })

export type TemplateAliasSchema = z.infer<typeof TemplateAliasSchema>

export const CreateTemplateAliasResponseSchema = z.object({
  TemplateAlias: z
    .intersection(
      TemplateAliasSchema,
      z.any().meta({ description: 'Information about the template alias.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateTemplateAliasResponseSchema = z.infer<typeof CreateTemplateAliasResponseSchema>

export const CreateThemeResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the theme.' }),
    )
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the new theme.' }),
    )
    .exactOptional(),
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the theme.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(ResourceStatusSchema, z.any().meta({ description: 'The theme creation status.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateThemeResponseSchema = z.infer<typeof CreateThemeResponseSchema>

export const ColorListSchema = z.array(HexColorSchema).max(100)

export type ColorListSchema = z.infer<typeof ColorListSchema>

export const DataColorPaletteSchema = z
  .object({
    Colors: z
      .intersection(
        ColorListSchema,
        z.any().meta({ description: 'The hexadecimal codes for the colors.' }),
      )
      .exactOptional(),
    MinMaxGradient: z
      .intersection(
        ColorListSchema,
        z
          .any()
          .meta({
            description:
              'The minimum and maximum hexadecimal codes that describe a color gradient. ',
          }),
      )
      .exactOptional(),
    EmptyFillColor: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The hexadecimal code of a color that applies to charts where a lack of data is highlighted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The theme colors that are used for data colors in charts. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. ',
  })

export type DataColorPaletteSchema = z.infer<typeof DataColorPaletteSchema>

export const UIColorPaletteSchema = z
  .object({
    PrimaryForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The color of text and other foreground elements that appear over the primary background regions, such as grid lines, borders, table banding, icons, and so on.',
          }),
      )
      .exactOptional(),
    PrimaryBackground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description: 'The background color that applies to visuals and other high emphasis UI.',
          }),
      )
      .exactOptional(),
    SecondaryForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any sheet title, sheet control text, or UI that appears over the secondary background.',
          }),
      )
      .exactOptional(),
    SecondaryBackground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The background color that applies to the sheet background and sheet controls.',
          }),
      )
      .exactOptional(),
    Accent: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'This color is that applies to selected states and buttons.' }),
      )
      .exactOptional(),
    AccentForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the accent color.',
          }),
      )
      .exactOptional(),
    Danger: z
      .intersection(
        HexColorSchema,
        z.any().meta({ description: 'The color that applies to error messages.' }),
      )
      .exactOptional(),
    DangerForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the error color.',
          }),
      )
      .exactOptional(),
    Warning: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({ description: 'This color that applies to warning and informational messages.' }),
      )
      .exactOptional(),
    WarningForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the warning color.',
          }),
      )
      .exactOptional(),
    Success: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The color that applies to success messages, for example the check mark for a successful download.',
          }),
      )
      .exactOptional(),
    SuccessForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the success color.',
          }),
      )
      .exactOptional(),
    Dimension: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The color that applies to the names of fields that are identified as dimensions.',
          }),
      )
      .exactOptional(),
    DimensionForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the dimension color.',
          }),
      )
      .exactOptional(),
    Measure: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The color that applies to the names of fields that are identified as measures.',
          }),
      )
      .exactOptional(),
    MeasureForeground: z
      .intersection(
        HexColorSchema,
        z
          .any()
          .meta({
            description:
              'The foreground color that applies to any text or other elements that appear over the measure color.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The theme colors that apply to UI and to charts, excluding data colors. The colors description is a hexadecimal color code that consists of six alphanumerical characters, prefixed with <code>#</code>, for example #37BFF5. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/themes-in-quicksight.html">Using Themes in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide.</i> ',
  })

export type UIColorPaletteSchema = z.infer<typeof UIColorPaletteSchema>

export const BorderStyleSchema = z
  .object({
    Show: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'The option to enable display of borders for visuals.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for tile borders for visuals.' })

export type BorderStyleSchema = z.infer<typeof BorderStyleSchema>

export const TileStyleSchema = z
  .object({
    Border: z
      .intersection(BorderStyleSchema, z.any().meta({ description: 'The border around a tile.' }))
      .exactOptional(),
  })
  .meta({ description: 'Display options related to tiles on a sheet.' })

export type TileStyleSchema = z.infer<typeof TileStyleSchema>

export const GutterStyleSchema = z
  .object({
    Show: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'This Boolean value controls whether to display a gutter space between sheet tiles. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for gutter spacing between tiles on a sheet.' })

export type GutterStyleSchema = z.infer<typeof GutterStyleSchema>

export const MarginStyleSchema = z
  .object({
    Show: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'This Boolean value controls whether to display sheet margins.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for margins around the outside edge of sheets.' })

export type MarginStyleSchema = z.infer<typeof MarginStyleSchema>

export const TileLayoutStyleSchema = z
  .object({
    Gutter: z
      .intersection(
        GutterStyleSchema,
        z.any().meta({ description: 'The gutter settings that apply between tiles. ' }),
      )
      .exactOptional(),
    Margin: z
      .intersection(
        MarginStyleSchema,
        z
          .any()
          .meta({
            description: 'The margin settings that apply around the outside edge of sheets.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The display options for the layout of tiles on a sheet.' })

export type TileLayoutStyleSchema = z.infer<typeof TileLayoutStyleSchema>

export const SheetStyleSchema = z
  .object({
    Tile: z
      .intersection(
        TileStyleSchema,
        z.any().meta({ description: 'The display options for tiles.' }),
      )
      .exactOptional(),
    TileLayout: z
      .intersection(
        TileLayoutStyleSchema,
        z.any().meta({ description: 'The layout options for tiles.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The theme display options for sheets. ' })

export type SheetStyleSchema = z.infer<typeof SheetStyleSchema>

export const FontSchema = z
  .object({
    FontFamily: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Determines the font family settings.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the font settings.' })

export type FontSchema = z.infer<typeof FontSchema>

export const FontListSchema = z.array(FontSchema).max(5)

export type FontListSchema = z.infer<typeof FontListSchema>

export const TypographySchema = z
  .object({
    FontFamilies: z
      .intersection(
        FontListSchema,
        z.any().meta({ description: 'Determines the list of font families.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Determines the typography options.' })

export type TypographySchema = z.infer<typeof TypographySchema>

export const ThemeAliasSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the theme alias.' }),
      )
      .exactOptional(),
    AliasName: z
      .intersection(
        AliasNameSchema,
        z.any().meta({ description: 'The display name of the theme alias.' }),
      )
      .exactOptional(),
    ThemeVersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the theme alias.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An alias for a theme.' })

export type ThemeAliasSchema = z.infer<typeof ThemeAliasSchema>

export const CreateThemeAliasResponseSchema = z.object({
  ThemeAlias: z
    .intersection(
      ThemeAliasSchema,
      z.any().meta({ description: 'Information about the theme alias.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type CreateThemeAliasResponseSchema = z.infer<typeof CreateThemeAliasResponseSchema>

export const DeleteAccountCustomizationResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteAccountCustomizationResponseSchema = z.infer<
  typeof DeleteAccountCustomizationResponseSchema
>

export const DeleteAccountSubscriptionResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteAccountSubscriptionResponseSchema = z.infer<
  typeof DeleteAccountSubscriptionResponseSchema
>

export const DeleteAnalysisResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the deleted analysis.' }),
    )
    .exactOptional(),
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the deleted analysis.' }),
    )
    .exactOptional(),
  DeletionTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time that the analysis is scheduled to be deleted.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DeleteAnalysisResponseSchema = z.infer<typeof DeleteAnalysisResponseSchema>

export const DeleteDashboardResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Secure Socket Layer (SSL) properties that apply for the resource.',
        }),
    )
    .exactOptional(),
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the dashboard.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DeleteDashboardResponseSchema = z.infer<typeof DeleteDashboardResponseSchema>

export const DeleteDataSetResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteDataSetResponseSchema = z.infer<typeof DeleteDataSetResponseSchema>

export const DeleteDataSetRefreshPropertiesResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteDataSetRefreshPropertiesResponseSchema = z.infer<
  typeof DeleteDataSetRefreshPropertiesResponseSchema
>

export const DeleteDataSourceResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the data source that you deleted.',
        }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteDataSourceResponseSchema = z.infer<typeof DeleteDataSourceResponseSchema>

export const DeleteFolderResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name of the deleted folder.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DeleteFolderResponseSchema = z.infer<typeof DeleteFolderResponseSchema>

export const DeleteFolderMembershipResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DeleteFolderMembershipResponseSchema = z.infer<
  typeof DeleteFolderMembershipResponseSchema
>

export const DeleteGroupResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteGroupResponseSchema = z.infer<typeof DeleteGroupResponseSchema>

export const DeleteGroupMembershipResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteGroupMembershipResponseSchema = z.infer<
  typeof DeleteGroupMembershipResponseSchema
>

export const DeleteIAMPolicyAssignmentResponseSchema = z.object({
  AssignmentName: z
    .intersection(
      IAMPolicyAssignmentNameSchema,
      z.any().meta({ description: 'The name of the assignment. ' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteIAMPolicyAssignmentResponseSchema = z.infer<
  typeof DeleteIAMPolicyAssignmentResponseSchema
>

export const DeleteNamespaceResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteNamespaceResponseSchema = z.infer<typeof DeleteNamespaceResponseSchema>

export const DeleteRefreshScheduleResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  ScheduleId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the refresh schedule.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
    )
    .exactOptional(),
})

export type DeleteRefreshScheduleResponseSchema = z.infer<
  typeof DeleteRefreshScheduleResponseSchema
>

export const DeleteTemplateResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'An ID for the template.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteTemplateResponseSchema = z.infer<typeof DeleteTemplateResponseSchema>

export const DeleteTemplateAliasResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'An ID for the template associated with the deletion.' }),
    )
    .exactOptional(),
  AliasName: z
    .intersection(
      AliasNameSchema,
      z.any().meta({ description: 'The name for the template alias.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the template you want to delete.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DeleteTemplateAliasResponseSchema = z.infer<typeof DeleteTemplateAliasResponseSchema>

export const DeleteThemeResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'An ID for the theme.' }),
    )
    .exactOptional(),
})

export type DeleteThemeResponseSchema = z.infer<typeof DeleteThemeResponseSchema>

export const DeleteThemeAliasResponseSchema = z.object({
  AliasName: z
    .intersection(AliasNameSchema, z.any().meta({ description: 'The name for the theme alias.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the theme resource using the deleted alias.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'An ID for the theme associated with the deletion.' }),
    )
    .exactOptional(),
})

export type DeleteThemeAliasResponseSchema = z.infer<typeof DeleteThemeAliasResponseSchema>

export const DeleteUserResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteUserResponseSchema = z.infer<typeof DeleteUserResponseSchema>

export const DeleteUserByPrincipalIdResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DeleteUserByPrincipalIdResponseSchema = z.infer<
  typeof DeleteUserByPrincipalIdResponseSchema
>

export const DescribeAccountCustomizationResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the customization that's associated with this Amazon Web Services account.",
        }),
    )
    .exactOptional(),
  AwsAccountId: z
    .intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description: "The ID for the Amazon Web Services account that you're describing.",
        }),
    )
    .exactOptional(),
  Namespace: z
    .intersection(
      NamespaceSchema,
      z.any().meta({ description: "The Amazon QuickSight namespace that you're describing. " }),
    )
    .exactOptional(),
  AccountCustomization: z
    .intersection(
      AccountCustomizationSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight customizations that exist in the current Amazon Web Services Region. ',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeAccountCustomizationResponseSchema = z.infer<
  typeof DescribeAccountCustomizationResponseSchema
>

export const EditionSchema = z.enum(['STANDARD', 'ENTERPRISE', 'ENTERPRISE_AND_Q'])

export type EditionSchema = z.infer<typeof EditionSchema>

export const AccountSettingsSchema = z
  .object({
    AccountName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The "account name" you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It is unique in all of Amazon Web Services and it appears only when users sign in.',
          }),
      )
      .exactOptional(),
    Edition: z
      .intersection(
        EditionSchema,
        z
          .any()
          .meta({
            description:
              "The edition of Amazon QuickSight that you're currently subscribed to: Enterprise edition or Standard edition.",
          }),
      )
      .exactOptional(),
    DefaultNamespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The default Amazon QuickSight namespace for your Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    NotificationEmail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The main notification email for your Amazon QuickSight subscription.',
          }),
      )
      .exactOptional(),
    PublicSharingEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account. For more information about turning on public sharing, see <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdatePublicSharingSettings.html">UpdatePublicSharingSettings</a>.',
          }),
      )
      .exactOptional(),
    TerminationProtectionEnabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubsctiption</code> request. A <code>False</code> value will allow the ccount to be deleted. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The Amazon QuickSight settings associated with your Amazon Web Services account.',
  })

export type AccountSettingsSchema = z.infer<typeof AccountSettingsSchema>

export const DescribeAccountSettingsResponseSchema = z.object({
  AccountSettings: z
    .intersection(
      AccountSettingsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon QuickSight settings for this Amazon Web Services account. This information includes the edition of Amazon Amazon QuickSight that you subscribed to (Standard or Enterprise) and the notification email for the Amazon QuickSight subscription. </p> <p>In the QuickSight console, the Amazon QuickSight subscription is sometimes referred to as a QuickSight "account" even though it\'s technically not an account by itself. Instead, it\'s a subscription to the Amazon QuickSight service for your Amazon Web Services account. The edition that you subscribe to applies to Amazon QuickSight in every Amazon Web Services Region where you use it.</p>',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeAccountSettingsResponseSchema = z.infer<
  typeof DescribeAccountSettingsResponseSchema
>

export const AccountInfoSchema = z
  .object({
    AccountName: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The account name that you provided for the Amazon QuickSight subscription in your Amazon Web Services account. You create this name when you sign up for Amazon QuickSight. It's unique over all of Amazon Web Services, and it appears only when users sign in.",
          }),
      )
      .exactOptional(),
    Edition: z
      .intersection(
        EditionSchema,
        z.any().meta({ description: 'The edition of your Amazon QuickSight account.' }),
      )
      .exactOptional(),
    NotificationEmail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The email address that will be used for Amazon QuickSight to send notifications regarding your Amazon Web Services account or Amazon QuickSight subscription.',
          }),
      )
      .exactOptional(),
    AuthenticationType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The way that your Amazon QuickSight account is authenticated.' }),
      )
      .exactOptional(),
    AccountSubscriptionStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of your account subscription.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A structure that contains the following account information elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
  })

export type AccountInfoSchema = z.infer<typeof AccountInfoSchema>

export const DescribeAccountSubscriptionResponseSchema = z.object({
  AccountInfo: z
    .intersection(
      AccountInfoSchema,
      z
        .any()
        .meta({
          description:
            "<p>A structure that contains the following elements:</p> <ul> <li> <p>Your Amazon QuickSight account name.</p> </li> <li> <p>The edition of Amazon QuickSight that your account is using.</p> </li> <li> <p>The notification email address that is associated with the Amazon QuickSight account. </p> </li> <li> <p>The authentication type of the Amazon QuickSight account.</p> </li> <li> <p>The status of the Amazon QuickSight account's subscription.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeAccountSubscriptionResponseSchema = z.infer<
  typeof DescribeAccountSubscriptionResponseSchema
>

export const AnalysisNameSchema = z.string().min(1).max(2048)

export type AnalysisNameSchema = z.infer<typeof AnalysisNameSchema>

export const AnalysisErrorTypeSchema = z.enum([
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

export type AnalysisErrorTypeSchema = z.infer<typeof AnalysisErrorTypeSchema>

export const EntitySchema = z
  .object({
    Path: z
      .intersection(
        NonEmptyStringSchema,
        z
          .any()
          .meta({
            description:
              'The hierarchical path of the entity within the analysis, template, or dashboard definition tree.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object, structure, or sub-structure of an analysis, template, or dashboard.',
  })

export type EntitySchema = z.infer<typeof EntitySchema>

export const EntityListSchema = z.array(EntitySchema).max(200)

export type EntityListSchema = z.infer<typeof EntityListSchema>

export const AnalysisErrorSchema = z
  .object({
    Type: z
      .intersection(
        AnalysisErrorTypeSchema,
        z.any().meta({ description: 'The type of the analysis error.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'The message associated with the analysis error.' }),
      )
      .exactOptional(),
    ViolatedEntities: z
      .intersection(
        EntityListSchema,
        z.any().meta({ description: 'Lists the violated entities that caused the analysis error' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Analysis error.' })

export type AnalysisErrorSchema = z.infer<typeof AnalysisErrorSchema>

export const AnalysisErrorListSchema = z.array(AnalysisErrorSchema).min(1)

export type AnalysisErrorListSchema = z.infer<typeof AnalysisErrorListSchema>

export const DataSetArnsListSchema = z.array(ArnSchema).max(100)

export type DataSetArnsListSchema = z.infer<typeof DataSetArnsListSchema>

export const SheetSchema = z
  .object({
    SheetId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'The unique identifier associated with a sheet.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        SheetNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of a sheet. This name is displayed on the sheet's tab in the Amazon QuickSight console.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <i>sheet</i>, which is an object that contains a set of visuals that are viewed together on one page in Amazon QuickSight. Every analysis and dashboard contains at least one sheet. Each sheet contains at least one visualization widget, for example a chart, pivot table, or narrative insight. Sheets can be associated with other components, such as controls, filters, and so on.',
  })

export type SheetSchema = z.infer<typeof SheetSchema>

export const SheetListSchema = z.array(SheetSchema).max(20)

export type SheetListSchema = z.infer<typeof SheetListSchema>

export const AnalysisSchema = z
  .object({
    AnalysisId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of the analysis.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the analysis.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AnalysisNameSchema,
        z.any().meta({ description: 'The descriptive name of the analysis.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'Status associated with the analysis.' }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        AnalysisErrorListSchema,
        z.any().meta({ description: 'Errors associated with the analysis.' }),
      )
      .exactOptional(),
    DataSetArns: z
      .intersection(
        DataSetArnsListSchema,
        z.any().meta({ description: 'The ARNs of the datasets of the analysis.' }),
      )
      .exactOptional(),
    ThemeArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The ARN of the theme of the analysis.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the analysis was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the analysis was last updated.' }),
      )
      .exactOptional(),
    Sheets: z
      .intersection(
        SheetListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the associated sheets with the unique identifier and name of each sheet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata structure for an analysis in Amazon QuickSight' })

export type AnalysisSchema = z.infer<typeof AnalysisSchema>

export const DescribeAnalysisResponseSchema = z.object({
  Analysis: z
    .intersection(
      AnalysisSchema,
      z
        .any()
        .meta({
          description:
            "A metadata structure that contains summary information for the analysis that you're describing.",
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeAnalysisResponseSchema = z.infer<typeof DescribeAnalysisResponseSchema>

export const AnalysisDefinitionSchema = z
  .object({
    DataSetIdentifierDeclarations: z.intersection(
      DataSetIdentifierDeclarationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of dataset identifier declarations. This mapping allows the usage of dataset identifiers instead of dataset ARNs throughout analysis sub-structures.',
        }),
    ),
    Sheets: z
      .intersection(
        SheetDefinitionListSchema,
        z
          .any()
          .meta({
            description:
              'An array of sheet definitions for an analysis. Each <code>SheetDefinition</code> provides detailed information about a sheet within this analysis.',
          }),
      )
      .exactOptional(),
    CalculatedFields: z
      .intersection(
        CalculatedFieldsSchema,
        z.any().meta({ description: 'An array of calculated field definitions for the analysis.' }),
      )
      .exactOptional(),
    ParameterDeclarations: z
      .intersection(
        ParameterDeclarationListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of parameter declarations for an analysis.</p> <p>Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilterGroups: z
      .intersection(
        FilterGroupListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filter definitions for an analysis.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ColumnConfigurations: z
      .intersection(
        ColumnConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              ' An array of analysis-level column configurations. Column configurations can be used to set default formatting for a column to be used throughout an analysis. ',
          }),
      )
      .exactOptional(),
    AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
  })
  .meta({ description: 'The definition of an analysis.' })

export type AnalysisDefinitionSchema = z.infer<typeof AnalysisDefinitionSchema>

export const DescribeAnalysisDefinitionResponseSchema = z.object({
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the analysis described.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      AnalysisNameSchema,
      z.any().meta({ description: 'The descriptive name of the analysis.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      AnalysisErrorListSchema,
      z.any().meta({ description: 'Errors associated with the analysis.' }),
    )
    .exactOptional(),
  ResourceStatus: z
    .intersection(
      ResourceStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status associated with the analysis.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the theme of the analysis.' }))
    .exactOptional(),
  Definition: z
    .intersection(
      AnalysisDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeAnalysisDefinitionResponseSchema = z.infer<
  typeof DescribeAnalysisDefinitionResponseSchema
>

export const ResourcePermissionListSchema = z.array(ResourcePermissionSchema).min(1).max(64)

export type ResourcePermissionListSchema = z.infer<typeof ResourcePermissionListSchema>

export const DescribeAnalysisPermissionsResponseSchema = z.object({
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: "The ID of the analysis whose permissions you're describing." }),
    )
    .exactOptional(),
  AnalysisArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the analysis whose permissions you're describing.",
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that describes the principals and the resource-level permissions on an analysis.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeAnalysisPermissionsResponseSchema = z.infer<
  typeof DescribeAnalysisPermissionsResponseSchema
>

export const DashboardNameSchema = z.string().min(1).max(2048)

export type DashboardNameSchema = z.infer<typeof DashboardNameSchema>

export const DashboardErrorTypeSchema = z.enum([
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

export type DashboardErrorTypeSchema = z.infer<typeof DashboardErrorTypeSchema>

export const DashboardErrorSchema = z
  .object({
    Type: z
      .intersection(DashboardErrorTypeSchema, z.any().meta({ description: 'Type.' }))
      .exactOptional(),
    Message: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'Message.' }))
      .exactOptional(),
    ViolatedEntities: z
      .intersection(
        EntityListSchema,
        z
          .any()
          .meta({ description: 'Lists the violated entities that caused the dashboard error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard error.' })

export type DashboardErrorSchema = z.infer<typeof DashboardErrorSchema>

export const DashboardErrorListSchema = z.array(DashboardErrorSchema).min(1)

export type DashboardErrorListSchema = z.infer<typeof DashboardErrorListSchema>

export const VersionDescriptionSchema = z.string().min(1).max(512)

export type VersionDescriptionSchema = z.infer<typeof VersionDescriptionSchema>

export const DashboardVersionSchema = z
  .object({
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dashboard version was created.' }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        DashboardErrorListSchema,
        z.any().meta({ description: 'Errors associated with this dashboard version.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'Version number for this version of the dashboard.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The HTTP status of the request.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    SourceEntityArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Source entity ARN.' }))
      .exactOptional(),
    DataSetArns: z
      .intersection(
        DataSetArnsListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Numbers (ARNs) for the datasets that are associated with this version of the dashboard.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(VersionDescriptionSchema, z.any().meta({ description: 'Description.' }))
      .exactOptional(),
    ThemeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the theme associated with a version of the dashboard.',
          }),
      )
      .exactOptional(),
    Sheets: z
      .intersection(
        SheetListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the associated sheets with the unique identifier and name of each sheet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard version.' })

export type DashboardVersionSchema = z.infer<typeof DashboardVersionSchema>

export const DashboardSchema = z
  .object({
    DashboardId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'Dashboard ID.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DashboardNameSchema,
        z.any().meta({ description: 'A display name for the dashboard.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(DashboardVersionSchema, z.any().meta({ description: 'Version.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dashboard was created.' }),
      )
      .exactOptional(),
    LastPublishedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dashboard was published.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dashboard was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard.' })

export type DashboardSchema = z.infer<typeof DashboardSchema>

export const DescribeDashboardResponseSchema = z.object({
  Dashboard: z
    .intersection(
      DashboardSchema,
      z.any().meta({ description: 'Information about the dashboard.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of this request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeDashboardResponseSchema = z.infer<typeof DescribeDashboardResponseSchema>

export const DashboardVersionDefinitionSchema = z
  .object({
    DataSetIdentifierDeclarations: z.intersection(
      DataSetIdentifierDeclarationListSchema,
      z
        .any()
        .meta({
          description:
            "An array of dataset identifier declarations. With this mapping,you can use dataset identifiers instead of dataset Amazon Resource Names (ARNs) throughout the dashboard's sub-structures.",
        }),
    ),
    Sheets: z
      .intersection(
        SheetDefinitionListSchema,
        z.any().meta({ description: 'An array of sheet definitions for a dashboard.' }),
      )
      .exactOptional(),
    CalculatedFields: z
      .intersection(
        CalculatedFieldsSchema,
        z
          .any()
          .meta({ description: 'An array of calculated field definitions for the dashboard.' }),
      )
      .exactOptional(),
    ParameterDeclarations: z
      .intersection(
        ParameterDeclarationListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The parameter declarations for a dashboard. Parameters are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FilterGroups: z
      .intersection(
        FilterGroupListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The filter definitions for a dashboard.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/adding-a-filter.html">Filtering Data in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ColumnConfigurations: z
      .intersection(
        ColumnConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'An array of dashboard-level column configurations. Column configurations are used to set the default formatting for a column that is used throughout a dashboard. ',
          }),
      )
      .exactOptional(),
    AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
  })
  .meta({ description: 'The contents of a dashboard.' })

export type DashboardVersionDefinitionSchema = z.infer<typeof DashboardVersionDefinitionSchema>

export const DashboardPublishOptionsSchema = z
  .object({
    AdHocFilteringOption: z
      .intersection(
        AdHocFilteringOptionSchema,
        z.any().meta({ description: 'Ad hoc (one-time) filtering option.' }),
      )
      .exactOptional(),
    ExportToCSVOption: z
      .intersection(
        ExportToCSVOptionSchema,
        z.any().meta({ description: 'Export to .csv option.' }),
      )
      .exactOptional(),
    SheetControlsOption: z
      .intersection(
        SheetControlsOptionSchema,
        z.any().meta({ description: 'Sheet controls option.' }),
      )
      .exactOptional(),
    VisualPublishOptions: z
      .intersection(
        DashboardVisualPublishOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The visual publish options of a visual in a dashboard.VisualPublishOptions property will reach its end of standard support in a future release. To perform this action, use ExportWithHiddenFields.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    SheetLayoutElementMaximizationOption: z
      .intersection(
        SheetLayoutElementMaximizationOptionSchema,
        z.any().meta({ description: 'The sheet layout maximization options of a dashbaord.' }),
      )
      .exactOptional(),
    VisualMenuOption: z
      .intersection(
        VisualMenuOptionSchema,
        z.any().meta({ description: 'The menu options of a visual in a dashboard.' }),
      )
      .exactOptional(),
    VisualAxisSortOption: z
      .intersection(
        VisualAxisSortOptionSchema,
        z.any().meta({ description: 'The axis sort options of a dashboard.' }),
      )
      .exactOptional(),
    ExportWithHiddenFieldsOption: z
      .intersection(
        ExportWithHiddenFieldsOptionSchema,
        z.any().meta({ description: 'Determines if hidden fields are exported with a dashboard.' }),
      )
      .exactOptional(),
    DataPointDrillUpDownOption: z
      .intersection(
        DataPointDrillUpDownOptionSchema,
        z.any().meta({ description: 'The drill-down options of data points in a dashboard.' }),
      )
      .exactOptional(),
    DataPointMenuLabelOption: z
      .intersection(
        DataPointMenuLabelOptionSchema,
        z.any().meta({ description: 'The data point menu label options of a dashboard.' }),
      )
      .exactOptional(),
    DataPointTooltipOption: z
      .intersection(
        DataPointTooltipOptionSchema,
        z.any().meta({ description: 'The data point tool tip options of a dashboard.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard publish options.' })

export type DashboardPublishOptionsSchema = z.infer<typeof DashboardPublishOptionsSchema>

export const DescribeDashboardDefinitionResponseSchema = z.object({
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the dashboard described.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      DashboardErrorListSchema,
      z.any().meta({ description: 'Errors associated with this dashboard version.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      DashboardNameSchema,
      z.any().meta({ description: 'The display name of the dashboard.' }),
    )
    .exactOptional(),
  ResourceStatus: z
    .intersection(
      ResourceStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status associated with the dashboard version.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the theme of the dashboard.' }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      DashboardVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  DashboardPublishOptions: z
    .intersection(
      DashboardPublishOptionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Options for publishing the dashboard:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
})

export type DescribeDashboardDefinitionResponseSchema = z.infer<
  typeof DescribeDashboardDefinitionResponseSchema
>

export const LinkSharingConfigurationSchema = z
  .object({
    Permissions: z
      .intersection(
        ResourcePermissionListSchema,
        z
          .any()
          .meta({ description: 'A structure that contains the permissions of a shareable link.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains the configuration of a shareable link to the dashboard.',
  })

export type LinkSharingConfigurationSchema = z.infer<typeof LinkSharingConfigurationSchema>

export const DescribeDashboardPermissionsResponseSchema = z.object({
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the dashboard.' }),
    )
    .exactOptional(),
  DashboardArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A structure that contains the permissions for the dashboard.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  LinkSharingConfiguration: z
    .intersection(
      LinkSharingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains the configuration of a shareable link that grants access to the dashboard. Your users can use the link to view and interact with the dashboard, if the dashboard has been shared with them. For more information about sharing dashboards, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/sharing-a-dashboard.html">Sharing Dashboards</a>.',
        }),
    )
    .exactOptional(),
})

export type DescribeDashboardPermissionsResponseSchema = z.infer<
  typeof DescribeDashboardPermissionsResponseSchema
>

export const ResourceNameSchema = z.string().min(1).max(128)

export type ResourceNameSchema = z.infer<typeof ResourceNameSchema>

export const PhysicalTableMapSchema = z.record(z.string(), PhysicalTableSchema)

export type PhysicalTableMapSchema = z.infer<typeof PhysicalTableMapSchema>

export const LogicalTableMapSchema = z.record(z.string(), LogicalTableSchema)

export type LogicalTableMapSchema = z.infer<typeof LogicalTableMapSchema>

export const OutputColumnSchema = z
  .object({
    Name: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'A display name for the dataset.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ColumnDescriptiveTextSchema,
        z.any().meta({ description: 'A description for a column.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(ColumnDataTypeSchema, z.any().meta({ description: 'Type.' }))
      .exactOptional(),
  })
  .meta({ description: 'Output column.' })

export type OutputColumnSchema = z.infer<typeof OutputColumnSchema>

export const OutputColumnListSchema = z.array(OutputColumnSchema)

export type OutputColumnListSchema = z.infer<typeof OutputColumnListSchema>

export const DataSetImportModeSchema = z.enum(['SPICE', 'DIRECT_QUERY'])

export type DataSetImportModeSchema = z.infer<typeof DataSetImportModeSchema>

export const ColumnGroupListSchema = z.array(ColumnGroupSchema).min(1).max(8)

export type ColumnGroupListSchema = z.infer<typeof ColumnGroupListSchema>

export const FieldFolderMapSchema = z.record(z.string(), FieldFolderSchema)

export type FieldFolderMapSchema = z.infer<typeof FieldFolderMapSchema>

export const RowLevelPermissionDataSetSchema = z
  .object({
    Namespace: z
      .intersection(
        NamespaceSchema,
        z
          .any()
          .meta({
            description:
              'The namespace associated with the dataset that contains permissions for RLS.',
          }),
      )
      .exactOptional(),
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the dataset that contains permissions for RLS.',
        }),
    ),
    PermissionPolicy: z.intersection(
      RowLevelPermissionPolicySchema,
      z
        .any()
        .meta({
          description:
            'The type of permissions to use when interpreting the permissions for RLS. <code>DENY_ACCESS</code> is included for backward compatibility only.',
        }),
    ),
    FormatVersion: z
      .intersection(
        RowLevelPermissionFormatVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The user or group rules associated with the dataset that contains permissions for RLS.</p> <p>By default, <code>FormatVersion</code> is <code>VERSION_1</code>. When <code>FormatVersion</code> is <code>VERSION_1</code>, <code>UserName</code> and <code>GroupName</code> are required. When <code>FormatVersion</code> is <code>VERSION_2</code>, <code>UserARN</code> and <code>GroupARN</code> are required, and <code>Namespace</code> must not exist.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of the row-level security permission dataset. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about a dataset that contains permissions for row-level security (RLS). The permissions dataset maps fields to users or groups. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/restrict-access-to-a-data-set-using-row-level-security.html">Using Row-Level Security (RLS) to Restrict Access to a Dataset</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>The option to deny permissions by setting <code>PermissionPolicy</code> to <code>DENY_ACCESS</code> is not supported for new RLS datasets.</p>',
  })

export type RowLevelPermissionDataSetSchema = z.infer<typeof RowLevelPermissionDataSetSchema>

export const RowLevelPermissionTagConfigurationSchema = z
  .object({
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of row-level security tags. If enabled, the status is <code>ENABLED</code>. If disabled, the status is <code>DISABLED</code>.',
          }),
      )
      .exactOptional(),
    TagRules: z.intersection(
      RowLevelPermissionTagRuleListSchema,
      z
        .any()
        .meta({
          description:
            'A set of rules associated with row-level security, such as the tag names and columns that they are assigned to.',
        }),
    ),
    TagRuleConfigurations: z
      .intersection(
        RowLevelPermissionTagRuleConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'A list of tag configuration rules to apply to a dataset. All tag configurations have the OR condition. Tags within each tile will be joined (AND). At least one rule in this structure must have all tag values assigned to it to apply Row-level security (RLS) to the dataset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of tags on a dataset to set row-level security. ' })

export type RowLevelPermissionTagConfigurationSchema = z.infer<
  typeof RowLevelPermissionTagConfigurationSchema
>

export const ColumnLevelPermissionRuleListSchema = z.array(ColumnLevelPermissionRuleSchema).min(1)

export type ColumnLevelPermissionRuleListSchema = z.infer<
  typeof ColumnLevelPermissionRuleListSchema
>

export const DataSetUsageConfigurationSchema = z
  .object({
    DisableUseAsDirectQuerySource: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'An option that controls whether a child dataset of a direct query can use this dataset as a source.',
          }),
      )
      .exactOptional(),
    DisableUseAsImportedSource: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "An option that controls whether a child dataset that's stored in QuickSight can use this dataset as a source.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The usage configuration to apply to child datasets that reference this dataset as a source.',
  })

export type DataSetUsageConfigurationSchema = z.infer<typeof DataSetUsageConfigurationSchema>

export const DataSetSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    DataSetId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the dataset.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'A display name for the dataset.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dataset was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dataset was updated.' }),
      )
      .exactOptional(),
    PhysicalTableMap: z
      .intersection(
        PhysicalTableMapSchema,
        z
          .any()
          .meta({
            description:
              'Declares the physical tables that are available in the underlying data sources.',
          }),
      )
      .exactOptional(),
    LogicalTableMap: z
      .intersection(
        LogicalTableMapSchema,
        z
          .any()
          .meta({
            description:
              'Configures the combination and transformation of the data from the physical tables.',
          }),
      )
      .exactOptional(),
    OutputColumns: z
      .intersection(
        OutputColumnListSchema,
        z
          .any()
          .meta({
            description:
              'The list of columns after all transforms. These columns are available in templates, analyses, and dashboards.',
          }),
      )
      .exactOptional(),
    ImportMode: z
      .intersection(
        DataSetImportModeSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether you want to import the data into SPICE.',
          }),
      )
      .exactOptional(),
    ConsumedSpiceCapacityInBytes: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The amount of SPICE capacity used by this dataset. This is 0 if the dataset isn't imported into SPICE.",
          }),
      )
      .exactOptional(),
    ColumnGroups: z
      .intersection(
        ColumnGroupListSchema,
        z
          .any()
          .meta({
            description:
              'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
          }),
      )
      .exactOptional(),
    FieldFolders: z
      .intersection(
        FieldFolderMapSchema,
        z
          .any()
          .meta({
            description: 'The folder that contains fields and nested subfolders for your dataset.',
          }),
      )
      .exactOptional(),
    RowLevelPermissionDataSet: z
      .intersection(
        RowLevelPermissionDataSetSchema,
        z.any().meta({ description: 'The row-level security configuration for the dataset.' }),
      )
      .exactOptional(),
    RowLevelPermissionTagConfiguration: z
      .intersection(
        RowLevelPermissionTagConfigurationSchema,
        z
          .any()
          .meta({ description: 'The element you can use to define tags for row-level security.' }),
      )
      .exactOptional(),
    ColumnLevelPermissionRules: z
      .intersection(
        ColumnLevelPermissionRuleListSchema,
        z
          .any()
          .meta({
            description:
              'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
          }),
      )
      .exactOptional(),
    DataSetUsageConfiguration: z
      .intersection(
        DataSetUsageConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The usage configuration to apply to child datasets that reference this dataset as a source.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dataset.' })

export type DataSetSchema = z.infer<typeof DataSetSchema>

export const DescribeDataSetResponseSchema = z.object({
  DataSet: z
    .intersection(DataSetSchema, z.any().meta({ description: 'Information on the dataset.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeDataSetResponseSchema = z.infer<typeof DescribeDataSetResponseSchema>

export const DescribeDataSetPermissionsResponseSchema = z.object({
  DataSetArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions on the dataset.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeDataSetPermissionsResponseSchema = z.infer<
  typeof DescribeDataSetPermissionsResponseSchema
>

export const PositiveLongSchema = z.int().min(1)

export type PositiveLongSchema = z.infer<typeof PositiveLongSchema>

export const LookbackWindowSizeUnitSchema = z.enum(['HOUR', 'DAY', 'WEEK'])

export type LookbackWindowSizeUnitSchema = z.infer<typeof LookbackWindowSizeUnitSchema>

export const LookbackWindowSchema = z
  .object({
    ColumnName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the lookback window column.' }),
    ),
    Size: z.intersection(
      PositiveLongSchema,
      z.any().meta({ description: 'The lookback window column size.' }),
    ),
    SizeUnit: z.intersection(
      LookbackWindowSizeUnitSchema,
      z
        .any()
        .meta({
          description:
            'The size unit that is used for the lookback window column. Valid values for this structure are <code>HOUR</code>, <code>DAY</code>, and <code>WEEK</code>.',
        }),
    ),
  })
  .meta({ description: 'The lookback window setup of an incremental refresh configuration.' })

export type LookbackWindowSchema = z.infer<typeof LookbackWindowSchema>

export const IncrementalRefreshSchema = z
  .object({
    LookbackWindow: z.intersection(
      LookbackWindowSchema,
      z
        .any()
        .meta({
          description: 'The lookback window setup for an incremental refresh configuration.',
        }),
    ),
  })
  .meta({ description: 'The incremental refresh configuration for a dataset.' })

export type IncrementalRefreshSchema = z.infer<typeof IncrementalRefreshSchema>

export const RefreshConfigurationSchema = z
  .object({
    IncrementalRefresh: z.intersection(
      IncrementalRefreshSchema,
      z.any().meta({ description: 'The incremental refresh for the dataset.' }),
    ),
  })
  .meta({ description: 'The refresh configuration of a dataset.' })

export type RefreshConfigurationSchema = z.infer<typeof RefreshConfigurationSchema>

export const DataSetRefreshPropertiesSchema = z
  .object({
    RefreshConfiguration: z.intersection(
      RefreshConfigurationSchema,
      z.any().meta({ description: 'The refresh configuration for a dataset.' }),
    ),
  })
  .meta({ description: 'The refresh properties of a dataset.' })

export type DataSetRefreshPropertiesSchema = z.infer<typeof DataSetRefreshPropertiesSchema>

export const DescribeDataSetRefreshPropertiesResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  DataSetRefreshProperties: z
    .intersection(
      DataSetRefreshPropertiesSchema,
      z.any().meta({ description: 'The dataset refresh properties.' }),
    )
    .exactOptional(),
})

export type DescribeDataSetRefreshPropertiesResponseSchema = z.infer<
  typeof DescribeDataSetRefreshPropertiesResponseSchema
>

export const DataSourceTypeSchema = z.enum([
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

export type DataSourceTypeSchema = z.infer<typeof DataSourceTypeSchema>

export const VpcConnectionPropertiesSchema = z
  .object({
    VpcConnectionArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the VPC connection.' }),
    ),
  })
  .meta({ description: 'VPC connection properties.' })

export type VpcConnectionPropertiesSchema = z.infer<typeof VpcConnectionPropertiesSchema>

export const SslPropertiesSchema = z
  .object({
    DisableSsl: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({ description: 'A Boolean option to control whether SSL should be disabled.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying data source.',
  })

export type SslPropertiesSchema = z.infer<typeof SslPropertiesSchema>

export const DataSourceErrorInfoTypeSchema = z.enum([
  'ACCESS_DENIED',
  'COPY_SOURCE_NOT_FOUND',
  'TIMEOUT',
  'ENGINE_VERSION_NOT_SUPPORTED',
  'UNKNOWN_HOST',
  'GENERIC_SQL_FAILURE',
  'CONFLICT',
  'UNKNOWN',
])

export type DataSourceErrorInfoTypeSchema = z.infer<typeof DataSourceErrorInfoTypeSchema>

export const DataSourceErrorInfoSchema = z
  .object({
    Type: z
      .intersection(DataSourceErrorInfoTypeSchema, z.any().meta({ description: 'Error type.' }))
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Error information for the data source creation or update.' })

export type DataSourceErrorInfoSchema = z.infer<typeof DataSourceErrorInfoSchema>

export const DataSourceSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
      )
      .exactOptional(),
    DataSourceId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'A display name for the data source.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DataSourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the data source. This type indicates which database engine the data source connects to.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The HTTP status of the request.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this data source was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this data source was updated.' }),
      )
      .exactOptional(),
    DataSourceParameters: z
      .intersection(
        DataSourceParametersSchema,
        z
          .any()
          .meta({
            description:
              'The parameters that Amazon QuickSight uses to connect to your underlying source. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
          }),
      )
      .exactOptional(),
    AlternateDataSourceParameters: z
      .intersection(
        DataSourceParametersListSchema,
        z
          .any()
          .meta({
            description:
              "A set of alternate data source parameters that you want to share for the credentials stored with this data source. The credentials are applied in tandem with the data source parameters when you copy a data source by using a create or update request. The API operation compares the <code>DataSourceParameters</code> structure that's in the request with the structures in the <code>AlternateDataSourceParameters</code> allow list. If the structures are an exact match, the request is allowed to use the credentials from this existing data source. If the <code>AlternateDataSourceParameters</code> list is null, the <code>Credentials</code> originally used with this <code>DataSourceParameters</code> are automatically allowed.",
          }),
      )
      .exactOptional(),
    VpcConnectionProperties: z
      .intersection(
        VpcConnectionPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The VPC connection information. You need to use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
          }),
      )
      .exactOptional(),
    SslProperties: z
      .intersection(
        SslPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
          }),
      )
      .exactOptional(),
    ErrorInfo: z
      .intersection(
        DataSourceErrorInfoSchema,
        z
          .any()
          .meta({
            description:
              'Error information from the last update or the creation of the data source.',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        SecretArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The structure of a data source.' })

export type DataSourceSchema = z.infer<typeof DataSourceSchema>

export const DescribeDataSourceResponseSchema = z.object({
  DataSource: z
    .intersection(
      DataSourceSchema,
      z.any().meta({ description: 'The information on the data source.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeDataSourceResponseSchema = z.infer<typeof DescribeDataSourceResponseSchema>

export const DescribeDataSourcePermissionsResponseSchema = z.object({
  DataSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions on the data source.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeDataSourcePermissionsResponseSchema = z.infer<
  typeof DescribeDataSourcePermissionsResponseSchema
>

export const FolderNameSchema = z.string().min(1).max(200)

export type FolderNameSchema = z.infer<typeof FolderNameSchema>

export const FolderTypeSchema = z.literal('SHARED')

export type FolderTypeSchema = z.infer<typeof FolderTypeSchema>

export const PathSchema = z.array(ArnSchema).min(1).max(10)

export type PathSchema = z.infer<typeof PathSchema>

export const FolderSchema = z
  .object({
    FolderId: z
      .intersection(
        RestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of the folder.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the folder.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        FolderNameSchema,
        z.any().meta({ description: 'A display name for the folder.' }),
      )
      .exactOptional(),
    FolderType: z
      .intersection(FolderTypeSchema, z.any().meta({ description: 'The type of folder it is.' }))
      .exactOptional(),
    FolderPath: z
      .intersection(
        PathSchema,
        z.any().meta({ description: 'An array of ancestor ARN strings for the folder.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the folder was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the folder was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A folder in Amazon QuickSight.' })

export type FolderSchema = z.infer<typeof FolderSchema>

export const DescribeFolderResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Folder: z
    .intersection(FolderSchema, z.any().meta({ description: 'Information about the folder.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeFolderResponseSchema = z.infer<typeof DescribeFolderResponseSchema>

export const DescribeFolderPermissionsResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the folder.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the folder.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'Information about the permissions on the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeFolderPermissionsResponseSchema = z.infer<
  typeof DescribeFolderPermissionsResponseSchema
>

export const DescribeFolderResolvedPermissionsResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the folder.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'Information about the permissions for the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeFolderResolvedPermissionsResponseSchema = z.infer<
  typeof DescribeFolderResolvedPermissionsResponseSchema
>

export const DescribeGroupResponseSchema = z.object({
  Group: z
    .intersection(GroupSchema, z.any().meta({ description: 'The name of the group.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeGroupResponseSchema = z.infer<typeof DescribeGroupResponseSchema>

export const DescribeGroupMembershipResponseSchema = z.object({
  GroupMember: GroupMemberSchema.exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeGroupMembershipResponseSchema = z.infer<
  typeof DescribeGroupMembershipResponseSchema
>

export const IAMPolicyAssignmentSchema = z
  .object({
    AwsAccountId: z
      .intersection(
        AwsAccountIdSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID.' }),
      )
      .exactOptional(),
    AssignmentId: z
      .intersection(StringSchema, z.any().meta({ description: 'Assignment ID.' }))
      .exactOptional(),
    AssignmentName: z
      .intersection(
        IAMPolicyAssignmentNameSchema,
        z.any().meta({ description: 'Assignment name.' }),
      )
      .exactOptional(),
    PolicyArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the IAM policy.' }),
      )
      .exactOptional(),
    Identities: z
      .intersection(IdentityMapSchema, z.any().meta({ description: 'Identities.' }))
      .exactOptional(),
    AssignmentStatus: z
      .intersection(AssignmentStatusSchema, z.any().meta({ description: 'Assignment status.' }))
      .exactOptional(),
  })
  .meta({ description: 'An Identity and Access Management (IAM) policy assignment.' })

export type IAMPolicyAssignmentSchema = z.infer<typeof IAMPolicyAssignmentSchema>

export const DescribeIAMPolicyAssignmentResponseSchema = z.object({
  IAMPolicyAssignment: z
    .intersection(
      IAMPolicyAssignmentSchema,
      z.any().meta({ description: 'Information describing the IAM policy assignment.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeIAMPolicyAssignmentResponseSchema = z.infer<
  typeof DescribeIAMPolicyAssignmentResponseSchema
>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenExceptionSchema = z.infer<typeof InvalidNextTokenExceptionSchema>

export const IngestionErrorTypeSchema = z.enum([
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

export type IngestionErrorTypeSchema = z.infer<typeof IngestionErrorTypeSchema>

export const ErrorInfoSchema = z
  .object({
    Type: z
      .intersection(IngestionErrorTypeSchema, z.any().meta({ description: 'Error type.' }))
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Error information for the SPICE ingestion of a dataset.' })

export type ErrorInfoSchema = z.infer<typeof ErrorInfoSchema>

export const RowInfoSchema = z
  .object({
    RowsIngested: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows that were ingested.' }),
      )
      .exactOptional(),
    RowsDropped: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The number of rows that were not ingested.' }),
      )
      .exactOptional(),
    TotalRowsInDataset: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of rows in the dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about rows for a data set SPICE ingestion.' })

export type RowInfoSchema = z.infer<typeof RowInfoSchema>

export const QueueInfoSchema = z
  .object({
    WaitingOnIngestion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID of the queued ingestion.' }),
    ),
    QueuedIngestion: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the ongoing ingestion. The queued ingestion is waiting for the ongoing ingestion to complete.',
        }),
    ),
  })
  .meta({ description: 'Information about a queued dataset SPICE ingestion.' })

export type QueueInfoSchema = z.infer<typeof QueueInfoSchema>

export const IngestionRequestSourceSchema = z.enum(['MANUAL', 'SCHEDULED'])

export type IngestionRequestSourceSchema = z.infer<typeof IngestionRequestSourceSchema>

export const IngestionRequestTypeSchema = z
  .enum(['INITIAL_INGESTION', 'EDIT', 'INCREMENTAL_REFRESH', 'FULL_REFRESH'])
  .meta({
    description:
      'This defines the type of ingestion request. This is returned as part of create ingestion response.',
  })

export type IngestionRequestTypeSchema = z.infer<typeof IngestionRequestTypeSchema>

export const IngestionSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    IngestionId: z
      .intersection(IngestionIdSchema, z.any().meta({ description: 'Ingestion ID.' }))
      .exactOptional(),
    IngestionStatus: z.intersection(
      IngestionStatusSchema,
      z.any().meta({ description: 'Ingestion status.' }),
    ),
    ErrorInfo: z
      .intersection(
        ErrorInfoSchema,
        z.any().meta({ description: 'Error information for this ingestion.' }),
      )
      .exactOptional(),
    RowInfo: RowInfoSchema.exactOptional(),
    QueueInfo: QueueInfoSchema.exactOptional(),
    CreatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that this ingestion started.' }),
    ),
    IngestionTimeInSeconds: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The time that this ingestion took, measured in seconds.' }),
      )
      .exactOptional(),
    IngestionSizeInBytes: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The size of the data ingested, in bytes.' }),
      )
      .exactOptional(),
    RequestSource: z
      .intersection(
        IngestionRequestSourceSchema,
        z.any().meta({ description: 'Event source for this ingestion.' }),
      )
      .exactOptional(),
    RequestType: z
      .intersection(
        IngestionRequestTypeSchema,
        z.any().meta({ description: 'Type of this ingestion.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the SPICE ingestion for a dataset.' })

export type IngestionSchema = z.infer<typeof IngestionSchema>

export const DescribeIngestionResponseSchema = z.object({
  Ingestion: z
    .intersection(
      IngestionSchema,
      z.any().meta({ description: 'Information about the ingestion.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeIngestionResponseSchema = z.infer<typeof DescribeIngestionResponseSchema>

export const IpRestrictionRuleDescriptionSchema = z.string().min(0).max(150)

export type IpRestrictionRuleDescriptionSchema = z.infer<typeof IpRestrictionRuleDescriptionSchema>

export const IpRestrictionRuleMapSchema = z.record(z.string(), IpRestrictionRuleDescriptionSchema)

export type IpRestrictionRuleMapSchema = z.infer<typeof IpRestrictionRuleMapSchema>

export const NullableBooleanSchema = z.boolean()

export type NullableBooleanSchema = z.infer<typeof NullableBooleanSchema>

export const DescribeIpRestrictionResponseSchema = z.object({
  AwsAccountId: z
    .intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the Amazon Web Services account that contains the IP rules.',
        }),
    )
    .exactOptional(),
  IpRestrictionRuleMap: z
    .intersection(
      IpRestrictionRuleMapSchema,
      z
        .any()
        .meta({
          description: 'A map that describes the IP rules with CIDR range and description.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: 'A value that specifies whether IP rules are turned on.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request. ' }),
    )
    .exactOptional(),
})

export type DescribeIpRestrictionResponseSchema = z.infer<
  typeof DescribeIpRestrictionResponseSchema
>

export const NamespaceErrorTypeSchema = z.enum(['PERMISSION_DENIED', 'INTERNAL_SERVICE_ERROR'])

export type NamespaceErrorTypeSchema = z.infer<typeof NamespaceErrorTypeSchema>

export const NamespaceErrorSchema = z
  .object({
    Type: z
      .intersection(NamespaceErrorTypeSchema, z.any().meta({ description: 'The error type.' }))
      .exactOptional(),
    Message: z
      .intersection(StringSchema, z.any().meta({ description: 'The message for the error.' }))
      .exactOptional(),
  })
  .meta({ description: 'Errors that occur during namespace creation.' })

export type NamespaceErrorSchema = z.infer<typeof NamespaceErrorSchema>

export const NamespaceInfoV2Schema = z
  .object({
    Name: z
      .intersection(NamespaceSchema, z.any().meta({ description: 'The name of the error.' }))
      .exactOptional(),
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The namespace ARN.' }))
      .exactOptional(),
    CapacityRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The namespace Amazon Web Services Region.' }),
      )
      .exactOptional(),
    CreationStatus: z
      .intersection(
        NamespaceStatusSchema,
        z
          .any()
          .meta({
            description: 'The creation status of a namespace that is not yet completely created.',
          }),
      )
      .exactOptional(),
    IdentityStore: z
      .intersection(
        IdentityStoreSchema,
        z.any().meta({ description: 'The identity store used for the namespace.' }),
      )
      .exactOptional(),
    NamespaceError: z
      .intersection(
        NamespaceErrorSchema,
        z.any().meta({ description: 'An error that occurred when the namespace was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The error type.' })

export type NamespaceInfoV2Schema = z.infer<typeof NamespaceInfoV2Schema>

export const DescribeNamespaceResponseSchema = z.object({
  Namespace: z
    .intersection(
      NamespaceInfoV2Schema,
      z
        .any()
        .meta({
          description:
            "The information about the namespace that you're describing. The response includes the namespace ARN, name, Amazon Web Services Region, creation status, and identity store. <code>DescribeNamespace</code> also works for namespaces that are in the process of being created. For incomplete namespaces, this API operation lists the namespace error types and messages associated with the creation process.",
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeNamespaceResponseSchema = z.infer<typeof DescribeNamespaceResponseSchema>

export const RefreshScheduleSchema = z
  .object({
    ScheduleId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'An identifier for the refresh schedule.' }),
    ),
    ScheduleFrequency: z.intersection(
      RefreshFrequencySchema,
      z.any().meta({ description: 'The frequency for the refresh schedule.' }),
    ),
    StartAfterDateTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Time after which the refresh schedule can be started, expressed in <code>YYYY-MM-DDTHH:MM:SS</code> format.',
          }),
      )
      .exactOptional(),
    RefreshType: z.intersection(
      IngestionTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of refresh that a datset undergoes. Valid values are as follows:</p> <ul> <li> <p> <code>FULL_REFRESH</code>: A complete refresh of a dataset.</p> </li> <li> <p> <code>INCREMENTAL_REFRESH</code>: A partial refresh of some rows of a dataset, based on the time window specified.</p> </li> </ul> <p>For more information on full and incremental refreshes, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/refreshing-imported-data.html">Refreshing SPICE data</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
    ),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The refresh schedule of a dataset.' })

export type RefreshScheduleSchema = z.infer<typeof RefreshScheduleSchema>

export const DescribeRefreshScheduleResponseSchema = z.object({
  RefreshSchedule: z
    .intersection(RefreshScheduleSchema, z.any().meta({ description: 'The refresh schedule.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
    )
    .exactOptional(),
})

export type DescribeRefreshScheduleResponseSchema = z.infer<
  typeof DescribeRefreshScheduleResponseSchema
>

export const TemplateNameSchema = z.string().min(1).max(2048)

export type TemplateNameSchema = z.infer<typeof TemplateNameSchema>

export const TemplateErrorTypeSchema = z.enum([
  'SOURCE_NOT_FOUND',
  'DATA_SET_NOT_FOUND',
  'INTERNAL_FAILURE',
  'ACCESS_DENIED',
])

export type TemplateErrorTypeSchema = z.infer<typeof TemplateErrorTypeSchema>

export const TemplateErrorSchema = z
  .object({
    Type: z
      .intersection(TemplateErrorTypeSchema, z.any().meta({ description: 'Type of error.' }))
      .exactOptional(),
    Message: z
      .intersection(
        NonEmptyStringSchema,
        z.any().meta({ description: 'Description of the error type.' }),
      )
      .exactOptional(),
    ViolatedEntities: z
      .intersection(
        EntityListSchema,
        z
          .any()
          .meta({
            description: 'An error path that shows which entities caused the template error.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of errors that occurred when the template version creation failed.' })

export type TemplateErrorSchema = z.infer<typeof TemplateErrorSchema>

export const TemplateErrorListSchema = z.array(TemplateErrorSchema).min(1)

export type TemplateErrorListSchema = z.infer<typeof TemplateErrorListSchema>

export const TemplateVersionSchema = z
  .object({
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this template version was created.' }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        TemplateErrorListSchema,
        z.any().meta({ description: 'Errors associated with this template version.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the template version.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status that is associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DataSetConfigurations: z
      .intersection(
        DataSetConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'Schema of the dataset identified by the placeholder. Any dashboard created from this template should be bound to new datasets matching the same schema described through this API operation.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        VersionDescriptionSchema,
        z.any().meta({ description: 'The description of the template.' }),
      )
      .exactOptional(),
    SourceEntityArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an analysis or template that was used to create this template.',
          }),
      )
      .exactOptional(),
    ThemeArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The ARN of the theme associated with this version of the template.',
          }),
      )
      .exactOptional(),
    Sheets: z
      .intersection(
        SheetListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the associated sheets with the unique identifier and name of each sheet.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A version of a template.' })

export type TemplateVersionSchema = z.infer<typeof TemplateVersionSchema>

export const TemplateSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'The display name of the template.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        TemplateVersionSchema,
        z.any().meta({ description: 'A structure describing the versions of the template.' }),
      )
      .exactOptional(),
    TemplateId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID for the template. This is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'Time when this was last updated.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'Time when this was created.' }))
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A template object. A <i>template</i> is an entity in Amazon QuickSight that encapsulates the metadata required to create an analysis and that you can use to create a dashboard. A template adds a layer of abstraction by using placeholders to replace the dataset associated with an analysis. You can use templates to create dashboards by replacing dataset placeholders with datasets that follow the same schema that was used to create the source analysis and template.</p> <p>You can share templates across Amazon Web Services accounts by allowing users in other Amazon Web Services accounts to create a template or a dashboard from an existing template.</p>',
  })

export type TemplateSchema = z.infer<typeof TemplateSchema>

export const DescribeTemplateResponseSchema = z.object({
  Template: z
    .intersection(
      TemplateSchema,
      z.any().meta({ description: 'The template structure for the object you want to describe.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeTemplateResponseSchema = z.infer<typeof DescribeTemplateResponseSchema>

export const DescribeTemplateAliasResponseSchema = z.object({
  TemplateAlias: z
    .intersection(
      TemplateAliasSchema,
      z.any().meta({ description: 'Information about the template alias.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeTemplateAliasResponseSchema = z.infer<
  typeof DescribeTemplateAliasResponseSchema
>

export const TemplateVersionDefinitionSchema = z
  .object({
    DataSetConfigurations: z.intersection(
      DataSetConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'An array of dataset configurations. These configurations define the required columns for each dataset used within a template.',
        }),
    ),
    Sheets: z
      .intersection(
        SheetDefinitionListSchema,
        z.any().meta({ description: 'An array of sheet definitions for a template.' }),
      )
      .exactOptional(),
    CalculatedFields: z
      .intersection(
        CalculatedFieldsSchema,
        z.any().meta({ description: 'An array of calculated field definitions for the template.' }),
      )
      .exactOptional(),
    ParameterDeclarations: z
      .intersection(
        ParameterDeclarationListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of parameter declarations for a template.</p> <p> <i>Parameters</i> are named variables that can transfer a value for use by an action or an object.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/parameters-in-quicksight.html">Parameters in Amazon QuickSight</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    FilterGroups: z
      .intersection(
        FilterGroupListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filter definitions for a template.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/filtering-visual-data.html">Filtering Data</a> in the <i>Amazon QuickSight User Guide</i>. </p>',
          }),
      )
      .exactOptional(),
    ColumnConfigurations: z
      .intersection(
        ColumnConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              " An array of template-level column configurations. Column configurations are used to set default formatting for a column that's used throughout a template. ",
          }),
      )
      .exactOptional(),
    AnalysisDefaults: AnalysisDefaultsSchema.exactOptional(),
  })
  .meta({ description: 'The detailed definition of a template.' })

export type TemplateVersionDefinitionSchema = z.infer<typeof TemplateVersionDefinitionSchema>

export const DescribeTemplateDefinitionResponseSchema = z.object({
  Name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'The descriptive name of the template.' }),
    )
    .exactOptional(),
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the template described.' }),
    )
    .exactOptional(),
  Errors: z
    .intersection(
      TemplateErrorListSchema,
      z.any().meta({ description: 'Errors associated with the template version.' }),
    )
    .exactOptional(),
  ResourceStatus: z
    .intersection(
      ResourceStatusSchema,
      z
        .any()
        .meta({
          description:
            '<p>Status associated with the template.</p> <ul> <li> <p> <code>CREATION_IN_PROGRESS</code> </p> </li> <li> <p> <code>CREATION_SUCCESSFUL</code> </p> </li> <li> <p> <code>CREATION_FAILED</code> </p> </li> <li> <p> <code>UPDATE_IN_PROGRESS</code> </p> </li> <li> <p> <code>UPDATE_SUCCESSFUL</code> </p> </li> <li> <p> <code>UPDATE_FAILED</code> </p> </li> <li> <p> <code>DELETED</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the theme of the template.' }))
    .exactOptional(),
  Definition: z
    .intersection(
      TemplateVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of the template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeTemplateDefinitionResponseSchema = z.infer<
  typeof DescribeTemplateDefinitionResponseSchema
>

export const DescribeTemplatePermissionsResponseSchema = z.object({
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the template.' }),
    )
    .exactOptional(),
  TemplateArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions to be set on the template. ' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeTemplatePermissionsResponseSchema = z.infer<
  typeof DescribeTemplatePermissionsResponseSchema
>

export const ThemeNameSchema = z.string().min(1).max(2048)

export type ThemeNameSchema = z.infer<typeof ThemeNameSchema>

export const ThemeConfigurationSchema = z
  .object({
    DataColorPalette: z
      .intersection(
        DataColorPaletteSchema,
        z.any().meta({ description: 'Color properties that apply to chart data colors.' }),
      )
      .exactOptional(),
    UIColorPalette: z
      .intersection(
        UIColorPaletteSchema,
        z
          .any()
          .meta({
            description:
              'Color properties that apply to the UI and to charts, excluding the colors that apply to data. ',
          }),
      )
      .exactOptional(),
    Sheet: z
      .intersection(
        SheetStyleSchema,
        z.any().meta({ description: 'Display options related to sheets.' }),
      )
      .exactOptional(),
    Typography: TypographySchema.exactOptional(),
  })
  .meta({
    description:
      'The theme configuration. This configuration contains all of the display properties for a theme.',
  })

export type ThemeConfigurationSchema = z.infer<typeof ThemeConfigurationSchema>

export const ThemeErrorTypeSchema = z.literal('INTERNAL_FAILURE')

export type ThemeErrorTypeSchema = z.infer<typeof ThemeErrorTypeSchema>

export const ThemeErrorSchema = z
  .object({
    Type: z
      .intersection(ThemeErrorTypeSchema, z.any().meta({ description: 'The type of error.' }))
      .exactOptional(),
    Message: z
      .intersection(NonEmptyStringSchema, z.any().meta({ description: 'The error message.' }))
      .exactOptional(),
  })
  .meta({ description: 'Theme error.' })

export type ThemeErrorSchema = z.infer<typeof ThemeErrorSchema>

export const ThemeErrorListSchema = z.array(ThemeErrorSchema).min(1)

export type ThemeErrorListSchema = z.infer<typeof ThemeErrorListSchema>

export const ThemeVersionSchema = z
  .object({
    VersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the theme.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        VersionDescriptionSchema,
        z.any().meta({ description: 'The description of the theme.' }),
      )
      .exactOptional(),
    BaseThemeId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon QuickSight-defined ID of the theme that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that this theme version was created.' }),
      )
      .exactOptional(),
    Configuration: z
      .intersection(
        ThemeConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The theme configuration, which contains all the theme display properties.',
          }),
      )
      .exactOptional(),
    Errors: z
      .intersection(
        ThemeErrorListSchema,
        z.any().meta({ description: 'Errors associated with the theme.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The status of the theme version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A version of a theme.' })

export type ThemeVersionSchema = z.infer<typeof ThemeVersionSchema>

export const ThemeTypeSchema = z.enum(['QUICKSIGHT', 'CUSTOM', 'ALL'])

export type ThemeTypeSchema = z.infer<typeof ThemeTypeSchema>

export const ThemeSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ThemeNameSchema,
        z.any().meta({ description: 'The name that the user gives to the theme.' }),
      )
      .exactOptional(),
    ThemeId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'The identifier that the user gives to the theme.' }),
      )
      .exactOptional(),
    Version: ThemeVersionSchema.exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the theme was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the theme was last updated.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ThemeTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of theme, based on how it was created. Valid values include: <code>QUICKSIGHT</code> and <code>CUSTOM</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a theme.' })

export type ThemeSchema = z.infer<typeof ThemeSchema>

export const DescribeThemeResponseSchema = z.object({
  Theme: z
    .intersection(
      ThemeSchema,
      z.any().meta({ description: 'The information about the theme that you are describing.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeThemeResponseSchema = z.infer<typeof DescribeThemeResponseSchema>

export const DescribeThemeAliasResponseSchema = z.object({
  ThemeAlias: z
    .intersection(
      ThemeAliasSchema,
      z.any().meta({ description: 'Information about the theme alias.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type DescribeThemeAliasResponseSchema = z.infer<typeof DescribeThemeAliasResponseSchema>

export const DescribeThemePermissionsResponseSchema = z.object({
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the theme.' }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions set on the theme. ' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeThemePermissionsResponseSchema = z.infer<
  typeof DescribeThemePermissionsResponseSchema
>

export const UserNameSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(1)

export type UserNameSchema = z.infer<typeof UserNameSchema>

export const UserRoleSchema = z.enum([
  'ADMIN',
  'AUTHOR',
  'READER',
  'RESTRICTED_AUTHOR',
  'RESTRICTED_READER',
])

export type UserRoleSchema = z.infer<typeof UserRoleSchema>

export const IdentityTypeSchema = z.enum(['IAM', 'QUICKSIGHT'])

export type IdentityTypeSchema = z.infer<typeof IdentityTypeSchema>

export const RoleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9+=,.@_-]+$/)
  .min(1)
  .max(64)

export type RoleNameSchema = z.infer<typeof RoleNameSchema>

export const UserSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the user.' }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              "The user's user name. This value is required if you are registering a user that will be managed in Amazon QuickSight. In the output, the value for <code>UserName</code> is <code>N/A</code> when the value for <code>IdentityType</code> is <code>IAM</code> and the corresponding IAM user is deleted.",
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(StringSchema, z.any().meta({ description: "The user's email address." }))
      .exactOptional(),
    Role: z
      .intersection(
        UserRoleSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon QuickSight role for the user. The user role can be one of the following:.</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    IdentityType: z
      .intersection(
        IdentityTypeSchema,
        z.any().meta({ description: 'The type of identity authentication used by the user.' }),
      )
      .exactOptional(),
    Active: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "The active status of user. When you create an Amazon QuickSight user that's not an IAM user or an Active Directory user, that user is inactive until they sign in and provide a password.",
          }),
      )
      .exactOptional(),
    PrincipalId: z
      .intersection(StringSchema, z.any().meta({ description: 'The principal ID of the user.' }))
      .exactOptional(),
    CustomPermissionsName: z
      .intersection(
        RoleNameSchema,
        z.any().meta({ description: 'The custom permissions profile associated with this user.' }),
      )
      .exactOptional(),
    ExternalLoginFederationProviderType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of supported external login provider that provides identity to let the user federate into Amazon QuickSight with an associated IAM role. The type can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ExternalLoginFederationProviderUrl: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The URL of the external login provider.' }),
      )
      .exactOptional(),
    ExternalLoginId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The identity ID for the user in the external login provider.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A registered user of Amazon QuickSight. ' })

export type UserSchema = z.infer<typeof UserSchema>

export const DescribeUserResponseSchema = z.object({
  User: z.intersection(UserSchema, z.any().meta({ description: 'The user name.' })).exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type DescribeUserResponseSchema = z.infer<typeof DescribeUserResponseSchema>

export const EmbeddingUrlSchema = z.string()

export type EmbeddingUrlSchema = z.infer<typeof EmbeddingUrlSchema>

export const GenerateEmbedUrlForAnonymousUserResponseSchema = z.object({
  EmbedUrl: z.intersection(
    EmbeddingUrlSchema,
    z.any().meta({ description: 'The embed URL for the dashboard.' }),
  ),
  Status: z.intersection(
    StatusCodeSchema,
    z.any().meta({ description: 'The HTTP status of the request.' }),
  ),
  RequestId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
  ),
  AnonymousUserArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) to use for the anonymous Amazon QuickSight user.',
      }),
  ),
})

export type GenerateEmbedUrlForAnonymousUserResponseSchema = z.infer<
  typeof GenerateEmbedUrlForAnonymousUserResponseSchema
>

export const SessionTagSchema = z
  .object({
    Key: z.intersection(SessionTagKeySchema, z.any().meta({ description: 'The key for the tag.' })),
    Value: z.intersection(
      SessionTagValueSchema,
      z.any().meta({ description: 'The value that you want to assign the tag.' }),
    ),
  })
  .meta({ description: 'The key-value pair used for the row-level security tags feature.' })

export type SessionTagSchema = z.infer<typeof SessionTagSchema>

export const AnonymousUserDashboardEmbeddingConfigurationSchema = z
  .object({
    InitialDashboardId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard.</p> <p>The Amazon Resource Name (ARN) of this dashboard must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        }),
    ),
  })
  .meta({ description: 'Information about the dashboard that you want to embed.' })

export type AnonymousUserDashboardEmbeddingConfigurationSchema = z.infer<
  typeof AnonymousUserDashboardEmbeddingConfigurationSchema
>

export const DashboardVisualIdSchema = z
  .object({
    DashboardId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the dashboard that has the visual that you want to embed. The <code>DashboardId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.",
        }),
    ),
    SheetId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the sheet that the has visual that you want to embed. The <code>SheetId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
        }),
    ),
    VisualId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            "The ID of the visual that you want to embed. The <code>VisualID</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console.",
        }),
    ),
  })
  .meta({
    description:
      "<p>A structure that contains the following elements:</p> <ul> <li> <p>The <code>DashboardId</code> of the dashboard that has the visual that you want to embed.</p> </li> <li> <p>The <code>SheetId</code> of the sheet that has the visual that you want to embed.</p> </li> <li> <p>The <code>VisualId</code> of the visual that you want to embed.</p> </li> </ul> <p>The <code>DashboardId</code>, <code>SheetId</code>, and <code>VisualId</code> can be found in the <code>IDs for developers</code> section of the <code>Embed visual</code> pane of the visual's on-visual menu of the Amazon QuickSight console. You can also get the <code>DashboardId</code> with a <code>ListDashboards</code> API operation.</p>",
  })

export type DashboardVisualIdSchema = z.infer<typeof DashboardVisualIdSchema>

export const AnonymousUserDashboardVisualEmbeddingConfigurationSchema = z
  .object({
    InitialDashboardVisualId: z.intersection(
      DashboardVisualIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The visual ID for the visual that you want the user to see. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  })

export type AnonymousUserDashboardVisualEmbeddingConfigurationSchema = z.infer<
  typeof AnonymousUserDashboardVisualEmbeddingConfigurationSchema
>

export const AnonymousUserQSearchBarEmbeddingConfigurationSchema = z
  .object({
    InitialTopicId: z.intersection(
      RestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The QuickSight Q topic ID of the topic that you want the anonymous user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders the Q search bar with this topic pre-selected.</p> <p>The Amazon Resource Name (ARN) of this Q topic must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        }),
    ),
  })
  .meta({ description: 'The settings that you want to use with the Q search bar.' })

export type AnonymousUserQSearchBarEmbeddingConfigurationSchema = z.infer<
  typeof AnonymousUserQSearchBarEmbeddingConfigurationSchema
>

export const SessionLifetimeInMinutesInvalidExceptionSchema = z.any()

export type SessionLifetimeInMinutesInvalidExceptionSchema = z.infer<
  typeof SessionLifetimeInMinutesInvalidExceptionSchema
>

export const UnsupportedPricingPlanExceptionSchema = z.any()

export type UnsupportedPricingPlanExceptionSchema = z.infer<
  typeof UnsupportedPricingPlanExceptionSchema
>

export const GenerateEmbedUrlForRegisteredUserResponseSchema = z.object({
  EmbedUrl: z.intersection(
    EmbeddingUrlSchema,
    z
      .any()
      .meta({
        description:
          'The embed URL for the Amazon QuickSight dashboard, visual, Q search bar, or console.',
      }),
  ),
  Status: z.intersection(
    StatusCodeSchema,
    z.any().meta({ description: 'The HTTP status of the request.' }),
  ),
  RequestId: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
  ),
})

export type GenerateEmbedUrlForRegisteredUserResponseSchema = z.infer<
  typeof GenerateEmbedUrlForRegisteredUserResponseSchema
>

export const StatePersistenceConfigurationsSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Determines if a Amazon QuickSight dashboard's state persistence settings are turned on or off.",
        }),
    ),
  })
  .meta({ description: 'The state perssitence configuration of an embedded dashboard.' })

export type StatePersistenceConfigurationsSchema = z.infer<
  typeof StatePersistenceConfigurationsSchema
>

export const RegisteredUserDashboardFeatureConfigurationsSchema = z
  .object({
    StatePersistence: z
      .intersection(
        StatePersistenceConfigurationsSchema,
        z.any().meta({ description: 'The state persistence settings of an embedded dashboard.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The feature configuration for an embedded dashboard.' })

export type RegisteredUserDashboardFeatureConfigurationsSchema = z.infer<
  typeof RegisteredUserDashboardFeatureConfigurationsSchema
>

export const RegisteredUserDashboardEmbeddingConfigurationSchema = z
  .object({
    InitialDashboardId: z.intersection(
      ShortRestrictiveResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The dashboard ID for the dashboard that you want the user to see first. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this dashboard if the user has permissions to view it.</p> <p>If the user does not have permission to view this dashboard, they see a permissions error message.</p>',
        }),
    ),
    FeatureConfigurations: z
      .intersection(
        RegisteredUserDashboardFeatureConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'The feature configurations of an embbedded Amazon QuickSight dashboard.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the dashboard you want to embed.' })

export type RegisteredUserDashboardEmbeddingConfigurationSchema = z.infer<
  typeof RegisteredUserDashboardEmbeddingConfigurationSchema
>

export const EntryPathSchema = z.string().min(1).max(1000)

export type EntryPathSchema = z.infer<typeof EntryPathSchema>

export const RegisteredUserConsoleFeatureConfigurationsSchema = z
  .object({
    StatePersistence: z
      .intersection(
        StatePersistenceConfigurationsSchema,
        z
          .any()
          .meta({
            description:
              'The state persistence configurations of an embedded Amazon QuickSight console.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The feature configurations of an embedded Amazon QuickSight console.' })

export type RegisteredUserConsoleFeatureConfigurationsSchema = z.infer<
  typeof RegisteredUserConsoleFeatureConfigurationsSchema
>

export const RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = z
  .object({
    InitialPath: z
      .intersection(
        EntryPathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The initial URL path for the Amazon QuickSight console. <code>InitialPath</code> is required.</p> <p>The entry point URL is constrained to the following paths:</p> <ul> <li> <p> <code>/start</code> </p> </li> <li> <p> <code>/start/analyses</code> </p> </li> <li> <p> <code>/start/dashboards</code> </p> </li> <li> <p> <code>/start/favorites</code> </p> </li> <li> <p> <code>/dashboards/DashboardId</code>. <i>DashboardId</i> is the actual ID key from the Amazon QuickSight console URL of the dashboard.</p> </li> <li> <p> <code>/analyses/AnalysisId</code>. <i>AnalysisId</i> is the actual ID key from the Amazon QuickSight console URL of the analysis.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    FeatureConfigurations: z
      .intersection(
        RegisteredUserConsoleFeatureConfigurationsSchema,
        z
          .any()
          .meta({
            description: 'The embedding configuration of an embedded Amazon QuickSight console.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Amazon QuickSight console that you want to embed.' })

export type RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema = z.infer<
  typeof RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema
>

export const RegisteredUserQSearchBarEmbeddingConfigurationSchema = z
  .object({
    InitialTopicId: z
      .intersection(
        RestrictiveResourceIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The ID of the Q topic that you want to make the starting topic in the Q search bar. You can find a topic ID by navigating to the Topics pane in the Amazon QuickSight application and opening a topic. The ID is in the URL for the topic that you open.</p> <p>If you don't specify an initial topic, a list of all shared topics is shown in the Q bar for your readers. When you select an initial topic, you can specify whether or not readers are allowed to select other topics from the available ones in the list.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Q search bar embedding experience.' })

export type RegisteredUserQSearchBarEmbeddingConfigurationSchema = z.infer<
  typeof RegisteredUserQSearchBarEmbeddingConfigurationSchema
>

export const RegisteredUserDashboardVisualEmbeddingConfigurationSchema = z
  .object({
    InitialDashboardVisualId: z.intersection(
      DashboardVisualIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The visual ID for the visual that you want the user to embed. This ID is included in the output URL. When the URL in response is accessed, Amazon QuickSight renders this visual.</p> <p>The Amazon Resource Name (ARN) of the dashboard that the visual belongs to must be included in the <code>AuthorizedResourceArns</code> parameter. Otherwise, the request will fail with <code>InvalidParameterValueException</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'The experience that you are embedding. You can use this object to generate a url that embeds a visual into your application.',
  })

export type RegisteredUserDashboardVisualEmbeddingConfigurationSchema = z.infer<
  typeof RegisteredUserDashboardVisualEmbeddingConfigurationSchema
>

export const QuickSightUserNotFoundExceptionSchema = z.any()

export type QuickSightUserNotFoundExceptionSchema = z.infer<
  typeof QuickSightUserNotFoundExceptionSchema
>

export const GetDashboardEmbedUrlResponseSchema = z
  .object({
    EmbedUrl: z
      .intersection(
        EmbeddingUrlSchema,
        z
          .any()
          .meta({
            description:
              'A single-use URL that you can put into your server-side webpage to embed your dashboard. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StatusCodeSchema,
        z.any().meta({ description: 'The HTTP status of the request.' }),
      )
      .exactOptional(),
    RequestId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Output returned from the <code>GetDashboardEmbedUrl</code> operation.' })

export type GetDashboardEmbedUrlResponseSchema = z.infer<typeof GetDashboardEmbedUrlResponseSchema>

export const DomainNotWhitelistedExceptionSchema = z.any()

export type DomainNotWhitelistedExceptionSchema = z.infer<
  typeof DomainNotWhitelistedExceptionSchema
>

export const IdentityTypeNotSupportedExceptionSchema = z.any()

export type IdentityTypeNotSupportedExceptionSchema = z.infer<
  typeof IdentityTypeNotSupportedExceptionSchema
>

export const GetSessionEmbedUrlResponseSchema = z.object({
  EmbedUrl: z
    .intersection(
      EmbeddingUrlSchema,
      z
        .any()
        .meta({
          description:
            'A single-use URL that you can put into your server-side web page to embed your Amazon QuickSight session. This URL is valid for 5 minutes. The API operation provides the URL with an <code>auth_code</code> value that enables one (and only one) sign-on to a user session that is valid for 10 hours. ',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type GetSessionEmbedUrlResponseSchema = z.infer<typeof GetSessionEmbedUrlResponseSchema>

export const AnalysisSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the analysis.' }),
      )
      .exactOptional(),
    AnalysisId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of the analysis. This ID displays in the URL.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AnalysisNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the analysis. This name is displayed in the Amazon QuickSight console. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The last known status for the analysis.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the analysis was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the analysis was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary metadata that describes an analysis.' })

export type AnalysisSummarySchema = z.infer<typeof AnalysisSummarySchema>

export const AnalysisSummaryListSchema = z.array(AnalysisSummarySchema).max(100)

export type AnalysisSummaryListSchema = z.infer<typeof AnalysisSummaryListSchema>

export const ListAnalysesResponseSchema = z.object({
  AnalysisSummaryList: z
    .intersection(
      AnalysisSummaryListSchema,
      z.any().meta({ description: 'Metadata describing each of the analyses that are listed.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListAnalysesResponseSchema = z.infer<typeof ListAnalysesResponseSchema>

export const DashboardVersionSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dashboard version was created.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(VersionNumberSchema, z.any().meta({ description: 'Version number.' }))
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The HTTP status of the request.' }),
      )
      .exactOptional(),
    SourceEntityArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Source entity ARN.' }))
      .exactOptional(),
    Description: z
      .intersection(VersionDescriptionSchema, z.any().meta({ description: 'Description.' }))
      .exactOptional(),
  })
  .meta({ description: 'Dashboard version summary.' })

export type DashboardVersionSummarySchema = z.infer<typeof DashboardVersionSummarySchema>

export const DashboardVersionSummaryListSchema = z.array(DashboardVersionSummarySchema).max(100)

export type DashboardVersionSummaryListSchema = z.infer<typeof DashboardVersionSummaryListSchema>

export const ListDashboardVersionsResponseSchema = z.object({
  DashboardVersionSummaryList: z
    .intersection(
      DashboardVersionSummaryListSchema,
      z
        .any()
        .meta({
          description: 'A structure that contains information about each version of the dashboard.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListDashboardVersionsResponseSchema = z.infer<
  typeof ListDashboardVersionsResponseSchema
>

export const DashboardSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    DashboardId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z.any().meta({ description: 'Dashboard ID.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DashboardNameSchema,
        z.any().meta({ description: 'A display name for the dashboard.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dashboard was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dashboard was updated.' }),
      )
      .exactOptional(),
    PublishedVersionNumber: z
      .intersection(VersionNumberSchema, z.any().meta({ description: 'Published version number.' }))
      .exactOptional(),
    LastPublishedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dashboard was published.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard summary.' })

export type DashboardSummarySchema = z.infer<typeof DashboardSummarySchema>

export const DashboardSummaryListSchema = z.array(DashboardSummarySchema).max(100)

export type DashboardSummaryListSchema = z.infer<typeof DashboardSummaryListSchema>

export const ListDashboardsResponseSchema = z.object({
  DashboardSummaryList: z
    .intersection(
      DashboardSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains all of the dashboards in your Amazon Web Services account. This structure provides basic information about the dashboards.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListDashboardsResponseSchema = z.infer<typeof ListDashboardsResponseSchema>

export const DataSetSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      )
      .exactOptional(),
    DataSetId: z
      .intersection(ResourceIdSchema, z.any().meta({ description: 'The ID of the dataset.' }))
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'A display name for the dataset.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this dataset was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this dataset was updated.' }),
      )
      .exactOptional(),
    ImportMode: z
      .intersection(
        DataSetImportModeSchema,
        z
          .any()
          .meta({
            description: 'A value that indicates whether you want to import the data into SPICE.',
          }),
      )
      .exactOptional(),
    RowLevelPermissionDataSet: z
      .intersection(
        RowLevelPermissionDataSetSchema,
        z.any().meta({ description: 'The row-level security configuration for the dataset.' }),
      )
      .exactOptional(),
    RowLevelPermissionTagConfigurationApplied: z
      .intersection(
        BooleanSchema,
        z.any().meta({ description: 'Whether or not the row level permission tags are applied.' }),
      )
      .exactOptional(),
    ColumnLevelPermissionRulesApplied: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A value that indicates if the dataset has column level permission configured.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dataset summary.' })

export type DataSetSummarySchema = z.infer<typeof DataSetSummarySchema>

export const DataSetSummaryListSchema = z.array(DataSetSummarySchema)

export type DataSetSummaryListSchema = z.infer<typeof DataSetSummaryListSchema>

export const ListDataSetsResponseSchema = z.object({
  DataSetSummaries: z
    .intersection(
      DataSetSummaryListSchema,
      z.any().meta({ description: 'The list of dataset summaries.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListDataSetsResponseSchema = z.infer<typeof ListDataSetsResponseSchema>

export const DataSourceListSchema = z.array(DataSourceSchema)

export type DataSourceListSchema = z.infer<typeof DataSourceListSchema>

export const ListDataSourcesResponseSchema = z.object({
  DataSources: z
    .intersection(DataSourceListSchema, z.any().meta({ description: 'A list of data sources.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListDataSourcesResponseSchema = z.infer<typeof ListDataSourcesResponseSchema>

export const MemberIdArnPairSchema = z
  .object({
    MemberId: z
      .intersection(
        RestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of the member.' }),
      )
      .exactOptional(),
    MemberArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the member.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'An object that consists of a member Amazon Resource Name (ARN) and a member ID.',
  })

export type MemberIdArnPairSchema = z.infer<typeof MemberIdArnPairSchema>

export const FolderMemberListSchema = z.array(MemberIdArnPairSchema).max(100)

export type FolderMemberListSchema = z.infer<typeof FolderMemberListSchema>

export const ListFolderMembersResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderMemberList: z
    .intersection(
      FolderMemberListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains all of the folder members (dashboards, analyses, and datasets) in the folder.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListFolderMembersResponseSchema = z.infer<typeof ListFolderMembersResponseSchema>

export const FolderSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
      )
      .exactOptional(),
    FolderId: z
      .intersection(
        RestrictiveResourceIdSchema,
        z.any().meta({ description: 'The ID of the folder.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        FolderNameSchema,
        z.any().meta({ description: 'The display name of the folder.' }),
      )
      .exactOptional(),
    FolderType: z
      .intersection(FolderTypeSchema, z.any().meta({ description: 'The type of folder.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the folder was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that the folder was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about an existing Amazon QuickSight folder. ' })

export type FolderSummarySchema = z.infer<typeof FolderSummarySchema>

export const FolderSummaryListSchema = z.array(FolderSummarySchema).max(100)

export type FolderSummaryListSchema = z.infer<typeof FolderSummaryListSchema>

export const ListFoldersResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderSummaryList: z
    .intersection(
      FolderSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListFoldersResponseSchema = z.infer<typeof ListFoldersResponseSchema>

export const GroupMemberListSchema = z.array(GroupMemberSchema)

export type GroupMemberListSchema = z.infer<typeof GroupMemberListSchema>

export const ListGroupMembershipsResponseSchema = z.object({
  GroupMemberList: z
    .intersection(
      GroupMemberListSchema,
      z.any().meta({ description: 'The list of the members of the group.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListGroupMembershipsResponseSchema = z.infer<typeof ListGroupMembershipsResponseSchema>

export const GroupListSchema = z.array(GroupSchema)

export type GroupListSchema = z.infer<typeof GroupListSchema>

export const ListGroupsResponseSchema = z.object({
  GroupList: z
    .intersection(GroupListSchema, z.any().meta({ description: 'The list of the groups.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListGroupsResponseSchema = z.infer<typeof ListGroupsResponseSchema>

export const IAMPolicyAssignmentSummarySchema = z
  .object({
    AssignmentName: z
      .intersection(
        IAMPolicyAssignmentNameSchema,
        z.any().meta({ description: 'Assignment name.' }),
      )
      .exactOptional(),
    AssignmentStatus: z
      .intersection(AssignmentStatusSchema, z.any().meta({ description: 'Assignment status.' }))
      .exactOptional(),
  })
  .meta({ description: 'IAM policy assignment summary.' })

export type IAMPolicyAssignmentSummarySchema = z.infer<typeof IAMPolicyAssignmentSummarySchema>

export const IAMPolicyAssignmentSummaryListSchema = z.array(IAMPolicyAssignmentSummarySchema)

export type IAMPolicyAssignmentSummaryListSchema = z.infer<
  typeof IAMPolicyAssignmentSummaryListSchema
>

export const ListIAMPolicyAssignmentsResponseSchema = z.object({
  IAMPolicyAssignments: z
    .intersection(
      IAMPolicyAssignmentSummaryListSchema,
      z.any().meta({ description: 'Information describing the IAM policy assignments.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListIAMPolicyAssignmentsResponseSchema = z.infer<
  typeof ListIAMPolicyAssignmentsResponseSchema
>

export const ActiveIAMPolicyAssignmentSchema = z
  .object({
    AssignmentName: z
      .intersection(
        IAMPolicyAssignmentNameSchema,
        z.any().meta({ description: 'A name for the IAM policy assignment.' }),
      )
      .exactOptional(),
    PolicyArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The active Identity and Access Management (IAM) policy assignment.' })

export type ActiveIAMPolicyAssignmentSchema = z.infer<typeof ActiveIAMPolicyAssignmentSchema>

export const ActiveIAMPolicyAssignmentListSchema = z.array(ActiveIAMPolicyAssignmentSchema)

export type ActiveIAMPolicyAssignmentListSchema = z.infer<
  typeof ActiveIAMPolicyAssignmentListSchema
>

export const ListIAMPolicyAssignmentsForUserResponseSchema = z.object({
  ActiveAssignments: z
    .intersection(
      ActiveIAMPolicyAssignmentListSchema,
      z.any().meta({ description: 'The active assignments for this user.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListIAMPolicyAssignmentsForUserResponseSchema = z.infer<
  typeof ListIAMPolicyAssignmentsForUserResponseSchema
>

export const IngestionsSchema = z.array(IngestionSchema)

export type IngestionsSchema = z.infer<typeof IngestionsSchema>

export const ListIngestionsResponseSchema = z.object({
  Ingestions: z
    .intersection(IngestionsSchema, z.any().meta({ description: 'A list of the ingestions.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListIngestionsResponseSchema = z.infer<typeof ListIngestionsResponseSchema>

export const NamespacesSchema = z.array(NamespaceInfoV2Schema)

export type NamespacesSchema = z.infer<typeof NamespacesSchema>

export const ListNamespacesResponseSchema = z.object({
  Namespaces: z
    .intersection(
      NamespacesSchema,
      z
        .any()
        .meta({
          description:
            'The information about the namespaces in this Amazon Web Services account. The response includes the namespace ARN, name, Amazon Web Services Region, notification email address, creation status, and identity store.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A unique pagination token that can be used in a subsequent request. Receiving <code>NextToken</code> in your response inticates that there is more data that can be returned. To receive the data, make another <code>ListNamespaces</code> API call with the returned token to retrieve the next page of data. Each token is valid for 24 hours. If you try to make a <code>ListNamespaces</code> API call with an expired token, you will receive a <code>HTTP 400 InvalidNextTokenException</code> error.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListNamespacesResponseSchema = z.infer<typeof ListNamespacesResponseSchema>

export const RefreshSchedulesSchema = z.array(
  z.intersection(
    RefreshScheduleSchema,
    z.any().meta({ description: 'A list of <code>RefreshSchedule</code> objects.' }),
  ),
)

export type RefreshSchedulesSchema = z.infer<typeof RefreshSchedulesSchema>

export const ListRefreshSchedulesResponseSchema = z.object({
  RefreshSchedules: z
    .intersection(
      RefreshSchedulesSchema,
      z.any().meta({ description: 'The list of refresh schedules for the dataset.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListRefreshSchedulesResponseSchema = z.infer<typeof ListRefreshSchedulesResponseSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(200)

export type TagListSchema = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const TemplateAliasListSchema = z.array(TemplateAliasSchema).max(100)

export type TemplateAliasListSchema = z.infer<typeof TemplateAliasListSchema>

export const ListTemplateAliasesResponseSchema = z.object({
  TemplateAliasList: z
    .intersection(
      TemplateAliasListSchema,
      z.any().meta({ description: "A structure containing the list of the template's aliases." }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListTemplateAliasesResponseSchema = z.infer<typeof ListTemplateAliasesResponseSchema>

export const TemplateVersionSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template version.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the template version.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time that this template version was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The status of the template version.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        VersionDescriptionSchema,
        z.any().meta({ description: 'The description of the template version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The template version.' })

export type TemplateVersionSummarySchema = z.infer<typeof TemplateVersionSummarySchema>

export const TemplateVersionSummaryListSchema = z.array(TemplateVersionSummarySchema).max(100)

export type TemplateVersionSummaryListSchema = z.infer<typeof TemplateVersionSummaryListSchema>

export const ListTemplateVersionsResponseSchema = z.object({
  TemplateVersionSummaryList: z
    .intersection(
      TemplateVersionSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A structure containing a list of all the versions of the specified template.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListTemplateVersionsResponseSchema = z.infer<typeof ListTemplateVersionsResponseSchema>

export const TemplateSummarySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'A summary of a template.' }))
      .exactOptional(),
    TemplateId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the template. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TemplateNameSchema,
        z.any().meta({ description: 'A display name for the template.' }),
      )
      .exactOptional(),
    LatestVersionNumber: z
      .intersection(
        VersionNumberSchema,
        z
          .any()
          .meta({
            description:
              'A structure containing a list of version numbers for the template summary.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this template was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time that this template was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The template summary.' })

export type TemplateSummarySchema = z.infer<typeof TemplateSummarySchema>

export const TemplateSummaryListSchema = z.array(TemplateSummarySchema).max(100)

export type TemplateSummaryListSchema = z.infer<typeof TemplateSummaryListSchema>

export const ListTemplatesResponseSchema = z.object({
  TemplateSummaryList: z
    .intersection(
      TemplateSummaryListSchema,
      z
        .any()
        .meta({
          description: 'A structure containing information about the templates in the list.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListTemplatesResponseSchema = z.infer<typeof ListTemplatesResponseSchema>

export const ThemeAliasListSchema = z.array(ThemeAliasSchema).max(100)

export type ThemeAliasListSchema = z.infer<typeof ThemeAliasListSchema>

export const ListThemeAliasesResponseSchema = z.object({
  ThemeAliasList: z
    .intersection(
      ThemeAliasListSchema,
      z.any().meta({ description: "A structure containing the list of the theme's aliases." }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListThemeAliasesResponseSchema = z.infer<typeof ListThemeAliasesResponseSchema>

export const ThemeVersionSummarySchema = z
  .object({
    VersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The version number of the theme version.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the theme version.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        VersionDescriptionSchema,
        z.any().meta({ description: 'The description of the theme version.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that this theme version was created.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ResourceStatusSchema,
        z.any().meta({ description: 'The status of the theme version.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The theme version.' })

export type ThemeVersionSummarySchema = z.infer<typeof ThemeVersionSummarySchema>

export const ThemeVersionSummaryListSchema = z.array(ThemeVersionSummarySchema).max(100)

export type ThemeVersionSummaryListSchema = z.infer<typeof ThemeVersionSummaryListSchema>

export const ListThemeVersionsResponseSchema = z.object({
  ThemeVersionSummaryList: z
    .intersection(
      ThemeVersionSummaryListSchema,
      z
        .any()
        .meta({
          description: 'A structure containing a list of all the versions of the specified theme.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListThemeVersionsResponseSchema = z.infer<typeof ListThemeVersionsResponseSchema>

export const ThemeSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ThemeNameSchema,
        z.any().meta({ description: 'the display name for the theme.' }),
      )
      .exactOptional(),
    ThemeId: z
      .intersection(
        ShortRestrictiveResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the theme. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    LatestVersionNumber: z
      .intersection(
        VersionNumberSchema,
        z.any().meta({ description: 'The latest version number for the theme. ' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that this theme was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last date and time that this theme was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The theme summary.' })

export type ThemeSummarySchema = z.infer<typeof ThemeSummarySchema>

export const ThemeSummaryListSchema = z.array(ThemeSummarySchema).max(100)

export type ThemeSummaryListSchema = z.infer<typeof ThemeSummaryListSchema>

export const ListThemesResponseSchema = z.object({
  ThemeSummaryList: z
    .intersection(
      ThemeSummaryListSchema,
      z.any().meta({ description: 'Information about the themes in the list.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type ListThemesResponseSchema = z.infer<typeof ListThemesResponseSchema>

export const ListUserGroupsResponseSchema = z.object({
  GroupList: z
    .intersection(
      GroupListSchema,
      z.any().meta({ description: 'The list of groups the user is a member of.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListUserGroupsResponseSchema = z.infer<typeof ListUserGroupsResponseSchema>

export const UserListSchema = z.array(UserSchema)

export type UserListSchema = z.infer<typeof UserListSchema>

export const ListUsersResponseSchema = z.object({
  UserList: z
    .intersection(UserListSchema, z.any().meta({ description: 'The list of users.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type ListUsersResponseSchema = z.infer<typeof ListUsersResponseSchema>

export const PutDataSetRefreshPropertiesResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type PutDataSetRefreshPropertiesResponseSchema = z.infer<
  typeof PutDataSetRefreshPropertiesResponseSchema
>

export const RegisterUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: "The user's user name." }))
    .exactOptional(),
  UserInvitationUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL the user visits to complete registration and provide a password. This is returned only for users with an identity type of <code>QUICKSIGHT</code>.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type RegisterUserResponseSchema = z.infer<typeof RegisterUserResponseSchema>

export const RestoreAnalysisResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: "The Amazon Resource Name (ARN) of the analysis that you're restoring.",
        }),
    )
    .exactOptional(),
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: "The ID of the analysis that you're restoring. " }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type RestoreAnalysisResponseSchema = z.infer<typeof RestoreAnalysisResponseSchema>

export const SearchAnalysesResponseSchema = z.object({
  AnalysisSummaryList: z
    .intersection(
      AnalysisSummaryListSchema,
      z.any().meta({ description: 'Metadata describing the analyses that you searched for.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'A pagination token that can be used in a subsequent request. ' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type SearchAnalysesResponseSchema = z.infer<typeof SearchAnalysesResponseSchema>

export const FilterOperatorSchema = z.enum(['StringEquals', 'StringLike'])

export type FilterOperatorSchema = z.infer<typeof FilterOperatorSchema>

export const AnalysisFilterAttributeSchema = z.enum([
  'QUICKSIGHT_USER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'ANALYSIS_NAME',
])

export type AnalysisFilterAttributeSchema = z.infer<typeof AnalysisFilterAttributeSchema>

export const AnalysisSearchFilterSchema = z
  .object({
    Operator: z
      .intersection(
        FilterOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"ANALYSIS_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>ANALYSIS_NAME</code>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        AnalysisFilterAttributeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the value that you want to use as a filter, for example <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the analysis\' owners or viewers are returned. Implicit permissions from folders or groups are considered. </p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as the only owner of the analysis are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners of the analyses are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any analyses with that ARN listed as one of the owners or viewers of the analyses are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>ANALYSIS_NAME</code>: Any analyses whose names have a substring match to this value will be returned.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example <code>"Value"</code>. An example is <code>"arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter that you apply when searching for one or more analyses.' })

export type AnalysisSearchFilterSchema = z.infer<typeof AnalysisSearchFilterSchema>

export const SearchDashboardsResponseSchema = z.object({
  DashboardSummaryList: z
    .intersection(
      DashboardSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'The list of dashboards owned by the user specified in <code>Filters</code> in your request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type SearchDashboardsResponseSchema = z.infer<typeof SearchDashboardsResponseSchema>

export const DashboardFilterAttributeSchema = z.enum([
  'QUICKSIGHT_USER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DASHBOARD_NAME',
])

export type DashboardFilterAttributeSchema = z.infer<typeof DashboardFilterAttributeSchema>

export const DashboardSearchFilterSchema = z
  .object({
    Operator: z.intersection(
      FilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"DASHBOARD_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DASHBOARD_NAME</code>.</p>',
        }),
    ),
    Name: z
      .intersection(
        DashboardFilterAttributeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the dashboards\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as the only owner of the dashboard are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any dashboards with that ARN listed as one of the owners or viewers of the dashboards are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DASHBOARD_NAME</code>: Any dashboards whose names have a substring match to this value will be returned.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of the named item, in this case <code>QUICKSIGHT_USER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter that you apply when searching for dashboards. ' })

export type DashboardSearchFilterSchema = z.infer<typeof DashboardSearchFilterSchema>

export const SearchDataSetsResponseSchema = z.object({
  DataSetSummaries: z
    .intersection(
      DataSetSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A <code>DataSetSummaries</code> object that returns a summary of a dataset.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type SearchDataSetsResponseSchema = z.infer<typeof SearchDataSetsResponseSchema>

export const DataSetFilterAttributeSchema = z.enum([
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DATASET_NAME',
])

export type DataSetFilterAttributeSchema = z.infer<typeof DataSetFilterAttributeSchema>

export const DataSetSearchFilterSchema = z
  .object({
    Operator: z.intersection(
      FilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose datasets you want to search in the <code>"Value"</code> field. For example, <code>"Name":"QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east- 1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the datasets you are searching for. For example, <code>"Name":"DATASET_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASET_NAME</code>.</p>',
        }),
    ),
    Name: z.intersection(
      DataSetFilterAttributeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the dataset owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners of the dataset are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as the only owner of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners if the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any datasets with that ARN listed as one of the owners or viewers of the dataset are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASET_NAME</code>: Any datasets whose names have a substring match to this value will be returned.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of the named item, in this case <code>QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
        }),
    ),
  })
  .meta({ description: 'A filter that you apply when searching for datasets.' })

export type DataSetSearchFilterSchema = z.infer<typeof DataSetSearchFilterSchema>

export const DataSourceSummarySchema = z
  .object({
    Arn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The arn of the datasource.' }))
      .exactOptional(),
    DataSourceId: z
      .intersection(
        ResourceIdSchema,
        z.any().meta({ description: 'The unique ID of the data source.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ResourceNameSchema,
        z.any().meta({ description: 'The name of the data source.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        DataSourceTypeSchema,
        z.any().meta({ description: 'The type of the data source.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the data source was created. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
          }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time the data source was last updated. This value is expressed in MM-DD-YYYY HH:MM:SS format.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A <code>DataSourceSummary</code> object that returns a summary of a data source.',
  })

export type DataSourceSummarySchema = z.infer<typeof DataSourceSummarySchema>

export const DataSourceSummaryListSchema = z.array(DataSourceSummarySchema)

export type DataSourceSummaryListSchema = z.infer<typeof DataSourceSummaryListSchema>

export const SearchDataSourcesResponseSchema = z.object({
  DataSourceSummaries: z
    .intersection(
      DataSourceSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A <code>DataSourceSummaries</code> object that returns a summary of a data source.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type SearchDataSourcesResponseSchema = z.infer<typeof SearchDataSourcesResponseSchema>

export const DataSourceFilterAttributeSchema = z.enum([
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DATASOURCE_NAME',
])

export type DataSourceFilterAttributeSchema = z.infer<typeof DataSourceFilterAttributeSchema>

export const DataSourceSearchFilterSchema = z
  .object({
    Operator: z.intersection(
      FilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose data sources you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the data sources you are searching for. For example, <code>"Name":"DATASOURCE_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>DATASOURCE_NAME</code>.</p>',
        }),
    ),
    Name: z.intersection(
      DataSourceFilterAttributeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the value that you want to use as a filter, for example, <code>"Name": "DIRECT_QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners or viewers of the data sources are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as one of the owners if the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any data sources with that ARN listed as the only owner of the data source are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DATASOURCE_NAME</code>: Any data sources whose names have a substring match to the provided value are returned.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of the named item, for example <code>DIRECT_QUICKSIGHT_OWNER</code>, that you want to use as a filter, for example, <code>"Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.',
        }),
    ),
  })
  .meta({ description: 'A filter that you apply when searching for data sources.' })

export type DataSourceSearchFilterSchema = z.infer<typeof DataSourceSearchFilterSchema>

export const SearchFoldersResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  FolderSummaryList: z
    .intersection(
      FolderSummaryListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains all of the folders in the Amazon Web Services account. This structure provides basic information about the folders.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type SearchFoldersResponseSchema = z.infer<typeof SearchFoldersResponseSchema>

export const FolderFilterAttributeSchema = z.enum([
  'PARENT_FOLDER_ARN',
  'DIRECT_QUICKSIGHT_OWNER',
  'DIRECT_QUICKSIGHT_SOLE_OWNER',
  'DIRECT_QUICKSIGHT_VIEWER_OR_OWNER',
  'QUICKSIGHT_OWNER',
  'QUICKSIGHT_VIEWER_OR_OWNER',
  'FOLDER_NAME',
])

export type FolderFilterAttributeSchema = z.infer<typeof FolderFilterAttributeSchema>

export const FolderSearchFilterSchema = z
  .object({
    Operator: z
      .intersection(
        FilterOperatorSchema,
        z
          .any()
          .meta({
            description:
              '<p>The comparison operator that you want to use as a filter, for example <code>"Operator": "StringEquals"</code>. Valid values are <code>"StringEquals"</code> and <code>"StringLike"</code>.</p> <p>If you set the operator value to <code>"StringEquals"</code>, you need to provide an ownership related filter in the <code>"NAME"</code> field and the arn of the user or group whose folders you want to search in the <code>"Value"</code> field. For example, <code>"Name":"DIRECT_QUICKSIGHT_OWNER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1"</code>.</p> <p>If you set the value to <code>"StringLike"</code>, you need to provide the name of the folders you are searching for. For example, <code>"Name":"FOLDER_NAME", "Operator": "StringLike", "Value": "Test"</code>. The <code>"StringLike"</code> operator only supports the <code>NAME</code> value <code>FOLDER_NAME</code>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        FolderFilterAttributeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of a value that you want to use in the filter. For example, <code>"Name": "QUICKSIGHT_OWNER"</code>.</p> <p>Valid values are defined as follows:</p> <ul> <li> <p> <code>QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the folder\'s owners or viewers are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_SOLE_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as the only owner of the folder are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners of the folders are returned. Implicit permissions from folders or groups are not considered.</p> </li> <li> <p> <code>DIRECT_QUICKSIGHT_VIEWER_OR_OWNER</code>: Provide an ARN of a user or group, and any folders with that ARN listed as one of the owners or viewers of the folders are returned. Implicit permissions from folders or groups are not considered. </p> </li> <li> <p> <code>FOLDER_NAME</code>: Any folders whose names have a substring match to this value will be returned.</p> </li> <li> <p> <code>PARENT_FOLDER_ARN</code>: Provide an ARN of a folder, and any folders that are directly under that parent folder are returned. If you choose to use this option and leave the value blank, all root-level folders in the account are returned. </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of the named item (in this example, <code>PARENT_FOLDER_ARN</code>), that you want to use as a filter. For example, <code>"Value": "arn:aws:quicksight:us-east-1:1:folder/folderId"</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A filter to use to search an Amazon QuickSight folder.' })

export type FolderSearchFilterSchema = z.infer<typeof FolderSearchFilterSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestExceptionSchema = z.infer<typeof InvalidRequestExceptionSchema>

export const SearchGroupsResponseSchema = z.object({
  GroupList: z
    .intersection(
      GroupListSchema,
      z
        .any()
        .meta({
          description:
            'A list of groups in a specified namespace that match the filters you set in your <code>SearchGroups</code> request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type SearchGroupsResponseSchema = z.infer<typeof SearchGroupsResponseSchema>

export const GroupFilterOperatorSchema = z.literal('StartsWith')

export type GroupFilterOperatorSchema = z.infer<typeof GroupFilterOperatorSchema>

export const GroupFilterAttributeSchema = z.literal('GROUP_NAME')

export type GroupFilterAttributeSchema = z.infer<typeof GroupFilterAttributeSchema>

export const GroupSearchFilterSchema = z
  .object({
    Operator: z.intersection(
      GroupFilterOperatorSchema,
      z
        .any()
        .meta({
          description:
            'The comparison operator that you want to use as a filter, for example <code>"Operator": "StartsWith"</code>. Currently, the only supported operator is <code>StartsWith</code>.',
        }),
    ),
    Name: z.intersection(
      GroupFilterAttributeSchema,
      z
        .any()
        .meta({
          description:
            'The name of the value that you want to use as a filter, for example <code>"Name": "GROUP_NAME"</code>. Currently, the only supported name is <code>GROUP_NAME</code>.',
        }),
    ),
    Value: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of the named item, in this case <code>GROUP_NAME</code>, that you want to use as a filter.',
        }),
    ),
  })
  .meta({
    description: 'A <code>GroupSearchFilter</code> object that you want to apply to your search.',
  })

export type GroupSearchFilterSchema = z.infer<typeof GroupSearchFilterSchema>

export const TagResourceResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const UpdateAccountCustomizationResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the updated customization for this Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  AwsAccountId: z
    .intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the Amazon Web Services account that you want to update Amazon QuickSight customizations for.',
        }),
    )
    .exactOptional(),
  Namespace: z
    .intersection(
      NamespaceSchema,
      z
        .any()
        .meta({
          description: "The namespace associated with the customization that you're updating.",
        }),
    )
    .exactOptional(),
  AccountCustomization: z
    .intersection(
      AccountCustomizationSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateAccountCustomizationResponseSchema = z.infer<
  typeof UpdateAccountCustomizationResponseSchema
>

export const UpdateAccountSettingsResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateAccountSettingsResponseSchema = z.infer<
  typeof UpdateAccountSettingsResponseSchema
>

export const UpdateAnalysisResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: "The ARN of the analysis that you're updating." }),
    )
    .exactOptional(),
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the analysis.' }),
    )
    .exactOptional(),
  UpdateStatus: z
    .intersection(
      ResourceStatusSchema,
      z
        .any()
        .meta({
          description: 'The update status of the last update that was made to the analysis.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateAnalysisResponseSchema = z.infer<typeof UpdateAnalysisResponseSchema>

export const UpdateAnalysisPermissionsResponseSchema = z.object({
  AnalysisArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the analysis that you updated.' }),
    )
    .exactOptional(),
  AnalysisId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the analysis that you updated permissions for.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that describes the principals and the resource-level permissions on an analysis.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateAnalysisPermissionsResponseSchema = z.infer<
  typeof UpdateAnalysisPermissionsResponseSchema
>

export const UpdateDashboardResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    )
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the dashboard, including the version number.' }),
    )
    .exactOptional(),
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the dashboard.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The creation status of the request.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateDashboardResponseSchema = z.infer<typeof UpdateDashboardResponseSchema>

export const UpdateDashboardPermissionsResponseSchema = z.object({
  DashboardArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
    )
    .exactOptional(),
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the dashboard.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'Information about the permissions on the dashboard.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  LinkSharingConfiguration: z
    .intersection(
      LinkSharingConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Updates the permissions of a shared link to an Amazon QuickSight dashboard.',
        }),
    )
    .exactOptional(),
})

export type UpdateDashboardPermissionsResponseSchema = z.infer<
  typeof UpdateDashboardPermissionsResponseSchema
>

export const UpdateDashboardPublishedVersionResponseSchema = z.object({
  DashboardId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the dashboard.' }),
    )
    .exactOptional(),
  DashboardArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dashboard.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateDashboardPublishedVersionResponseSchema = z.infer<
  typeof UpdateDashboardPublishedVersionResponseSchema
>

export const UpdateDataSetResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  IngestionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
    )
    .exactOptional(),
  IngestionId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the ingestion, which is triggered as a result of dataset creation if the import mode is SPICE.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateDataSetResponseSchema = z.infer<typeof UpdateDataSetResponseSchema>

export const UpdateDataSetPermissionsResponseSchema = z.object({
  DataSetArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
    )
    .exactOptional(),
  DataSetId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the dataset whose permissions you want to update. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateDataSetPermissionsResponseSchema = z.infer<
  typeof UpdateDataSetPermissionsResponseSchema
>

export const UpdateDataSourceResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  UpdateStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: "The update status of the data source's last update." }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateDataSourceResponseSchema = z.infer<typeof UpdateDataSourceResponseSchema>

export const UpdateDataSourcePermissionsResponseSchema = z.object({
  DataSourceArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the data source.' }),
    )
    .exactOptional(),
  DataSourceId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateDataSourcePermissionsResponseSchema = z.infer<
  typeof UpdateDataSourcePermissionsResponseSchema
>

export const UpdateFolderResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateFolderResponseSchema = z.infer<typeof UpdateFolderResponseSchema>

export const UpdateFolderPermissionsResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the folder.' }),
    )
    .exactOptional(),
  FolderId: z
    .intersection(
      RestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID of the folder.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'Information about the permissions for the folder.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateFolderPermissionsResponseSchema = z.infer<
  typeof UpdateFolderPermissionsResponseSchema
>

export const UpdateGroupResponseSchema = z.object({
  Group: z
    .intersection(GroupSchema, z.any().meta({ description: 'The name of the group.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateGroupResponseSchema = z.infer<typeof UpdateGroupResponseSchema>

export const UpdateIAMPolicyAssignmentResponseSchema = z.object({
  AssignmentName: z
    .intersection(
      IAMPolicyAssignmentNameSchema,
      z.any().meta({ description: 'The name of the assignment or rule.' }),
    )
    .exactOptional(),
  AssignmentId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the assignment.' }))
    .exactOptional(),
  PolicyArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the IAM policy applied to the Amazon QuickSight users and groups specified in this assignment.',
        }),
    )
    .exactOptional(),
  Identities: z
    .intersection(
      IdentityMapSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight users, groups, or both that the IAM policy is assigned to.',
        }),
    )
    .exactOptional(),
  AssignmentStatus: z
    .intersection(
      AssignmentStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateIAMPolicyAssignmentResponseSchema = z.infer<
  typeof UpdateIAMPolicyAssignmentResponseSchema
>

export const UpdateIpRestrictionResponseSchema = z.object({
  AwsAccountId: z
    .intersection(
      AwsAccountIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the Amazon Web Services account that contains the IP rules.',
        }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request. ' }),
    )
    .exactOptional(),
})

export type UpdateIpRestrictionResponseSchema = z.infer<typeof UpdateIpRestrictionResponseSchema>

export const UpdatePublicSharingSettingsResponseSchema = z.object({
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdatePublicSharingSettingsResponseSchema = z.infer<
  typeof UpdatePublicSharingSettingsResponseSchema
>

export const UpdateRefreshScheduleResponseSchema = z.object({
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  ScheduleId: z
    .intersection(StringSchema, z.any().meta({ description: 'The ID of the refresh schedule.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the refresh schedule.' }),
    )
    .exactOptional(),
})

export type UpdateRefreshScheduleResponseSchema = z.infer<
  typeof UpdateRefreshScheduleResponseSchema
>

export const UpdateTemplateResponseSchema = z.object({
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the template.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the template.' }),
    )
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the template, including the version information of the first version.',
        }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The creation status of the template.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateTemplateResponseSchema = z.infer<typeof UpdateTemplateResponseSchema>

export const UpdateTemplateAliasResponseSchema = z.object({
  TemplateAlias: z
    .intersection(TemplateAliasSchema, z.any().meta({ description: 'The template alias.' }))
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateTemplateAliasResponseSchema = z.infer<typeof UpdateTemplateAliasResponseSchema>

export const UpdateTemplatePermissionsResponseSchema = z.object({
  TemplateId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the template.' }),
    )
    .exactOptional(),
  TemplateArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the template.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions to be set on the template.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateTemplatePermissionsResponseSchema = z.infer<
  typeof UpdateTemplatePermissionsResponseSchema
>

export const UpdateThemeResponseSchema = z.object({
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the theme.' }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) for the theme.' }),
    )
    .exactOptional(),
  VersionArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) for the new version of the theme.' }),
    )
    .exactOptional(),
  CreationStatus: z
    .intersection(
      ResourceStatusSchema,
      z.any().meta({ description: 'The creation status of the theme.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateThemeResponseSchema = z.infer<typeof UpdateThemeResponseSchema>

export const UpdateThemeAliasResponseSchema = z.object({
  ThemeAlias: z
    .intersection(
      ThemeAliasSchema,
      z.any().meta({ description: 'Information about the theme alias.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
})

export type UpdateThemeAliasResponseSchema = z.infer<typeof UpdateThemeAliasResponseSchema>

export const UpdateThemePermissionsResponseSchema = z.object({
  ThemeId: z
    .intersection(
      ShortRestrictiveResourceIdSchema,
      z.any().meta({ description: 'The ID for the theme.' }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the theme.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'The resulting list of resource permissions for the theme.' }),
    )
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateThemePermissionsResponseSchema = z.infer<
  typeof UpdateThemePermissionsResponseSchema
>

export const UpdateUserResponseSchema = z.object({
  User: z
    .intersection(UserSchema, z.any().meta({ description: 'The Amazon QuickSight user.' }))
    .exactOptional(),
  RequestId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The Amazon Web Services request ID for this operation.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      StatusCodeSchema,
      z.any().meta({ description: 'The HTTP status of the request.' }),
    )
    .exactOptional(),
})

export type UpdateUserResponseSchema = z.infer<typeof UpdateUserResponseSchema>

export const AdditionalDashboardIdListSchema = z
  .array(ShortRestrictiveResourceIdSchema)
  .min(1)
  .max(20)

export type AdditionalDashboardIdListSchema = z.infer<typeof AdditionalDashboardIdListSchema>

export const AnalysisSearchFilterListSchema = z.array(AnalysisSearchFilterSchema).length(1)

export type AnalysisSearchFilterListSchema = z.infer<typeof AnalysisSearchFilterListSchema>

export const AnalysisSourceEntitySchema = z
  .object({
    SourceTemplate: z
      .intersection(
        AnalysisSourceTemplateSchema,
        z.any().meta({ description: 'The source template for the source entity of the analysis.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The source entity of an analysis.' })

export type AnalysisSourceEntitySchema = z.infer<typeof AnalysisSourceEntitySchema>

export const AnonymousUserEmbeddingExperienceConfigurationSchema = z
  .object({
    Dashboard: z
      .intersection(
        AnonymousUserDashboardEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The type of embedding experience. In this case, Amazon QuickSight dashboards.',
          }),
      )
      .exactOptional(),
    DashboardVisual: z
      .intersection(
        AnonymousUserDashboardVisualEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The type of embedding experience. In this case, Amazon QuickSight visuals.',
          }),
      )
      .exactOptional(),
    QSearchBar: z
      .intersection(
        AnonymousUserQSearchBarEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The Q search bar that you want to use for anonymous user embedding.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The type of experience you want to embed. For anonymous users, you can embed Amazon QuickSight dashboards.',
  })

export type AnonymousUserEmbeddingExperienceConfigurationSchema = z.infer<
  typeof AnonymousUserEmbeddingExperienceConfigurationSchema
>

export const ArnListSchema = z.array(ArnSchema)

export type ArnListSchema = z.infer<typeof ArnListSchema>

export const AuthenticationMethodOptionSchema = z.enum([
  'IAM_AND_QUICKSIGHT',
  'IAM_ONLY',
  'ACTIVE_DIRECTORY',
])

export type AuthenticationMethodOptionSchema = z.infer<typeof AuthenticationMethodOptionSchema>

export const AwsAndAccountIdSchema = z.string().regex(/^(aws|[0-9]{12})$/)

export type AwsAndAccountIdSchema = z.infer<typeof AwsAndAccountIdSchema>

export const CIDRSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/(3[0-2]|[1-2][0-9]|[1-9]))$/,
  )

export type CIDRSchema = z.infer<typeof CIDRSchema>

export const CancelIngestionRequestSchema = z.object({})

export type CancelIngestionRequestSchema = z.infer<typeof CancelIngestionRequestSchema>

export const CreateAccountCustomizationRequestSchema = z.object({
  AccountCustomization: z.intersection(
    AccountCustomizationSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon QuickSight customizations you\'re adding in the current Amazon Web Services Region. You can add these to an Amazon Web Services account and a QuickSight namespace. </p> <p>For example, you can add a default theme by setting <code>AccountCustomization</code> to the midnight theme: <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight::aws:theme/MIDNIGHT" }</code>. Or, you can add a custom theme by specifying <code>"AccountCustomization": { "DefaultTheme": "arn:aws:quicksight:us-west-2:111122223333:theme/bdb844d0-0fe9-4d9d-b520-0fe602d93639" }</code>. </p>',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'A list of the tags that you want to attach to this resource.' }),
    )
    .exactOptional(),
})

export type CreateAccountCustomizationRequestSchema = z.infer<
  typeof CreateAccountCustomizationRequestSchema
>

export const GroupsListSchema = z.array(StringSchema)

export type GroupsListSchema = z.infer<typeof GroupsListSchema>

export const CreateAccountSubscriptionRequestSchema = z.object({
  Edition: z.intersection(
    EditionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The edition of Amazon QuickSight that you want your account to have. Currently, you can choose from <code>ENTERPRISE</code> or <code>ENTERPRISE_AND_Q</code>.</p> <p>If you choose <code>ENTERPRISE_AND_Q</code>, the following parameters are required:</p> <ul> <li> <p> <code>FirstName</code> </p> </li> <li> <p> <code>LastName</code> </p> </li> <li> <p> <code>EmailAddress</code> </p> </li> <li> <p> <code>ContactNumber</code> </p> </li> </ul>',
      }),
  ),
  AuthenticationMethod: z.intersection(
    AuthenticationMethodOptionSchema,
    z
      .any()
      .meta({
        description:
          '<p>The method that you want to use to authenticate your Amazon QuickSight account. Currently, the valid values for this parameter are <code>IAM_AND_QUICKSIGHT</code>, <code>IAM_ONLY</code>, and <code>ACTIVE_DIRECTORY</code>.</p> <p>If you choose <code>ACTIVE_DIRECTORY</code>, provide an <code>ActiveDirectoryName</code> and an <code>AdminGroup</code> associated with your Active Directory.</p>',
      }),
  ),
  AccountName: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          "The name of your Amazon QuickSight account. This name is unique over all of Amazon Web Services, and it appears only when users sign in. You can't change <code>AccountName</code> value after the Amazon QuickSight account is created.",
      }),
  ),
  NotificationEmail: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon QuickSight account or Amazon QuickSight subscription.',
      }),
  ),
  ActiveDirectoryName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  Realm: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The realm of the Active Directory that is associated with your Amazon QuickSight account. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  DirectoryId: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the Active Directory that is associated with your Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  AdminGroup: z
    .intersection(
      GroupsListSchema,
      z
        .any()
        .meta({
          description:
            'The admin group associated with your Active Directory. This field is required if <code>ACTIVE_DIRECTORY</code> is the selected authentication method of the new Amazon QuickSight account. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        }),
    )
    .exactOptional(),
  AuthorGroup: z
    .intersection(
      GroupsListSchema,
      z
        .any()
        .meta({
          description:
            'The author group associated with your Active Directory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the Amazon QuickSight User Guide.',
        }),
    )
    .exactOptional(),
  ReaderGroup: z
    .intersection(
      GroupsListSchema,
      z
        .any()
        .meta({
          description:
            'The reader group associated with your Active Direcrtory. For more information about using Active Directory in Amazon QuickSight, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/aws-directory-service.html">Using Active Directory with Amazon QuickSight Enterprise Edition</a> in the <i>Amazon QuickSight User Guide</i>.',
        }),
    )
    .exactOptional(),
  FirstName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The first name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  LastName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The last name of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  EmailAddress: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The email address of the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
  ContactNumber: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A 10-digit phone number for the author of the Amazon QuickSight account to use for future communications. This field is required if <code>ENTERPPRISE_AND_Q</code> is the selected edition of the new Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
})

export type CreateAccountSubscriptionRequestSchema = z.infer<
  typeof CreateAccountSubscriptionRequestSchema
>

export const ParametersSchema = z
  .object({
    StringParameters: z
      .intersection(
        StringParameterListSchema,
        z.any().meta({ description: 'The parameters that have a data type of string.' }),
      )
      .exactOptional(),
    IntegerParameters: z
      .intersection(
        IntegerParameterListSchema,
        z.any().meta({ description: 'The parameters that have a data type of integer.' }),
      )
      .exactOptional(),
    DecimalParameters: z
      .intersection(
        DecimalParameterListSchema,
        z.any().meta({ description: 'The parameters that have a data type of decimal.' }),
      )
      .exactOptional(),
    DateTimeParameters: z
      .intersection(
        DateTimeParameterListSchema,
        z.any().meta({ description: 'The parameters that have a data type of date-time.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "A list of Amazon QuickSight parameters and the list's override values." })

export type ParametersSchema = z.infer<typeof ParametersSchema>

export const CreateAnalysisRequestSchema = z.object({
  Name: z.intersection(
    AnalysisNameSchema,
    z
      .any()
      .meta({
        description:
          "A descriptive name for the analysis that you're creating. This name displays for the analysis in the Amazon QuickSight console. ",
      }),
  ),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that describes the principals and the resource-level permissions on an analysis. You can use the <code>Permissions</code> structure to grant permissions by providing a list of Identity and Access Management (IAM) action information for each principal listed by Amazon Resource Name (ARN). </p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        }),
    )
    .exactOptional(),
  SourceEntity: z
    .intersection(
      AnalysisSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            "<p>A source entity to use for the analysis that you're creating. This metadata structure contains details that describe a source template and one or more datasets.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the analysis.',
        }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      AnalysisDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAnalysisRequestSchema = z.infer<typeof CreateAnalysisRequestSchema>

export const DashboardSourceEntitySchema = z
  .object({
    SourceTemplate: z
      .intersection(
        DashboardSourceTemplateSchema,
        z.any().meta({ description: 'Source template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Dashboard source entity.' })

export type DashboardSourceEntitySchema = z.infer<typeof DashboardSourceEntitySchema>

export const CreateDashboardRequestSchema = z.object({
  Name: z.intersection(
    DashboardNameSchema,
    z.any().meta({ description: 'The display name of the dashboard.' }),
  ),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters for the creation of the dashboard, which you want to use to override the default settings. A dashboard can have any type of parameters, and some parameters might accept multiple values. ',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that contains the permissions of the dashboard. You can use this structure for granting permissions by providing a list of IAM action information for each principal ARN. </p> <p>To specify no permissions, omit the permissions list.</p>',
        }),
    )
    .exactOptional(),
  SourceEntity: z
    .intersection(
      DashboardSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The entity that you are using as a source when you create the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only create a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to create a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code>ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dashboard.',
        }),
    )
    .exactOptional(),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description: 'A description for the first version of the dashboard being created.',
        }),
    )
    .exactOptional(),
  DashboardPublishOptions: z
    .intersection(
      DashboardPublishOptionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that is used in the source entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      DashboardVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateDashboardRequestSchema = z.infer<typeof CreateDashboardRequestSchema>

export const CreateDataSetRequestSchema = z.object({
  DataSetId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'An ID for the dataset that you want to create. This ID is unique per Amazon Web Services Region for each Amazon Web Services account.',
      }),
  ),
  Name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The display name for the dataset.' }),
  ),
  PhysicalTableMap: z.intersection(
    PhysicalTableMapSchema,
    z
      .any()
      .meta({
        description:
          'Declares the physical tables that are available in the underlying data sources.',
      }),
  ),
  LogicalTableMap: z
    .intersection(
      LogicalTableMapSchema,
      z
        .any()
        .meta({
          description:
            'Configures the combination and transformation of the data from the physical tables.',
        }),
    )
    .exactOptional(),
  ImportMode: z.intersection(
    DataSetImportModeSchema,
    z.any().meta({ description: 'Indicates whether you want to import the data into SPICE.' }),
  ),
  ColumnGroups: z
    .intersection(
      ColumnGroupListSchema,
      z
        .any()
        .meta({
          description:
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        }),
    )
    .exactOptional(),
  FieldFolders: z
    .intersection(
      FieldFolderMapSchema,
      z
        .any()
        .meta({
          description: 'The folder that contains fields and nested subfolders for your dataset.',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions on the dataset.' }),
    )
    .exactOptional(),
  RowLevelPermissionDataSet: z
    .intersection(
      RowLevelPermissionDataSetSchema,
      z
        .any()
        .meta({
          description: 'The row-level security configuration for the data that you want to create.',
        }),
    )
    .exactOptional(),
  RowLevelPermissionTagConfiguration: z
    .intersection(
      RowLevelPermissionTagConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        }),
    )
    .exactOptional(),
  ColumnLevelPermissionRules: z
    .intersection(
      ColumnLevelPermissionRuleListSchema,
      z
        .any()
        .meta({
          description:
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the dataset.',
        }),
    )
    .exactOptional(),
  DataSetUsageConfiguration: DataSetUsageConfigurationSchema.exactOptional(),
})

export type CreateDataSetRequestSchema = z.infer<typeof CreateDataSetRequestSchema>

export const DataSourceCredentialsSchema = z
  .object({
    CredentialPair: z
      .intersection(
        CredentialPairSchema,
        z
          .any()
          .meta({
            description:
              'Credential pair. For more information, see <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CredentialPair.html">CredentialPair</a> </code>.',
          }),
      )
      .exactOptional(),
    CopySourceArn: z
      .intersection(
        CopySourceArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a data source that has the credential pair that you want to use. When <code>CopySourceArn</code> is not null, the credential pair from the data source in the ARN is used as the credentials for the <code>DataSourceCredentials</code> structure.',
          }),
      )
      .exactOptional(),
    SecretArn: z
      .intersection(
        SecretArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the secret associated with the data source in Amazon Secrets Manager.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Data source credentials. This is a variant type structure. For this structure to be valid, only one of the attributes can be non-null.',
  })

export type DataSourceCredentialsSchema = z.infer<typeof DataSourceCredentialsSchema>

export const CreateDataSourceRequestSchema = z.object({
  DataSourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'An ID for the data source. This ID is unique per Amazon Web Services Region for each Amazon Web Services account. ',
      }),
  ),
  Name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'A display name for the data source.' }),
  ),
  Type: z.intersection(
    DataSourceTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>The type of the data source. To return a list of all data sources, use <code>ListDataSources</code>.</p> <p>Use <code>AMAZON_ELASTICSEARCH</code> for Amazon OpenSearch Service.</p>',
      }),
  ),
  DataSourceParameters: z
    .intersection(
      DataSourceParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        }),
    )
    .exactOptional(),
  Credentials: z
    .intersection(
      DataSourceCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'The credentials Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions on the data source.' }),
    )
    .exactOptional(),
  VpcConnectionProperties: z
    .intersection(
      VpcConnectionPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        }),
    )
    .exactOptional(),
  SslProperties: z
    .intersection(
      SslPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the data source.',
        }),
    )
    .exactOptional(),
})

export type CreateDataSourceRequestSchema = z.infer<typeof CreateDataSourceRequestSchema>

export const CreateFolderMembershipRequestSchema = z.object({})

export type CreateFolderMembershipRequestSchema = z.infer<
  typeof CreateFolderMembershipRequestSchema
>

export const CreateFolderRequestSchema = z.object({
  Name: z
    .intersection(FolderNameSchema, z.any().meta({ description: 'The name of the folder.' }))
    .exactOptional(),
  FolderType: z
    .intersection(
      FolderTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of folder. By default, <code>folderType</code> is <code>SHARED</code>.',
        }),
    )
    .exactOptional(),
  ParentFolderArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) for the parent folder.</p> <p> <code>ParentFolderArn</code> can be null. An empty <code>parentFolderArn</code> creates a root-level folder.</p>',
        }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A structure that describes the principals and the resource-level permissions of a folder.</p> <p>To specify no permissions, omit <code>Permissions</code>.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(TagListSchema, z.any().meta({ description: 'Tags for the folder.' }))
    .exactOptional(),
})

export type CreateFolderRequestSchema = z.infer<typeof CreateFolderRequestSchema>

export const CreateGroupMembershipRequestSchema = z.object({})

export type CreateGroupMembershipRequestSchema = z.infer<typeof CreateGroupMembershipRequestSchema>

export const CreateGroupRequestSchema = z
  .object({
    GroupName: z.intersection(
      GroupNameSchema,
      z.any().meta({ description: 'A name for the group that you want to create.' }),
    ),
    Description: z
      .intersection(
        GroupDescriptionSchema,
        z.any().meta({ description: 'A description for the group that you want to create.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The request object for this operation. ' })

export type CreateGroupRequestSchema = z.infer<typeof CreateGroupRequestSchema>

export const CreateIAMPolicyAssignmentRequestSchema = z.object({
  AssignmentName: z.intersection(
    IAMPolicyAssignmentNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the assignment, also called a rule. It must be unique within an Amazon Web Services account.',
      }),
  ),
  AssignmentStatus: z.intersection(
    AssignmentStatusSchema,
    z
      .any()
      .meta({
        description:
          "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
      }),
  ),
  PolicyArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        }),
    )
    .exactOptional(),
  Identities: z
    .intersection(
      IdentityMapSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        }),
    )
    .exactOptional(),
})

export type CreateIAMPolicyAssignmentRequestSchema = z.infer<
  typeof CreateIAMPolicyAssignmentRequestSchema
>

export const CreateIngestionRequestSchema = z.object({
  IngestionType: z
    .intersection(
      IngestionTypeSchema,
      z.any().meta({ description: 'The type of ingestion that you want to create.' }),
    )
    .exactOptional(),
})

export type CreateIngestionRequestSchema = z.infer<typeof CreateIngestionRequestSchema>

export const CreateNamespaceRequestSchema = z.object({
  Namespace: z.intersection(
    NamespaceSchema,
    z.any().meta({ description: 'The name that you want to use to describe the new namespace.' }),
  ),
  IdentityStore: z.intersection(
    IdentityStoreSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the type of your user identity directory. Currently, this supports users with an identity type of <code>QUICKSIGHT</code>.',
      }),
  ),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            "The tags that you want to associate with the namespace that you're creating.",
        }),
    )
    .exactOptional(),
})

export type CreateNamespaceRequestSchema = z.infer<typeof CreateNamespaceRequestSchema>

export const CreateRefreshScheduleRequestSchema = z.object({
  Schedule: z.intersection(
    RefreshScheduleSchema,
    z.any().meta({ description: 'The refresh schedule.' }),
  ),
})

export type CreateRefreshScheduleRequestSchema = z.infer<typeof CreateRefreshScheduleRequestSchema>

export const CreateTemplateAliasRequestSchema = z.object({
  TemplateVersionNumber: z.intersection(
    VersionNumberSchema,
    z.any().meta({ description: 'The version number of the template.' }),
  ),
})

export type CreateTemplateAliasRequestSchema = z.infer<typeof CreateTemplateAliasRequestSchema>

export const TemplateSourceEntitySchema = z
  .object({
    SourceAnalysis: z
      .intersection(
        TemplateSourceAnalysisSchema,
        z.any().meta({ description: 'The source analysis, if it is based on an analysis.' }),
      )
      .exactOptional(),
    SourceTemplate: z
      .intersection(
        TemplateSourceTemplateSchema,
        z.any().meta({ description: 'The source template, if it is based on an template.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The source entity of the template.' })

export type TemplateSourceEntitySchema = z.infer<typeof TemplateSourceEntitySchema>

export const CreateTemplateRequestSchema = z.object({
  Name: z
    .intersection(
      TemplateNameSchema,
      z.any().meta({ description: 'A display name for the template.' }),
    )
    .exactOptional(),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions to be set on the template. ' }),
    )
    .exactOptional(),
  SourceEntity: z
    .intersection(
      TemplateSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            "<p>The entity that you are using as a source when you create the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
        }),
    )
    .exactOptional(),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the current template version being created. This API operation creates the first version of the template. Every time <code>UpdateTemplate</code> is called, a new version is created. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      TemplateVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p> <p>Either a <code>SourceEntity</code> or a <code>Definition</code> must be provided in order for the request to be valid.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateTemplateRequestSchema = z.infer<typeof CreateTemplateRequestSchema>

export const CreateThemeAliasRequestSchema = z.object({
  ThemeVersionNumber: z.intersection(
    VersionNumberSchema,
    z.any().meta({ description: 'The version number of the theme.' }),
  ),
})

export type CreateThemeAliasRequestSchema = z.infer<typeof CreateThemeAliasRequestSchema>

export const CreateThemeRequestSchema = z.object({
  Name: z.intersection(
    ThemeNameSchema,
    z.any().meta({ description: 'A display name for the theme.' }),
  ),
  BaseThemeId: z.intersection(
    ShortRestrictiveResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the theme that a custom theme will inherit from. All themes inherit from one of the starting themes defined by Amazon QuickSight. For a list of the starting themes, use <code>ListThemes</code> or choose <b>Themes</b> from within an analysis. ',
      }),
  ),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "A description of the first version of the theme that you're creating. Every time <code>UpdateTheme</code> is called, a new version is created. Each version of the theme has a description of the version in the <code>VersionDescription</code> field.",
        }),
    )
    .exactOptional(),
  Configuration: z.intersection(
    ThemeConfigurationSchema,
    z
      .any()
      .meta({
        description: 'The theme configuration, which contains the theme display properties.',
      }),
  ),
  Permissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description: 'A valid grouping of resource permissions to apply to the new theme. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagListSchema,
      z
        .any()
        .meta({
          description:
            'A map of the key-value pairs for the resource tag or tags that you want to add to the resource.',
        }),
    )
    .exactOptional(),
})

export type CreateThemeRequestSchema = z.infer<typeof CreateThemeRequestSchema>

export const DashboardSearchFilterListSchema = z.array(DashboardSearchFilterSchema).length(1)

export type DashboardSearchFilterListSchema = z.infer<typeof DashboardSearchFilterListSchema>

export const DataSetSearchFilterListSchema = z.array(DataSetSearchFilterSchema).length(1)

export type DataSetSearchFilterListSchema = z.infer<typeof DataSetSearchFilterListSchema>

export const DataSourceSearchFilterListSchema = z.array(DataSourceSearchFilterSchema).length(1)

export type DataSourceSearchFilterListSchema = z.infer<typeof DataSourceSearchFilterListSchema>

export const DeleteAccountCustomizationRequestSchema = z.object({})

export type DeleteAccountCustomizationRequestSchema = z.infer<
  typeof DeleteAccountCustomizationRequestSchema
>

export const DeleteAccountSubscriptionRequestSchema = z.object({})

export type DeleteAccountSubscriptionRequestSchema = z.infer<
  typeof DeleteAccountSubscriptionRequestSchema
>

export const RecoveryWindowInDaysSchema = z.int().min(7).max(30)

export type RecoveryWindowInDaysSchema = z.infer<typeof RecoveryWindowInDaysSchema>

export const DeleteAnalysisRequestSchema = z.object({})

export type DeleteAnalysisRequestSchema = z.infer<typeof DeleteAnalysisRequestSchema>

export const DeleteDashboardRequestSchema = z.object({})

export type DeleteDashboardRequestSchema = z.infer<typeof DeleteDashboardRequestSchema>

export const DeleteDataSetRefreshPropertiesRequestSchema = z.object({})

export type DeleteDataSetRefreshPropertiesRequestSchema = z.infer<
  typeof DeleteDataSetRefreshPropertiesRequestSchema
>

export const DeleteDataSetRequestSchema = z.object({})

export type DeleteDataSetRequestSchema = z.infer<typeof DeleteDataSetRequestSchema>

export const DeleteDataSourceRequestSchema = z.object({})

export type DeleteDataSourceRequestSchema = z.infer<typeof DeleteDataSourceRequestSchema>

export const DeleteFolderMembershipRequestSchema = z.object({})

export type DeleteFolderMembershipRequestSchema = z.infer<
  typeof DeleteFolderMembershipRequestSchema
>

export const DeleteFolderRequestSchema = z.object({})

export type DeleteFolderRequestSchema = z.infer<typeof DeleteFolderRequestSchema>

export const DeleteGroupMembershipRequestSchema = z.object({})

export type DeleteGroupMembershipRequestSchema = z.infer<typeof DeleteGroupMembershipRequestSchema>

export const DeleteGroupRequestSchema = z.object({})

export type DeleteGroupRequestSchema = z.infer<typeof DeleteGroupRequestSchema>

export const DeleteIAMPolicyAssignmentRequestSchema = z.object({})

export type DeleteIAMPolicyAssignmentRequestSchema = z.infer<
  typeof DeleteIAMPolicyAssignmentRequestSchema
>

export const DeleteNamespaceRequestSchema = z.object({})

export type DeleteNamespaceRequestSchema = z.infer<typeof DeleteNamespaceRequestSchema>

export const DeleteRefreshScheduleRequestSchema = z.object({})

export type DeleteRefreshScheduleRequestSchema = z.infer<typeof DeleteRefreshScheduleRequestSchema>

export const DeleteTemplateAliasRequestSchema = z.object({})

export type DeleteTemplateAliasRequestSchema = z.infer<typeof DeleteTemplateAliasRequestSchema>

export const DeleteTemplateRequestSchema = z.object({})

export type DeleteTemplateRequestSchema = z.infer<typeof DeleteTemplateRequestSchema>

export const DeleteThemeAliasRequestSchema = z.object({})

export type DeleteThemeAliasRequestSchema = z.infer<typeof DeleteThemeAliasRequestSchema>

export const DeleteThemeRequestSchema = z.object({})

export type DeleteThemeRequestSchema = z.infer<typeof DeleteThemeRequestSchema>

export const DeleteUserByPrincipalIdRequestSchema = z.object({}).meta({ description: '<p/>' })

export type DeleteUserByPrincipalIdRequestSchema = z.infer<
  typeof DeleteUserByPrincipalIdRequestSchema
>

export const DeleteUserRequestSchema = z.object({})

export type DeleteUserRequestSchema = z.infer<typeof DeleteUserRequestSchema>

export const Boolean2Schema = z.boolean()

export type Boolean2Schema = z.infer<typeof Boolean2Schema>

export const DescribeAccountCustomizationRequestSchema = z.object({})

export type DescribeAccountCustomizationRequestSchema = z.infer<
  typeof DescribeAccountCustomizationRequestSchema
>

export const DescribeAccountSettingsRequestSchema = z.object({})

export type DescribeAccountSettingsRequestSchema = z.infer<
  typeof DescribeAccountSettingsRequestSchema
>

export const DescribeAccountSubscriptionRequestSchema = z.object({})

export type DescribeAccountSubscriptionRequestSchema = z.infer<
  typeof DescribeAccountSubscriptionRequestSchema
>

export const DescribeAnalysisDefinitionRequestSchema = z.object({})

export type DescribeAnalysisDefinitionRequestSchema = z.infer<
  typeof DescribeAnalysisDefinitionRequestSchema
>

export const DescribeAnalysisPermissionsRequestSchema = z.object({})

export type DescribeAnalysisPermissionsRequestSchema = z.infer<
  typeof DescribeAnalysisPermissionsRequestSchema
>

export const DescribeAnalysisRequestSchema = z.object({})

export type DescribeAnalysisRequestSchema = z.infer<typeof DescribeAnalysisRequestSchema>

export const DescribeDashboardDefinitionRequestSchema = z.object({})

export type DescribeDashboardDefinitionRequestSchema = z.infer<
  typeof DescribeDashboardDefinitionRequestSchema
>

export const DescribeDashboardPermissionsRequestSchema = z.object({})

export type DescribeDashboardPermissionsRequestSchema = z.infer<
  typeof DescribeDashboardPermissionsRequestSchema
>

export const DescribeDashboardRequestSchema = z.object({})

export type DescribeDashboardRequestSchema = z.infer<typeof DescribeDashboardRequestSchema>

export const DescribeDataSetPermissionsRequestSchema = z.object({})

export type DescribeDataSetPermissionsRequestSchema = z.infer<
  typeof DescribeDataSetPermissionsRequestSchema
>

export const DescribeDataSetRefreshPropertiesRequestSchema = z.object({})

export type DescribeDataSetRefreshPropertiesRequestSchema = z.infer<
  typeof DescribeDataSetRefreshPropertiesRequestSchema
>

export const DescribeDataSetRequestSchema = z.object({})

export type DescribeDataSetRequestSchema = z.infer<typeof DescribeDataSetRequestSchema>

export const DescribeDataSourcePermissionsRequestSchema = z.object({})

export type DescribeDataSourcePermissionsRequestSchema = z.infer<
  typeof DescribeDataSourcePermissionsRequestSchema
>

export const DescribeDataSourceRequestSchema = z.object({})

export type DescribeDataSourceRequestSchema = z.infer<typeof DescribeDataSourceRequestSchema>

export const DescribeFolderPermissionsRequestSchema = z.object({})

export type DescribeFolderPermissionsRequestSchema = z.infer<
  typeof DescribeFolderPermissionsRequestSchema
>

export const DescribeFolderRequestSchema = z.object({})

export type DescribeFolderRequestSchema = z.infer<typeof DescribeFolderRequestSchema>

export const DescribeFolderResolvedPermissionsRequestSchema = z.object({})

export type DescribeFolderResolvedPermissionsRequestSchema = z.infer<
  typeof DescribeFolderResolvedPermissionsRequestSchema
>

export const DescribeGroupMembershipRequestSchema = z.object({})

export type DescribeGroupMembershipRequestSchema = z.infer<
  typeof DescribeGroupMembershipRequestSchema
>

export const DescribeGroupRequestSchema = z.object({})

export type DescribeGroupRequestSchema = z.infer<typeof DescribeGroupRequestSchema>

export const DescribeIAMPolicyAssignmentRequestSchema = z.object({})

export type DescribeIAMPolicyAssignmentRequestSchema = z.infer<
  typeof DescribeIAMPolicyAssignmentRequestSchema
>

export const DescribeIngestionRequestSchema = z.object({})

export type DescribeIngestionRequestSchema = z.infer<typeof DescribeIngestionRequestSchema>

export const DescribeIpRestrictionRequestSchema = z.object({})

export type DescribeIpRestrictionRequestSchema = z.infer<typeof DescribeIpRestrictionRequestSchema>

export const DescribeNamespaceRequestSchema = z.object({})

export type DescribeNamespaceRequestSchema = z.infer<typeof DescribeNamespaceRequestSchema>

export const DescribeRefreshScheduleRequestSchema = z.object({})

export type DescribeRefreshScheduleRequestSchema = z.infer<
  typeof DescribeRefreshScheduleRequestSchema
>

export const DescribeTemplateAliasRequestSchema = z.object({})

export type DescribeTemplateAliasRequestSchema = z.infer<typeof DescribeTemplateAliasRequestSchema>

export const DescribeTemplateDefinitionRequestSchema = z.object({})

export type DescribeTemplateDefinitionRequestSchema = z.infer<
  typeof DescribeTemplateDefinitionRequestSchema
>

export const DescribeTemplatePermissionsRequestSchema = z.object({})

export type DescribeTemplatePermissionsRequestSchema = z.infer<
  typeof DescribeTemplatePermissionsRequestSchema
>

export const DescribeTemplateRequestSchema = z.object({})

export type DescribeTemplateRequestSchema = z.infer<typeof DescribeTemplateRequestSchema>

export const DescribeThemeAliasRequestSchema = z.object({})

export type DescribeThemeAliasRequestSchema = z.infer<typeof DescribeThemeAliasRequestSchema>

export const DescribeThemePermissionsRequestSchema = z.object({})

export type DescribeThemePermissionsRequestSchema = z.infer<
  typeof DescribeThemePermissionsRequestSchema
>

export const DescribeThemeRequestSchema = z.object({})

export type DescribeThemeRequestSchema = z.infer<typeof DescribeThemeRequestSchema>

export const DescribeUserRequestSchema = z.object({})

export type DescribeUserRequestSchema = z.infer<typeof DescribeUserRequestSchema>

export const EmbeddingIdentityTypeSchema = z.enum(['IAM', 'QUICKSIGHT', 'ANONYMOUS'])

export type EmbeddingIdentityTypeSchema = z.infer<typeof EmbeddingIdentityTypeSchema>

export const EntryPointSchema = z.string().min(1).max(1000)

export type EntryPointSchema = z.infer<typeof EntryPointSchema>

export const FieldFolderPathSchema = z.string().min(1).max(1000)

export type FieldFolderPathSchema = z.infer<typeof FieldFolderPathSchema>

export const FolderSearchFilterListSchema = z.array(FolderSearchFilterSchema).max(100)

export type FolderSearchFilterListSchema = z.infer<typeof FolderSearchFilterListSchema>

export const SessionLifetimeInMinutesSchema = z.int().min(15).max(600)

export type SessionLifetimeInMinutesSchema = z.infer<typeof SessionLifetimeInMinutesSchema>

export const SessionTagListSchema = z.array(SessionTagSchema).min(1).max(50)

export type SessionTagListSchema = z.infer<typeof SessionTagListSchema>

export const StringListSchema = z.array(StringSchema)

export type StringListSchema = z.infer<typeof StringListSchema>

export const GenerateEmbedUrlForAnonymousUserRequestSchema = z.object({
  SessionLifetimeInMinutes: z
    .intersection(
      SessionLifetimeInMinutesSchema,
      z
        .any()
        .meta({
          description:
            'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        }),
    )
    .exactOptional(),
  Namespace: z.intersection(
    NamespaceSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon QuickSight namespace that the anonymous user virtually belongs to. If you are not using an Amazon QuickSight custom namespace, set this to <code>default</code>.',
      }),
  ),
  SessionTags: z
    .intersection(
      SessionTagListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The session tags used for row-level security. Before you use this parameter, make sure that you have configured the relevant datasets using the <code>DataSet$RowLevelPermissionTagConfiguration</code> parameter so that session tags can be used to provide row-level security.</p> <p>These are not the tags used for the Amazon Web Services resource tagging feature. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-rls-tags.html">Using Row-Level Security (RLS) with Tags</a>in the <i>Amazon QuickSight User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  AuthorizedResourceArns: z.intersection(
    ArnListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARNs) for the Amazon QuickSight resources that the user is authorized to access during the lifetime of the session. If you choose <code>Dashboard</code> embedding experience, pass the list of dashboard ARNs in the account that you want the user to be able to view. Currently, you can pass up to 25 dashboard ARNs in each API call.',
      }),
  ),
  ExperienceConfiguration: z.intersection(
    AnonymousUserEmbeddingExperienceConfigurationSchema,
    z.any().meta({ description: 'The configuration of the experience that you are embedding.' }),
  ),
  AllowedDomains: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type GenerateEmbedUrlForAnonymousUserRequestSchema = z.infer<
  typeof GenerateEmbedUrlForAnonymousUserRequestSchema
>

export const RegisteredUserEmbeddingExperienceConfigurationSchema = z
  .object({
    Dashboard: z
      .intersection(
        RegisteredUserDashboardEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The configuration details for providing a dashboard embedding experience.',
          }),
      )
      .exactOptional(),
    QuickSightConsole: z
      .intersection(
        RegisteredUserQuickSightConsoleEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration details for providing each Amazon QuickSight console embedding experience. This can be used along with custom permissions to restrict access to certain features. For more information, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> in the <i>Amazon QuickSight User Guide</i>.</p> <p>Use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_GenerateEmbedUrlForRegisteredUser.html">GenerateEmbedUrlForRegisteredUser</a> </code> where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who accesses an embedded Amazon QuickSight console needs to belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> API operation. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_RegisterUser.html">RegisterUser</a> </code> API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the <i>Amazon QuickSight User Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedded-analytics-full-console-for-authenticated-users.html">Embedding the Full Functionality of the Amazon QuickSight Console for Authenticated Users</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/quicksight/latest/user/customizing-permissions-to-the-quicksight-console.html">Customizing Access to the Amazon QuickSight Console</a> </p> </li> </ul> <p>For more information about the high-level steps for embedding and for an interactive demo of the ways you can customize embedding, visit the <a href="https://docs.aws.amazon.com/quicksight/latest/user/quicksight-dev-portal.html">Amazon QuickSight Developer Portal</a>.</p>',
          }),
      )
      .exactOptional(),
    QSearchBar: z
      .intersection(
        RegisteredUserQSearchBarEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration details for embedding the Q search bar.</p> <p>For more information about embedding the Q search bar, see <a href="https://docs.aws.amazon.com/quicksight/latest/user/embedding-overview.html">Embedding Overview</a> in the <i>Amazon QuickSight User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    DashboardVisual: z
      .intersection(
        RegisteredUserDashboardVisualEmbeddingConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'The type of embedding experience. In this case, Amazon QuickSight visuals.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>The type of experience you want to embed. For registered users, you can embed Amazon QuickSight dashboards or the Amazon QuickSight console.</p> <note> <p>Exactly one of the experience configurations is required. You can choose <code>Dashboard</code> or <code>QuickSightConsole</code>. You cannot choose more than one experience configuration.</p> </note>',
  })

export type RegisteredUserEmbeddingExperienceConfigurationSchema = z.infer<
  typeof RegisteredUserEmbeddingExperienceConfigurationSchema
>

export const GenerateEmbedUrlForRegisteredUserRequestSchema = z.object({
  SessionLifetimeInMinutes: z
    .intersection(
      SessionLifetimeInMinutesSchema,
      z
        .any()
        .meta({
          description:
            'How many minutes the session is valid. The session lifetime must be in [15-600] minutes range.',
        }),
    )
    .exactOptional(),
  UserArn: z.intersection(
    ArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name for the registered user.' }),
  ),
  ExperienceConfiguration: z.intersection(
    RegisteredUserEmbeddingExperienceConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'The experience you are embedding. For registered users, you can embed Amazon QuickSight dashboards, Amazon QuickSight visuals, the Amazon QuickSight Q search bar, or the entire Amazon QuickSight console.',
      }),
  ),
  AllowedDomains: z
    .intersection(
      StringListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domains that you want to add to the allow list for access to the generated URL that is then embedded. This optional parameter overrides the static domains that are configured in the Manage QuickSight menu in the Amazon QuickSight console. Instead, it allows only the domains that you include in this parameter. You can list up to three domains or subdomains in each API call.</p> <p>To include all subdomains under a specific domain to the allow list, use <code>*</code>. For example, <code>https://*.sapp.amazon.com</code> includes all subdomains under <code>https://sapp.amazon.com</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type GenerateEmbedUrlForRegisteredUserRequestSchema = z.infer<
  typeof GenerateEmbedUrlForRegisteredUserRequestSchema
>

export const GetDashboardEmbedUrlRequestSchema = z.object({})

export type GetDashboardEmbedUrlRequestSchema = z.infer<typeof GetDashboardEmbedUrlRequestSchema>

export const GetSessionEmbedUrlRequestSchema = z.object({})

export type GetSessionEmbedUrlRequestSchema = z.infer<typeof GetSessionEmbedUrlRequestSchema>

export const GroupSearchFilterListSchema = z.array(GroupSearchFilterSchema).length(1)

export type GroupSearchFilterListSchema = z.infer<typeof GroupSearchFilterListSchema>

export const IngestionMaxResultsSchema = z.int().min(1).max(100)

export type IngestionMaxResultsSchema = z.infer<typeof IngestionMaxResultsSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListAnalysesRequestSchema = z.object({})

export type ListAnalysesRequestSchema = z.infer<typeof ListAnalysesRequestSchema>

export const ListDashboardVersionsRequestSchema = z.object({})

export type ListDashboardVersionsRequestSchema = z.infer<typeof ListDashboardVersionsRequestSchema>

export const ListDashboardsRequestSchema = z.object({})

export type ListDashboardsRequestSchema = z.infer<typeof ListDashboardsRequestSchema>

export const ListDataSetsRequestSchema = z.object({})

export type ListDataSetsRequestSchema = z.infer<typeof ListDataSetsRequestSchema>

export const ListDataSourcesRequestSchema = z.object({})

export type ListDataSourcesRequestSchema = z.infer<typeof ListDataSourcesRequestSchema>

export const ListFolderMembersRequestSchema = z.object({})

export type ListFolderMembersRequestSchema = z.infer<typeof ListFolderMembersRequestSchema>

export const ListFoldersRequestSchema = z.object({})

export type ListFoldersRequestSchema = z.infer<typeof ListFoldersRequestSchema>

export const ListGroupMembershipsRequestSchema = z.object({})

export type ListGroupMembershipsRequestSchema = z.infer<typeof ListGroupMembershipsRequestSchema>

export const ListGroupsRequestSchema = z.object({})

export type ListGroupsRequestSchema = z.infer<typeof ListGroupsRequestSchema>

export const ListIAMPolicyAssignmentsForUserRequestSchema = z.object({})

export type ListIAMPolicyAssignmentsForUserRequestSchema = z.infer<
  typeof ListIAMPolicyAssignmentsForUserRequestSchema
>

export const ListIAMPolicyAssignmentsRequestSchema = z.object({
  AssignmentStatus: z
    .intersection(
      AssignmentStatusSchema,
      z.any().meta({ description: 'The status of the assignments.' }),
    )
    .exactOptional(),
})

export type ListIAMPolicyAssignmentsRequestSchema = z.infer<
  typeof ListIAMPolicyAssignmentsRequestSchema
>

export const ListIngestionsRequestSchema = z.object({})

export type ListIngestionsRequestSchema = z.infer<typeof ListIngestionsRequestSchema>

export const ListNamespacesRequestSchema = z.object({})

export type ListNamespacesRequestSchema = z.infer<typeof ListNamespacesRequestSchema>

export const ListRefreshSchedulesRequestSchema = z.object({})

export type ListRefreshSchedulesRequestSchema = z.infer<typeof ListRefreshSchedulesRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListTemplateAliasesRequestSchema = z.object({})

export type ListTemplateAliasesRequestSchema = z.infer<typeof ListTemplateAliasesRequestSchema>

export const ListTemplateVersionsRequestSchema = z.object({})

export type ListTemplateVersionsRequestSchema = z.infer<typeof ListTemplateVersionsRequestSchema>

export const ListTemplatesRequestSchema = z.object({})

export type ListTemplatesRequestSchema = z.infer<typeof ListTemplatesRequestSchema>

export const ListThemeAliasesRequestSchema = z.object({})

export type ListThemeAliasesRequestSchema = z.infer<typeof ListThemeAliasesRequestSchema>

export const ListThemeVersionsRequestSchema = z.object({})

export type ListThemeVersionsRequestSchema = z.infer<typeof ListThemeVersionsRequestSchema>

export const ListThemesRequestSchema = z.object({})

export type ListThemesRequestSchema = z.infer<typeof ListThemesRequestSchema>

export const ListUserGroupsRequestSchema = z.object({})

export type ListUserGroupsRequestSchema = z.infer<typeof ListUserGroupsRequestSchema>

export const ListUsersRequestSchema = z.object({})

export type ListUsersRequestSchema = z.infer<typeof ListUsersRequestSchema>

export const PutDataSetRefreshPropertiesRequestSchema = z.object({
  DataSetRefreshProperties: z.intersection(
    DataSetRefreshPropertiesSchema,
    z.any().meta({ description: 'The dataset refresh properties.' }),
  ),
})

export type PutDataSetRefreshPropertiesRequestSchema = z.infer<
  typeof PutDataSetRefreshPropertiesRequestSchema
>

export const RoleSessionNameSchema = z
  .string()
  .regex(/[\w+=.@-]*/)
  .min(2)
  .max(64)

export type RoleSessionNameSchema = z.infer<typeof RoleSessionNameSchema>

export const RegisterUserRequestSchema = z.object({
  IdentityType: z.intersection(
    IdentityTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Amazon QuickSight supports several ways of managing the identity of users. This parameter accepts two values:</p> <ul> <li> <p> <code>IAM</code>: A user whose identity maps to an existing IAM user or role. </p> </li> <li> <p> <code>QUICKSIGHT</code>: A user whose identity is owned and managed internally by Amazon QuickSight. </p> </li> </ul>',
      }),
  ),
  Email: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The email address of the user that you want to register.' }),
  ),
  UserRole: z.intersection(
    UserRoleSchema,
    z
      .any()
      .meta({
        description:
          "<p>The Amazon QuickSight role for the user. The user role can be one of the following:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> <li> <p> <code>RESTRICTED_READER</code>: This role isn't currently available for use.</p> </li> <li> <p> <code>RESTRICTED_AUTHOR</code>: This role isn't currently available for use.</p> </li> </ul>",
      }),
  ),
  IamArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the IAM user or role that you are registering with Amazon QuickSight. ',
        }),
    )
    .exactOptional(),
  SessionName: z
    .intersection(
      RoleSessionNameSchema,
      z
        .any()
        .meta({
          description:
            'You need to use this parameter only when you register one or more users using an assumed IAM role. You don\'t need to provide the session name for other scenarios, for example when you are registering an IAM user or an Amazon QuickSight user. You can register multiple users using the same IAM role if each user has a different session name. For more information on assuming IAM roles, see <a href="https://docs.aws.amazon.com/cli/latest/reference/sts/assume-role.html"> <code>assume-role</code> </a> in the <i>CLI Reference.</i> ',
        }),
    )
    .exactOptional(),
  UserName: z
    .intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight user name that you want to create for the user you are registering.',
        }),
    )
    .exactOptional(),
  CustomPermissionsName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user\'s access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>To add custom permissions to an existing user, use <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_UpdateUser.html">UpdateUser</a> </code> instead.</p> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>',
        }),
    )
    .exactOptional(),
  ExternalLoginFederationProviderType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CustomFederationProviderUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        }),
    )
    .exactOptional(),
  ExternalLoginId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identity ID for a user in the external login provider.' }),
    )
    .exactOptional(),
})

export type RegisterUserRequestSchema = z.infer<typeof RegisterUserRequestSchema>

export const RestoreAnalysisRequestSchema = z.object({})

export type RestoreAnalysisRequestSchema = z.infer<typeof RestoreAnalysisRequestSchema>

export const SearchAnalysesRequestSchema = z.object({
  Filters: z.intersection(
    AnalysisSearchFilterListSchema,
    z
      .any()
      .meta({
        description: 'The structure for the search filters that you want to apply to your search. ',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to return.' }),
    )
    .exactOptional(),
})

export type SearchAnalysesRequestSchema = z.infer<typeof SearchAnalysesRequestSchema>

export const SearchDashboardsRequestSchema = z.object({
  Filters: z.intersection(
    DashboardSearchFilterListSchema,
    z
      .any()
      .meta({
        description:
          'The filters to apply to the search. Currently, you can search only by user name, for example, <code>"Filters": [ { "Name": "QUICKSIGHT_USER", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:user/default/UserName1" } ]</code> ',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to be returned per request.' }),
    )
    .exactOptional(),
})

export type SearchDashboardsRequestSchema = z.infer<typeof SearchDashboardsRequestSchema>

export const SearchDataSetsRequestSchema = z.object({
  Filters: z.intersection(
    DataSetSearchFilterListSchema,
    z.any().meta({ description: 'The filters to apply to the search.' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to be returned per request.' }),
    )
    .exactOptional(),
})

export type SearchDataSetsRequestSchema = z.infer<typeof SearchDataSetsRequestSchema>

export const SearchDataSourcesRequestSchema = z.object({
  Filters: z.intersection(
    DataSourceSearchFilterListSchema,
    z.any().meta({ description: 'The filters to apply to the search.' }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'A pagination token that can be used in a subsequent request.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to be returned per request.' }),
    )
    .exactOptional(),
})

export type SearchDataSourcesRequestSchema = z.infer<typeof SearchDataSourcesRequestSchema>

export const SearchFoldersRequestSchema = z.object({
  Filters: z.intersection(
    FolderSearchFilterListSchema,
    z
      .any()
      .meta({
        description:
          'The filters to apply to the search. Currently, you can search only by the parent folder ARN. For example, <code>"Filters": [ { "Name": "PARENT_FOLDER_ARN", "Operator": "StringEquals", "Value": "arn:aws:quicksight:us-east-1:1:folder/folderId" } ]</code>.',
      }),
  ),
  NextToken: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results, or null if there are no more results.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of results to be returned per request.' }),
    )
    .exactOptional(),
})

export type SearchFoldersRequestSchema = z.infer<typeof SearchFoldersRequestSchema>

export const SearchGroupsRequestSchema = z.object({
  Filters: z.intersection(
    GroupSearchFilterListSchema,
    z
      .any()
      .meta({
        description: 'The structure for the search filters that you want to apply to your search.',
      }),
  ),
})

export type SearchGroupsRequestSchema = z.infer<typeof SearchGroupsRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccountCustomizationRequestSchema = z.object({
  AccountCustomization: z.intersection(
    AccountCustomizationSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon QuickSight customizations you're updating in the current Amazon Web Services Region. ",
      }),
  ),
})

export type UpdateAccountCustomizationRequestSchema = z.infer<
  typeof UpdateAccountCustomizationRequestSchema
>

export const UpdateAccountSettingsRequestSchema = z.object({
  DefaultNamespace: z.intersection(
    NamespaceSchema,
    z
      .any()
      .meta({
        description:
          'The default namespace for this Amazon Web Services account. Currently, the default is <code>default</code>. IAM users that register for the first time with Amazon QuickSight provide an email address that becomes associated with the default namespace. ',
      }),
  ),
  NotificationEmail: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The email address that you want Amazon QuickSight to send notifications to regarding your Amazon Web Services account or Amazon QuickSight subscription.',
        }),
    )
    .exactOptional(),
  TerminationProtectionEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A boolean value that determines whether or not an Amazon QuickSight account can be deleted. A <code>True</code> value doesn't allow the account to be deleted and results in an error message if a user tries to make a <code>DeleteAccountSubscription</code> request. A <code>False</code> value will allow the account to be deleted.",
        }),
    )
    .exactOptional(),
})

export type UpdateAccountSettingsRequestSchema = z.infer<typeof UpdateAccountSettingsRequestSchema>

export const UpdateResourcePermissionListSchema = z.array(ResourcePermissionSchema).max(100)

export type UpdateResourcePermissionListSchema = z.infer<typeof UpdateResourcePermissionListSchema>

export const UpdateAnalysisPermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that describes the permissions to add and the principal to add them to.',
        }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that describes the permissions to remove and the principal to remove them from.',
        }),
    )
    .exactOptional(),
})

export type UpdateAnalysisPermissionsRequestSchema = z.infer<
  typeof UpdateAnalysisPermissionsRequestSchema
>

export const UpdateAnalysisRequestSchema = z.object({
  Name: z.intersection(
    AnalysisNameSchema,
    z
      .any()
      .meta({
        description:
          "A descriptive name for the analysis that you're updating. This name displays for the analysis in the Amazon QuickSight console.",
      }),
  ),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameter names and override values that you want to use. An analysis can have any parameter type, and some parameters might accept multiple values. ',
        }),
    )
    .exactOptional(),
  SourceEntity: z
    .intersection(
      AnalysisSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            "A source entity to use for the analysis that you're updating. This metadata structure contains details that describe a source template and one or more datasets.",
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) for the theme to apply to the analysis that you're creating. To see the theme in the Amazon QuickSight console, make sure that you have access to it.",
        }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      AnalysisDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of an analysis.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateAnalysisRequestSchema = z.infer<typeof UpdateAnalysisRequestSchema>

export const UpdateLinkPermissionListSchema = z.array(ResourcePermissionSchema).max(2)

export type UpdateLinkPermissionListSchema = z.infer<typeof UpdateLinkPermissionListSchema>

export const UpdateDashboardPermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z.any().meta({ description: 'The permissions that you want to grant on this resource.' }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z.any().meta({ description: 'The permissions that you want to revoke from this resource.' }),
    )
    .exactOptional(),
  GrantLinkPermissions: z
    .intersection(
      UpdateLinkPermissionListSchema,
      z.any().meta({ description: 'Grants link permissions to all users in a defined namespace.' }),
    )
    .exactOptional(),
  RevokeLinkPermissions: z
    .intersection(
      UpdateLinkPermissionListSchema,
      z
        .any()
        .meta({ description: 'Revokes link permissions from all users in a defined namespace.' }),
    )
    .exactOptional(),
})

export type UpdateDashboardPermissionsRequestSchema = z.infer<
  typeof UpdateDashboardPermissionsRequestSchema
>

export const UpdateDashboardPublishedVersionRequestSchema = z.object({})

export type UpdateDashboardPublishedVersionRequestSchema = z.infer<
  typeof UpdateDashboardPublishedVersionRequestSchema
>

export const UpdateDashboardRequestSchema = z.object({
  Name: z.intersection(
    DashboardNameSchema,
    z.any().meta({ description: 'The display name of the dashboard.' }),
  ),
  SourceEntity: z
    .intersection(
      DashboardSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            '<p>The entity that you are using as a source when you update the dashboard. In <code>SourceEntity</code>, you specify the type of object you\'re using as source. You can only update a dashboard from a template, so you use a <code>SourceTemplate</code> entity. If you need to update a dashboard from an analysis, first convert the analysis to a template by using the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_CreateTemplate.html">CreateTemplate</a> </code> API operation. For <code>SourceTemplate</code>, specify the Amazon Resource Name (ARN) of the source template. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParametersSchema,
      z
        .any()
        .meta({
          description:
            'A structure that contains the parameters of the dashboard. These are parameter overrides for a dashboard. A dashboard can have any type of parameters, and some parameters might accept multiple values.',
        }),
    )
    .exactOptional(),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description: 'A description for the first version of the dashboard being created.',
        }),
    )
    .exactOptional(),
  DashboardPublishOptions: z
    .intersection(
      DashboardPublishOptionsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Options for publishing the dashboard when you create it:</p> <ul> <li> <p> <code>AvailabilityStatus</code> for <code>AdHocFilteringOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. When this is set to <code>DISABLED</code>, Amazon QuickSight disables the left filter pane on the published dashboard, which can be used for ad hoc (one-time) filtering. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>AvailabilityStatus</code> for <code>ExportToCSVOption</code> - This status can be either <code>ENABLED</code> or <code>DISABLED</code>. The visual option to export data to .CSV format isn't enabled when this is set to <code>DISABLED</code>. This option is <code>ENABLED</code> by default. </p> </li> <li> <p> <code>VisibilityState</code> for <code>SheetControlsOption</code> - This visibility state can be either <code>COLLAPSED</code> or <code>EXPANDED</code>. This option is <code>COLLAPSED</code> by default. </p> </li> </ul>",
        }),
    )
    .exactOptional(),
  ThemeArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the theme that is being used for this dashboard. If you add a value for this field, it overrides the value that was originally associated with the entity. The theme ARN must exist in the same Amazon Web Services account where you create the dashboard.',
        }),
    )
    .exactOptional(),
  Definition: z
    .intersection(
      DashboardVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of a dashboard.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDashboardRequestSchema = z.infer<typeof UpdateDashboardRequestSchema>

export const UpdateDataSetPermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({ description: 'The resource permissions that you want to grant to the dataset.' }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description: 'The resource permissions that you want to revoke from the dataset.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataSetPermissionsRequestSchema = z.infer<
  typeof UpdateDataSetPermissionsRequestSchema
>

export const UpdateDataSetRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'The display name for the dataset.' }),
  ),
  PhysicalTableMap: z.intersection(
    PhysicalTableMapSchema,
    z
      .any()
      .meta({
        description:
          'Declares the physical tables that are available in the underlying data sources.',
      }),
  ),
  LogicalTableMap: z
    .intersection(
      LogicalTableMapSchema,
      z
        .any()
        .meta({
          description:
            'Configures the combination and transformation of the data from the physical tables.',
        }),
    )
    .exactOptional(),
  ImportMode: z.intersection(
    DataSetImportModeSchema,
    z.any().meta({ description: 'Indicates whether you want to import the data into SPICE.' }),
  ),
  ColumnGroups: z
    .intersection(
      ColumnGroupListSchema,
      z
        .any()
        .meta({
          description:
            'Groupings of columns that work together in certain Amazon QuickSight features. Currently, only geospatial hierarchy is supported.',
        }),
    )
    .exactOptional(),
  FieldFolders: z
    .intersection(
      FieldFolderMapSchema,
      z
        .any()
        .meta({
          description: 'The folder that contains fields and nested subfolders for your dataset.',
        }),
    )
    .exactOptional(),
  RowLevelPermissionDataSet: z
    .intersection(
      RowLevelPermissionDataSetSchema,
      z
        .any()
        .meta({
          description: 'The row-level security configuration for the data you want to create.',
        }),
    )
    .exactOptional(),
  RowLevelPermissionTagConfiguration: z
    .intersection(
      RowLevelPermissionTagConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The configuration of tags on a dataset to set row-level security. Row-level security tags are currently supported for anonymous embedding only.',
        }),
    )
    .exactOptional(),
  ColumnLevelPermissionRules: z
    .intersection(
      ColumnLevelPermissionRuleListSchema,
      z
        .any()
        .meta({
          description:
            'A set of one or more definitions of a <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_ColumnLevelPermissionRule.html">ColumnLevelPermissionRule</a> </code>.',
        }),
    )
    .exactOptional(),
  DataSetUsageConfiguration: DataSetUsageConfigurationSchema.exactOptional(),
})

export type UpdateDataSetRequestSchema = z.infer<typeof UpdateDataSetRequestSchema>

export const UpdateDataSourcePermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description: 'A list of resource permissions that you want to grant on the data source.',
        }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z
        .any()
        .meta({
          description: 'A list of resource permissions that you want to revoke on the data source.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataSourcePermissionsRequestSchema = z.infer<
  typeof UpdateDataSourcePermissionsRequestSchema
>

export const UpdateDataSourceRequestSchema = z.object({
  Name: z.intersection(
    ResourceNameSchema,
    z.any().meta({ description: 'A display name for the data source.' }),
  ),
  DataSourceParameters: z
    .intersection(
      DataSourceParametersSchema,
      z
        .any()
        .meta({
          description:
            'The parameters that Amazon QuickSight uses to connect to your underlying source.',
        }),
    )
    .exactOptional(),
  Credentials: z
    .intersection(
      DataSourceCredentialsSchema,
      z
        .any()
        .meta({
          description:
            'The credentials that Amazon QuickSight that uses to connect to your underlying source. Currently, only credentials based on user name and password are supported.',
        }),
    )
    .exactOptional(),
  VpcConnectionProperties: z
    .intersection(
      VpcConnectionPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Use this parameter only when you want Amazon QuickSight to use a VPC connection when connecting to your underlying source.',
        }),
    )
    .exactOptional(),
  SslProperties: z
    .intersection(
      SslPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Secure Socket Layer (SSL) properties that apply when Amazon QuickSight connects to your underlying source.',
        }),
    )
    .exactOptional(),
})

export type UpdateDataSourceRequestSchema = z.infer<typeof UpdateDataSourceRequestSchema>

export const UpdateFolderPermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'The permissions that you want to grant on a resource.' }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      ResourcePermissionListSchema,
      z.any().meta({ description: 'The permissions that you want to revoke from a resource.' }),
    )
    .exactOptional(),
})

export type UpdateFolderPermissionsRequestSchema = z.infer<
  typeof UpdateFolderPermissionsRequestSchema
>

export const UpdateFolderRequestSchema = z.object({
  Name: z.intersection(FolderNameSchema, z.any().meta({ description: 'The name of the folder.' })),
})

export type UpdateFolderRequestSchema = z.infer<typeof UpdateFolderRequestSchema>

export const UpdateGroupRequestSchema = z.object({
  Description: z
    .intersection(
      GroupDescriptionSchema,
      z.any().meta({ description: 'The description for the group that you want to update.' }),
    )
    .exactOptional(),
})

export type UpdateGroupRequestSchema = z.infer<typeof UpdateGroupRequestSchema>

export const UpdateIAMPolicyAssignmentRequestSchema = z.object({
  AssignmentStatus: z
    .intersection(
      AssignmentStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the assignment. Possible values are as follows:</p> <ul> <li> <p> <code>ENABLED</code> - Anything specified in this assignment is used when creating the data source.</p> </li> <li> <p> <code>DISABLED</code> - This assignment isn't used when creating the data source.</p> </li> <li> <p> <code>DRAFT</code> - This assignment is an unfinished draft and isn't used when creating the data source.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  PolicyArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN for the IAM policy to apply to the Amazon QuickSight users and groups specified in this assignment.',
        }),
    )
    .exactOptional(),
  Identities: z
    .intersection(
      IdentityMapSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon QuickSight users, groups, or both that you want to assign the policy to.',
        }),
    )
    .exactOptional(),
})

export type UpdateIAMPolicyAssignmentRequestSchema = z.infer<
  typeof UpdateIAMPolicyAssignmentRequestSchema
>

export const UpdateIpRestrictionRequestSchema = z.object({
  IpRestrictionRuleMap: z
    .intersection(
      IpRestrictionRuleMapSchema,
      z
        .any()
        .meta({
          description:
            'A map that describes the updated IP rules with CIDR ranges and descriptions.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      NullableBooleanSchema,
      z.any().meta({ description: 'A value that specifies whether IP rules are turned on.' }),
    )
    .exactOptional(),
})

export type UpdateIpRestrictionRequestSchema = z.infer<typeof UpdateIpRestrictionRequestSchema>

export const UpdatePublicSharingSettingsRequestSchema = z.object({
  PublicSharingEnabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean value that indicates whether public sharing is turned on for an Amazon QuickSight account.',
        }),
    )
    .exactOptional(),
})

export type UpdatePublicSharingSettingsRequestSchema = z.infer<
  typeof UpdatePublicSharingSettingsRequestSchema
>

export const UpdateRefreshScheduleRequestSchema = z.object({
  Schedule: z.intersection(
    RefreshScheduleSchema,
    z.any().meta({ description: 'The refresh schedule.' }),
  ),
})

export type UpdateRefreshScheduleRequestSchema = z.infer<typeof UpdateRefreshScheduleRequestSchema>

export const UpdateTemplateAliasRequestSchema = z.object({
  TemplateVersionNumber: z.intersection(
    VersionNumberSchema,
    z.any().meta({ description: 'The version number of the template.' }),
  ),
})

export type UpdateTemplateAliasRequestSchema = z.infer<typeof UpdateTemplateAliasRequestSchema>

export const UpdateTemplatePermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z
        .any()
        .meta({ description: 'A list of resource permissions to be granted on the template. ' }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z
        .any()
        .meta({ description: 'A list of resource permissions to be revoked from the template. ' }),
    )
    .exactOptional(),
})

export type UpdateTemplatePermissionsRequestSchema = z.infer<
  typeof UpdateTemplatePermissionsRequestSchema
>

export const UpdateTemplateRequestSchema = z.object({
  SourceEntity: z
    .intersection(
      TemplateSourceEntitySchema,
      z
        .any()
        .meta({
          description:
            "<p>The entity that you are using as a source when you update the template. In <code>SourceEntity</code>, you specify the type of object you're using as source: <code>SourceTemplate</code> for a template or <code>SourceAnalysis</code> for an analysis. Both of these require an Amazon Resource Name (ARN). For <code>SourceTemplate</code>, specify the ARN of the source template. For <code>SourceAnalysis</code>, specify the ARN of the source analysis. The <code>SourceTemplate</code> ARN can contain any Amazon Web Services account and any Amazon QuickSight-supported Amazon Web Services Region;. </p> <p>Use the <code>DataSetReferences</code> entity within <code>SourceTemplate</code> or <code>SourceAnalysis</code> to list the replacement datasets for the placeholders listed in the original. The schema in each dataset must match its placeholder. </p>",
        }),
    )
    .exactOptional(),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'A description of the current template version that is being updated. Every time you call <code>UpdateTemplate</code>, you create a new version of the template. Each version of the template maintains a description of the version in the <code>VersionDescription</code> field.',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(TemplateNameSchema, z.any().meta({ description: 'The name for the template.' }))
    .exactOptional(),
  Definition: z
    .intersection(
      TemplateVersionDefinitionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The definition of a template.</p> <p>A definition is the data model of all features in a Dashboard, Template, or Analysis.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateTemplateRequestSchema = z.infer<typeof UpdateTemplateRequestSchema>

export const UpdateThemeAliasRequestSchema = z.object({
  ThemeVersionNumber: z.intersection(
    VersionNumberSchema,
    z
      .any()
      .meta({ description: 'The version number of the theme that the alias should reference.' }),
  ),
})

export type UpdateThemeAliasRequestSchema = z.infer<typeof UpdateThemeAliasRequestSchema>

export const UpdateThemePermissionsRequestSchema = z.object({
  GrantPermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions to be granted for the theme.' }),
    )
    .exactOptional(),
  RevokePermissions: z
    .intersection(
      UpdateResourcePermissionListSchema,
      z.any().meta({ description: 'A list of resource permissions to be revoked from the theme.' }),
    )
    .exactOptional(),
})

export type UpdateThemePermissionsRequestSchema = z.infer<
  typeof UpdateThemePermissionsRequestSchema
>

export const UpdateThemeRequestSchema = z.object({
  Name: z
    .intersection(ThemeNameSchema, z.any().meta({ description: 'The name for the theme.' }))
    .exactOptional(),
  BaseThemeId: z.intersection(
    ShortRestrictiveResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The theme ID, defined by Amazon QuickSight, that a custom theme inherits from. All themes initially inherit from a default Amazon QuickSight theme.',
      }),
  ),
  VersionDescription: z
    .intersection(
      VersionDescriptionSchema,
      z
        .any()
        .meta({
          description:
            "A description of the theme version that you're updating Every time that you call <code>UpdateTheme</code>, you create a new version of the theme. Each version of the theme maintains a description of the version in <code>VersionDescription</code>.",
        }),
    )
    .exactOptional(),
  Configuration: z
    .intersection(
      ThemeConfigurationSchema,
      z
        .any()
        .meta({
          description: 'The theme configuration, which contains the theme display properties.',
        }),
    )
    .exactOptional(),
})

export type UpdateThemeRequestSchema = z.infer<typeof UpdateThemeRequestSchema>

export const UpdateUserRequestSchema = z.object({
  Email: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The email address of the user that you want to update.' }),
  ),
  Role: z.intersection(
    UserRoleSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon QuickSight role of the user. The role can be one of the following default security cohorts:</p> <ul> <li> <p> <code>READER</code>: A user who has read-only access to dashboards.</p> </li> <li> <p> <code>AUTHOR</code>: A user who can create data sources, datasets, analyses, and dashboards.</p> </li> <li> <p> <code>ADMIN</code>: A user who is an author, who can also manage Amazon QuickSight settings.</p> </li> </ul> <p>The name of the Amazon QuickSight role is invisible to the user except for the console screens dealing with permissions.</p>',
      }),
  ),
  CustomPermissionsName: z
    .intersection(
      RoleNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>(Enterprise edition only) The name of the custom permissions profile that you want to assign to this user. Customized permissions allows you to control a user's access by restricting access the following operations:</p> <ul> <li> <p>Create and update data sources</p> </li> <li> <p>Create and update datasets</p> </li> <li> <p>Create and update email reports</p> </li> <li> <p>Subscribe to email reports</p> </li> </ul> <p>A set of custom permissions includes any combination of these restrictions. Currently, you need to create the profile names for custom permission sets by using the Amazon QuickSight console. Then, you use the <code>RegisterUser</code> API operation to assign the named set of permissions to a Amazon QuickSight user. </p> <p>Amazon QuickSight custom permissions are applied through IAM policies. Therefore, they override the permissions typically granted by assigning Amazon QuickSight users to one of the default security cohorts in Amazon QuickSight (admin, author, reader).</p> <p>This feature is available only to Amazon QuickSight Enterprise edition subscriptions.</p>",
        }),
    )
    .exactOptional(),
  UnapplyCustomPermissions: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A flag that you use to indicate that you want to remove all custom permissions from this user. Using this parameter resets the user to the state it was in before a custom permissions profile was applied. This parameter defaults to NULL and it doesn't accept any other value.",
        }),
    )
    .exactOptional(),
  ExternalLoginFederationProviderType: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of supported external login provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. The type of supported external login provider can be one of the following.</p> <ul> <li> <p> <code>COGNITO</code>: Amazon Cognito. The provider URL is cognito-identity.amazonaws.com. When choosing the <code>COGNITO</code> provider type, don’t use the "CustomFederationProviderUrl" parameter which is only needed when the external provider is custom.</p> </li> <li> <p> <code>CUSTOM_OIDC</code>: Custom OpenID Connect (OIDC) provider. When choosing <code>CUSTOM_OIDC</code> type, use the <code>CustomFederationProviderUrl</code> parameter to provide the custom OIDC provider URL.</p> </li> <li> <p> <code>NONE</code>: This clears all the previously saved external login information for a user. Use the <code> <a href="https://docs.aws.amazon.com/quicksight/latest/APIReference/API_DescribeUser.html">DescribeUser</a> </code> API operation to check the external login information.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  CustomFederationProviderUrl: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the custom OpenID Connect (OIDC) provider that provides identity to let a user federate into Amazon QuickSight with an associated Identity and Access Management(IAM) role. This parameter should only be used when <code>ExternalLoginFederationProviderType</code> parameter is set to <code>CUSTOM_OIDC</code>.',
        }),
    )
    .exactOptional(),
  ExternalLoginId: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The identity ID for a user in the external login provider.' }),
    )
    .exactOptional(),
})

export type UpdateUserRequestSchema = z.infer<typeof UpdateUserRequestSchema>
