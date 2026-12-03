import * as z from 'zod'

export const NameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type NameSchema = z.infer<typeof NameSchema>

export const String1To255Schema = z.string().min(1).max(255)

export type String1To255Schema = z.infer<typeof String1To255Schema>

export const RequestValueListSchema = z.array(String1To255Schema)

export type RequestValueListSchema = z.infer<typeof RequestValueListSchema>

export const AddProfileKeyResponseSchema = z.object({
  KeyName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'A searchable identifier of a customer profile.' }),
    )
    .exactOptional(),
  Values: z
    .intersection(RequestValueListSchema, z.any().meta({ description: 'A list of key values.' }))
    .exactOptional(),
})

export type AddProfileKeyResponseSchema = z.infer<typeof AddProfileKeyResponseSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedExceptionSchema = z.infer<typeof AccessDeniedExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingExceptionSchema = z.infer<typeof ThrottlingExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ExpirationDaysIntegerSchema = z.int().min(1).max(1098)

export type ExpirationDaysIntegerSchema = z.infer<typeof ExpirationDaysIntegerSchema>

export const EncryptionKeySchema = z.string().min(0).max(255)

export type EncryptionKeySchema = z.infer<typeof EncryptionKeySchema>

export const SqsQueueUrlSchema = z.string().min(0).max(255)

export type SqsQueueUrlSchema = z.infer<typeof SqsQueueUrlSchema>

export const OptionalBooleanSchema = z.boolean()

export type OptionalBooleanSchema = z.infer<typeof OptionalBooleanSchema>

export const JobScheduleDayOfTheWeekSchema = z.enum([
  'SUNDAY',
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
])

export type JobScheduleDayOfTheWeekSchema = z.infer<typeof JobScheduleDayOfTheWeekSchema>

export const JobScheduleTimeSchema = z
  .string()
  .regex(/^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/)
  .min(3)
  .max(5)

export type JobScheduleTimeSchema = z.infer<typeof JobScheduleTimeSchema>

export const JobScheduleSchema = z
  .object({
    DayOfTheWeek: z.intersection(
      JobScheduleDayOfTheWeekSchema,
      z
        .any()
        .meta({ description: 'The day when the Identity Resolution Job should run every week.' }),
    ),
    Time: z.intersection(
      JobScheduleTimeSchema,
      z
        .any()
        .meta({ description: 'The time when the Identity Resolution Job should run every week.' }),
    ),
  })
  .meta({
    description:
      'The day and time when do you want to start the Identity Resolution Job every week.',
  })

export type JobScheduleSchema = z.infer<typeof JobScheduleSchema>

export const MatchingAttributesSchema = z.array(String1To255Schema).min(1).max(20)

export type MatchingAttributesSchema = z.infer<typeof MatchingAttributesSchema>

export const MatchingAttributesListSchema = z.array(MatchingAttributesSchema).min(1).max(10)

export type MatchingAttributesListSchema = z.infer<typeof MatchingAttributesListSchema>

export const ConsolidationSchema = z
  .object({
    MatchingAttributesList: z.intersection(
      MatchingAttributesListSchema,
      z.any().meta({ description: 'A list of matching criteria.' }),
    ),
  })
  .meta({ description: 'The matching criteria to be used during the auto-merging process. ' })

export type ConsolidationSchema = z.infer<typeof ConsolidationSchema>

export const ConflictResolvingModelSchema = z.enum(['RECENCY', 'SOURCE'])

export type ConflictResolvingModelSchema = z.infer<typeof ConflictResolvingModelSchema>

