import * as z from 'zod'

export const IdSchema = z.string().regex(/[a-z0-9]{4,7}/)

export type IdSchema = z.infer<typeof IdSchema>

export const NameSchema = z.string().min(1).max(64)

export type NameSchema = z.infer<typeof NameSchema>

export const DescriptionSchema = z.string().min(0).max(1024)

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const ApplicationSchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The application name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the application.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Description: 'An application used for creating an example.',
        Id: '339ohji',
        Name: 'Example-Application',
      },
    ],
  })

export type ApplicationSchema = z.infer<typeof ApplicationSchema>

export const TagValueSchema = z.string().max(256)

export type TagValueSchema = z.infer<typeof TagValueSchema>

export const BadRequestExceptionSchema = z.any()

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const LongNameSchema = z.string().min(1).max(128)

export type LongNameSchema = z.infer<typeof LongNameSchema>

export const UriSchema = z.string().min(1).max(2048)

export type UriSchema = z.infer<typeof UriSchema>

export const RoleArnSchema = z
  .string()
  .regex(/^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/)
  .min(20)
  .max(2048)

export type RoleArnSchema = z.infer<typeof RoleArnSchema>

export const ValidatorTypeSchema = z.enum(['JSON_SCHEMA', 'LAMBDA'])

export type ValidatorTypeSchema = z.infer<typeof ValidatorTypeSchema>

export const StringWithLengthBetween0And32768Schema = z.string().min(0).max(32768)

export type StringWithLengthBetween0And32768Schema = z.infer<
  typeof StringWithLengthBetween0And32768Schema
>

export const ValidatorSchema = z
  .object({
    Type: z.intersection(
      ValidatorTypeSchema,
      z
        .any()
        .meta({
          description:
            'AppConfig supports validators of type <code>JSON_SCHEMA</code> and <code>LAMBDA</code> ',
        }),
    ),
    Content: z.intersection(
      StringWithLengthBetween0And32768Schema,
      z
        .any()
        .meta({
          description:
            'Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.',
        }),
    ),
  })
  .meta({
    description:
      'A validator provides a syntactic or semantic check to ensure the configuration that you want to deploy functions as intended. To validate your application configuration data, you provide a schema or an Amazon Web Services Lambda function that runs against the configuration. The configuration deployment or update can only proceed when the configuration data is valid.',
  })

export type ValidatorSchema = z.infer<typeof ValidatorSchema>

export const ValidatorListSchema = z.array(ValidatorSchema).min(0).max(2)

export type ValidatorListSchema = z.infer<typeof ValidatorListSchema>

export const ConfigurationProfileTypeSchema = z.string().regex(/^[a-zA-Z\.]+/)

export type ConfigurationProfileTypeSchema = z.infer<typeof ConfigurationProfileTypeSchema>

export const ConfigurationProfileSchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The configuration profile ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        LongNameSchema,
        z.any().meta({ description: 'The name of the configuration profile.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The configuration profile description.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        UriSchema,
        z.any().meta({ description: 'The URI location of the configuration.' }),
      )
      .exactOptional(),
    RetrievalRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          }),
      )
      .exactOptional(),
    Validators: z
      .intersection(
        ValidatorListSchema,
        z.any().meta({ description: 'A list of methods for validating the configuration.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ConfigurationProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'Configuration profile used for examples.',
        Id: 'ur8hx2f',
        LocationUri: 'ssm-parameter://Example-Parameter',
        Name: 'Example-Configuration-Profile',
        RetrievalRoleArn: 'arn:aws:iam::111122223333:role/Example-App-Config-Role',
      },
    ],
  })

export type ConfigurationProfileSchema = z.infer<typeof ConfigurationProfileSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const MinutesBetween0And24HoursSchema = z.int().min(0).max(1440)

export type MinutesBetween0And24HoursSchema = z.infer<typeof MinutesBetween0And24HoursSchema>

export const GrowthTypeSchema = z.enum(['LINEAR', 'EXPONENTIAL'])

export type GrowthTypeSchema = z.infer<typeof GrowthTypeSchema>

export const PercentageSchema = z.float32().min(1).max(100)

export type PercentageSchema = z.infer<typeof PercentageSchema>

export const ReplicateToSchema = z.enum(['NONE', 'SSM_DOCUMENT'])

export type ReplicateToSchema = z.infer<typeof ReplicateToSchema>

