import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActionListSchema,
  ApplicationSchema,
  ApplicationsSchema,
  ConfigurationProfileSchema,
  ConfigurationProfilesSchema,
  ConfigurationSchema,
  DeploymentSchema,
  DeploymentStrategiesSchema,
  DeploymentStrategySchema,
  DeploymentsSchema,
  EnvironmentSchema,
  EnvironmentsSchema,
  ExtensionAssociationSchema,
  ExtensionAssociationsSchema,
  ExtensionSchema,
  ExtensionsSchema,
  HostedConfigurationVersionSchema,
  HostedConfigurationVersionsSchema,
  MonitorSchema,
  ParameterSchema,
  ResourceTagsSchema,
  StringWithLengthBetween1And2048Schema,
  TagKeySchema,
  TagValueSchema,
  ValidatorSchema,
} from './components'

export const contract = {
  getApplications: oc
    .route({
      method: 'GET',
      path: '/applications',
      description: 'Lists all applications in your Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ApplicationsSchema),
  postApplications: oc
    .route({
      method: 'POST',
      path: '/applications',
      description:
        'Creates an application. In AppConfig, an application is simply an organizational construct like a folder. This organizational construct has a relationship with some unit of executable code. For example, you could create an application called MyMobileApp to organize and manage configuration data for a mobile application installed by your users.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A name for the application.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the application.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
      }),
    )
    .output(ApplicationSchema),
  getApplicationsApplicationIdConfigurationprofiles: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/configurationprofiles',
      description: 'Lists the configuration profiles for an application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        type: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ConfigurationProfilesSchema),
  postApplicationsApplicationIdConfigurationprofiles: oc
    .route({
      method: 'POST',
      path: '/applications/{ApplicationId}/configurationprofiles',
      description:
        '<p>Creates a configuration profile, which is information that enables AppConfig to access the configuration source. Valid configuration sources include the following:</p> <ul> <li> <p>Configuration data in YAML, JSON, and other formats stored in the AppConfig hosted configuration store</p> </li> <li> <p>Configuration data stored as objects in an Amazon Simple Storage Service (Amazon S3) bucket</p> </li> <li> <p>Pipelines stored in CodePipeline</p> </li> <li> <p>Secrets stored in Secrets Manager</p> </li> <li> <p>Standard and secure string parameters stored in Amazon Web Services Systems Manager Parameter Store</p> </li> <li> <p>Configuration data in SSM documents stored in the Systems Manager document store</p> </li> </ul> <p>A configuration profile includes the following information:</p> <ul> <li> <p>The URI location of the configuration data.</p> </li> <li> <p>The Identity and Access Management (IAM) role that provides access to the configuration data.</p> </li> <li> <p>A validator for the configuration data. Available validators include either a JSON Schema or an Amazon Web Services Lambda function.</p> </li> </ul> <p>For more information, see <a href="http://docs.aws.amazon.com/appconfig/latest/userguide/appconfig-creating-configuration-and-profile.html">Create a Configuration and a Configuration Profile</a> in the <i>AppConfig User Guide</i>.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description('A name for the configuration profile.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the configuration profile.'),
          ),
        ),
        LocationUri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          ),
        ),
        RetrievalRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
            ),
          ),
        ),
        Validators: v.optional(
          v.pipe(
            v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
            v.description('A list of methods for validating the configuration.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
        Type: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/)),
            v.description(
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
            ),
          ),
        ),
      }),
    )
    .output(ConfigurationProfileSchema),
  getDeploymentstrategies: oc
    .route({
      method: 'GET',
      path: '/deploymentstrategies',
      description: 'Lists deployment strategies.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DeploymentStrategiesSchema),
  postDeploymentstrategies: oc
    .route({
      method: 'POST',
      path: '/deploymentstrategies',
      description:
        'Creates a deployment strategy that defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A name for the deployment strategy.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the deployment strategy.'),
          ),
        ),
        DeploymentDurationInMinutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
          v.description('Total amount of time for a deployment to last.'),
        ),
        FinalBakeTimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
            v.description(
              'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
            ),
          ),
        ),
        GrowthFactor: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1),
            v.maxValue(100),
          ),
          v.description(
            'The percentage of targets to receive a deployed configuration during each interval.',
          ),
        ),
        GrowthType: v.optional(
          v.pipe(
            v.picklist(['LINEAR', 'EXPONENTIAL']),
            v.description(
              '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
            ),
          ),
        ),
        ReplicateTo: v.optional(
          v.pipe(
            v.picklist(['NONE', 'SSM_DOCUMENT']),
            v.description('Save the deployment strategy to a Systems Manager (SSM) document.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
      }),
    )
    .output(DeploymentStrategySchema),
  getApplicationsApplicationIdEnvironments: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/environments',
      description: 'Lists the environments for an application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(EnvironmentsSchema),
  postApplicationsApplicationIdEnvironments: oc
    .route({
      method: 'POST',
      path: '/applications/{ApplicationId}/environments',
      description:
        'Creates an environment. For each application, you define one or more environments. An environment is a deployment group of AppConfig targets, such as applications in a <code>Beta</code> or <code>Production</code> environment. You can also define environments for application subcomponents such as the <code>Web</code>, <code>Mobile</code> and <code>Back-end</code> components for your application. You can configure Amazon CloudWatch alarms for each environment. The system monitors alarms during a configuration deployment. If an alarm is triggered, the system rolls back the configuration.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A name for the environment.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the environment.'),
          ),
        ),
        Monitors: v.optional(
          v.pipe(
            v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
            v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
      }),
    )
    .output(EnvironmentSchema),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      description:
        'Lists all custom and Amazon Web Services authored AppConfig extensions in the account. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ExtensionsSchema),
  postExtensions: oc
    .route({
      method: 'POST',
      path: '/extensions',
      description:
        '<p>Creates an AppConfig extension. An extension augments your ability to inject logic or behavior at different points during the AppConfig workflow of creating or deploying a configuration.</p> <p>You can create your own extensions or use the Amazon Web Services authored extensions provided by AppConfig. For most use cases, to create your own extension, you must create an Lambda function to perform any computation and processing defined in the extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.</p>',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('Information about the extension.'),
          ),
        ),
        Actions: v.pipe(
          v.record(v.string(), ActionListSchema),
          v.description('The actions defined in the extension.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterSchema),
            v.description(
              'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ),
      }),
    )
    .output(ExtensionSchema),
  getExtensionassociations: oc
    .route({
      method: 'GET',
      path: '/extensionassociations',
      description:
        'Lists all AppConfig extension associations in the account. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resource_identifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
        ),
        extension_identifier: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        ),
        extension_version_number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ExtensionAssociationsSchema),
  postExtensionassociations: oc
    .route({
      method: 'POST',
      path: '/extensionassociations',
      description:
        'When you create an extension or configure an Amazon Web Services authored extension, you associate the extension with an AppConfig application, environment, or configuration profile. For example, you can choose to run the <code>AppConfig deployment events to Amazon SNS</code> Amazon Web Services authored extension and receive notifications on an Amazon SNS topic anytime a configuration deployment is started for a specific application. Defining which extension to associate with an AppConfig resource is called an <i>extension association</i>. An extension association is a specified relationship between an extension and an AppConfig resource, such as an application or a configuration profile. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        ),
        ExtensionVersionNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
            ),
          ),
        ),
        ResourceIdentifier: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description('The ARN of an application, configuration profile, or environment.'),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description(
              'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
            ),
          ),
        ),
      }),
    )
    .output(ExtensionAssociationSchema),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType:
    oc
      .route({
        method: 'POST',
        path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions#Content-Type',
        description: 'Creates a new configuration in the AppConfig hosted configuration store.',
        successStatus: 201,
        successDescription: 'Success',
      })
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          Content: v.pipe(
            v.string(),
            v.description('The content of the configuration or the configuration data.'),
          ),
        }),
      )
      .output(HostedConfigurationVersionSchema),
  getApplicationsApplicationId: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}',
      description: 'Retrieves information about an application.',
      successDescription: 'Success',
    })
    .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .output(ApplicationSchema),
  deleteApplicationsApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/applications/{ApplicationId}',
      description:
        'Deletes an application. Deleting an application does not delete a configuration from a host.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
  patchApplicationsApplicationId: oc
    .route({
      method: 'PATCH',
      path: '/applications/{ApplicationId}',
      description: 'Updates an application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the application.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the application.'),
          ),
        ),
      }),
    )
    .output(ApplicationSchema),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
      description: 'Retrieves information about a configuration profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .output(ConfigurationProfileSchema),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: oc
    .route({
      method: 'DELETE',
      path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
      description:
        'Deletes a configuration profile. Deleting a configuration profile does not delete a configuration from a host.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: oc
    .route({
      method: 'PATCH',
      path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}',
      description: 'Updates a configuration profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the configuration profile.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the configuration profile.'),
          ),
        ),
        RetrievalRoleArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              v.minCodePoints(20),
              v.maxCodePoints(2048),
            ),
            v.description(
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
            ),
          ),
        ),
        Validators: v.optional(
          v.pipe(
            v.pipe(v.array(ValidatorSchema), v.minLength(0), v.maxLength(2)),
            v.description('A list of methods for validating the configuration.'),
          ),
        ),
      }),
    )
    .output(ConfigurationProfileSchema),
  deleteDeployementstrategiesDeploymentStrategyId: oc
    .route({
      method: 'DELETE',
      path: '/deployementstrategies/{DeploymentStrategyId}',
      description:
        'Deletes a deployment strategy. Deleting a deployment strategy does not delete a configuration from a host.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        DeploymentStrategyId: v.pipe(
          v.string(),
          v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
        ),
      }),
    ),
  getApplicationsApplicationIdEnvironmentsEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}',
      description:
        'Retrieves information about an environment. An environment is a deployment group of AppConfig applications, such as applications in a <code>Production</code> environment or in an <code>EU_Region</code> environment. Each configuration deployment targets an environment. You can enable one or more Amazon CloudWatch alarms for an environment. If an alarm is triggered during a deployment, AppConfig roles back the configuration.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .output(EnvironmentSchema),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentId: oc
    .route({
      method: 'DELETE',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}',
      description:
        'Deletes an environment. Deleting an environment does not delete a configuration from a host.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    ),
  patchApplicationsApplicationIdEnvironmentsEnvironmentId: oc
    .route({
      method: 'PATCH',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}',
      description: 'Updates an environment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('The name of the environment.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the environment.'),
          ),
        ),
        Monitors: v.optional(
          v.pipe(
            v.pipe(v.array(MonitorSchema), v.minLength(0), v.maxLength(5)),
            v.description('Amazon CloudWatch alarms to monitor during the deployment process.'),
          ),
        ),
      }),
    )
    .output(EnvironmentSchema),
  getExtensionsExtensionIdentifier: oc
    .route({
      method: 'GET',
      path: '/extensions/{ExtensionIdentifier}',
      description: 'Returns information about an AppConfig extension.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        version_number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(ExtensionSchema),
  deleteExtensionsExtensionIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/extensions/{ExtensionIdentifier}',
      description:
        'Deletes an AppConfig extension. You must delete all associations to an extension before you delete the extension.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  patchExtensionsExtensionIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/extensions/{ExtensionIdentifier}',
      description:
        'Updates an AppConfig extension. For more information about extensions, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExtensionIdentifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('Information about the extension.'),
          ),
        ),
        Actions: v.optional(
          v.pipe(
            v.record(v.string(), ActionListSchema),
            v.description('The actions defined in the extension.'),
          ),
        ),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), ParameterSchema),
            v.description('One or more parameters for the actions called by the extension.'),
          ),
        ),
        VersionNumber: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The extension version number.')),
        ),
      }),
    )
    .output(ExtensionSchema),
  getExtensionassociationsExtensionAssociationId: oc
    .route({
      method: 'GET',
      path: '/extensionassociations/{ExtensionAssociationId}',
      description:
        'Returns information about an AppConfig extension association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .output(ExtensionAssociationSchema),
  deleteExtensionassociationsExtensionAssociationId: oc
    .route({
      method: 'DELETE',
      path: '/extensionassociations/{ExtensionAssociationId}',
      description:
        "Deletes an extension association. This action doesn't delete extensions defined in the association.",
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(v.object({ ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) })),
  patchExtensionassociationsExtensionAssociationId: oc
    .route({
      method: 'PATCH',
      path: '/extensionassociations/{ExtensionAssociationId}',
      description:
        'Updates an association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ExtensionAssociationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        Parameters: v.optional(
          v.pipe(
            v.record(v.string(), StringWithLengthBetween1And2048Schema),
            v.description('The parameter names and values defined in the extension.'),
          ),
        ),
      }),
    )
    .output(ExtensionAssociationSchema),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    oc
      .route({
        method: 'GET',
        path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions/{VersionNumber}',
        description: 'Retrieves information about a specific configuration version.',
        successDescription: 'Success',
      })
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          VersionNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      )
      .output(HostedConfigurationVersionSchema),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    oc
      .route({
        method: 'DELETE',
        path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions/{VersionNumber}',
        description:
          'Deletes a version of a configuration from the AppConfig hosted configuration store.',
        successStatus: 204,
        successDescription: 'Success',
      })
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          VersionNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId: oc
    .route({
      method: 'GET',
      path: '/applications/{Application}/environments/{Environment}/configurations/{Configuration}#client_id',
      description:
        '<p>(Deprecated) Retrieves the latest deployed configuration.</p> <important> <p>Note the following important information.</p> <ul> <li> <p>This API action is deprecated. Calls to receive configuration data should use the <a href="https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_appconfigdata_StartConfigurationSession.html">StartConfigurationSession</a> and <a href="https://docs.aws.amazon.com/appconfig/2019-10-09/APIReference/API_appconfigdata_GetLatestConfiguration.html">GetLatestConfiguration</a> APIs instead. </p> </li> <li> <p> <code>GetConfiguration</code> is a priced call. For more information, see <a href="https://aws.amazon.com/systems-manager/pricing/">Pricing</a>.</p> </li> </ul> </important>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        Application: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Environment: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        Configuration: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        client_id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        client_configuration_version: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        ),
      }),
    )
    .output(ConfigurationSchema),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments/{DeploymentNumber}',
      description: 'Retrieves information about a configuration deployment.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeploymentSchema),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: oc
    .route({
      method: 'DELETE',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments/{DeploymentNumber}',
      description:
        'Stops a deployment. This API action works only on deployments that have a status of <code>DEPLOYING</code>. This action moves the deployment to a status of <code>ROLLED_BACK</code>.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DeploymentSchema),
  getDeploymentstrategiesDeploymentStrategyId: oc
    .route({
      method: 'GET',
      path: '/deploymentstrategies/{DeploymentStrategyId}',
      description:
        'Retrieves information about a deployment strategy. A deployment strategy defines important criteria for rolling out your configuration to the designated targets. A deployment strategy includes the overall duration required, a percentage of targets to receive the deployment during each interval, an algorithm that defines how percentage grows, and bake time.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DeploymentStrategyId: v.pipe(
          v.string(),
          v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
        ),
      }),
    )
    .output(DeploymentStrategySchema),
  patchDeploymentstrategiesDeploymentStrategyId: oc
    .route({
      method: 'PATCH',
      path: '/deploymentstrategies/{DeploymentStrategyId}',
      description: 'Updates a deployment strategy.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DeploymentStrategyId: v.pipe(
          v.string(),
          v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the deployment strategy.'),
          ),
        ),
        DeploymentDurationInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
            v.description('Total amount of time for a deployment to last.'),
          ),
        ),
        FinalBakeTimeInMinutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1440)),
            v.description(
              'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
            ),
          ),
        ),
        GrowthFactor: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.description(
              'The percentage of targets to receive a deployed configuration during each interval.',
            ),
          ),
        ),
        GrowthType: v.optional(
          v.pipe(
            v.picklist(['LINEAR', 'EXPONENTIAL']),
            v.description(
              '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
            ),
          ),
        ),
      }),
    )
    .output(DeploymentStrategySchema),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: oc
    .route({
      method: 'GET',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments',
      description:
        'Lists the deployments for an environment in descending deployment number order.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        ),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DeploymentsSchema),
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: oc
    .route({
      method: 'POST',
      path: '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments',
      description: 'Starts a deployment.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentStrategyId: v.pipe(
          v.pipe(v.string(), v.regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)),
          v.description('The deployment strategy ID.'),
        ),
        ConfigurationProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          v.description('The configuration profile ID.'),
        ),
        ConfigurationVersion: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description(
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024)),
            v.description('A description of the deployment.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            ),
          ),
        ),
        KmsKeyIdentifier: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
            v.description(
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
            ),
          ),
        ),
      }),
    )
    .output(DeploymentSchema),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions:
    oc
      .route({
        method: 'GET',
        path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/hostedconfigurationversions',
        description:
          'Lists configurations stored in the AppConfig hosted configuration store by version.',
        successDescription: 'Success',
      })
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          max_results: v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
          ),
          next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
          version_label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
        }),
      )
      .output(HostedConfigurationVersionsSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{ResourceArn}',
      description: 'Retrieves the list of key-value tags assigned to the resource.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
      }),
    )
    .output(ResourceTagsSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{ResourceArn}',
      description:
        'Assigns metadata to an AppConfig resource. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define. You can specify a maximum of 50 tags for a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        Tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
          ),
        ),
      }),
    ),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{ResourceArn}#tagKeys',
      description: 'Deletes a tag key and value from an AppConfig resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        ResourceArn: v.pipe(
          v.string(),
          v.regex(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(0),
          v.maxLength(50),
        ),
      }),
    ),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion:
    oc
      .route({
        method: 'POST',
        path: '/applications/{ApplicationId}/configurationprofiles/{ConfigurationProfileId}/validators#configuration_version',
        description: 'Uses the validators in a configuration profile to validate a configuration.',
        successStatus: 204,
        successDescription: 'Success',
      })
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          configuration_version: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        }),
      ),
}