export const ConflictResolutionSchema = z
  .object({
    ConflictResolvingModel: z.intersection(
      ConflictResolvingModelSchema,
      z
        .any()
        .meta({
          description:
            '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
        }),
    ),
    SourceName: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({
            description:
              'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'How the auto-merging process should resolve conflicts between different profiles.',
  })

export type ConflictResolutionSchema = z.infer<typeof ConflictResolutionSchema>

export const Double0To1Schema = z.number().min(0).max(1)

export type Double0To1Schema = z.infer<typeof Double0To1Schema>

export const AutoMergingSchema = z
  .object({
    Enabled: z.intersection(
      OptionalBooleanSchema,
      z
        .any()
        .meta({ description: 'The flag that enables the auto-merging of duplicate profiles.' }),
    ),
    Consolidation: z
      .intersection(
        ConsolidationSchema,
        z
          .any()
          .meta({
            description:
              'A list of matching attributes that represent matching criteria. If two profiles meet at least one of the requirements in the matching attributes list, they will be merged.',
          }),
      )
      .exactOptional(),
    ConflictResolution: z
      .intersection(
        ConflictResolutionSchema,
        z
          .any()
          .meta({
            description:
              'How the auto-merging process should resolve conflicts between different profiles. For example, if Profile A and Profile B have the same <code>FirstName</code> and <code>LastName</code> (and that is the matching criteria), which <code>EmailAddress</code> should be used? ',
          }),
      )
      .exactOptional(),
    MinAllowedConfidenceScoreForMerging: z
      .intersection(
        Double0To1Schema,
        z
          .any()
          .meta({
            description:
              'A number between 0 and 1 that represents the minimum confidence score required for profiles within a matching group to be merged during the auto-merge process. A higher score means higher similarity required to merge profiles. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration settings for how to perform the auto-merging of profiles.' })

export type AutoMergingSchema = z.infer<typeof AutoMergingSchema>

export const S3BucketNameSchema = z
  .string()
  .regex(/^[a-z0-9.-]+$/)
  .min(3)
  .max(63)

export type S3BucketNameSchema = z.infer<typeof S3BucketNameSchema>

export const S3KeyNameCustomerOutputConfigSchema = z.string().regex(/.*/).min(1).max(800)

export type S3KeyNameCustomerOutputConfigSchema = z.infer<
  typeof S3KeyNameCustomerOutputConfigSchema
>

export const S3ExportingConfigSchema = z
  .object({
    S3BucketName: z.intersection(
      S3BucketNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the S3 bucket where Identity Resolution Jobs write result files.',
        }),
    ),
    S3KeyName: z
      .intersection(
        S3KeyNameCustomerOutputConfigSchema,
        z
          .any()
          .meta({
            description:
              'The S3 key name of the location where Identity Resolution Jobs write result files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration information about the S3 bucket where Identity Resolution Jobs write result files.',
  })

export type S3ExportingConfigSchema = z.infer<typeof S3ExportingConfigSchema>

export const ExportingConfigSchema = z
  .object({
    S3Exporting: z
      .intersection(
        S3ExportingConfigSchema,
        z
          .any()
          .meta({
            description: 'The S3 location where Identity Resolution Jobs write result files.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Configuration information about the S3 bucket where Identity Resolution Jobs writes result files. </p> <note> <p>You need to give Customer Profiles service principal write permission to your S3 bucket. Otherwise, you\'ll get an exception in the API response. For an example policy, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html#customer-profiles-cross-service">Amazon Connect Customer Profiles cross-service confused deputy prevention</a>. </p> </note>',
  })

export type ExportingConfigSchema = z.infer<typeof ExportingConfigSchema>

export const MatchingResponseSchema = z
  .object({
    Enabled: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description: 'The flag that enables the matching process of duplicate profiles.',
          }),
      )
      .exactOptional(),
    JobSchedule: z
      .intersection(
        JobScheduleSchema,
        z
          .any()
          .meta({
            description:
              'The day and time when do you want to start the Identity Resolution Job every week.',
          }),
      )
      .exactOptional(),
    AutoMerging: z
      .intersection(
        AutoMergingSchema,
        z.any().meta({ description: 'Configuration information about the auto-merging process.' }),
      )
      .exactOptional(),
    ExportingConfig: z
      .intersection(
        ExportingConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The flag that enables the matching process of duplicate profiles.' })

export type MatchingResponseSchema = z.infer<typeof MatchingResponseSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const TagValueSchema = z.string().max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const CreateDomainResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  DefaultExpirationDays: z.intersection(
    ExpirationDaysIntegerSchema,
    z
      .any()
      .meta({
        description: 'The default number of days until the data within the domain expires.',
      }),
  ),
  DefaultEncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
    )
    .exactOptional(),
  DeadLetterQueueUrl: z
    .intersection(
      SqsQueueUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
    )
    .exactOptional(),
  Matching: z
    .intersection(
      MatchingResponseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
    )
    .exactOptional(),
  CreatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was created.' }),
  ),
  LastUpdatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateDomainResponseSchema = z.infer<typeof CreateDomainResponseSchema>

export const UuidSchema = z.string().regex(/[a-f0-9]{32}/)

export type UuidSchema = z.infer<typeof UuidSchema>

export const CreateIntegrationWorkflowResponseSchema = z.object({
  WorkflowId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'Unique identifier for the workflow.' }),
  ),
  Message: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'A message indicating create request was received.' }),
  ),
})

export type CreateIntegrationWorkflowResponseSchema = z.infer<
  typeof CreateIntegrationWorkflowResponseSchema
>

export const FlowDescriptionSchema = z
  .string()
  .regex(/[\w!@#\-.?,\s]*/)
  .max(2048)

export type FlowDescriptionSchema = z.infer<typeof FlowDescriptionSchema>

export const FlowNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9][\w!@#.-]+/)
  .max(256)

export type FlowNameSchema = z.infer<typeof FlowNameSchema>

export const KmsArnSchema = z
  .string()
  .regex(/arn:aws:kms:.*:[0-9]+:.*/)
  .min(20)
  .max(2048)

export type KmsArnSchema = z.infer<typeof KmsArnSchema>

export const ConnectorProfileNameSchema = z
  .string()
  .regex(/[\w\/!@#+=.-]+/)
  .max(256)

export type ConnectorProfileNameSchema = z.infer<typeof ConnectorProfileNameSchema>

export const SourceConnectorTypeSchema = z.enum([
  'Salesforce',
  'Marketo',
  'Zendesk',
  'Servicenow',
  'S3',
])

export type SourceConnectorTypeSchema = z.infer<typeof SourceConnectorTypeSchema>

export const DatetimeTypeFieldNameSchema = z.string().regex(/.*/).max(256)

export type DatetimeTypeFieldNameSchema = z.infer<typeof DatetimeTypeFieldNameSchema>

export const IncrementalPullConfigSchema = z
  .object({
    DatetimeTypeFieldName: z
      .intersection(
        DatetimeTypeFieldNameSchema,
        z
          .any()
          .meta({
            description:
              'A field that specifies the date time or timestamp field as the criteria to use when importing incremental records from the source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration used when importing incremental records from the source.',
  })

export type IncrementalPullConfigSchema = z.infer<typeof IncrementalPullConfigSchema>

export const ObjectSchema = z.string().regex(/\S+/).max(512)

export type ObjectSchema = z.infer<typeof ObjectSchema>

export const MarketoSourcePropertiesSchema = z
  .object({
    Object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Marketo flow source.' }),
    ),
  })
  .meta({ description: 'The properties that are applied when Marketo is being used as a source.' })

export type MarketoSourcePropertiesSchema = z.infer<typeof MarketoSourcePropertiesSchema>

export const BucketNameSchema = z.string().regex(/\S+/).min(3).max(63)

export type BucketNameSchema = z.infer<typeof BucketNameSchema>

export const BucketPrefixSchema = z.string().regex(/.*/).max(512)

export type BucketPrefixSchema = z.infer<typeof BucketPrefixSchema>

export const S3SourcePropertiesSchema = z
  .object({
    BucketName: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The Amazon S3 bucket name where the source files are stored.' }),
    ),
    BucketPrefix: z
      .intersection(
        BucketPrefixSchema,
        z
          .any()
          .meta({
            description:
              'The object key for the Amazon S3 bucket in which the source files are stored.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The properties that are applied when Amazon S3 is being used as the flow source.',
  })

export type S3SourcePropertiesSchema = z.infer<typeof S3SourcePropertiesSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const SalesforceSourcePropertiesSchema = z
  .object({
    Object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Salesforce flow source.' }),
    ),
    EnableDynamicFieldUpdate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The flag that enables dynamic fetching of new (recently added) fields in the Salesforce objects while running a flow.',
          }),
      )
      .exactOptional(),
    IncludeDeletedRecords: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether Amazon AppFlow includes deleted files in the flow run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The properties that are applied when Salesforce is being used as a source.',
  })

export type SalesforceSourcePropertiesSchema = z.infer<typeof SalesforceSourcePropertiesSchema>

export const ServiceNowSourcePropertiesSchema = z
  .object({
    Object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the ServiceNow flow source.' }),
    ),
  })
  .meta({
    description: 'The properties that are applied when ServiceNow is being used as a source.',
  })

export type ServiceNowSourcePropertiesSchema = z.infer<typeof ServiceNowSourcePropertiesSchema>

export const ZendeskSourcePropertiesSchema = z
  .object({
    Object: z.intersection(
      ObjectSchema,
      z.any().meta({ description: 'The object specified in the Zendesk flow source.' }),
    ),
  })
  .meta({ description: 'The properties that are applied when using Zendesk as a flow source.' })

export type ZendeskSourcePropertiesSchema = z.infer<typeof ZendeskSourcePropertiesSchema>

export const SourceConnectorPropertiesSchema = z
  .object({
    Marketo: z
      .intersection(
        MarketoSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: 'The properties that are applied when Marketo is being used as a source.',
          }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3SourcePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The properties that are applied when Amazon S3 is being used as the flow source.',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceSourcePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The properties that are applied when Salesforce is being used as a source.',
          }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowSourcePropertiesSchema,
        z
          .any()
          .meta({
            description:
              'The properties that are applied when ServiceNow is being used as a source.',
          }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskSourcePropertiesSchema,
        z
          .any()
          .meta({
            description: 'The properties that are applied when using Zendesk as a flow source.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the information that is required to query a particular Amazon AppFlow connector. Customer Profiles supports Salesforce, Zendesk, Marketo, ServiceNow and Amazon S3.',
  })

export type SourceConnectorPropertiesSchema = z.infer<typeof SourceConnectorPropertiesSchema>

export const SourceFlowConfigSchema = z
  .object({
    ConnectorProfileName: z
      .intersection(
        ConnectorProfileNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the AppFlow connector profile. This name must be unique for each connector profile in the AWS account.',
          }),
      )
      .exactOptional(),
    ConnectorType: z.intersection(
      SourceConnectorTypeSchema,
      z
        .any()
        .meta({ description: 'The type of connector, such as Salesforce, Marketo, and so on.' }),
    ),
    IncrementalPullConfig: z
      .intersection(
        IncrementalPullConfigSchema,
        z
          .any()
          .meta({
            description:
              'Defines the configuration for a scheduled incremental data pull. If a valid configuration is provided, the fields specified in the configuration are used when querying for the incremental data pull.',
          }),
      )
      .exactOptional(),
    SourceConnectorProperties: z.intersection(
      SourceConnectorPropertiesSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the information that is required to query a particular source connector.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about the configuration of the source connector used in the flow.',
  })

export type SourceFlowConfigSchema = z.infer<typeof SourceFlowConfigSchema>

export const MarketoConnectorOperatorSchema = z.enum([
  'PROJECTION',
  'LESS_THAN',
  'GREATER_THAN',
  'BETWEEN',
  'ADDITION',
  'MULTIPLICATION',
  'DIVISION',
  'SUBTRACTION',
  'MASK_ALL',
  'MASK_FIRST_N',
  'MASK_LAST_N',
  'VALIDATE_NON_NULL',
  'VALIDATE_NON_ZERO',
  'VALIDATE_NON_NEGATIVE',
  'VALIDATE_NUMERIC',
  'NO_OP',
])

export type MarketoConnectorOperatorSchema = z.infer<typeof MarketoConnectorOperatorSchema>

export const S3ConnectorOperatorSchema = z.enum([
  'PROJECTION',
  'LESS_THAN',
  'GREATER_THAN',
  'BETWEEN',
  'LESS_THAN_OR_EQUAL_TO',
  'GREATER_THAN_OR_EQUAL_TO',
  'EQUAL_TO',
  'NOT_EQUAL_TO',
  'ADDITION',
  'MULTIPLICATION',
  'DIVISION',
  'SUBTRACTION',
  'MASK_ALL',
  'MASK_FIRST_N',
  'MASK_LAST_N',
  'VALIDATE_NON_NULL',
  'VALIDATE_NON_ZERO',
  'VALIDATE_NON_NEGATIVE',
  'VALIDATE_NUMERIC',
  'NO_OP',
])

export type S3ConnectorOperatorSchema = z.infer<typeof S3ConnectorOperatorSchema>

export const SalesforceConnectorOperatorSchema = z.enum([
  'PROJECTION',
  'LESS_THAN',
  'CONTAINS',
  'GREATER_THAN',
  'BETWEEN',
  'LESS_THAN_OR_EQUAL_TO',
  'GREATER_THAN_OR_EQUAL_TO',
  'EQUAL_TO',
  'NOT_EQUAL_TO',
  'ADDITION',
  'MULTIPLICATION',
  'DIVISION',
  'SUBTRACTION',
  'MASK_ALL',
  'MASK_FIRST_N',
  'MASK_LAST_N',
  'VALIDATE_NON_NULL',
  'VALIDATE_NON_ZERO',
  'VALIDATE_NON_NEGATIVE',
  'VALIDATE_NUMERIC',
  'NO_OP',
])

export type SalesforceConnectorOperatorSchema = z.infer<typeof SalesforceConnectorOperatorSchema>

export const ServiceNowConnectorOperatorSchema = z.enum([
  'PROJECTION',
  'CONTAINS',
  'LESS_THAN',
  'GREATER_THAN',
  'BETWEEN',
  'LESS_THAN_OR_EQUAL_TO',
  'GREATER_THAN_OR_EQUAL_TO',
  'EQUAL_TO',
  'NOT_EQUAL_TO',
  'ADDITION',
  'MULTIPLICATION',
  'DIVISION',
  'SUBTRACTION',
  'MASK_ALL',
  'MASK_FIRST_N',
  'MASK_LAST_N',
  'VALIDATE_NON_NULL',
  'VALIDATE_NON_ZERO',
  'VALIDATE_NON_NEGATIVE',
  'VALIDATE_NUMERIC',
  'NO_OP',
])

export type ServiceNowConnectorOperatorSchema = z.infer<typeof ServiceNowConnectorOperatorSchema>

export const ZendeskConnectorOperatorSchema = z.enum([
  'PROJECTION',
  'GREATER_THAN',
  'ADDITION',
  'MULTIPLICATION',
  'DIVISION',
  'SUBTRACTION',
  'MASK_ALL',
  'MASK_FIRST_N',
  'MASK_LAST_N',
  'VALIDATE_NON_NULL',
  'VALIDATE_NON_ZERO',
  'VALIDATE_NON_NEGATIVE',
  'VALIDATE_NUMERIC',
  'NO_OP',
])

export type ZendeskConnectorOperatorSchema = z.infer<typeof ZendeskConnectorOperatorSchema>

export const ConnectorOperatorSchema = z
  .object({
    Marketo: z
      .intersection(
        MarketoConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: 'The operation to be performed on the provided Marketo source fields.',
          }),
      )
      .exactOptional(),
    S3: z
      .intersection(
        S3ConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: 'The operation to be performed on the provided Amazon S3 source fields.',
          }),
      )
      .exactOptional(),
    Salesforce: z
      .intersection(
        SalesforceConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: 'The operation to be performed on the provided Salesforce source fields.',
          }),
      )
      .exactOptional(),
    ServiceNow: z
      .intersection(
        ServiceNowConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: 'The operation to be performed on the provided ServiceNow source fields.',
          }),
      )
      .exactOptional(),
    Zendesk: z
      .intersection(
        ZendeskConnectorOperatorSchema,
        z
          .any()
          .meta({
            description: 'The operation to be performed on the provided Zendesk source fields.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The operation to be performed on the provided source fields.' })

export type ConnectorOperatorSchema = z.infer<typeof ConnectorOperatorSchema>

export const DestinationFieldSchema = z.string().regex(/.*/).max(256)

export type DestinationFieldSchema = z.infer<typeof DestinationFieldSchema>

export const StringTo2048Schema = z.string().regex(/.*/).max(2048)

export type StringTo2048Schema = z.infer<typeof StringTo2048Schema>

export const SourceFieldsSchema = z.array(StringTo2048Schema)

export type SourceFieldsSchema = z.infer<typeof SourceFieldsSchema>

export const PropertySchema = z.string().regex(/.+/).max(2048)

export type PropertySchema = z.infer<typeof PropertySchema>

export const TaskPropertiesMapSchema = z.record(z.string(), PropertySchema)

export type TaskPropertiesMapSchema = z.infer<typeof TaskPropertiesMapSchema>

export const TaskTypeSchema = z.enum([
  'Arithmetic',
  'Filter',
  'Map',
  'Mask',
  'Merge',
  'Truncate',
  'Validate',
])

export type TaskTypeSchema = z.infer<typeof TaskTypeSchema>

export const TaskSchema = z
  .object({
    ConnectorOperator: z
      .intersection(
        ConnectorOperatorSchema,
        z
          .any()
          .meta({ description: 'The operation to be performed on the provided source fields.' }),
      )
      .exactOptional(),
    DestinationField: z
      .intersection(
        DestinationFieldSchema,
        z
          .any()
          .meta({
            description:
              'A field in a destination connector, or a field value against which Amazon AppFlow validates a source field.',
          }),
      )
      .exactOptional(),
    SourceFields: z.intersection(
      SourceFieldsSchema,
      z.any().meta({ description: 'The source fields to which a particular task is applied.' }),
    ),
    TaskProperties: z
      .intersection(
        TaskPropertiesMapSchema,
        z
          .any()
          .meta({
            description:
              'A map used to store task-related information. The service looks for particular information based on the TaskType.',
          }),
      )
      .exactOptional(),
    TaskType: z.intersection(
      TaskTypeSchema,
      z
        .any()
        .meta({
          description: 'Specifies the particular task implementation that Amazon AppFlow performs.',
        }),
    ),
  })
  .meta({
    description:
      'A class for modeling different type of tasks. Task implementation varies based on the TaskType.',
  })

export type TaskSchema = z.infer<typeof TaskSchema>

export const TasksSchema = z.array(TaskSchema)

export type TasksSchema = z.infer<typeof TasksSchema>

export const TriggerTypeSchema = z.enum(['Scheduled', 'Event', 'OnDemand'])

export type TriggerTypeSchema = z.infer<typeof TriggerTypeSchema>

export const ScheduleExpressionSchema = z.string().regex(/.*/).max(256)

export type ScheduleExpressionSchema = z.infer<typeof ScheduleExpressionSchema>

export const DataPullModeSchema = z.enum(['Incremental', 'Complete'])

export type DataPullModeSchema = z.infer<typeof DataPullModeSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type DateSchema = z.infer<typeof DateSchema>

export const TimezoneSchema = z.string().regex(/.*/).max(256)

export type TimezoneSchema = z.infer<typeof TimezoneSchema>

export const ScheduleOffsetSchema = z.int().min(0).max(36000)

export type ScheduleOffsetSchema = z.infer<typeof ScheduleOffsetSchema>

export const ScheduledTriggerPropertiesSchema = z
  .object({
    ScheduleExpression: z.intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The scheduling expression that determines the rate at which the schedule will run, for example rate (5 minutes).',
        }),
    ),
    DataPullMode: z
      .intersection(
        DataPullModeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether a scheduled flow has an incremental data transfer or a complete data transfer for each flow run.',
          }),
      )
      .exactOptional(),
    ScheduleStartTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description: 'Specifies the scheduled start time for a scheduled-trigger flow.',
          }),
      )
      .exactOptional(),
    ScheduleEndTime: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({ description: 'Specifies the scheduled end time for a scheduled-trigger flow.' }),
      )
      .exactOptional(),
    Timezone: z
      .intersection(
        TimezoneSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the time zone used when referring to the date and time of a scheduled-triggered flow, such as America/New_York.',
          }),
      )
      .exactOptional(),
    ScheduleOffset: z
      .intersection(
        ScheduleOffsetSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the optional offset that is added to the time interval for a schedule-triggered flow.',
          }),
      )
      .exactOptional(),
    FirstExecutionFrom: z
      .intersection(
        DateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the date range for the records to import from the connector in the first flow run.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration details of a scheduled-trigger flow that you define. Currently, these settings only apply to the scheduled-trigger type.',
  })