export const DeploymentStrategySchema = z
  .object({
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The deployment strategy ID.' }))
      .exactOptional(),
    Name: z
      .intersection(
        NameSchema,
        z.any().meta({ description: 'The name of the deployment strategy.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the deployment strategy.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grew over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets that received a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    ReplicateTo: z
      .intersection(
        ReplicateToSchema,
        z
          .any()
          .meta({
            description: 'Save the deployment strategy to a Systems Manager (SSM) document.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        FinalBakeTimeInMinutes: 20,
        GrowthFactor: 25,
        GrowthType: 'LINEAR',
        Id: '1225qzk',
        Name: 'Example-Deployment',
        ReplicateTo: 'SSM_DOCUMENT',
      },
    ],
  })

export type DeploymentStrategySchema = z.infer<typeof DeploymentStrategySchema>

export const EnvironmentStateSchema = z.enum([
  'READY_FOR_DEPLOYMENT',
  'DEPLOYING',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type EnvironmentStateSchema = z.infer<typeof EnvironmentStateSchema>

export const StringWithLengthBetween1And2048Schema = z.string().min(1).max(2048)

export type StringWithLengthBetween1And2048Schema = z.infer<
  typeof StringWithLengthBetween1And2048Schema
>

export const MonitorSchema = z
  .object({
    AlarmArn: z.intersection(
      StringWithLengthBetween1And2048Schema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the Amazon CloudWatch alarm.' }),
    ),
    AlarmRoleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'ARN of an Identity and Access Management (IAM) role for AppConfig to monitor <code>AlarmArn</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Amazon CloudWatch alarms to monitor during the deployment process.' })

export type MonitorSchema = z.infer<typeof MonitorSchema>

export const MonitorListSchema = z.array(MonitorSchema).min(0).max(5)

export type MonitorListSchema = z.infer<typeof MonitorListSchema>

export const EnvironmentSchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The environment ID.' }))
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the environment.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the environment.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        EnvironmentStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the environment. An environment can be in one of the following states: <code>READY_FOR_DEPLOYMENT</code>, <code>DEPLOYING</code>, <code>ROLLING_BACK</code>, or <code>ROLLED_BACK</code> ',
          }),
      )
      .exactOptional(),
    Monitors: z
      .intersection(
        MonitorListSchema,
        z.any().meta({ description: 'Amazon CloudWatch alarms monitored during the deployment.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        Description: 'An environment for examples.',
        Id: '54j1r29',
        Name: 'Example-Environment',
        State: 'ROLLED_BACK',
      },
    ],
  })

export type EnvironmentSchema = z.infer<typeof EnvironmentSchema>

export const IntegerSchema = z.int()

export type IntegerSchema = z.infer<typeof IntegerSchema>

export const ArnSchema = z
  .string()
  .regex(
    /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
  )
  .min(20)
  .max(2048)

export type ArnSchema = z.infer<typeof ArnSchema>

export const ActionSchema = z
  .object({
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The action name.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the action.' }),
      )
      .exactOptional(),
    Uri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({
            description:
              'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An action defines the tasks that the extension performs during the AppConfig workflow. Each action includes an action point such as <code>ON_CREATE_HOSTED_CONFIGURATION</code>, <code>PRE_DEPLOYMENT</code>, or <code>ON_DEPLOYMENT</code>. Each action also includes a name, a URI to an Lambda function, and an Amazon Resource Name (ARN) for an Identity and Access Management assume role. You specify the name, URI, and ARN for each <i>action point</i> defined in the extension. You can specify the following actions for an extension:</p> <ul> <li> <p> <code>PRE_CREATE_HOSTED_CONFIGURATION_VERSION</code> </p> </li> <li> <p> <code>PRE_START_DEPLOYMENT</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_START</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_STEP</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_BAKING</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_COMPLETE</code> </p> </li> <li> <p> <code>ON_DEPLOYMENT_ROLLED_BACK</code> </p> </li> </ul>',
  })

export type ActionSchema = z.infer<typeof ActionSchema>

export const ActionListSchema = z.array(ActionSchema).length(1)

export type ActionListSchema = z.infer<typeof ActionListSchema>

export const ActionsMapSchema = z.record(z.string(), ActionListSchema)

export type ActionsMapSchema = z.infer<typeof ActionsMapSchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const ParameterSchema = z
  .object({
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the parameter.' }),
      )
      .exactOptional(),
    Required: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'A parameter value must be specified in the extension association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A value such as an Amazon Resource Name (ARN) or an Amazon Simple Notification Service topic entered in an extension when invoked. Parameter values are specified in an extension association. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
  })

export type ParameterSchema = z.infer<typeof ParameterSchema>

export const ParameterMapSchema = z.record(z.string(), ParameterSchema)

export type ParameterMapSchema = z.infer<typeof ParameterMapSchema>

export const ExtensionSchema = z.object({
  Id: z
    .intersection(
      IdSchema,
      z.any().meta({ description: 'The system-generated ID of the extension.' }),
    )
    .exactOptional(),
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The extension name.' }))
    .exactOptional(),
  VersionNumber: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z
    .intersection(
      ActionsMapSchema,
      z.any().meta({ description: 'The actions defined in the extension.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
    )
    .exactOptional(),
})

export type ExtensionSchema = z.infer<typeof ExtensionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictExceptionSchema = z.infer<typeof ConflictExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededExceptionSchema = z.infer<
  typeof ServiceQuotaExceededExceptionSchema
>

export const IdentifierSchema = z.string().min(1).max(2048)

export type IdentifierSchema = z.infer<typeof IdentifierSchema>

export const ParameterValueMapSchema = z.record(z.string(), StringWithLengthBetween1And2048Schema)

export type ParameterValueMapSchema = z.infer<typeof ParameterValueMapSchema>

export const ExtensionAssociationSchema = z.object({
  Id: z
    .intersection(
      IdentifierSchema,
      z.any().meta({ description: 'The system-generated ID for the association.' }),
    )
    .exactOptional(),
  ExtensionArn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN of the extension defined in the association.' }),
    )
    .exactOptional(),
  ResourceArn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of applications, configuration profiles, or environments defined in the association.',
        }),
    )
    .exactOptional(),
  Arn: z
    .intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
        }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z.any().meta({ description: 'The parameter names and values defined in the association.' }),
    )
    .exactOptional(),
  ExtensionVersionNumber: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The version number for the extension defined in the association.' }),
    )
    .exactOptional(),
})

export type ExtensionAssociationSchema = z.infer<typeof ExtensionAssociationSchema>

export const BlobSchema = z.string()

