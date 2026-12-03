import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A name for the application.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the application.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          type: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-zA-Z\.]+/))),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurationProfilesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'A name for the configuration profile.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the configuration profile.' }),
          ),
          LocationUri: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          }),
          RetrievalRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
            }),
          ),
          Validators: Schema.optionalKey(
            Schema.Array(ValidatorSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(2))
              .annotate({ description: 'A list of methods for validating the configuration.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            }),
          ),
          Type: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\.]+/)).annotate({
              description:
                '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurationProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ).annotate({ description: 'A name for the environment.' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the environment.' }),
          ),
          Monitors: Schema.optionalKey(
            Schema.Array(MonitorSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
              }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            Content: Schema.String.annotate({
              description: 'The content of the configuration or the configuration data.',
            }),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(HostedConfigurationVersionSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the application.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the application.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurationProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the configuration profile.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the configuration profile.' }),
          ),
          RetrievalRoleArn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
              ),
              Schema.makeFilter((input) => [...input].length >= 20, {
                expected: 'a string of at least 20 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
            }),
          ),
          Validators: Schema.optionalKey(
            Schema.Array(ValidatorSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(2))
              .annotate({ description: 'A list of methods for validating the configuration.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurationProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          Name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: 'The name of the environment.' }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the environment.' }),
          ),
          Monitors: Schema.optionalKey(
            Schema.Array(MonitorSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(5))
              .annotate({
                description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            VersionNumber: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(HostedConfigurationVersionSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            VersionNumber: Schema.Number.check(Schema.isInt()),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Application: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          Environment: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          Configuration: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          client_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          client_configuration_version: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          DeploymentNumber: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          DeploymentNumber: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          EnvironmentId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
          DeploymentStrategyId: Schema.String.check(
            Schema.isPattern(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/),
          ).annotate({ description: 'The deployment strategy ID.' }),
          ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)).annotate({
            description: 'The configuration profile ID.',
          }),
          ConfigurationVersion: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({
            description:
              'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'A description of the deployment.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
            }),
          ),
          KmsKeyIdentifier: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            max_results: Schema.optionalKey(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(50),
              ),
            ),
            next_token: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ),
            version_label: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ),
            MaxResults: Schema.optionalKey(Schema.String),
            NextToken: Schema.optionalKey(Schema.String),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(HostedConfigurationVersionsSchema))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            ApplicationId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            ConfigurationProfileId: Schema.String.check(Schema.isPattern(/[a-z0-9]{4,7}/)),
            configuration_version: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