export type ScheduledTriggerPropertiesSchema = z.infer<typeof ScheduledTriggerPropertiesSchema>

export const TriggerPropertiesSchema = z
  .object({
    Scheduled: z
      .intersection(
        ScheduledTriggerPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the configuration details of a schedule-triggered flow that you define.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the configuration details that control the trigger for a flow. Currently, these settings only apply to the Scheduled trigger type.',
  })

export type TriggerPropertiesSchema = z.infer<typeof TriggerPropertiesSchema>

export const TriggerConfigSchema = z
  .object({
    TriggerType: z.intersection(
      TriggerTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the type of flow trigger. It can be OnDemand, Scheduled, or Event.',
        }),
    ),
    TriggerProperties: z
      .intersection(
        TriggerPropertiesSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the configuration details of a schedule-triggered flow that you define. Currently, these settings only apply to the Scheduled trigger type.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The trigger settings that determine how and when Amazon AppFlow runs the specified flow.',
  })

export type TriggerConfigSchema = z.infer<typeof TriggerConfigSchema>

export const FlowDefinitionSchema = z
  .object({
    Description: z
      .intersection(
        FlowDescriptionSchema,
        z.any().meta({ description: 'A description of the flow you want to create.' }),
      )
      .exactOptional(),
    FlowName: z.intersection(
      FlowNameSchema,
      z
        .any()
        .meta({
          description:
            'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
        }),
    ),
    KmsArn: z.intersection(
      KmsArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
        }),
    ),
    SourceFlowConfig: z.intersection(
      SourceFlowConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that controls how Customer Profiles retrieves data from the source.',
        }),
    ),
    Tasks: z.intersection(
      TasksSchema,
      z
        .any()
        .meta({
          description:
            'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
        }),
    ),
    TriggerConfig: z.intersection(
      TriggerConfigSchema,
      z
        .any()
        .meta({ description: 'The trigger settings that determine how and when the flow runs.' }),
    ),
  })
  .meta({
    description:
      'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
  })

export type FlowDefinitionSchema = z.infer<typeof FlowDefinitionSchema>

export const BatchSchema = z
  .object({
    StartTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Start time of batch to split ingestion.' }),
    ),
    EndTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'End time of batch to split ingestion.' }),
    ),
  })
  .meta({
    description:
      'Batch defines the boundaries for ingestion for each step in <code>APPFLOW_INTEGRATION</code> workflow. <code>APPFLOW_INTEGRATION</code> workflow splits ingestion based on these boundaries.',
  })

export type BatchSchema = z.infer<typeof BatchSchema>

export const BatchesSchema = z.array(BatchSchema)

export type BatchesSchema = z.infer<typeof BatchesSchema>

export const AppflowIntegrationSchema = z
  .object({
    FlowDefinition: FlowDefinitionSchema,
    Batches: z
      .intersection(
        BatchesSchema,
        z
          .any()
          .meta({ description: 'Batches in workflow of type <code>APPFLOW_INTEGRATION</code>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for workflow of type <code>APPFLOW_INTEGRATION</code>.' })

export type AppflowIntegrationSchema = z.infer<typeof AppflowIntegrationSchema>

export const CreateProfileResponseSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
})

export type CreateProfileResponseSchema = z.infer<typeof CreateProfileResponseSchema>

export const MessageSchema = z.string()

export type MessageSchema = z.infer<typeof MessageSchema>

export const DeleteDomainResponseSchema = z.object({
  Message: z.intersection(
    MessageSchema,
    z.any().meta({ description: 'A message that indicates the delete request is done.' }),
  ),
})

export type DeleteDomainResponseSchema = z.infer<typeof DeleteDomainResponseSchema>

export const DeleteIntegrationResponseSchema = z.object({
  Message: z.intersection(
    MessageSchema,
    z.any().meta({ description: 'A message that indicates the delete request is done.' }),
  ),
})

export type DeleteIntegrationResponseSchema = z.infer<typeof DeleteIntegrationResponseSchema>

export const DeleteProfileResponseSchema = z.object({
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'A message that indicates the delete request is done.' }),
    )
    .exactOptional(),
})

export type DeleteProfileResponseSchema = z.infer<typeof DeleteProfileResponseSchema>

export const DeleteProfileKeyResponseSchema = z.object({
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'A message that indicates the delete request is done.' }),
    )
    .exactOptional(),
})

export type DeleteProfileKeyResponseSchema = z.infer<typeof DeleteProfileKeyResponseSchema>

export const DeleteProfileObjectResponseSchema = z.object({
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'A message that indicates the delete request is done.' }),
    )
    .exactOptional(),
})

export type DeleteProfileObjectResponseSchema = z.infer<typeof DeleteProfileObjectResponseSchema>

export const DeleteProfileObjectTypeResponseSchema = z.object({
  Message: z.intersection(
    MessageSchema,
    z.any().meta({ description: 'A message that indicates the delete request is done.' }),
  ),
})

export type DeleteProfileObjectTypeResponseSchema = z.infer<
  typeof DeleteProfileObjectTypeResponseSchema
>

export const DeleteWorkflowResponseSchema = z.object({})

export type DeleteWorkflowResponseSchema = z.infer<typeof DeleteWorkflowResponseSchema>

export const LongSchema = z.int()

export type LongSchema = z.infer<typeof LongSchema>

export const GetAutoMergingPreviewResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  NumberOfMatchesInSample: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The number of match groups in the domain that have been reviewed in this preview dry run.',
        }),
    )
    .exactOptional(),
  NumberOfProfilesInSample: z
    .intersection(
      LongSchema,
      z.any().meta({ description: 'The number of profiles found in this preview dry run.' }),
    )
    .exactOptional(),
  NumberOfProfilesWillBeMerged: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            "The number of profiles that would be merged if this wasn't a preview dry run.",
        }),
    )
    .exactOptional(),
})

export type GetAutoMergingPreviewResponseSchema = z.infer<
  typeof GetAutoMergingPreviewResponseSchema
>

export const DomainStatsSchema = z
  .object({
    ProfileCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of profiles currently in the domain.' }),
      )
      .exactOptional(),
    MeteringProfileCount: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of profiles that you are currently paying for in the domain. If you have more than 100 objects associated with a single profile, that profile counts as two profiles. If you have more than 200 objects, that profile counts as three, and so on.',
          }),
      )
      .exactOptional(),
    ObjectCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total number of objects in domain.' }),
      )
      .exactOptional(),
    TotalSize: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'The total size, in bytes, of all objects in the domain.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Usage-specific statistics about the domain.' })

export type DomainStatsSchema = z.infer<typeof DomainStatsSchema>

export const GetDomainResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  DefaultExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z
        .any()
        .meta({
          description: 'The default number of days until the data within the domain expires.',
        }),
    )
    .exactOptional(),
  DefaultEncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
    )
    .exactOptional(),
  DeadLetterQueueUrl: z
    .intersection(
      SqsQueueUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
    )
    .exactOptional(),
  Stats: z
    .intersection(
      DomainStatsSchema,
      z.any().meta({ description: 'Usage-specific statistics about the domain.' }),
    )
    .exactOptional(),
  Matching: z
    .intersection(
      MatchingResponseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
    )
    .exactOptional(),
  CreatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was created.' }),
  ),
  LastUpdatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type GetDomainResponseSchema = z.infer<typeof GetDomainResponseSchema>

export const IdentityResolutionJobStatusSchema = z.enum([
  'PENDING',
  'PREPROCESSING',
  'FIND_MATCHING',
  'MERGING',
  'COMPLETED',
  'PARTIAL_SUCCESS',
  'FAILED',
])

export type IdentityResolutionJobStatusSchema = z.infer<typeof IdentityResolutionJobStatusSchema>

export const S3KeyNameSchema = z.string().regex(/.*/).min(1).max(1024)

export type S3KeyNameSchema = z.infer<typeof S3KeyNameSchema>

export const S3ExportingLocationSchema = z
  .object({
    S3BucketName: z
      .intersection(
        S3BucketNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the S3 bucket name where Identity Resolution Jobs write result files.',
          }),
      )
      .exactOptional(),
    S3KeyName: z
      .intersection(
        S3KeyNameSchema,
        z
          .any()
          .meta({
            description:
              'The S3 key name of the location where Identity Resolution Jobs write result files.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The S3 location where Identity Resolution Jobs write result files.' })

export type S3ExportingLocationSchema = z.infer<typeof S3ExportingLocationSchema>

export const ExportingLocationSchema = z
  .object({
    S3Exporting: z
      .intersection(
        S3ExportingLocationSchema,
        z
          .any()
          .meta({
            description:
              'Information about the S3 location where Identity Resolution Jobs write result files.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The S3 location where Identity Resolution Jobs write result files.' })

export type ExportingLocationSchema = z.infer<typeof ExportingLocationSchema>

export const JobStatsSchema = z
  .object({
    NumberOfProfilesReviewed: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of profiles reviewed.' }))
      .exactOptional(),
    NumberOfMatchesFound: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of matches found.' }))
      .exactOptional(),
    NumberOfMergesDone: z
      .intersection(LongSchema, z.any().meta({ description: 'The number of merges completed.' }))
      .exactOptional(),
  })
  .meta({ description: 'Statistics about the Identity Resolution Job.' })

export type JobStatsSchema = z.infer<typeof JobStatsSchema>

export const GetIdentityResolutionJobResponseSchema = z.object({
  DomainName: z
    .intersection(NameSchema, z.any().meta({ description: 'The unique name of the domain.' }))
    .exactOptional(),
  JobId: z
    .intersection(
      UuidSchema,
      z.any().meta({ description: 'The unique identifier of the Identity Resolution Job.' }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      IdentityResolutionJobStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  Message: z
    .intersection(
      StringTo2048Schema,
      z
        .any()
        .meta({
          description:
            'The error messages that are generated when the Identity Resolution Job runs.',
        }),
    )
    .exactOptional(),
  JobStartTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of when the Identity Resolution Job was started or will be started.',
        }),
    )
    .exactOptional(),
  JobEndTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp of when the Identity Resolution Job was completed.' }),
    )
    .exactOptional(),
  LastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The timestamp of when the Identity Resolution Job was most recently edited.',
        }),
    )
    .exactOptional(),
  JobExpirationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp of when the Identity Resolution Job will expire.' }),
    )
    .exactOptional(),
  AutoMerging: z
    .intersection(
      AutoMergingSchema,
      z
        .any()
        .meta({
          description: 'Configuration settings for how to perform the auto-merging of profiles.',
        }),
    )
    .exactOptional(),
  ExportingLocation: z
    .intersection(
      ExportingLocationSchema,
      z
        .any()
        .meta({
          description: 'The S3 location where the Identity Resolution Job writes result files.',
        }),
    )
    .exactOptional(),
  JobStats: z
    .intersection(
      JobStatsSchema,
      z.any().meta({ description: 'Statistics about the Identity Resolution Job.' }),
    )
    .exactOptional(),
})

export type GetIdentityResolutionJobResponseSchema = z.infer<
  typeof GetIdentityResolutionJobResponseSchema
>

export const TypeNameSchema = z
  .string()
  .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
  .min(1)
  .max(255)

export type TypeNameSchema = z.infer<typeof TypeNameSchema>

export const ObjectTypeNamesSchema = z.record(z.string(), TypeNameSchema)

export type ObjectTypeNamesSchema = z.infer<typeof ObjectTypeNamesSchema>

export const GetIntegrationResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  Uri: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
  ),
  ObjectTypeName: z
    .intersection(
      TypeNameSchema,
      z.any().meta({ description: 'The name of the profile object type.' }),
    )
    .exactOptional(),
  CreatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was created.' }),
  ),
  LastUpdatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
  ObjectTypeNames: z
    .intersection(
      ObjectTypeNamesSchema,
      z
        .any()
        .meta({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
    )
    .exactOptional(),
  WorkflowId: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'Unique identifier for the workflow.' }),
    )
    .exactOptional(),
  IsUnstructured: z
    .intersection(
      OptionalBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        }),
    )
    .exactOptional(),
})

export type GetIntegrationResponseSchema = z.infer<typeof GetIntegrationResponseSchema>

export const TokenSchema = z.string().min(1).max(1024)

export type TokenSchema = z.infer<typeof TokenSchema>

export const MatchesNumberSchema = z.int().min(0)

export type MatchesNumberSchema = z.infer<typeof MatchesNumberSchema>

export const ProfileIdListSchema = z.array(UuidSchema)

export type ProfileIdListSchema = z.infer<typeof ProfileIdListSchema>

export const DoubleSchema = z.number()

export type DoubleSchema = z.infer<typeof DoubleSchema>

export const MatchItemSchema = z
  .object({
    MatchId: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({ description: 'The unique identifiers for this group of profiles that match.' }),
      )
      .exactOptional(),
    ProfileIds: z
      .intersection(
        ProfileIdListSchema,
        z.any().meta({ description: 'A list of identifiers for profiles that match.' }),
      )
      .exactOptional(),
    ConfidenceScore: z
      .intersection(
        DoubleSchema,
        z
          .any()
          .meta({
            description:
              'A number between 0 and 1, where a higher score means higher similarity. Examining match confidence scores lets you distinguish between groups of similar records in which the system is highly confident (which you may decide to merge), groups of similar records about which the system is uncertain (which you may decide to have reviewed by a human), and groups of similar records that the system deems to be unlikely (which you may decide to reject). Given confidence scores vary as per the data input, it should not be used an absolute measure of matching quality.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The Match group object.' })

export type MatchItemSchema = z.infer<typeof MatchItemSchema>

export const MatchesListSchema = z.array(MatchItemSchema)

export type MatchesListSchema = z.infer<typeof MatchesListSchema>

export const GetMatchesResponseSchema = z.object({
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
  MatchGenerationDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp this version of Match Result generated.' }),
    )
    .exactOptional(),
  PotentialMatches: z
    .intersection(
      MatchesNumberSchema,
      z.any().meta({ description: 'The number of potential matches found.' }),
    )
    .exactOptional(),
  Matches: z
    .intersection(
      MatchesListSchema,
      z.any().meta({ description: 'The list of matched profiles for this instance.' }),
    )
    .exactOptional(),
})

export type GetMatchesResponseSchema = z.infer<typeof GetMatchesResponseSchema>

export const TextSchema = z.string().min(1).max(1000)

export type TextSchema = z.infer<typeof TextSchema>

export const FieldContentTypeSchema = z.enum([
  'STRING',
  'NUMBER',
  'PHONE_NUMBER',
  'EMAIL_ADDRESS',
  'NAME',
])

export type FieldContentTypeSchema = z.infer<typeof FieldContentTypeSchema>

export const ObjectTypeFieldSchema = z
  .object({
    Source: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description:
              'A field of a ProfileObject. For example: _source.FirstName, where “_source” is a ProfileObjectType of a Zendesk user and “FirstName” is a field in that ObjectType.',
          }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        TextSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data in the standard ProfileObject model. For example: _profile.Address.PostalCode.',
          }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        FieldContentTypeSchema,
        z
          .any()
          .meta({
            description:
              'The content type of the field. Used for determining equality when searching.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a field in a ProfileObjectType.' })

export type ObjectTypeFieldSchema = z.infer<typeof ObjectTypeFieldSchema>

export const FieldMapSchema = z.record(z.string(), ObjectTypeFieldSchema)

export type FieldMapSchema = z.infer<typeof FieldMapSchema>

export const StandardIdentifierSchema = z.enum([
  'PROFILE',
  'ASSET',
  'CASE',
  'UNIQUE',
  'SECONDARY',
  'LOOKUP_ONLY',
  'NEW_ONLY',
  'ORDER',
])

export type StandardIdentifierSchema = z.infer<typeof StandardIdentifierSchema>

export const StandardIdentifierListSchema = z.array(StandardIdentifierSchema)

export type StandardIdentifierListSchema = z.infer<typeof StandardIdentifierListSchema>

export const FieldNameListSchema = z.array(NameSchema)

export type FieldNameListSchema = z.infer<typeof FieldNameListSchema>

export const ObjectTypeKeySchema = z
  .object({
    StandardIdentifiers: z
      .intersection(
        StandardIdentifierListSchema,
        z
          .any()
          .meta({
            description:
              'The types of keys that a ProfileObject can have. Each ProfileObject can have only 1 UNIQUE key but multiple PROFILE keys. PROFILE, ASSET, CASE, or ORDER means that this key can be used to tie an object to a PROFILE, ASSET, CASE, or ORDER respectively. UNIQUE means that it can be used to uniquely identify an object. If a key a is marked as SECONDARY, it will be used to search for profiles after all other PROFILE keys have been searched. A LOOKUP_ONLY key is only used to match a profile but is not persisted to be used for searching of the profile. A NEW_ONLY key is only used if the profile does not already exist before the object is ingested, otherwise it is only used for matching objects to profiles.',
          }),
      )
      .exactOptional(),
    FieldNames: z
      .intersection(
        FieldNameListSchema,
        z.any().meta({ description: 'The reference for the key name of the fields map.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that defines the Key element of a ProfileObject. A Key is a special element that can be used to search for a customer profile.',
  })

export type ObjectTypeKeySchema = z.infer<typeof ObjectTypeKeySchema>

export const ObjectTypeKeyListSchema = z.array(ObjectTypeKeySchema)

export type ObjectTypeKeyListSchema = z.infer<typeof ObjectTypeKeyListSchema>

export const KeyMapSchema = z.record(z.string(), ObjectTypeKeyListSchema)

export type KeyMapSchema = z.infer<typeof KeyMapSchema>

export const GetProfileObjectTypeResponseSchema = z.object({
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
  Description: z.intersection(
    TextSchema,
    z.any().meta({ description: 'The description of the profile object type.' }),
  ),
  TemplateId: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'A unique identifier for the object template.' }),
    )
    .exactOptional(),
  ExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z.any().meta({ description: 'The number of days until the data in the object expires.' }),
    )
    .exactOptional(),
  EncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
    )
    .exactOptional(),
  AllowProfileCreation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
    )
    .exactOptional(),
  SourceLastUpdatedTimestampFormat: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        }),
    )
    .exactOptional(),
  Fields: z
    .intersection(
      FieldMapSchema,
      z.any().meta({ description: 'A map of the name and ObjectType field.' }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      KeyMapSchema,
      z
        .any()
        .meta({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was created.' }),
    )
    .exactOptional(),
  LastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type GetProfileObjectTypeResponseSchema = z.infer<typeof GetProfileObjectTypeResponseSchema>

export const GetProfileObjectTypeTemplateResponseSchema = z.object({
  TemplateId: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'A unique identifier for the object template.' }),
    )
    .exactOptional(),
  SourceName: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the source of the object template.' }),
    )
    .exactOptional(),
  SourceObject: z
    .intersection(NameSchema, z.any().meta({ description: 'The source of the object template.' }))
    .exactOptional(),
  AllowProfileCreation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
    )
    .exactOptional(),
  SourceLastUpdatedTimestampFormat: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up.',
        }),
    )
    .exactOptional(),
  Fields: z
    .intersection(
      FieldMapSchema,
      z.any().meta({ description: 'A map of the name and ObjectType field.' }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      KeyMapSchema,
      z
        .any()
        .meta({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
    )
    .exactOptional(),
})

export type GetProfileObjectTypeTemplateResponseSchema = z.infer<
  typeof GetProfileObjectTypeTemplateResponseSchema
>

export const WorkflowTypeSchema = z.literal('APPFLOW_INTEGRATION')

export type WorkflowTypeSchema = z.infer<typeof WorkflowTypeSchema>

export const StatusSchema = z.enum([
  'NOT_STARTED',
  'IN_PROGRESS',
  'COMPLETE',
  'FAILED',
  'SPLIT',
  'RETRY',
  'CANCELLED',
])

export type StatusSchema = z.infer<typeof StatusSchema>

export const AppflowIntegrationWorkflowAttributesSchema = z
  .object({
    SourceConnectorType: z.intersection(
      SourceConnectorTypeSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the source connector type, such as Salesforce, ServiceNow, and Marketo. Indicates source of ingestion.',
        }),
    ),
    ConnectorProfileName: z.intersection(
      ConnectorProfileNameSchema,
      z
        .any()
        .meta({ description: 'The name of the AppFlow connector profile used for ingestion.' }),
    ),
    RoleArn: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Structure holding all <code>APPFLOW_INTEGRATION</code> specific workflow attributes.',
  })

export type AppflowIntegrationWorkflowAttributesSchema = z.infer<
  typeof AppflowIntegrationWorkflowAttributesSchema
>

export const WorkflowAttributesSchema = z
  .object({
    AppflowIntegration: z
      .intersection(
        AppflowIntegrationWorkflowAttributesSchema,
        z
          .any()
          .meta({
            description:
              'Workflow attributes specific to <code>APPFLOW_INTEGRATION</code> workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Structure to hold workflow attributes.' })

export type WorkflowAttributesSchema = z.infer<typeof WorkflowAttributesSchema>

export const AppflowIntegrationWorkflowMetricsSchema = z
  .object({
    RecordsProcessed: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'Number of records processed in <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    StepsCompleted: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description: 'Total steps completed in <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    TotalSteps: z.intersection(
      LongSchema,
      z.any().meta({ description: 'Total steps in <code>APPFLOW_INTEGRATION</code> workflow.' }),
    ),
  })
  .meta({
    description:
      'Workflow specific execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
  })

export type AppflowIntegrationWorkflowMetricsSchema = z.infer<
  typeof AppflowIntegrationWorkflowMetricsSchema
>

export const WorkflowMetricsSchema = z
  .object({
    AppflowIntegration: z
      .intersection(
        AppflowIntegrationWorkflowMetricsSchema,
        z
          .any()
          .meta({
            description:
              'Workflow execution metrics for <code>APPFLOW_INTEGRATION</code> workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Generic object containing workflow execution metrics.' })

export type WorkflowMetricsSchema = z.infer<typeof WorkflowMetricsSchema>

export const GetWorkflowResponseSchema = z.object({
  WorkflowId: z
    .intersection(UuidSchema, z.any().meta({ description: 'Unique identifier for the workflow.' }))
    .exactOptional(),
  WorkflowType: z
    .intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(StatusSchema, z.any().meta({ description: 'Status of workflow execution.' }))
    .exactOptional(),
  ErrorDescription: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'Workflow error messages during execution (if any).' }),
    )
    .exactOptional(),
  StartDate: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The timestamp that represents when workflow execution started.' }),
    )
    .exactOptional(),
  LastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp that represents when workflow execution last updated.',
        }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      WorkflowAttributesSchema,
      z.any().meta({ description: 'Attributes provided for workflow execution.' }),
    )
    .exactOptional(),
  Metrics: z
    .intersection(
      WorkflowMetricsSchema,
      z.any().meta({ description: 'Workflow specific execution metrics.' }),
    )
    .exactOptional(),
})

export type GetWorkflowResponseSchema = z.infer<typeof GetWorkflowResponseSchema>

export const AppflowIntegrationWorkflowStepSchema = z
  .object({
    FlowName: z.intersection(
      FlowNameSchema,
      z
        .any()
        .meta({
          description:
            'Name of the flow created during execution of workflow step. <code>APPFLOW_INTEGRATION</code> workflow type creates an appflow flow during workflow step execution on the customers behalf.',
        }),
    ),
    Status: z.intersection(
      StatusSchema,
      z
        .any()
        .meta({
          description: 'Workflow step status for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    ExecutionMessage: z.intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'Message indicating execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    RecordsProcessed: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'Total number of records processed during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    BatchRecordsStartTime: z.intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'Start datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    BatchRecordsEndTime: z.intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'End datetime of records pulled in batch during execution of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Creation timestamp of workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
    LastUpdatedAt: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'Last updated timestamp for workflow step for <code>APPFLOW_INTEGRATION</code> workflow.',
        }),
    ),
  })
  .meta({ description: 'Workflow step details for <code>APPFLOW_INTEGRATION</code> workflow.' })