export type BlobSchema = z.infer<typeof BlobSchema>

export const HostedConfigurationVersionSchema = z
  .object({
    Content: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({ description: 'The content of the configuration or the configuration data.' }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        ApplicationId: '339ohji',
        ConfigurationProfileId: 'ur8hx2f',
        ContentType: 'application/json',
        VersionNumber: 1,
      },
    ],
  })

export type HostedConfigurationVersionSchema = z.infer<typeof HostedConfigurationVersionSchema>

export const PayloadTooLargeExceptionSchema = z.any()

export type PayloadTooLargeExceptionSchema = z.infer<typeof PayloadTooLargeExceptionSchema>

export const ConfigurationSchema = z
  .object({
    Content: z
      .intersection(
        BlobSchema,
        z
          .any()
          .meta({
            description:
              '<p>The content of the configuration or the configuration data.</p> <important> <p>The <code>Content</code> attribute only contains data if the system finds new or updated configuration data. If there is no new or updated data and <code>ClientConfigurationVersion</code> matches the version of the current configuration, AppConfig returns a <code>204 No Content</code> HTTP response code and the <code>Content</code> value will be empty.</p> </important>',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ ConfigurationVersion: '1', ContentType: 'application/octet-stream' }] })

export type ConfigurationSchema = z.infer<typeof ConfigurationSchema>

export const VersionSchema = z.string().min(1).max(1024)

export type VersionSchema = z.infer<typeof VersionSchema>

export const DeploymentStateSchema = z.enum([
  'BAKING',
  'VALIDATING',
  'DEPLOYING',
  'COMPLETE',
  'ROLLING_BACK',
  'ROLLED_BACK',
])

export type DeploymentStateSchema = z.infer<typeof DeploymentStateSchema>

export const DeploymentEventTypeSchema = z.enum([
  'PERCENTAGE_UPDATED',
  'ROLLBACK_STARTED',
  'ROLLBACK_COMPLETED',
  'BAKE_TIME_STARTED',
  'DEPLOYMENT_STARTED',
  'DEPLOYMENT_COMPLETED',
])

export type DeploymentEventTypeSchema = z.infer<typeof DeploymentEventTypeSchema>

export const TriggeredBySchema = z.enum(['USER', 'APPCONFIG', 'CLOUDWATCH_ALARM', 'INTERNAL_ERROR'])

export type TriggeredBySchema = z.infer<typeof TriggeredBySchema>

export const StringSchema = z.string()

export type StringSchema = z.infer<typeof StringSchema>

export const ActionInvocationSchema = z
  .object({
    ExtensionIdentifier: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
          }),
      )
      .exactOptional(),
    ActionName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the action.' }))
      .exactOptional(),
    Uri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({
            description:
              'The extension URI associated to the action point in the extension definition. The URI can be an Amazon Resource Name (ARN) for one of the following: an Lambda function, an Amazon Simple Queue Service queue, an Amazon Simple Notification Service topic, or the Amazon EventBridge default event bus.',
          }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Resource Name (ARN) for an Identity and Access Management assume role.',
          }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error message when an extension invocation fails.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The error code when an extension invocation fails.' }),
      )
      .exactOptional(),
    InvocationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A system-generated ID for this invocation.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An extension that was invoked as part of a deployment event.' })

export type ActionInvocationSchema = z.infer<typeof ActionInvocationSchema>

export const ActionInvocationsSchema = z.array(ActionInvocationSchema)

export type ActionInvocationsSchema = z.infer<typeof ActionInvocationsSchema>

export const Iso8601DateTimeSchema = z.iso.datetime({ offset: true })

export type Iso8601DateTimeSchema = z.infer<typeof Iso8601DateTimeSchema>

export const DeploymentEventSchema = z
  .object({
    EventType: z
      .intersection(
        DeploymentEventTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of deployment event. Deployment event types include the start, stop, or completion of a deployment; a percentage update; the start or stop of a bake period; and the start or completion of a rollback.',
          }),
      )
      .exactOptional(),
    TriggeredBy: z
      .intersection(
        TriggeredBySchema,
        z
          .any()
          .meta({
            description:
              'The entity that triggered the deployment event. Events can be triggered by a user, AppConfig, an Amazon CloudWatch alarm, or an internal error.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of the deployment event. Descriptions include, but are not limited to, the user account or the Amazon CloudWatch alarm ARN that initiated a rollback, the percentage of hosts that received the deployment, or in the case of an internal error, a recommendation to attempt a new deployment.',
          }),
      )
      .exactOptional(),
    ActionInvocations: z
      .intersection(
        ActionInvocationsSchema,
        z
          .any()
          .meta({
            description: 'The list of extensions that were invoked as part of the deployment.',
          }),
      )
      .exactOptional(),
    OccurredAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The date and time the event occurred.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object that describes a deployment event.' })

export type DeploymentEventSchema = z.infer<typeof DeploymentEventSchema>

export const DeploymentEventsSchema = z.array(DeploymentEventSchema)

export type DeploymentEventsSchema = z.infer<typeof DeploymentEventsSchema>

