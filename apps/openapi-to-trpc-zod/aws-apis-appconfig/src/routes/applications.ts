import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ApplicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplications: t.procedure
    .input(
      z.object({
        Name: z.string().min(1).max(64).meta({ description: 'A name for the application.' }),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the application.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Metadata to assign to the application. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        type: z
          .string()
          .regex(/^[a-zA-Z\.]+/)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ConfigurationProfilesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofiles: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        Name: z
          .string()
          .min(1)
          .max(128)
          .meta({ description: 'A name for the configuration profile.' }),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the configuration profile.' })
          .exactOptional(),
        LocationUri: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              '<p>A URI to locate the configuration. You can specify the following:</p> <ul> <li> <p>For the AppConfig hosted configuration store and for feature flags, specify <code>hosted</code>.</p> </li> <li> <p>For an Amazon Web Services Systems Manager Parameter Store parameter, specify either the parameter name in the format <code>ssm-parameter://&lt;parameter name&gt;</code> or the ARN.</p> </li> <li> <p>For an Secrets Manager secret, specify the URI in the following format: <code>secrets-manager</code>://&lt;secret name&gt;.</p> </li> <li> <p>For an Amazon S3 object, specify the URI in the following format: <code>s3://&lt;bucket&gt;/&lt;objectKey&gt; </code>. Here is an example: <code>s3://my-bucket/my-app/us-east-1/my-config.json</code> </p> </li> <li> <p>For an SSM document, specify either the document name in the format <code>ssm-document://&lt;document name&gt;</code> or the Amazon Resource Name (ARN).</p> </li> </ul>',
          }),
        RetrievalRoleArn: z
          .string()
          .regex(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .min(20)
          .max(2048)
          .meta({
            description:
              '<p>The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.</p> <important> <p>A retrieval role ARN is not required for configurations stored in the AppConfig hosted configuration store. It is required for all other sources that store your configuration. </p> </important>',
          })
          .exactOptional(),
        Validators: z
          .array(ValidatorSchema)
          .min(0)
          .max(2)
          .meta({ description: 'A list of methods for validating the configuration.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Metadata to assign to the configuration profile. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          })
          .exactOptional(),
        Type: z
          .string()
          .regex(/^[a-zA-Z\.]+/)
          .meta({
            description:
              '<p>The type of configurations contained in the profile. AppConfig supports <code>feature flags</code> and <code>freeform</code> configurations. We recommend you create feature flag configurations to enable or disable new features and freeform configurations to distribute configurations to an application. When calling this API, enter one of the following values for <code>Type</code>:</p> <p> <code>AWS.AppConfig.FeatureFlags</code> </p> <p> <code>AWS.Freeform</code> </p>',
          })
          .exactOptional(),
      }),
    )
    .output(ConfigurationProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironments: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(EnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironments: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        Name: z.string().min(1).max(64).meta({ description: 'A name for the environment.' }),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the environment.' })
          .exactOptional(),
        Monitors: z
          .array(MonitorSchema)
          .min(0)
          .max(5)
          .meta({
            description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Metadata to assign to the environment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsContentType:
    t.procedure
      .input(
        z.object({
          ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
          Content: z
            .string()
            .meta({ description: 'The content of the configuration or the configuration data.' }),
        }),
      )
      .output(HostedConfigurationVersionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationId: t.procedure
    .input(z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }))
    .output(ApplicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationId: t.procedure
    .input(z.object({ ApplicationId: z.string().regex(/[a-z0-9]{4,7}/) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        Name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The name of the application.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the application.' })
          .exactOptional(),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
      }),
    )
    .output(ConfigurationProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdConfigurationprofilesConfigurationProfileId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
        Name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The name of the configuration profile.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the configuration profile.' })
          .exactOptional(),
        RetrievalRoleArn: z
          .string()
          .regex(
            /^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):(iam)::\d{12}:role[\/].*)$/,
          )
          .min(20)
          .max(2048)
          .meta({
            description:
              'The ARN of an IAM role with permission to access the configuration at the specified <code>LocationUri</code>.',
          })
          .exactOptional(),
        Validators: z
          .array(ValidatorSchema)
          .min(0)
          .max(2)
          .meta({ description: 'A list of methods for validating the configuration.' })
          .exactOptional(),
      }),
    )
    .output(ConfigurationProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
      }),
    )
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApplicationsApplicationIdEnvironmentsEnvironmentId: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
        Name: z
          .string()
          .min(1)
          .max(64)
          .meta({ description: 'The name of the environment.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the environment.' })
          .exactOptional(),
        Monitors: z
          .array(MonitorSchema)
          .min(0)
          .max(5)
          .meta({
            description: 'Amazon CloudWatch alarms to monitor during the deployment process.',
          })
          .exactOptional(),
      }),
    )
    .output(EnvironmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        z.object({
          ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
          VersionNumber: z.int(),
        }),
      )
      .output(HostedConfigurationVersionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversionsVersionNumber:
    t.procedure
      .input(
        z.object({
          ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
          VersionNumber: z.int(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApplicationsApplicationEnvironmentsEnvironmentConfigurationsConfigurationClientId: t.procedure
    .input(
      z.object({
        Application: z.string().min(1).max(64),
        Environment: z.string().min(1).max(64),
        Configuration: z.string().min(1).max(64),
        client_id: z.string().min(1).max(64),
        client_configuration_version: z.string().min(1).max(1024).exactOptional(),
      }),
    )
    .output(ConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
        DeploymentNumber: z.int(),
      }),
    )
    .output(DeploymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsApplicationIdEnvironmentsEnvironmentIdDeploymentsDeploymentNumber: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
        DeploymentNumber: z.int(),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
        max_results: z.int().min(1).max(50).exactOptional(),
        next_token: z.string().min(1).max(2048).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(DeploymentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsApplicationIdEnvironmentsEnvironmentIdDeployments: t.procedure
    .input(
      z.object({
        ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
        EnvironmentId: z.string().regex(/[a-z0-9]{4,7}/),
        DeploymentStrategyId: z
          .string()
          .regex(/(^[a-z0-9]{4,7}$|^AppConfig\.[A-Za-z0-9]{9,40}$)/)
          .meta({ description: 'The deployment strategy ID.' }),
        ConfigurationProfileId: z
          .string()
          .regex(/[a-z0-9]{4,7}/)
          .meta({ description: 'The configuration profile ID.' }),
        ConfigurationVersion: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'The configuration version to deploy. If deploying an AppConfig hosted configuration version, you can specify either the version number or version label.',
          }),
        Description: z
          .string()
          .min(0)
          .max(1024)
          .meta({ description: 'A description of the deployment.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'Metadata to assign to the deployment. Tags help organize and categorize your AppConfig resources. Each tag consists of a key and an optional value, both of which you define.',
          })
          .exactOptional(),
        KmsKeyIdentifier: z
          .string()
          .min(1)
          .max(2048)
          .meta({
            description:
              'The KMS key identifier (key ID, key alias, or key ARN). AppConfig uses this ID to encrypt the configuration data using a customer managed key. ',
          })
          .exactOptional(),
      }),
    )
    .output(DeploymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdHostedconfigurationversions:
    t.procedure
      .input(
        z.object({
          ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
          max_results: z.int().min(1).max(50).exactOptional(),
          next_token: z.string().min(1).max(2048).exactOptional(),
          version_label: z.string().min(1).max(64).exactOptional(),
          MaxResults: z.string().exactOptional(),
          NextToken: z.string().exactOptional(),
        }),
      )
      .output(HostedConfigurationVersionsSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApplicationsApplicationIdConfigurationprofilesConfigurationProfileIdValidatorsConfigurationVersion:
    t.procedure
      .input(
        z.object({
          ApplicationId: z.string().regex(/[a-z0-9]{4,7}/),
          ConfigurationProfileId: z.string().regex(/[a-z0-9]{4,7}/),
          configuration_version: z.string().min(1).max(1024),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