export type AppflowIntegrationWorkflowStepSchema = z.infer<
  typeof AppflowIntegrationWorkflowStepSchema
>

export const WorkflowStepItemSchema = z
  .object({
    AppflowIntegration: z
      .intersection(
        AppflowIntegrationWorkflowStepSchema,
        z
          .any()
          .meta({
            description:
              'Workflow step information specific to <code>APPFLOW_INTEGRATION</code> workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List containing steps in workflow.' })

export type WorkflowStepItemSchema = z.infer<typeof WorkflowStepItemSchema>

export const WorkflowStepsListSchema = z.array(WorkflowStepItemSchema)

export type WorkflowStepsListSchema = z.infer<typeof WorkflowStepsListSchema>

export const GetWorkflowStepsResponseSchema = z.object({
  WorkflowId: z
    .intersection(UuidSchema, z.any().meta({ description: 'Unique identifier for the workflow.' }))
    .exactOptional(),
  WorkflowType: z
    .intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
    )
    .exactOptional(),
  Items: z
    .intersection(
      WorkflowStepsListSchema,
      z.any().meta({ description: 'List containing workflow step details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type GetWorkflowStepsResponseSchema = z.infer<typeof GetWorkflowStepsResponseSchema>

export const ListIntegrationItemSchema = z
  .object({
    DomainName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The unique name of the domain.' }),
    ),
    Uri: z.intersection(
      String1To255Schema,
      z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    ),
    ObjectTypeName: z
      .intersection(
        TypeNameSchema,
        z.any().meta({ description: 'The name of the profile object type.' }),
      )
      .exactOptional(),
    CreatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was created.' }),
    ),
    LastUpdatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
      )
      .exactOptional(),
    ObjectTypeNames: z
      .intersection(
        ObjectTypeNamesSchema,
        z
          .any()
          .meta({
            description:
              'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
          }),
      )
      .exactOptional(),
    WorkflowId: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'Unique identifier for the workflow.' }),
      )
      .exactOptional(),
    IsUnstructured: z
      .intersection(
        OptionalBooleanSchema,
        z
          .any()
          .meta({
            description:
              "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An integration in list of integrations.' })

export type ListIntegrationItemSchema = z.infer<typeof ListIntegrationItemSchema>

export const IntegrationListSchema = z.array(ListIntegrationItemSchema)

export type IntegrationListSchema = z.infer<typeof IntegrationListSchema>

export const ListAccountIntegrationsResponseSchema = z.object({
  Items: z
    .intersection(
      IntegrationListSchema,
      z.any().meta({ description: 'The list of ListAccountIntegration instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token from the previous ListAccountIntegrations API call.',
        }),
    )
    .exactOptional(),
})

export type ListAccountIntegrationsResponseSchema = z.infer<
  typeof ListAccountIntegrationsResponseSchema
>

export const ListDomainItemSchema = z
  .object({
    DomainName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'The unique name of the domain.' }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was created.' }),
    ),
    LastUpdatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object in a list that represents a domain.' })

export type ListDomainItemSchema = z.infer<typeof ListDomainItemSchema>

export const DomainListSchema = z.array(ListDomainItemSchema)

export type DomainListSchema = z.infer<typeof DomainListSchema>

export const ListDomainsResponseSchema = z.object({
  Items: z
    .intersection(
      DomainListSchema,
      z.any().meta({ description: 'The list of ListDomains instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'The pagination token from the previous ListDomains API call.' }),
    )
    .exactOptional(),
})

export type ListDomainsResponseSchema = z.infer<typeof ListDomainsResponseSchema>

export const IdentityResolutionJobSchema = z
  .object({
    DomainName: z
      .intersection(NameSchema, z.any().meta({ description: 'The unique name of the domain.' }))
      .exactOptional(),
    JobId: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'The unique identifier of the Identity Resolution Job.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        IdentityResolutionJobStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The status of the Identity Resolution Job.</p> <ul> <li> <p> <code>PENDING</code>: The Identity Resolution Job is scheduled but has not started yet. If you turn off the Identity Resolution feature in your domain, jobs in the <code>PENDING</code> state are deleted.</p> </li> <li> <p> <code>PREPROCESSING</code>: The Identity Resolution Job is loading your data.</p> </li> <li> <p> <code>FIND_MATCHING</code>: The Identity Resolution Job is using the machine learning model to identify profiles that belong to the same matching group.</p> </li> <li> <p> <code>MERGING</code>: The Identity Resolution Job is merging duplicate profiles.</p> </li> <li> <p> <code>COMPLETED</code>: The Identity Resolution Job completed successfully.</p> </li> <li> <p> <code>PARTIAL_SUCCESS</code>: There's a system error and not all of the data is merged. The Identity Resolution Job writes a message indicating the source of the problem.</p> </li> <li> <p> <code>FAILED</code>: The Identity Resolution Job did not merge any data. It writes a message indicating the source of the problem.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    JobStartTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({ description: 'The timestamp of when the job was started or will be started.' }),
      )
      .exactOptional(),
    JobEndTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of when the job was completed.' }),
      )
      .exactOptional(),
    JobStats: z
      .intersection(
        JobStatsSchema,
        z.any().meta({ description: 'Statistics about an Identity Resolution Job.' }),
      )
      .exactOptional(),
    ExportingLocation: z
      .intersection(
        ExportingLocationSchema,
        z
          .any()
          .meta({
            description: 'The S3 location where the Identity Resolution Job writes result files.',
          }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        StringTo2048Schema,
        z
          .any()
          .meta({
            description:
              'The error messages that are generated when the Identity Resolution Job runs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the Identity Resolution Job.' })

export type IdentityResolutionJobSchema = z.infer<typeof IdentityResolutionJobSchema>

export const IdentityResolutionJobsListSchema = z.array(IdentityResolutionJobSchema)

export type IdentityResolutionJobsListSchema = z.infer<typeof IdentityResolutionJobsListSchema>

export const ListIdentityResolutionJobsResponseSchema = z.object({
  IdentityResolutionJobsList: z
    .intersection(
      IdentityResolutionJobsListSchema,
      z.any().meta({ description: 'A list of Identity Resolution Jobs.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListIdentityResolutionJobsResponseSchema = z.infer<
  typeof ListIdentityResolutionJobsResponseSchema
>

export const ListIntegrationsResponseSchema = z.object({
  Items: z
    .intersection(
      IntegrationListSchema,
      z.any().meta({ description: 'The list of ListIntegrations instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token from the previous ListIntegrations API call.' }),
    )
    .exactOptional(),
})

export type ListIntegrationsResponseSchema = z.infer<typeof ListIntegrationsResponseSchema>

export const ListProfileObjectTypeTemplateItemSchema = z
  .object({
    TemplateId: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'A unique identifier for the object template.' }),
      )
      .exactOptional(),
    SourceName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the source of the object template.' }),
      )
      .exactOptional(),
    SourceObject: z
      .intersection(NameSchema, z.any().meta({ description: 'The source of the object template.' }))
      .exactOptional(),
  })
  .meta({ description: 'A ProfileObjectTypeTemplate in a list of ProfileObjectTypeTemplates.' })

export type ListProfileObjectTypeTemplateItemSchema = z.infer<
  typeof ListProfileObjectTypeTemplateItemSchema
>

export const ProfileObjectTypeTemplateListSchema = z.array(ListProfileObjectTypeTemplateItemSchema)

export type ProfileObjectTypeTemplateListSchema = z.infer<
  typeof ProfileObjectTypeTemplateListSchema
>

export const ListProfileObjectTypeTemplatesResponseSchema = z.object({
  Items: z
    .intersection(
      ProfileObjectTypeTemplateListSchema,
      z.any().meta({ description: 'The list of ListProfileObjectType template instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token from the previous ListObjectTypeTemplates API call. ',
        }),
    )
    .exactOptional(),
})

export type ListProfileObjectTypeTemplatesResponseSchema = z.infer<
  typeof ListProfileObjectTypeTemplatesResponseSchema
>

export const ListProfileObjectTypeItemSchema = z
  .object({
    ObjectTypeName: z.intersection(
      TypeNameSchema,
      z.any().meta({ description: 'The name of the profile object type.' }),
    ),
    Description: z.intersection(
      TextSchema,
      z.any().meta({ description: 'Description of the profile object type.' }),
    ),
    CreatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of when the domain was created.' }),
      )
      .exactOptional(),
    LastUpdatedAt: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description: 'The tags used to organize, track, or control access for this resource.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A ProfileObjectType instance.' })

export type ListProfileObjectTypeItemSchema = z.infer<typeof ListProfileObjectTypeItemSchema>

export const ProfileObjectTypeListSchema = z.array(ListProfileObjectTypeItemSchema)

export type ProfileObjectTypeListSchema = z.infer<typeof ProfileObjectTypeListSchema>

export const ListProfileObjectTypesResponseSchema = z.object({
  Items: z
    .intersection(
      ProfileObjectTypeListSchema,
      z.any().meta({ description: 'The list of ListProfileObjectTypes instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z.any().meta({ description: 'Identifies the next page of results to return.' }),
    )
    .exactOptional(),
})

export type ListProfileObjectTypesResponseSchema = z.infer<
  typeof ListProfileObjectTypesResponseSchema
>

export const StringifiedJsonSchema = z.string().min(1).max(256000)

export type StringifiedJsonSchema = z.infer<typeof StringifiedJsonSchema>

export const ListProfileObjectsItemSchema = z
  .object({
    ObjectTypeName: z
      .intersection(
        TypeNameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the kind of object being added to a profile, such as "Salesforce-Account."',
          }),
      )
      .exactOptional(),
    ProfileObjectUniqueKey: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({
            description: 'The unique identifier of the ProfileObject generated by the service.',
          }),
      )
      .exactOptional(),
    Object: z
      .intersection(
        StringifiedJsonSchema,
        z
          .any()
          .meta({
            description: 'A JSON representation of a ProfileObject that belongs to a profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A ProfileObject in a list of ProfileObjects.' })

export type ListProfileObjectsItemSchema = z.infer<typeof ListProfileObjectsItemSchema>

export const ProfileObjectListSchema = z.array(ListProfileObjectsItemSchema)

export type ProfileObjectListSchema = z.infer<typeof ProfileObjectListSchema>

export const ListProfileObjectsResponseSchema = z.object({
  Items: z
    .intersection(
      ProfileObjectListSchema,
      z.any().meta({ description: 'The list of ListProfileObject instances.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description: 'The pagination token from the previous call to ListProfileObjects.',
        }),
    )
    .exactOptional(),
})

export type ListProfileObjectsResponseSchema = z.infer<typeof ListProfileObjectsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListWorkflowsItemSchema = z
  .object({
    WorkflowType: z.intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
    ),
    WorkflowId: z.intersection(
      String1To255Schema,
      z.any().meta({ description: 'Unique identifier for the workflow.' }),
    ),
    Status: z.intersection(
      StatusSchema,
      z.any().meta({ description: 'Status of workflow execution.' }),
    ),
    StatusDescription: z.intersection(
      String1To255Schema,
      z.any().meta({ description: 'Description for workflow execution status.' }),
    ),
    CreatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Creation timestamp for workflow.' }),
    ),
    LastUpdatedAt: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'Last updated timestamp for workflow.' }),
    ),
  })
  .meta({ description: 'A workflow in list of workflows.' })

export type ListWorkflowsItemSchema = z.infer<typeof ListWorkflowsItemSchema>

export const WorkflowListSchema = z.array(ListWorkflowsItemSchema)

export type WorkflowListSchema = z.infer<typeof WorkflowListSchema>

export const ListWorkflowsResponseSchema = z.object({
  Items: z
    .intersection(
      WorkflowListSchema,
      z.any().meta({ description: 'List containing workflow details.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({
          description:
            'If there are additional results, this is the token for the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ListWorkflowsResponseSchema = z.infer<typeof ListWorkflowsResponseSchema>

export const MergeProfilesResponseSchema = z.object({
  Message: z
    .intersection(
      MessageSchema,
      z.any().meta({ description: 'A message that indicates the merge request is complete.' }),
    )
    .exactOptional(),
})

export type MergeProfilesResponseSchema = z.infer<typeof MergeProfilesResponseSchema>

export const AttributeSourceIdMapSchema = z.record(z.string(), UuidSchema)

export type AttributeSourceIdMapSchema = z.infer<typeof AttributeSourceIdMapSchema>

export const PutIntegrationResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  Uri: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
  ),
  ObjectTypeName: z
    .intersection(
      TypeNameSchema,
      z.any().meta({ description: 'The name of the profile object type.' }),
    )
    .exactOptional(),
  CreatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was created.' }),
  ),
  LastUpdatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
  ObjectTypeNames: z
    .intersection(
      ObjectTypeNamesSchema,
      z
        .any()
        .meta({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
    )
    .exactOptional(),
  WorkflowId: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'Unique identifier for the workflow.' }),
    )
    .exactOptional(),
  IsUnstructured: z
    .intersection(
      OptionalBooleanSchema,
      z
        .any()
        .meta({
          description:
            "Boolean that shows if the Flow that's associated with the Integration is created in Amazon Appflow, or with ObjectTypeName equals _unstructured via API/CLI in flowDefinition.",
        }),
    )
    .exactOptional(),
})

export type PutIntegrationResponseSchema = z.infer<typeof PutIntegrationResponseSchema>

export const PutProfileObjectResponseSchema = z.object({
  ProfileObjectUniqueKey: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description: 'The unique identifier of the profile object generated by the service.',
        }),
    )
    .exactOptional(),
})

export type PutProfileObjectResponseSchema = z.infer<typeof PutProfileObjectResponseSchema>

export const PutProfileObjectTypeResponseSchema = z.object({
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
  Description: z.intersection(
    TextSchema,
    z.any().meta({ description: 'Description of the profile object type.' }),
  ),
  TemplateId: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'A unique identifier for the object template.' }),
    )
    .exactOptional(),
  ExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z.any().meta({ description: 'The number of days until the data in the object expires.' }),
    )
    .exactOptional(),
  EncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
    )
    .exactOptional(),
  AllowProfileCreation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
    )
    .exactOptional(),
  SourceLastUpdatedTimestampFormat: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up in fields that were parsed using <a href="https://docs.oracle.com/javase/10/docs/api/java/text/SimpleDateFormat.html">SimpleDateFormat</a>. If you have <code>sourceLastUpdatedTimestamp</code> in your field, you must set up <code>sourceLastUpdatedTimestampFormat</code>.',
        }),
    )
    .exactOptional(),
  Fields: z
    .intersection(
      FieldMapSchema,
      z.any().meta({ description: 'A map of the name and ObjectType field.' }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      KeyMapSchema,
      z
        .any()
        .meta({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
    )
    .exactOptional(),
  CreatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was created.' }),
    )
    .exactOptional(),
  LastUpdatedAt: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type PutProfileObjectTypeResponseSchema = z.infer<typeof PutProfileObjectTypeResponseSchema>

export const String1To1000Schema = z.string().min(1).max(1000)

export type String1To1000Schema = z.infer<typeof String1To1000Schema>

export const PartyTypeSchema = z
  .enum(['INDIVIDUAL', 'BUSINESS', 'OTHER'])
  .meta({ deprecated: true })

export type PartyTypeSchema = z.infer<typeof PartyTypeSchema>

export const GenderSchema = z.enum(['MALE', 'FEMALE', 'UNSPECIFIED']).meta({ deprecated: true })

export type GenderSchema = z.infer<typeof GenderSchema>

export const AddressSchema = z
  .object({
    Address1: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The first line of a customer address.' }),
      )
      .exactOptional(),
    Address2: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The second line of a customer address.' }),
      )
      .exactOptional(),
    Address3: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The third line of a customer address.' }),
      )
      .exactOptional(),
    Address4: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The fourth line of a customer address.' }),
      )
      .exactOptional(),
    City: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The city in which a customer lives.' }),
      )
      .exactOptional(),
    County: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The county in which a customer lives.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The state in which a customer lives.' }),
      )
      .exactOptional(),
    Province: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The province in which a customer lives.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The country in which a customer lives.' }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The postal code of a customer address.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A generic address associated with the customer that is not mailing, shipping, or billing.',
  })