export const AppliedExtensionSchema = z
  .object({
    ExtensionId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID of the extension.' }),
      )
      .exactOptional(),
    ExtensionAssociationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID for the association.' }),
      )
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
      .exactOptional(),
    Parameters: z
      .intersection(
        ParameterValueMapSchema,
        z
          .any()
          .meta({ description: 'One or more parameters for the actions called by the extension.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An extension that was invoked during a deployment.' })

export type AppliedExtensionSchema = z.infer<typeof AppliedExtensionSchema>

export const AppliedExtensionsSchema = z.array(AppliedExtensionSchema)

export type AppliedExtensionsSchema = z.infer<typeof AppliedExtensionsSchema>

export const DeploymentSchema = z
  .object({
    ApplicationId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the application that was deployed.' }),
      )
      .exactOptional(),
    EnvironmentId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the environment that was deployed.' }),
      )
      .exactOptional(),
    DeploymentStrategyId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the deployment strategy that was deployed.' }),
      )
      .exactOptional(),
    ConfigurationProfileId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The ID of the configuration profile that was deployed.' }),
      )
      .exactOptional(),
    DeploymentNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The sequence number of the deployment.' }),
      )
      .exactOptional(),
    ConfigurationName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the configuration.' }))
      .exactOptional(),
    ConfigurationLocationUri: z
      .intersection(
        UriSchema,
        z
          .any()
          .meta({ description: 'Information about the source location of the configuration.' }),
      )
      .exactOptional(),
    ConfigurationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The configuration version that was deployed.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description of the deployment.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grew over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets to receive a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitored for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        DeploymentStateSchema,
        z.any().meta({ description: 'The state of the deployment.' }),
      )
      .exactOptional(),
    EventLog: z
      .intersection(
        DeploymentEventsSchema,
        z
          .any()
          .meta({
            description:
              'A list containing all events related to a deployment. The most recent events are displayed first.',
          }),
      )
      .exactOptional(),
    PercentageComplete: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The percentage of targets for which the deployment is available.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The time the deployment started.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'The time the deployment completed. ' }),
      )
      .exactOptional(),
    AppliedExtensions: z
      .intersection(
        AppliedExtensionsSchema,
        z
          .any()
          .meta({
            description:
              'A list of extensions that were processed as part of the deployment. The extensions that were previously associated to the configuration profile, environment, or the application when <code>StartDeployment</code> was called.',
          }),
      )
      .exactOptional(),
    KmsKeyArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name of the Key Management Service key used to encrypt configuration data. You can encrypt secrets stored in Secrets Manager, Amazon Simple Storage Service (Amazon S3) objects encrypted with SSE-KMS, or secure string parameters stored in Amazon Web Services Systems Manager Parameter Store. ',
          }),
      )
      .exactOptional(),
    KmsKeyIdentifier: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        DeploymentDurationInMinutes: 15,
        DeploymentNumber: 2,
        FinalBakeTimeInMinutes: 0,
        GrowthFactor: 25,
        PercentageComplete: 1,
      },
    ],
  })

export type DeploymentSchema = z.infer<typeof DeploymentSchema>

export const ApplicationListSchema = z.array(ApplicationSchema)

export type ApplicationListSchema = z.infer<typeof ApplicationListSchema>

export const NextTokenSchema = z.string().min(1).max(2048)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ApplicationsSchema = z
  .object({
    Items: z
      .intersection(
        ApplicationListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            Description: 'An application used for creating an example.',
            Id: '339ohji',
            Name: 'test-application',
          },
          { Id: 'rwalwu7', Name: 'Test-Application' },
        ],
      },
    ],
  })

export type ApplicationsSchema = z.infer<typeof ApplicationsSchema>

export const ValidatorTypeListSchema = z.array(ValidatorTypeSchema).min(0).max(2)

export type ValidatorTypeListSchema = z.infer<typeof ValidatorTypeListSchema>

export const ConfigurationProfileSummarySchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    Id: z
      .intersection(IdSchema, z.any().meta({ description: 'The ID of the configuration profile.' }))
      .exactOptional(),
    Name: z
      .intersection(
        LongNameSchema,
        z.any().meta({ description: 'The name of the configuration profile.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        UriSchema,
        z.any().meta({ description: 'The URI location of the configuration.' }),
      )
      .exactOptional(),
    ValidatorTypes: z
      .intersection(
        ValidatorTypeListSchema,
        z.any().meta({ description: 'The types of validators in the configuration profile.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        ConfigurationProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a configuration profile.' })

export type ConfigurationProfileSummarySchema = z.infer<typeof ConfigurationProfileSummarySchema>

export const ConfigurationProfileSummaryListSchema = z.array(ConfigurationProfileSummarySchema)

export type ConfigurationProfileSummaryListSchema = z.infer<
  typeof ConfigurationProfileSummaryListSchema
>

export const ConfigurationProfilesSchema = z
  .object({
    Items: z
      .intersection(
        ConfigurationProfileSummaryListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            Id: 'ur8hx2f',
            LocationUri: 'ssm-parameter://Example-Parameter',
            Name: 'Example-Configuration-Profile',
          },
        ],
      },
    ],
  })

export type ConfigurationProfilesSchema = z.infer<typeof ConfigurationProfilesSchema>

export const DeploymentStrategyListSchema = z.array(DeploymentStrategySchema)

export type DeploymentStrategyListSchema = z.infer<typeof DeploymentStrategyListSchema>

export const DeploymentStrategiesSchema = z
  .object({
    Items: z
      .intersection(
        DeploymentStrategyListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            DeploymentDurationInMinutes: 15,
            FinalBakeTimeInMinutes: 0,
            GrowthFactor: 25,
            GrowthType: 'LINEAR',
            Id: '1225qzk',
            Name: 'Example-Deployment',
            ReplicateTo: 'SSM_DOCUMENT',
          },
        ],
      },
    ],
  })

