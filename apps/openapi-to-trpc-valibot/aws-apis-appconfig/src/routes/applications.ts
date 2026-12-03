import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplications: t.procedure
    .input(
      v.partial(
        v.object({
          max_results: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          next_token: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        type: v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\.]+/))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ConfigurationProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofiles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironments: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType:
    t.procedure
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
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationId: t.procedure
    .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(v.object({ ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .output(ConfigurationProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          VersionNumber: v.pipe(v.number(), v.integer()),
        }),
      )
      .output(HostedConfigurationVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          VersionNumber: v.pipe(v.number(), v.integer()),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        DeploymentNumber: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      v.object({
        ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        EnvironmentId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
        max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions:
    t.procedure
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          max_results: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
          next_token: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
          version_label: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          MaxResults: v.optional(v.string()),
          NextToken: v.optional(v.string()),
        }),
      )
      .output(HostedConfigurationVersionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion:
    t.procedure
      .input(
        v.object({
          ApplicationId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: v.pipe(v.string(), v.regex(/[a-z0-9]{4,7}/)),
          configuration_version: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