export type AddressSchema = z.infer<typeof AddressSchema>

export const AttributesSchema = z.record(z.string(), String1To255Schema)

export type AttributesSchema = z.infer<typeof AttributesSchema>

export const FoundByKeyValueSchema = z
  .object({
    KeyName: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'A searchable identifier of a customer profile.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(RequestValueListSchema, z.any().meta({ description: 'A list of key values.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that were used to find a profile returned in response to a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request. ',
  })

export type FoundByKeyValueSchema = z.infer<typeof FoundByKeyValueSchema>

export const FoundByListSchema = z.array(FoundByKeyValueSchema).min(1).max(5)

export type FoundByListSchema = z.infer<typeof FoundByListSchema>

export const ProfileSchema = z
  .object({
    ProfileId: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'The unique identifier of a customer profile.' }),
      )
      .exactOptional(),
    AccountNumber: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({ description: 'A unique account number that you have given to the customer.' }),
      )
      .exactOptional(),
    AdditionalInformation: z
      .intersection(
        String1To1000Schema,
        z
          .any()
          .meta({ description: 'Any additional information relevant to the customer’s profile.' }),
      )
      .exactOptional(),
    PartyType: z
      .intersection(
        PartyTypeSchema,
        z.any().meta({ description: 'The type of profile used to describe the customer.' }),
      )
      .exactOptional(),
    BusinessName: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The name of the customer’s business.' }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s first name.' }))
      .exactOptional(),
    MiddleName: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s middle name.' }),
      )
      .exactOptional(),
    LastName: z
      .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s last name.' }))
      .exactOptional(),
    BirthDate: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s birth date. ' }),
      )
      .exactOptional(),
    Gender: z
      .intersection(
        GenderSchema,
        z.any().meta({ description: 'The gender with which the customer identifies. ' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({
            description:
              "The customer's phone number, which has not been specified as a mobile, home, or business number.",
          }),
      )
      .exactOptional(),
    MobilePhoneNumber: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s mobile phone number.' }),
      )
      .exactOptional(),
    HomePhoneNumber: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s home phone number.' }),
      )
      .exactOptional(),
    BusinessPhoneNumber: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s home phone number.' }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({
            description:
              'The customer’s email address, which has not been specified as a personal or business address. ',
          }),
      )
      .exactOptional(),
    PersonalEmailAddress: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s personal email address.' }),
      )
      .exactOptional(),
    BusinessEmailAddress: z
      .intersection(
        String1To255Schema,
        z.any().meta({ description: 'The customer’s business email address.' }),
      )
      .exactOptional(),
    Address: z
      .intersection(
        AddressSchema,
        z
          .any()
          .meta({
            description:
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
          }),
      )
      .exactOptional(),
    ShippingAddress: z
      .intersection(
        AddressSchema,
        z.any().meta({ description: 'The customer’s shipping address.' }),
      )
      .exactOptional(),
    MailingAddress: z
      .intersection(AddressSchema, z.any().meta({ description: 'The customer’s mailing address.' }))
      .exactOptional(),
    BillingAddress: z
      .intersection(AddressSchema, z.any().meta({ description: 'The customer’s billing address.' }))
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributesSchema,
        z.any().meta({ description: 'A key value pair of attributes of a customer profile.' }),
      )
      .exactOptional(),
    FoundByItems: z
      .intersection(
        FoundByListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of items used to find a profile returned in a <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> response. An item is a key-value(s) pair that matches an attribute in the profile.</p> <p>If the optional <code>AdditionalSearchKeys</code> parameter was included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request, the <code>FoundByItems</code> list should be interpreted based on the <code>LogicalOperator</code> used in the request:</p> <ul> <li> <p> <code>AND</code> - The profile included in the response matched all of the search keys specified in the request. The <code>FoundByItems</code> will include all of the key-value(s) pairs that were specified in the request (as this is a requirement of <code>AND</code> search logic).</p> </li> <li> <p> <code>OR</code> - The profile included in the response matched at least one of the search keys specified in the request. The <code>FoundByItems</code> will include each of the key-value(s) pairs that the profile was found by.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if the <code>LogicalOperator</code> parameter is not included in the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> request.</p>',
          }),
      )
      .exactOptional(),
    PartyTypeString: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({ description: 'An alternative to PartyType which accepts any string as input.' }),
      )
      .exactOptional(),
    GenderString: z
      .intersection(
        String1To255Schema,
        z
          .any()
          .meta({ description: 'An alternative to Gender which accepts any string as input.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The standard profile of a customer.' })

export type ProfileSchema = z.infer<typeof ProfileSchema>

export const ProfileListSchema = z.array(ProfileSchema)

export type ProfileListSchema = z.infer<typeof ProfileListSchema>

export const SearchProfilesResponseSchema = z.object({
  Items: z
    .intersection(
      ProfileListSchema,
      z.any().meta({ description: 'The list of Profiles matching the search criteria.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      TokenSchema,
      z
        .any()
        .meta({ description: 'The pagination token from the previous SearchProfiles API call.' }),
    )
    .exactOptional(),
})

export type SearchProfilesResponseSchema = z.infer<typeof SearchProfilesResponseSchema>

export const AdditionalSearchKeySchema = z
  .object({
    KeyName: z.intersection(
      NameSchema,
      z.any().meta({ description: 'A searchable identifier of a customer profile.' }),
    ),
    Values: z.intersection(
      RequestValueListSchema,
      z.any().meta({ description: 'A list of key values.' }),
    ),
  })
  .meta({
    description:
      'A data type pair that consists of a <code>KeyName</code> and <code>Values</code> list that is used in conjunction with the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-KeyName">KeyName</a> and <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html#customerprofiles-SearchProfiles-request-Values">Values</a> parameters to search for profiles using the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_SearchProfiles.html">SearchProfiles</a> API.',
  })

export type AdditionalSearchKeySchema = z.infer<typeof AdditionalSearchKeySchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const UpdateDomainResponseSchema = z.object({
  DomainName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'The unique name of the domain.' }),
  ),
  DefaultExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z
        .any()
        .meta({
          description: 'The default number of days until the data within the domain expires.',
        }),
    )
    .exactOptional(),
  DefaultEncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
    )
    .exactOptional(),
  DeadLetterQueueUrl: z
    .intersection(
      SqsQueueUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications.',
        }),
    )
    .exactOptional(),
  Matching: z
    .intersection(
      MatchingResponseSchema,
      z
        .any()
        .meta({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
    )
    .exactOptional(),
  CreatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was created.' }),
  ),
  LastUpdatedAt: z.intersection(
    TimestampSchema,
    z.any().meta({ description: 'The timestamp of when the domain was most recently edited.' }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type UpdateDomainResponseSchema = z.infer<typeof UpdateDomainResponseSchema>

export const UpdateProfileResponseSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
})

export type UpdateProfileResponseSchema = z.infer<typeof UpdateProfileResponseSchema>

export const String0To255Schema = z.string().min(0).max(255)

export type String0To255Schema = z.infer<typeof String0To255Schema>

export const AddProfileKeyRequestSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
  KeyName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      }),
  ),
  Values: z.intersection(
    RequestValueListSchema,
    z.any().meta({ description: 'A list of key values.' }),
  ),
})

export type AddProfileKeyRequestSchema = z.infer<typeof AddProfileKeyRequestSchema>