export type DeploymentStrategiesSchema = z.infer<typeof DeploymentStrategiesSchema>

export const DeploymentSummarySchema = z
  .object({
    DeploymentNumber: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The sequence number of the deployment.' }),
      )
      .exactOptional(),
    ConfigurationName: z
      .intersection(NameSchema, z.any().meta({ description: 'The name of the configuration.' }))
      .exactOptional(),
    ConfigurationVersion: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The version of the configuration.' }),
      )
      .exactOptional(),
    DeploymentDurationInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z.any().meta({ description: 'Total amount of time the deployment lasted.' }),
      )
      .exactOptional(),
    GrowthType: z
      .intersection(
        GrowthTypeSchema,
        z
          .any()
          .meta({ description: 'The algorithm used to define how percentage grows over time.' }),
      )
      .exactOptional(),
    GrowthFactor: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description:
              'The percentage of targets to receive a deployed configuration during each interval.',
          }),
      )
      .exactOptional(),
    FinalBakeTimeInMinutes: z
      .intersection(
        MinutesBetween0And24HoursSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        DeploymentStateSchema,
        z.any().meta({ description: 'The state of the deployment.' }),
      )
      .exactOptional(),
    PercentageComplete: z
      .intersection(
        PercentageSchema,
        z
          .any()
          .meta({
            description: 'The percentage of targets for which the deployment is available.',
          }),
      )
      .exactOptional(),
    StartedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'Time the deployment started.' }),
      )
      .exactOptional(),
    CompletedAt: z
      .intersection(
        Iso8601DateTimeSchema,
        z.any().meta({ description: 'Time the deployment completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the deployment.' })

export type DeploymentSummarySchema = z.infer<typeof DeploymentSummarySchema>

export const DeploymentListSchema = z.array(DeploymentSummarySchema)

export type DeploymentListSchema = z.infer<typeof DeploymentListSchema>

export const DeploymentsSchema = z
  .object({
    Items: z
      .intersection(
        DeploymentListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            CompletedAt: '2021-09-17T21:59:03.888000+00:00',
            ConfigurationName: 'Example-Configuration-Profile',
            ConfigurationVersion: '1',
            DeploymentDurationInMinutes: 15,
            DeploymentNumber: 1,
            FinalBakeTimeInMinutes: 0,
            GrowthFactor: 25,
            GrowthType: 'LINEAR',
            PercentageComplete: 100,
            StartedAt: '2021-09-17T21:43:54.205000+00:00',
            State: 'COMPLETE',
          },
        ],
      },
    ],
  })

export type DeploymentsSchema = z.infer<typeof DeploymentsSchema>

export const EnvironmentListSchema = z.array(EnvironmentSchema)

export type EnvironmentListSchema = z.infer<typeof EnvironmentListSchema>

export const EnvironmentsSchema = z
  .object({
    Items: z
      .intersection(
        EnvironmentListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            Id: '54j1r29',
            Name: 'Example-Environment',
            State: 'READY_FOR_DEPLOYMENT',
          },
        ],
      },
    ],
  })

export type EnvironmentsSchema = z.infer<typeof EnvironmentsSchema>

export const ExtensionAssociationSummarySchema = z
  .object({
    Id: z
      .intersection(
        IdentifierSchema,
        z
          .any()
          .meta({
            description:
              'The extension association ID. This ID is used to call other <code>ExtensionAssociation</code> API actions such as <code>GetExtensionAssociation</code> or <code>DeleteExtensionAssociation</code>.',
          }),
      )
      .exactOptional(),
    ExtensionArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
          }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARNs of applications, configuration profiles, or environments defined in the association.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an association between an extension and an AppConfig resource such as an application, environment, or configuration profile. Call <code>GetExtensionAssociation</code> to get more information about an association.',
  })

export type ExtensionAssociationSummarySchema = z.infer<typeof ExtensionAssociationSummarySchema>

export const ExtensionAssociationSummariesSchema = z.array(ExtensionAssociationSummarySchema)

export type ExtensionAssociationSummariesSchema = z.infer<
  typeof ExtensionAssociationSummariesSchema
>

