import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApplicationSchema,
  ApplicationsSchema,
  ConfigurationProfileSchema,
  ConfigurationProfilesSchema,
  ConfigurationSchema,
  DeploymentSchema,
  DeploymentsSchema,
  EnvironmentSchema,
  EnvironmentsSchema,
  HostedConfigurationVersionSchema,
  HostedConfigurationVersionsSchema,
  MonitorSchema,
  TagValueSchema,
  ValidatorSchema,
} from '../components'

export const getApplications = os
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
  .output(ApplicationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplications = os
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
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdConfigurationprofiles = os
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
  .output(ConfigurationProfilesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdConfigurationprofiles = os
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
  .output(ConfigurationProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdEnvironments = os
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
  .output(EnvironmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdEnvironments = os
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
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType =
  os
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
    .output(HostedConfigurationVersionSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationId = os
  .route({
    method: 'GET',
    path: '/applications/{ApplicationId}',
    description: 'Retrieves information about an application.',
    successDescription: 'Success',
  })
  .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationId = os
  .route({
    method: 'DELETE',
    path: '/applications/{ApplicationId}',
    description:
      'Deletes an application. Deleting an application does not delete a configuration from a host.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationId = os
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
  .output(ApplicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId = os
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
  .output(ConfigurationProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId = os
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
  .output(ConfigurationProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdEnvironmentsEnvironmentId = os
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
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApplicationsApplicationIdEnvironmentsEnvironmentId = os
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
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber =
  os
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
    .output(HostedConfigurationVersionSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId =
  os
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
    .output(ConfigurationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber = os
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
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber =
  os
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
    .output(DeploymentSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments = os
  .route({
    method: 'GET',
    path: '/applications/{ApplicationId}/environments/{EnvironmentId}/deployments',
    description: 'Lists the deployments for an environment in descending deployment number order.',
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
  .output(DeploymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments = os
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
  .output(DeploymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions =
  os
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
    .output(HostedConfigurationVersionsSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion =
  os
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
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })
