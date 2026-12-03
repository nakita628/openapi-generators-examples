import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A name for the application.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the application.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'type?': type('string').and(/^[a-zA-Z\.]+/),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A name for the configuration profile.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the configuration profile.'),
        LocationUri: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          ),
        'RetrievalRoleArn?': type('string')
          .and(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
          ),
        'Validators?': type(type(ValidatorSchema).array())
          .and(type('0 <= unknown[] <= 2'))
          .describe('A list of methods for validating the configuration.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
        'Type?': type('string')
          .and(/^[a-zA-Z\.]+/)
          .describe(
            '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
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
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A name for the deployment strategy.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the deployment strategy.'),
        DeploymentDurationInMinutes: type('number.integer >= 0 & number.integer <= 1440').describe(
          'Total amount of time for a deployment to last.',
        ),
        'FinalBakeTimeInMinutes?': type('number.integer >= 0 & number.integer <= 1440').describe(
          'Specifies the amount of time AppConfig monitors for Amazon CloudWatch alarms after the configuration has been deployed to 100% of its targets, before considering the deployment to be complete. If an alarm is triggered during this time, AppConfig rolls back the deployment. You must configure permissions for AppConfig to roll back based on CloudWatch alarms. For more information, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/getting-started-with-appconfig-cloudwatch-alarms-permissions.html">Configuring permissions for rollback based on Amazon CloudWatch alarms</a> in the <i>AppConfig User Guide</i>.',
        ),
        GrowthFactor: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(1)
          .atMost(100)
          .describe(
            'The percentage of targets to receive a deployed configuration during each interval.',
          ),
        'GrowthType?': type("'LINEAR' | 'EXPONENTIAL'").describe(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by dividing the total number of targets by the value specified for <code>Step percentage</code>. For example, a linear deployment that uses a <code>Step percentage</code> of 10 deploys the configuration to 10 percent of the hosts. After those deployments are complete, the system deploys the configuration to the next 10 percent. This continues until 100% of the targets have successfully received the configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
        ),
        'ReplicateTo?': type("'NONE' | 'SSM_DOCUMENT'").describe(
          'Save the deployment strategy to a Systems Manager (SSM) document.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the deployment strategy. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('A name for the environment.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the environment.'),
        'Monitors?': type(type(MonitorSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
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
      type({
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'A name for the extension. Each extension name in your account must be unique. Extension versions use the same name.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Information about the extension.'),
        Actions: type({ '[string]': ActionListSchema }).describe(
          'The actions defined in the extension.',
        ),
        'Parameters?': type({ '[string]': ParameterSchema }).describe(
          'The parameters accepted by the extension. You specify parameter values when you associate the extension to an AppConfig resource by using the <code>CreateExtensionAssociation</code> API action. For Lambda extension actions, these parameters are included in the Lambda request object.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Adds one or more tags for the specified extension. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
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
      type({
        'resource_identifier?': type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'extension_identifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'extension_version_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The name, the ID, or the Amazon Resource Name (ARN) of the extension.'),
        'ExtensionVersionNumber?': type('number.integer').describe(
          'The version number of the extension. If not specified, AppConfig uses the maximum version of the extension.',
        ),
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of an application, configuration profile, or environment.'),
        'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
          'The parameter names and values defined in the extensions. Extension parameters marked <code>Required</code> must be entered for this field.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Adds one or more tags for the specified extension association. Tags are metadata that help you categorize resources in different ways, for example, by purpose, owner, or environment. Each tag consists of a key and an optional value, both of which you define. ',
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
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          Content: type('string').describe(
            'The content of the configuration or the configuration data.',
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
    .input(type({ ApplicationId: type('string').and(/[a-z0-9]{4,7}/) }))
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
    .input(type({ ApplicationId: type('string').and(/[a-z0-9]{4,7}/) })),
  patchApplicationsApplicationId: oc
    .route({
      method: 'PATCH',
      path: '/applications/{ApplicationId}',
      description: 'Updates an application.',
      successDescription: 'Success',
    })
    .input(
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the application.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the application.'),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the configuration profile.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the configuration profile.'),
        'RetrievalRoleArn?': type('string')
          .and(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          ),
        'Validators?': type(type(ValidatorSchema).array())
          .and(type('0 <= unknown[] <= 2'))
          .describe('A list of methods for validating the configuration.'),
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
      type({
        DeploymentStrategyId: type('string').and(
          /(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/,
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the environment.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the environment.'),
        'Monitors?': type(type(MonitorSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('Amazon CloudWatch alarms to monitor during the deployment process.'),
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
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'version_number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'version?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        ExtensionIdentifier: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Information about the extension.'),
        'Actions?': type({ '[string]': ActionListSchema }).describe(
          'The actions defined in the extension.',
        ),
        'Parameters?': type({ '[string]': ParameterSchema }).describe(
          'One or more parameters for the actions called by the extension.',
        ),
        'VersionNumber?': type('number.integer').describe('The extension version number.'),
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
    .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) }))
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
    .input(type({ ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/) })),
  patchExtensionassociationsExtensionAssociationId: oc
    .route({
      method: 'PATCH',
      path: '/extensionassociations/{ExtensionAssociationId}',
      description:
        'Updates an association. For more information about extensions and associations, see <a href="https://docs.aws.amazon.com/appconfig/latest/userguide/working-with-appconfig-extensions.html">Working with AppConfig extensions</a> in the <i>AppConfig User Guide</i>.',
      successDescription: 'Success',
    })
    .input(
      type({
        ExtensionAssociationId: type('string').and(/[a-z0-9]{4,7}/),
        'Parameters?': type({ '[string]': StringWithLengthBetween1And2048Schema }).describe(
          'The parameter names and values defined in the extension.',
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
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          VersionNumber: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          VersionNumber: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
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
      type({
        Application: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Environment: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        Configuration: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        client_id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'client_configuration_version?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentNumber: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        DeploymentStrategyId: type('string').and(
          /(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/,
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
      type({
        DeploymentStrategyId: type('string').and(
          /(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/,
        ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the deployment strategy.'),
        'DeploymentDurationInMinutes?': type(
          'number.integer >= 0 & number.integer <= 1440',
        ).describe('Total amount of time for a deployment to last.'),
        'FinalBakeTimeInMinutes?': type('number.integer >= 0 & number.integer <= 1440').describe(
          'The amount of time that AppConfig monitors for alarms before considering the deployment to be complete and no longer eligible for automatic rollback.',
        ),
        'GrowthFactor?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .atLeast(1)
          .atMost(100)
          .describe(
            'The percentage of targets to receive a deployed configuration during each interval.',
          ),
        'GrowthType?': type("'LINEAR' | 'EXPONENTIAL'").describe(
          '<p>The algorithm used to define how percentage grows over time. AppConfig supports the following growth types:</p> <p> <b>Linear</b>: For this type, AppConfig processes the deployment by increments of the growth factor evenly distributed over the deployment time. For example, a linear deployment that uses a growth factor of 20 initially makes the configuration available to 20 percent of the targets. After 1/5th of the deployment time has passed, the system updates the percentage to 40 percent. This continues until 100% of the targets are set to receive the deployed configuration.</p> <p> <b>Exponential</b>: For this type, AppConfig processes the deployment exponentially using the following formula: <code>G*(2^N)</code>. In this formula, <code>G</code> is the growth factor specified by the user and <code>N</code> is the number of steps until the configuration is deployed to all targets. For example, if you specify a growth factor of 2, then the system rolls out the configuration as follows:</p> <p> <code>2*(2^0)</code> </p> <p> <code>2*(2^1)</code> </p> <p> <code>2*(2^2)</code> </p> <p>Expressed numerically, the deployment rolls out as follows: 2% of the targets, 4% of the targets, 8% of the targets, and continues until the configuration has been deployed to all targets.</p>',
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        'max_results?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'next_token?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
        EnvironmentId: type('string').and(/[a-z0-9]{4,7}/),
        DeploymentStrategyId: type('string')
          .and(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)
          .describe('The deployment strategy ID.'),
        ConfigurationProfileId: type('string')
          .and(/[a-z0-9]{4,7}/)
          .describe('The configuration profile ID.'),
        ConfigurationVersion: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('A description of the deployment.'),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
        ),
        'KmsKeyIdentifier?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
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
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          'max_results?': type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1 & number.integer <= 50'),
          'next_token?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
            ),
          'version_label?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
          'MaxResults?': type('string'),
          'NextToken?': type('string'),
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
      type({
        ResourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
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
      type({
        ResourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        Tags: type({ '[string]': TagValueSchema }).describe(
          'The key-value string map. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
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
      type({
        ResourceArn: type('string')
          .and(
            /arn:(aws[a-zA-Z-]*)?:[a-z]+:([a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\d{1})?:(\d{12})?:[a-zA-Z0-9-_\/:.]+/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('0 <= unknown[] <= 50')),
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
        type({
          ApplicationId: type('string').and(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: type('string').and(/[a-z0-9]{4,7}/),
          configuration_version: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow(
              (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
            ),
        }),
      ),
}