export const ExtensionAssociationsSchema = z.object({
  Items: z
    .intersection(
      ExtensionAssociationSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The list of extension associations. Each item represents an extension association to an application, environment, or configuration profile. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ExtensionAssociationsSchema = z.infer<typeof ExtensionAssociationsSchema>

export const ExtensionSummarySchema = z
  .object({
    Id: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'The system-generated ID of the extension.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(NameSchema, z.any().meta({ description: 'The extension name.' }))
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The system-generated Amazon Resource Name (ARN) for the extension.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Information about the extension.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about an extension. Call <code>GetExtension</code> to get more information about an extension.',
  })

export type ExtensionSummarySchema = z.infer<typeof ExtensionSummarySchema>

export const ExtensionSummariesSchema = z.array(ExtensionSummarySchema)

export type ExtensionSummariesSchema = z.infer<typeof ExtensionSummariesSchema>

export const ExtensionsSchema = z.object({
  Items: z
    .intersection(
      ExtensionSummariesSchema,
      z
        .any()
        .meta({
          description:
            'The list of available extensions. The list includes Amazon Web Services authored and user-created extensions.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of items to return. Use this token to get the next set of results.',
        }),
    )
    .exactOptional(),
})

export type ExtensionsSchema = z.infer<typeof ExtensionsSchema>

export const StringWithLengthBetween1And255Schema = z.string().min(1).max(255)

export type StringWithLengthBetween1And255Schema = z.infer<
  typeof StringWithLengthBetween1And255Schema
>

export const VersionLabelSchema = z
  .string()
  .regex(/.*[^0-9].*/)
  .min(1)
  .max(64)

export type VersionLabelSchema = z.infer<typeof VersionLabelSchema>

export const HostedConfigurationVersionSummarySchema = z
  .object({
    ApplicationId: z
      .intersection(IdSchema, z.any().meta({ description: 'The application ID.' }))
      .exactOptional(),
    ConfigurationProfileId: z
      .intersection(IdSchema, z.any().meta({ description: 'The configuration profile ID.' }))
      .exactOptional(),
    VersionNumber: z
      .intersection(IntegerSchema, z.any().meta({ description: 'The configuration version.' }))
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the configuration.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        StringWithLengthBetween1And255Schema,
        z
          .any()
          .meta({
            description:
              'A standard MIME type describing the format of the configuration content. For more information, see <a href="https://www.w3.org/Protocols/rfc2616/rfc2616-sec14.html#sec14.17">Content-Type</a>.',
          }),
      )
      .exactOptional(),
    VersionLabel: z
      .intersection(
        VersionLabelSchema,
        z
          .any()
          .meta({
            description: 'A user-defined label for an AppConfig hosted configuration version.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the configuration.' })

export type HostedConfigurationVersionSummarySchema = z.infer<
  typeof HostedConfigurationVersionSummarySchema
>

export const HostedConfigurationVersionSummaryListSchema = z.array(
  HostedConfigurationVersionSummarySchema,
)

export type HostedConfigurationVersionSummaryListSchema = z.infer<
  typeof HostedConfigurationVersionSummaryListSchema
>

export const HostedConfigurationVersionsSchema = z
  .object({
    Items: z
      .intersection(
        HostedConfigurationVersionSummaryListSchema,
        z.any().meta({ description: 'The elements from this collection.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The token for the next set of items to return. Use this token to get the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        Items: [
          {
            ApplicationId: '339ohji',
            ConfigurationProfileId: 'ur8hx2f',
            ContentType: 'application/json',
            VersionNumber: 1,
          },
        ],
      },
    ],
  })

export type HostedConfigurationVersionsSchema = z.infer<typeof HostedConfigurationVersionsSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const ResourceTagsSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({
            description:
              'Metadata to assign to AppConfig resources. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          }),
      )
      .exactOptional(),
  })
  .meta({ examples: [{ Tags: { group1: '1' } }] })

export type ResourceTagsSchema = z.infer<typeof ResourceTagsSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKeySchema = z.infer<typeof TagKeySchema>

export const ActionPointSchema = z.enum([
  'PRE_CREATE_HOSTED_CONFIGURATION_VERSION',
  'PRE_START_DEPLOYMENT',
  'ON_DEPLOYMENT_START',
  'ON_DEPLOYMENT_STEP',
  'ON_DEPLOYMENT_BAKING',
  'ON_DEPLOYMENT_COMPLETE',
  'ON_DEPLOYMENT_ROLLED_BACK',
])

export type ActionPointSchema = z.infer<typeof ActionPointSchema>

export const CreateApplicationRequestSchema = z.object({
  Name: z.intersection(NameSchema, z.any().meta({ description: 'A name for the application.' })),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the application.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateApplicationRequestSchema = z.infer<typeof CreateApplicationRequestSchema>

export const CreateConfigurationProfileRequestSchema = z.object({
  Name: z.intersection(
    LongNameSchema,
    z.any().meta({ description: 'A name for the configuration profile.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the configuration profile.' }),
    )
    .exactOptional(),
  LocationUri: z.intersection(
    UriSchema,
    z
      .any()
      .meta({
        description:
          '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
      }),
  ),
  RetrievalRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
        }),
    )
    .exactOptional(),
  Validators: z
    .intersection(
      ValidatorListSchema,
      z.any().meta({ description: 'A list of methods for validating the configuration.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
  Type: z
    .intersection(
      ConfigurationProfileTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
        }),
    )
    .exactOptional(),
})

export type CreateConfigurationProfileRequestSchema = z.infer<
  typeof CreateConfigurationProfileRequestSchema
>

export const GrowthFactorSchema = z.float32().min(1).max(100)

export type GrowthFactorSchema = z.infer<typeof GrowthFactorSchema>

export const CreateDeploymentStrategyRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z.any().meta({ description: 'A name for the deployment strategy.' }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment strategy.' }),
    )
    .exactOptional(),
  DeploymentDurationInMinutes: z.intersection(
    MinutesBetween0And24HoursSchema,
    z.any().meta({ description: 'Total amount of time for a deployment to last.' }),
  ),
  FinalBakeTimeInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        }),
    )
    .exactOptional(),
  GrowthFactor: z.intersection(
    GrowthFactorSchema,
    z
      .any()
      .meta({
        description:
          'The percentage of targets to receive a deployed configuration during each interval.',
      }),
  ),
  GrowthType: z
    .intersection(
      GrowthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
    )
    .exactOptional(),
  ReplicateTo: z
    .intersection(
      ReplicateToSchema,
      z
        .any()
        .meta({ description: 'Save the deployment strategy to a Systems Manager (SSM) document.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateDeploymentStrategyRequestSchema = z.infer<
  typeof CreateDeploymentStrategyRequestSchema
>

export const CreateEnvironmentRequestSchema = z.object({
  Name: z.intersection(NameSchema, z.any().meta({ description: 'A name for the environment.' })),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment.' }),
    )
    .exactOptional(),
  Monitors: z
    .intersection(
      MonitorListSchema,
      z
        .any()
        .meta({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
})

export type CreateEnvironmentRequestSchema = z.infer<typeof CreateEnvironmentRequestSchema>

export const CreateExtensionAssociationRequestSchema = z.object({
  ExtensionIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({
        description: 'The name, the ID, or the Amazon Resource Name (ARN) of the extension.',
      }),
  ),
  ExtensionVersionNumber: z
    .intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        }),
    )
    .exactOptional(),
  ResourceIdentifier: z.intersection(
    IdentifierSchema,
    z
      .any()
      .meta({ description: 'The ARN of an application, configuration profile, or environment.' }),
  ),
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
    )
    .exactOptional(),
})

export type CreateExtensionAssociationRequestSchema = z.infer<
  typeof CreateExtensionAssociationRequestSchema
>

export const CreateExtensionRequestSchema = z.object({
  Name: z.intersection(
    NameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z.intersection(
    ActionsMapSchema,
    z.any().meta({ description: 'The actions defined in the extension.' }),
  ),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({
          description:
            'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
        }),
    )
    .exactOptional(),
})

export type CreateExtensionRequestSchema = z.infer<typeof CreateExtensionRequestSchema>

export const CreateHostedConfigurationVersionRequestSchema = z.object({
  Content: z.intersection(
    BlobSchema,
    z.any().meta({ description: 'The content of the configuration or the configuration data.' }),
  ),
})

export type CreateHostedConfigurationVersionRequestSchema = z.infer<
  typeof CreateHostedConfigurationVersionRequestSchema
>

export const DeleteApplicationRequestSchema = z.object({})

export type DeleteApplicationRequestSchema = z.infer<typeof DeleteApplicationRequestSchema>

export const DeleteConfigurationProfileRequestSchema = z.object({})

export type DeleteConfigurationProfileRequestSchema = z.infer<
  typeof DeleteConfigurationProfileRequestSchema
>

export const DeploymentStrategyIdSchema = z
  .string()
  .regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)