export const MatchingRequestSchema = z
  .object({
    Enabled: z.intersection(
      OptionalBooleanSchema,
      z
        .any()
        .meta({ description: 'The flag that enables the matching process of duplicate profiles.' }),
    ),
    JobSchedule: z
      .intersection(
        JobScheduleSchema,
        z
          .any()
          .meta({
            description:
              'The day and time when do you want to start the Identity Resolution Job every week.',
          }),
      )
      .exactOptional(),
    AutoMerging: z
      .intersection(
        AutoMergingSchema,
        z.any().meta({ description: 'Configuration information about the auto-merging process.' }),
      )
      .exactOptional(),
    ExportingConfig: z
      .intersection(
        ExportingConfigSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The flag that enables the matching process of duplicate profiles.' })

export type MatchingRequestSchema = z.infer<typeof MatchingRequestSchema>

export const CreateDomainRequestSchema = z.object({
  DefaultExpirationDays: z.intersection(
    ExpirationDaysIntegerSchema,
    z
      .any()
      .meta({
        description: 'The default number of days until the data within the domain expires.',
      }),
  ),
  DefaultEncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        }),
    )
    .exactOptional(),
  DeadLetterQueueUrl: z
    .intersection(
      SqsQueueUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        }),
    )
    .exactOptional(),
  Matching: z
    .intersection(
      MatchingRequestSchema,
      z
        .any()
        .meta({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateDomainRequestSchema = z.infer<typeof CreateDomainRequestSchema>

export const IntegrationConfigSchema = z
  .object({
    AppflowIntegration: z
      .intersection(
        AppflowIntegrationSchema,
        z
          .any()
          .meta({
            description: 'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration data for integration workflow.' })

export type IntegrationConfigSchema = z.infer<typeof IntegrationConfigSchema>

export const RoleArnSchema = z
  .string()
  .regex(/arn:aws:iam:.*:[0-9]+:.*/)
  .max(512)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const CreateIntegrationWorkflowRequestSchema = z.object({
  WorkflowType: z.intersection(
    WorkflowTypeSchema,
    z
      .any()
      .meta({
        description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
      }),
  ),
  IntegrationConfig: z.intersection(
    IntegrationConfigSchema,
    z.any().meta({ description: 'Configuration data for integration workflow.' }),
  ),
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
  RoleArn: z.intersection(
    RoleArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
      }),
  ),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type CreateIntegrationWorkflowRequestSchema = z.infer<
  typeof CreateIntegrationWorkflowRequestSchema
>

export const CreateProfileRequestSchema = z.object({
  AccountNumber: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'A unique account number that you have given to the customer.' }),
    )
    .exactOptional(),
  AdditionalInformation: z
    .intersection(
      String1To1000Schema,
      z
        .any()
        .meta({ description: 'Any additional information relevant to the customer’s profile.' }),
    )
    .exactOptional(),
  PartyType: z
    .intersection(
      PartyTypeSchema,
      z.any().meta({ description: 'The type of profile used to describe the customer.' }),
    )
    .exactOptional(),
  BusinessName: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The name of the customer’s business.' }),
    )
    .exactOptional(),
  FirstName: z
    .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s first name.' }))
    .exactOptional(),
  MiddleName: z
    .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s middle name.' }))
    .exactOptional(),
  LastName: z
    .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s last name.' }))
    .exactOptional(),
  BirthDate: z
    .intersection(String1To255Schema, z.any().meta({ description: 'The customer’s birth date. ' }))
    .exactOptional(),
  Gender: z
    .intersection(
      GenderSchema,
      z.any().meta({ description: 'The gender with which the customer identifies. ' }),
    )
    .exactOptional(),
  PhoneNumber: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        }),
    )
    .exactOptional(),
  MobilePhoneNumber: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The customer’s mobile phone number.' }),
    )
    .exactOptional(),
  HomePhoneNumber: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The customer’s home phone number.' }),
    )
    .exactOptional(),
  BusinessPhoneNumber: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The customer’s business phone number.' }),
    )
    .exactOptional(),
  EmailAddress: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        }),
    )
    .exactOptional(),
  PersonalEmailAddress: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The customer’s personal email address.' }),
    )
    .exactOptional(),
  BusinessEmailAddress: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The customer’s business email address.' }),
    )
    .exactOptional(),
  Address: z
    .intersection(
      AddressSchema,
      z
        .any()
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        }),
    )
    .exactOptional(),
  ShippingAddress: z
    .intersection(AddressSchema, z.any().meta({ description: 'The customer’s shipping address.' }))
    .exactOptional(),
  MailingAddress: z
    .intersection(AddressSchema, z.any().meta({ description: 'The customer’s mailing address.' }))
    .exactOptional(),
  BillingAddress: z
    .intersection(AddressSchema, z.any().meta({ description: 'The customer’s billing address.' }))
    .exactOptional(),
  Attributes: z
    .intersection(
      AttributesSchema,
      z.any().meta({ description: 'A key value pair of attributes of a customer profile.' }),
    )
    .exactOptional(),
  PartyTypeString: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        }),
    )
    .exactOptional(),
  GenderString: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        }),
    )
    .exactOptional(),
})

export type CreateProfileRequestSchema = z.infer<typeof CreateProfileRequestSchema>

export const DeleteDomainRequestSchema = z.object({})

export type DeleteDomainRequestSchema = z.infer<typeof DeleteDomainRequestSchema>

export const DeleteIntegrationRequestSchema = z.object({
  Uri: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
  ),
})

export type DeleteIntegrationRequestSchema = z.infer<typeof DeleteIntegrationRequestSchema>

export const DeleteProfileKeyRequestSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
  KeyName: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A searchable identifier of a customer profile.' }),
  ),
  Values: z.intersection(
    RequestValueListSchema,
    z.any().meta({ description: 'A list of key values.' }),
  ),
})

export type DeleteProfileKeyRequestSchema = z.infer<typeof DeleteProfileKeyRequestSchema>

export const DeleteProfileObjectRequestSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
  ProfileObjectUniqueKey: z.intersection(
    String1To255Schema,
    z
      .any()
      .meta({
        description: 'The unique identifier of the profile object generated by the service.',
      }),
  ),
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
})

export type DeleteProfileObjectRequestSchema = z.infer<typeof DeleteProfileObjectRequestSchema>

export const DeleteProfileObjectTypeRequestSchema = z.object({})

export type DeleteProfileObjectTypeRequestSchema = z.infer<
  typeof DeleteProfileObjectTypeRequestSchema
>

export const DeleteProfileRequestSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
})

export type DeleteProfileRequestSchema = z.infer<typeof DeleteProfileRequestSchema>

export const DeleteWorkflowRequestSchema = z.object({})

export type DeleteWorkflowRequestSchema = z.infer<typeof DeleteWorkflowRequestSchema>

export const FieldSourceProfileIdsSchema = z
  .object({
    AccountNumber: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the account number field to be merged. ' }),
      )
      .exactOptional(),
    AdditionalInformation: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the additional information field to be merged.',
          }),
      )
      .exactOptional(),
    PartyType: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the party type field to be merged.' }),
      )
      .exactOptional(),
    BusinessName: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the business name field to be merged.' }),
      )
      .exactOptional(),
    FirstName: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the first name field to be merged.' }),
      )
      .exactOptional(),
    MiddleName: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the middle name field to be merged.' }),
      )
      .exactOptional(),
    LastName: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the last name field to be merged.' }),
      )
      .exactOptional(),
    BirthDate: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the birthdate field to be merged.' }),
      )
      .exactOptional(),
    Gender: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the gender field to be merged.' }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the phone number field to be merged.' }),
      )
      .exactOptional(),
    MobilePhoneNumber: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the mobile phone number field to be merged.',
          }),
      )
      .exactOptional(),
    HomePhoneNumber: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the home phone number field to be merged.',
          }),
      )
      .exactOptional(),
    BusinessPhoneNumber: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the business phone number field to be merged.',
          }),
      )
      .exactOptional(),
    EmailAddress: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the email address field to be merged.' }),
      )
      .exactOptional(),
    PersonalEmailAddress: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the personal email address field to be merged.',
          }),
      )
      .exactOptional(),
    BusinessEmailAddress: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the party type field to be merged.' }),
      )
      .exactOptional(),
    Address: z
      .intersection(
        UuidSchema,
        z.any().meta({ description: 'A unique identifier for the party type field to be merged.' }),
      )
      .exactOptional(),
    ShippingAddress: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the shipping address field to be merged.',
          }),
      )
      .exactOptional(),
    MailingAddress: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the mailing address field to be merged.' }),
      )
      .exactOptional(),
    BillingAddress: z
      .intersection(
        UuidSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the billing type field to be merged.' }),
      )
      .exactOptional(),
    Attributes: z
      .intersection(
        AttributeSourceIdMapSchema,
        z.any().meta({ description: 'A unique identifier for the attributes field to be merged.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A duplicate customer profile that is to be merged into a main profile. ' })

export type FieldSourceProfileIdsSchema = z.infer<typeof FieldSourceProfileIdsSchema>

export const GetAutoMergingPreviewRequestSchema = z.object({
  Consolidation: z.intersection(
    ConsolidationSchema,
    z
      .any()
      .meta({ description: 'A list of matching attributes that represent matching criteria.' }),
  ),
  ConflictResolution: z.intersection(
    ConflictResolutionSchema,
    z
      .any()
      .meta({
        description:
          'How the auto-merging process should resolve conflicts between different profiles.',
      }),
  ),
  MinAllowedConfidenceScoreForMerging: z
    .intersection(
      Double0To1Schema,
      z
        .any()
        .meta({
          description:
            'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        }),
    )
    .exactOptional(),
})

export type GetAutoMergingPreviewRequestSchema = z.infer<typeof GetAutoMergingPreviewRequestSchema>

export const GetDomainRequestSchema = z.object({})

export type GetDomainRequestSchema = z.infer<typeof GetDomainRequestSchema>

export const GetIdentityResolutionJobRequestSchema = z.object({})

export type GetIdentityResolutionJobRequestSchema = z.infer<
  typeof GetIdentityResolutionJobRequestSchema
>

export const GetIntegrationRequestSchema = z.object({
  Uri: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
  ),
})

export type GetIntegrationRequestSchema = z.infer<typeof GetIntegrationRequestSchema>

export const MaxSize100Schema = z.int().min(1).max(100)

export type MaxSize100Schema = z.infer<typeof MaxSize100Schema>

export const GetMatchesRequestSchema = z.object({})

export type GetMatchesRequestSchema = z.infer<typeof GetMatchesRequestSchema>

export const GetProfileObjectTypeRequestSchema = z.object({})

export type GetProfileObjectTypeRequestSchema = z.infer<typeof GetProfileObjectTypeRequestSchema>

export const GetProfileObjectTypeTemplateRequestSchema = z.object({})

export type GetProfileObjectTypeTemplateRequestSchema = z.infer<
  typeof GetProfileObjectTypeTemplateRequestSchema
>

export const GetWorkflowRequestSchema = z.object({})

export type GetWorkflowRequestSchema = z.infer<typeof GetWorkflowRequestSchema>

export const GetWorkflowStepsRequestSchema = z.object({})

export type GetWorkflowStepsRequestSchema = z.infer<typeof GetWorkflowStepsRequestSchema>

export const ListAccountIntegrationsRequestSchema = z.object({
  Uri: z.intersection(
    String1To255Schema,
    z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
  ),
})

export type ListAccountIntegrationsRequestSchema = z.infer<
  typeof ListAccountIntegrationsRequestSchema
>

export const ListDomainsRequestSchema = z.object({})

export type ListDomainsRequestSchema = z.infer<typeof ListDomainsRequestSchema>

export const ListIdentityResolutionJobsRequestSchema = z.object({})

export type ListIdentityResolutionJobsRequestSchema = z.infer<
  typeof ListIdentityResolutionJobsRequestSchema
>

export const ListIntegrationsRequestSchema = z.object({})

export type ListIntegrationsRequestSchema = z.infer<typeof ListIntegrationsRequestSchema>

export const ListProfileObjectTypeTemplatesRequestSchema = z.object({})

export type ListProfileObjectTypeTemplatesRequestSchema = z.infer<
  typeof ListProfileObjectTypeTemplatesRequestSchema
>

export const ListProfileObjectTypesRequestSchema = z.object({})

export type ListProfileObjectTypesRequestSchema = z.infer<
  typeof ListProfileObjectTypesRequestSchema
>

export const ObjectFilterSchema = z
  .object({
    KeyName: z.intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
        }),
    ),
    Values: z.intersection(
      RequestValueListSchema,
      z.any().meta({ description: 'A list of key values.' }),
    ),
  })
  .meta({
    description:
      'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
  })