export type DeploymentStrategyIdSchema = z.infer<typeof DeploymentStrategyIdSchema>

export const DeleteDeploymentStrategyRequestSchema = z.object({})

export type DeleteDeploymentStrategyRequestSchema = z.infer<
  typeof DeleteDeploymentStrategyRequestSchema
>

export const DeleteEnvironmentRequestSchema = z.object({})

export type DeleteEnvironmentRequestSchema = z.infer<typeof DeleteEnvironmentRequestSchema>

export const DeleteExtensionAssociationRequestSchema = z.object({})

export type DeleteExtensionAssociationRequestSchema = z.infer<
  typeof DeleteExtensionAssociationRequestSchema
>

export const DeleteExtensionRequestSchema = z.object({})

export type DeleteExtensionRequestSchema = z.infer<typeof DeleteExtensionRequestSchema>

export const DeleteHostedConfigurationVersionRequestSchema = z.object({})

export type DeleteHostedConfigurationVersionRequestSchema = z.infer<
  typeof DeleteHostedConfigurationVersionRequestSchema
>

export const GetApplicationRequestSchema = z.object({})

export type GetApplicationRequestSchema = z.infer<typeof GetApplicationRequestSchema>

export const GetConfigurationProfileRequestSchema = z.object({})

export type GetConfigurationProfileRequestSchema = z.infer<
  typeof GetConfigurationProfileRequestSchema
>

export const StringWithLengthBetween1And64Schema = z.string().min(1).max(64)

export type StringWithLengthBetween1And64Schema = z.infer<
  typeof StringWithLengthBetween1And64Schema
>

export const GetConfigurationRequestSchema = z.object({})

export type GetConfigurationRequestSchema = z.infer<typeof GetConfigurationRequestSchema>

export const GetDeploymentRequestSchema = z.object({})

export type GetDeploymentRequestSchema = z.infer<typeof GetDeploymentRequestSchema>

export const GetDeploymentStrategyRequestSchema = z.object({})

export type GetDeploymentStrategyRequestSchema = z.infer<typeof GetDeploymentStrategyRequestSchema>

export const GetEnvironmentRequestSchema = z.object({})

export type GetEnvironmentRequestSchema = z.infer<typeof GetEnvironmentRequestSchema>

export const GetExtensionAssociationRequestSchema = z.object({})

export type GetExtensionAssociationRequestSchema = z.infer<
  typeof GetExtensionAssociationRequestSchema
>

export const GetExtensionRequestSchema = z.object({})

export type GetExtensionRequestSchema = z.infer<typeof GetExtensionRequestSchema>

export const GetHostedConfigurationVersionRequestSchema = z.object({})

export type GetHostedConfigurationVersionRequestSchema = z.infer<
  typeof GetHostedConfigurationVersionRequestSchema
>

export const MaxResultsSchema = z.int().min(1).max(50)

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListApplicationsRequestSchema = z.object({})

export type ListApplicationsRequestSchema = z.infer<typeof ListApplicationsRequestSchema>

export const ListConfigurationProfilesRequestSchema = z.object({})

export type ListConfigurationProfilesRequestSchema = z.infer<
  typeof ListConfigurationProfilesRequestSchema
>

export const ListDeploymentStrategiesRequestSchema = z.object({})