export type ObjectFilterSchema = z.infer<typeof ObjectFilterSchema>

export const ListProfileObjectsRequestSchema = z.object({
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
  ObjectFilter: z
    .intersection(
      ObjectFilterSchema,
      z
        .any()
        .meta({
          description:
            'Applies a filter to the response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        }),
    )
    .exactOptional(),
})

export type ListProfileObjectsRequestSchema = z.infer<typeof ListProfileObjectsRequestSchema>

export const TagArnSchema = z
  .string()
  .regex(/^arn:[a-z0-9]{1,10}:profile/)
  .max(256)

export type TagArnSchema = z.infer<typeof TagArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWorkflowsRequestSchema = z.object({
  WorkflowType: z
    .intersection(
      WorkflowTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(StatusSchema, z.any().meta({ description: 'Status of workflow execution.' }))
    .exactOptional(),
  QueryStartDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Retrieve workflows started after timestamp.' }),
    )
    .exactOptional(),
  QueryEndDate: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'Retrieve workflows ended after timestamp.' }),
    )
    .exactOptional(),
})

export type ListWorkflowsRequestSchema = z.infer<typeof ListWorkflowsRequestSchema>

export const ProfileIdToBeMergedListSchema = z.array(UuidSchema).min(1).max(20)

export type ProfileIdToBeMergedListSchema = z.infer<typeof ProfileIdToBeMergedListSchema>

export const MergeProfilesRequestSchema = z.object({
  MainProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The identifier of the profile to be taken.' }),
  ),
  ProfileIdsToBeMerged: z.intersection(
    ProfileIdToBeMergedListSchema,
    z.any().meta({ description: 'The identifier of the profile to be merged into MainProfileId.' }),
  ),
  FieldSourceProfileIds: z
    .intersection(
      FieldSourceProfileIdsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the fields in the profile that has the information you want to apply to the merge. For example, say you want to merge EmailAddress from Profile1 into MainProfile. This would be the identifier of the EmailAddress field in Profile1. ',
        }),
    )
    .exactOptional(),
})

export type MergeProfilesRequestSchema = z.infer<typeof MergeProfilesRequestSchema>

export const OperatorPropertiesKeysSchema = z.enum([
  'VALUE',
  'VALUES',
  'DATA_TYPE',
  'UPPER_BOUND',
  'LOWER_BOUND',
  'SOURCE_DATA_TYPE',
  'DESTINATION_DATA_TYPE',
  'VALIDATION_ACTION',
  'MASK_VALUE',
  'MASK_LENGTH',
  'TRUNCATE_LENGTH',
  'MATH_OPERATION_FIELDS_ORDER',
  'CONCAT_FORMAT',
  'SUBFIELD_CATEGORY_MAP',
])

export type OperatorPropertiesKeysSchema = z.infer<typeof OperatorPropertiesKeysSchema>

export const PutIntegrationRequestSchema = z.object({
  Uri: z
    .intersection(
      String1To255Schema,
      z.any().meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    )
    .exactOptional(),
  ObjectTypeName: z
    .intersection(
      TypeNameSchema,
      z.any().meta({ description: 'The name of the profile object type.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
  FlowDefinition: z
    .intersection(
      FlowDefinitionSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that controls how Customer Profiles retrieves data from the source.',
        }),
    )
    .exactOptional(),
  ObjectTypeNames: z
    .intersection(
      ObjectTypeNamesSchema,
      z
        .any()
        .meta({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        }),
    )
    .exactOptional(),
})

export type PutIntegrationRequestSchema = z.infer<typeof PutIntegrationRequestSchema>

export const PutProfileObjectRequestSchema = z.object({
  ObjectTypeName: z.intersection(
    TypeNameSchema,
    z.any().meta({ description: 'The name of the profile object type.' }),
  ),
  Object: z.intersection(
    StringifiedJsonSchema,
    z.any().meta({ description: 'A string that is serialized from a JSON object.' }),
  ),
})

export type PutProfileObjectRequestSchema = z.infer<typeof PutProfileObjectRequestSchema>

export const PutProfileObjectTypeRequestSchema = z.object({
  Description: z.intersection(
    TextSchema,
    z.any().meta({ description: 'Description of the profile object type.' }),
  ),
  TemplateId: z
    .intersection(
      NameSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        }),
    )
    .exactOptional(),
  ExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z.any().meta({ description: 'The number of days until the data in the object expires.' }),
    )
    .exactOptional(),
  EncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        }),
    )
    .exactOptional(),
  AllowProfileCreation: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        }),
    )
    .exactOptional(),
  SourceLastUpdatedTimestampFormat: z
    .intersection(
      String1To255Schema,
      z
        .any()
        .meta({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        }),
    )
    .exactOptional(),
  Fields: z
    .intersection(
      FieldMapSchema,
      z.any().meta({ description: 'A map of the name and ObjectType field.' }),
    )
    .exactOptional(),
  Keys: z
    .intersection(
      KeyMapSchema,
      z
        .any()
        .meta({
          description: 'A list of unique keys that can be used to map data to the profile.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type PutProfileObjectTypeRequestSchema = z.infer<typeof PutProfileObjectTypeRequestSchema>

export const AdditionalSearchKeysListSchema = z.array(AdditionalSearchKeySchema).min(1).max(4)

export type AdditionalSearchKeysListSchema = z.infer<typeof AdditionalSearchKeysListSchema>

export const LogicalOperatorSchema = z.enum(['AND', 'OR'])

export type LogicalOperatorSchema = z.infer<typeof LogicalOperatorSchema>

export const SearchProfilesRequestSchema = z.object({
  KeyName: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
      }),
  ),
  Values: z.intersection(
    RequestValueListSchema,
    z.any().meta({ description: 'A list of key values.' }),
  ),
  AdditionalSearchKeys: z
    .intersection(
      AdditionalSearchKeysListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        }),
    )
    .exactOptional(),
  LogicalOperator: z
    .intersection(
      LogicalOperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        }),
    )
    .exactOptional(),
})

export type SearchProfilesRequestSchema = z.infer<typeof SearchProfilesRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description: 'The tags used to organize, track, or control access for this resource.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAddressSchema = z
  .object({
    Address1: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The first line of a customer address.' }),
      )
      .exactOptional(),
    Address2: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The second line of a customer address.' }),
      )
      .exactOptional(),
    Address3: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The third line of a customer address.' }),
      )
      .exactOptional(),
    Address4: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The fourth line of a customer address.' }),
      )
      .exactOptional(),
    City: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The city in which a customer lives.' }),
      )
      .exactOptional(),
    County: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The county in which a customer lives.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The state in which a customer lives.' }),
      )
      .exactOptional(),
    Province: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The province in which a customer lives.' }),
      )
      .exactOptional(),
    Country: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The country in which a customer lives.' }),
      )
      .exactOptional(),
    PostalCode: z
      .intersection(
        String0To255Schema,
        z.any().meta({ description: 'The postal code of a customer address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Updates associated with the address properties of a customer profile.' })

export type UpdateAddressSchema = z.infer<typeof UpdateAddressSchema>

export const UpdateAttributesSchema = z.record(z.string(), String0To255Schema)

export type UpdateAttributesSchema = z.infer<typeof UpdateAttributesSchema>

export const UpdateDomainRequestSchema = z.object({
  DefaultExpirationDays: z
    .intersection(
      ExpirationDaysIntegerSchema,
      z
        .any()
        .meta({
          description: 'The default number of days until the data within the domain expires.',
        }),
    )
    .exactOptional(),
  DefaultEncryptionKey: z
    .intersection(
      EncryptionKeySchema,
      z
        .any()
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        }),
    )
    .exactOptional(),
  DeadLetterQueueUrl: z
    .intersection(
      SqsQueueUrlSchema,
      z
        .any()
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        }),
    )
    .exactOptional(),
  Matching: z
    .intersection(
      MatchingRequestSchema,
      z
        .any()
        .meta({
          description:
            '<p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        }),
    )
    .exactOptional(),
})

export type UpdateDomainRequestSchema = z.infer<typeof UpdateDomainRequestSchema>

export const String0To1000Schema = z.string().min(0).max(1000)

export type String0To1000Schema = z.infer<typeof String0To1000Schema>

export const UpdateProfileRequestSchema = z.object({
  ProfileId: z.intersection(
    UuidSchema,
    z.any().meta({ description: 'The unique identifier of a customer profile.' }),
  ),
  AdditionalInformation: z
    .intersection(
      String0To1000Schema,
      z
        .any()
        .meta({ description: 'Any additional information relevant to the customer’s profile.' }),
    )
    .exactOptional(),
  AccountNumber: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'A unique account number that you have given to the customer.' }),
    )
    .exactOptional(),
  PartyType: z
    .intersection(
      PartyTypeSchema,
      z.any().meta({ description: 'The type of profile used to describe the customer.' }),
    )
    .exactOptional(),
  BusinessName: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The name of the customer’s business.' }),
    )
    .exactOptional(),
  FirstName: z
    .intersection(String0To255Schema, z.any().meta({ description: 'The customer’s first name.' }))
    .exactOptional(),
  MiddleName: z
    .intersection(String0To255Schema, z.any().meta({ description: 'The customer’s middle name.' }))
    .exactOptional(),
  LastName: z
    .intersection(String0To255Schema, z.any().meta({ description: 'The customer’s last name.' }))
    .exactOptional(),
  BirthDate: z
    .intersection(String0To255Schema, z.any().meta({ description: 'The customer’s birth date. ' }))
    .exactOptional(),
  Gender: z
    .intersection(
      GenderSchema,
      z.any().meta({ description: 'The gender with which the customer identifies. ' }),
    )
    .exactOptional(),
  PhoneNumber: z
    .intersection(
      String0To255Schema,
      z
        .any()
        .meta({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        }),
    )
    .exactOptional(),
  MobilePhoneNumber: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The customer’s mobile phone number.' }),
    )
    .exactOptional(),
  HomePhoneNumber: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The customer’s home phone number.' }),
    )
    .exactOptional(),
  BusinessPhoneNumber: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The customer’s business phone number.' }),
    )
    .exactOptional(),
  EmailAddress: z
    .intersection(
      String0To255Schema,
      z
        .any()
        .meta({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        }),
    )
    .exactOptional(),
  PersonalEmailAddress: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The customer’s personal email address.' }),
    )
    .exactOptional(),
  BusinessEmailAddress: z
    .intersection(
      String0To255Schema,
      z.any().meta({ description: 'The customer’s business email address.' }),
    )
    .exactOptional(),
  Address: z
    .intersection(
      UpdateAddressSchema,
      z
        .any()
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        }),
    )
    .exactOptional(),
  ShippingAddress: z
    .intersection(
      UpdateAddressSchema,
      z.any().meta({ description: 'The customer’s shipping address.' }),
    )
    .exactOptional(),
  MailingAddress: z
    .intersection(
      UpdateAddressSchema,
      z.any().meta({ description: 'The customer’s mailing address.' }),
    )
    .exactOptional(),
  BillingAddress: z
    .intersection(
      UpdateAddressSchema,
      z.any().meta({ description: 'The customer’s billing address.' }),
    )
    .exactOptional(),
  Attributes: z
    .intersection(
      UpdateAttributesSchema,
      z.any().meta({ description: 'A key value pair of attributes of a customer profile.' }),
    )
    .exactOptional(),
  PartyTypeString: z
    .intersection(
      String0To255Schema,
      z
        .any()
        .meta({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        }),
    )
    .exactOptional(),
  GenderString: z
    .intersection(
      String0To255Schema,
      z
        .any()
        .meta({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        }),
    )
    .exactOptional(),
})

export type UpdateProfileRequestSchema = z.infer<typeof UpdateProfileRequestSchema>