export type ListDeploymentStrategiesRequestSchema = z.infer<
  typeof ListDeploymentStrategiesRequestSchema
>

export const ListDeploymentsRequestSchema = z.object({})

export type ListDeploymentsRequestSchema = z.infer<typeof ListDeploymentsRequestSchema>

export const ListEnvironmentsRequestSchema = z.object({})

export type ListEnvironmentsRequestSchema = z.infer<typeof ListEnvironmentsRequestSchema>

export const ListExtensionAssociationsRequestSchema = z.object({})

export type ListExtensionAssociationsRequestSchema = z.infer<
  typeof ListExtensionAssociationsRequestSchema
>

export const QueryNameSchema = z.string().min(1).max(64)

export type QueryNameSchema = z.infer<typeof QueryNameSchema>

export const ListExtensionsRequestSchema = z.object({})

export type ListExtensionsRequestSchema = z.infer<typeof ListExtensionsRequestSchema>

export const ListHostedConfigurationVersionsRequestSchema = z.object({})

export type ListHostedConfigurationVersionsRequestSchema = z.infer<
  typeof ListHostedConfigurationVersionsRequestSchema
>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const StartDeploymentRequestSchema = z.object({
  DeploymentStrategyId: z.intersection(
    DeploymentStrategyIdSchema,
    z.any().meta({ description: 'The deployment strategy ID.' }),
  ),
  ConfigurationProfileId: z.intersection(
    IdSchema,
    z.any().meta({ description: 'The configuration profile ID.' }),
  ),
  ConfigurationVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagMapSchema,
      z
        .any()
        .meta({
          description:
            'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        }),
    )
    .exactOptional(),
  KmsKeyIdentifier: z
    .intersection(
      IdentifierSchema,
      z
        .any()
        .meta({
          description:
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
        }),
    )
    .exactOptional(),
})

export type StartDeploymentRequestSchema = z.infer<typeof StartDeploymentRequestSchema>

export const StopDeploymentRequestSchema = z.object({})

export type StopDeploymentRequestSchema = z.infer<typeof StopDeploymentRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(0).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  Tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
      }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>

export const UpdateApplicationRequestSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the application.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the application.' }),
    )
    .exactOptional(),
})

export type UpdateApplicationRequestSchema = z.infer<typeof UpdateApplicationRequestSchema>

export const UpdateConfigurationProfileRequestSchema = z.object({
  Name: z
    .intersection(
      NameSchema,
      z.any().meta({ description: 'The name of the configuration profile.' }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the configuration profile.' }),
    )
    .exactOptional(),
  RetrievalRoleArn: z
    .intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
        }),
    )
    .exactOptional(),
  Validators: z
    .intersection(
      ValidatorListSchema,
      z.any().meta({ description: 'A list of methods for validating the configuration.' }),
    )
    .exactOptional(),
})

export type UpdateConfigurationProfileRequestSchema = z.infer<
  typeof UpdateConfigurationProfileRequestSchema
>

export const UpdateDeploymentStrategyRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the deployment strategy.' }),
    )
    .exactOptional(),
  DeploymentDurationInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z.any().meta({ description: 'Total amount of time for a deployment to last.' }),
    )
    .exactOptional(),
  FinalBakeTimeInMinutes: z
    .intersection(
      MinutesBetween0And24HoursSchema,
      z
        .any()
        .meta({
          description:
            'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        }),
    )
    .exactOptional(),
  GrowthFactor: z
    .intersection(
      GrowthFactorSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of targets to receive a deployed configuration during each interval.',
        }),
    )
    .exactOptional(),
  GrowthType: z
    .intersection(
      GrowthTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDeploymentStrategyRequestSchema = z.infer<
  typeof UpdateDeploymentStrategyRequestSchema
>

export const UpdateEnvironmentRequestSchema = z.object({
  Name: z
    .intersection(NameSchema, z.any().meta({ description: 'The name of the environment.' }))
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A description of the environment.' }),
    )
    .exactOptional(),
  Monitors: z
    .intersection(
      MonitorListSchema,
      z
        .any()
        .meta({
          description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
        }),
    )
    .exactOptional(),
})

export type UpdateEnvironmentRequestSchema = z.infer<typeof UpdateEnvironmentRequestSchema>

export const UpdateExtensionAssociationRequestSchema = z.object({
  Parameters: z
    .intersection(
      ParameterValueMapSchema,
      z.any().meta({ description: 'The parameter names and values defined in the extension.' }),
    )
    .exactOptional(),
})

export type UpdateExtensionAssociationRequestSchema = z.infer<
  typeof UpdateExtensionAssociationRequestSchema
>

export const UpdateExtensionRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'Information about the extension.' }),
    )
    .exactOptional(),
  Actions: z
    .intersection(
      ActionsMapSchema,
      z.any().meta({ description: 'The actions defined in the extension.' }),
    )
    .exactOptional(),
  Parameters: z
    .intersection(
      ParameterMapSchema,
      z
        .any()
        .meta({ description: 'One or more parameters for the actions called by the extension.' }),
    )
    .exactOptional(),
  VersionNumber: z
    .intersection(IntegerSchema, z.any().meta({ description: 'The extension version number.' }))
    .exactOptional(),
})

export type UpdateExtensionRequestSchema = z.infer<typeof UpdateExtensionRequestSchema>

export const ValidateConfigurationRequestSchema = z.object({})

export type ValidateConfigurationRequestSchema = z.infer<typeof ValidateConfigurationRequestSchema>
