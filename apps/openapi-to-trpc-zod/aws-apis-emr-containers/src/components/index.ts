import * as z from 'zod'

export const ResourceIdStringSchema = z
  .string()
  .regex(/[0-9a-z]+/)
  .min(1)
  .max(64)

export type ResourceIdStringSchema = z.infer<typeof ResourceIdStringSchema>

export const CancelJobRunResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The output contains the ID of the cancelled job run.' }),
    )
    .exactOptional(),
  virtualClusterId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({
          description:
            'The output contains the virtual cluster ID for which the job run is cancelled.',
        }),
    )
    .exactOptional(),
})

export type CancelJobRunResponseSchema = z.infer<typeof CancelJobRunResponseSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationExceptionSchema = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerExceptionSchema = z.infer<typeof InternalServerExceptionSchema>

export const ResourceNameStringSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type ResourceNameStringSchema = z.infer<typeof ResourceNameStringSchema>

export const JobTemplateArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/jobtemplates\/[0-9a-zA-Z]+$/)
  .min(60)
  .max(1024)

export type JobTemplateArnSchema = z.infer<typeof JobTemplateArnSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type DateSchema = z.infer<typeof DateSchema>

export const CreateJobTemplateResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'This output display the created job template ID.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      ResourceNameStringSchema,
      z.any().meta({ description: 'This output displays the name of the created job template.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      JobTemplateArnSchema,
      z.any().meta({ description: 'This output display the ARN of the created job template.' }),
    )
    .exactOptional(),
  createdAt: z
    .intersection(
      DateSchema,
      z
        .any()
        .meta({
          description: 'This output displays the date and time when the job template was created.',
        }),
    )
    .exactOptional(),
})

export type CreateJobTemplateResponseSchema = z.infer<typeof CreateJobTemplateResponseSchema>

export const ParametricIAMRoleArnSchema = z
  .string()
  .regex(
    /(^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$)|([\.\-_\#A-Za-z0-9\$\{\}]+)/,
  )
  .min(4)
  .max(2048)

export type ParametricIAMRoleArnSchema = z.infer<typeof ParametricIAMRoleArnSchema>

export const ParametricReleaseLabelSchema = z
  .string()
  .regex(/([\.\-_\/A-Za-z0-9]+|\$\{[a-zA-Z]\w*\})/)
  .min(1)
  .max(64)

export type ParametricReleaseLabelSchema = z.infer<typeof ParametricReleaseLabelSchema>

export const String1024Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type String1024Schema = z.infer<typeof String1024Schema>

type ConfigurationListType = z.infer<typeof ConfigurationSchema>[]

export const ConfigurationListSchema: z.ZodType<ConfigurationListType> = z
  .array(z.lazy(() => ConfigurationSchema))
  .max(100)

export type ConfigurationListSchema = z.infer<typeof ConfigurationListSchema>

type ConfigurationType = {
  classification: z.infer<typeof String1024Schema> & { [key: string]: unknown }
  properties?: { [key: string]: unknown }
  configurations?: z.infer<typeof ConfigurationListSchema> & { [key: string]: unknown }
}

export const ConfigurationSchema: z.ZodType<ConfigurationType> = z
  .object({
    classification: z.intersection(
      String1024Schema,
      z.any().meta({ description: 'The classification within a configuration.' }),
    ),
    properties: z
      .any()
      .meta({ description: 'A set of properties specified within a configuration classification.' })
      .exactOptional(),
    configurations: z
      .intersection(
        z.lazy(() => ConfigurationListSchema),
        z
          .any()
          .meta({
            description:
              'A list of additional configurations to apply within a configuration object.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
  })

export type ConfigurationSchema = z.infer<typeof ConfigurationSchema>

export const TemplateParameterSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9\$\{\}]+/)
  .min(1)
  .max(512)

export type TemplateParameterSchema = z.infer<typeof TemplateParameterSchema>

export const String256Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type String256Schema = z.infer<typeof String256Schema>

export const ParametricCloudWatchMonitoringConfigurationSchema = z
  .object({
    logGroupName: z
      .intersection(
        TemplateParameterSchema,
        z.any().meta({ description: ' The name of the log group for log publishing.' }),
      )
      .exactOptional(),
    logStreamNamePrefix: z
      .intersection(
        String256Schema,
        z.any().meta({ description: ' The specified name prefix for log streams.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs. This data type allows job template parameters to be specified within.',
  })

export type ParametricCloudWatchMonitoringConfigurationSchema = z.infer<
  typeof ParametricCloudWatchMonitoringConfigurationSchema
>

export const UriStringSchema = z
  .string()
  .regex(/[\u0020-\uD7FF\uE000-\uFFFD\uD800\uDBFF-\uDC00\uDFFF\r\n\t]*/)
  .min(1)
  .max(10280)

export type UriStringSchema = z.infer<typeof UriStringSchema>

export const ParametricS3MonitoringConfigurationSchema = z
  .object({
    logUri: z
      .intersection(
        UriStringSchema,
        z.any().meta({ description: 'Amazon S3 destination URI for log publishing.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3. This data type allows job template parameters to be specified within.',
  })

export type ParametricS3MonitoringConfigurationSchema = z.infer<
  typeof ParametricS3MonitoringConfigurationSchema
>

export const ParametricMonitoringConfigurationSchema = z
  .object({
    persistentAppUI: z
      .intersection(
        TemplateParameterSchema,
        z
          .any()
          .meta({ description: ' Monitoring configurations for the persistent application UI.' }),
      )
      .exactOptional(),
    cloudWatchMonitoringConfiguration: z
      .intersection(
        ParametricCloudWatchMonitoringConfigurationSchema,
        z.any().meta({ description: ' Monitoring configurations for CloudWatch.' }),
      )
      .exactOptional(),
    s3MonitoringConfiguration: z
      .intersection(
        ParametricS3MonitoringConfigurationSchema,
        z.any().meta({ description: ' Amazon S3 configuration for monitoring log publishing.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Configuration setting for monitoring. This data type allows job template parameters to be specified within.',
  })

export type ParametricMonitoringConfigurationSchema = z.infer<
  typeof ParametricMonitoringConfigurationSchema
>

export const ParametricConfigurationOverridesSchema = z
  .object({
    applicationConfiguration: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({ description: ' The configurations for the application running by the job run.' }),
      )
      .exactOptional(),
    monitoringConfiguration: z
      .intersection(
        ParametricMonitoringConfigurationSchema,
        z.any().meta({ description: ' The configurations for monitoring. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A configuration specification to be used to override existing configurations. This data type allows job template parameters to be specified within.',
  })

export type ParametricConfigurationOverridesSchema = z.infer<
  typeof ParametricConfigurationOverridesSchema
>

export const EntryPointPathSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(256)

export type EntryPointPathSchema = z.infer<typeof EntryPointPathSchema>

export const EntryPointArgumentSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(10280)

export type EntryPointArgumentSchema = z.infer<typeof EntryPointArgumentSchema>

export const EntryPointArgumentsSchema = z.array(EntryPointArgumentSchema)

export type EntryPointArgumentsSchema = z.infer<typeof EntryPointArgumentsSchema>

export const SparkSubmitParametersSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(102400)

export type SparkSubmitParametersSchema = z.infer<typeof SparkSubmitParametersSchema>

export const SparkSubmitJobDriverSchema = z
  .object({
    entryPoint: z.intersection(
      EntryPointPathSchema,
      z.any().meta({ description: 'The entry point of job application.' }),
    ),
    entryPointArguments: z
      .intersection(
        EntryPointArgumentsSchema,
        z.any().meta({ description: 'The arguments for job application.' }),
      )
      .exactOptional(),
    sparkSubmitParameters: z
      .intersection(
        SparkSubmitParametersSchema,
        z.any().meta({ description: 'The Spark submit parameters that are used for job runs.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information about job driver for Spark submit.' })

export type SparkSubmitJobDriverSchema = z.infer<typeof SparkSubmitJobDriverSchema>

export const SparkSqlParametersSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(102400)

export type SparkSqlParametersSchema = z.infer<typeof SparkSqlParametersSchema>

export const SparkSqlJobDriverSchema = z
  .object({
    entryPoint: z
      .intersection(
        EntryPointPathSchema,
        z.any().meta({ description: 'The SQL file to be executed.' }),
      )
      .exactOptional(),
    sparkSqlParameters: z
      .intersection(
        SparkSqlParametersSchema,
        z
          .any()
          .meta({ description: 'The Spark parameters to be included in the Spark SQL command.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The job driver for job type.' })

export type SparkSqlJobDriverSchema = z.infer<typeof SparkSqlJobDriverSchema>

export const JobDriverSchema = z
  .object({
    sparkSubmitJobDriver: z
      .intersection(
        SparkSubmitJobDriverSchema,
        z.any().meta({ description: 'The job driver parameters specified for spark submit.' }),
      )
      .exactOptional(),
    sparkSqlJobDriver: z
      .intersection(
        SparkSqlJobDriverSchema,
        z.any().meta({ description: 'The job driver for job type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
  })

export type JobDriverSchema = z.infer<typeof JobDriverSchema>

export const TemplateParameterDataTypeSchema = z.enum(['NUMBER', 'STRING'])

export type TemplateParameterDataTypeSchema = z.infer<typeof TemplateParameterDataTypeSchema>

export const TemplateParameterConfigurationSchema = z
  .object({
    type: z
      .intersection(
        TemplateParameterDataTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’.',
          }),
      )
      .exactOptional(),
    defaultValue: z
      .intersection(
        String1024Schema,
        z.any().meta({ description: 'The default value for the job template parameter.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The configuration of a job template parameter.' })

export type TemplateParameterConfigurationSchema = z.infer<
  typeof TemplateParameterConfigurationSchema
>

export const TemplateParameterConfigurationMapSchema = z.record(
  z.string(),
  TemplateParameterConfigurationSchema,
)

export type TemplateParameterConfigurationMapSchema = z.infer<
  typeof TemplateParameterConfigurationMapSchema
>

export const StringEmpty256Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(0)
  .max(256)

export type StringEmpty256Schema = z.infer<typeof StringEmpty256Schema>

export const TagMapSchema = z.record(z.string(), StringEmpty256Schema)

export type TagMapSchema = z.infer<typeof TagMapSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundExceptionSchema = z.infer<typeof ResourceNotFoundExceptionSchema>

export const EndpointArnSchema = z
  .string()
  .regex(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/endpoints\/[0-9a-zA-Z]+$/,
  )
  .min(60)
  .max(1024)

export type EndpointArnSchema = z.infer<typeof EndpointArnSchema>

export const CreateManagedEndpointResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The output contains the ID of the managed endpoint.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      ResourceNameStringSchema,
      z.any().meta({ description: 'The output contains the name of the managed endpoint.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      EndpointArnSchema,
      z.any().meta({ description: 'The output contains the ARN of the managed endpoint.' }),
    )
    .exactOptional(),
  virtualClusterId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The output contains the ID of the virtual cluster.' }),
    )
    .exactOptional(),
})

export type CreateManagedEndpointResponseSchema = z.infer<
  typeof CreateManagedEndpointResponseSchema
>

export const PersistentAppUISchema = z.enum(['ENABLED', 'DISABLED'])

export type PersistentAppUISchema = z.infer<typeof PersistentAppUISchema>

export const LogGroupNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type LogGroupNameSchema = z.infer<typeof LogGroupNameSchema>

export const CloudWatchMonitoringConfigurationSchema = z
  .object({
    logGroupName: z.intersection(
      LogGroupNameSchema,
      z.any().meta({ description: 'The name of the log group for log publishing.' }),
    ),
    logStreamNamePrefix: z
      .intersection(
        String256Schema,
        z.any().meta({ description: 'The specified name prefix for log streams.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs.',
  })

export type CloudWatchMonitoringConfigurationSchema = z.infer<
  typeof CloudWatchMonitoringConfigurationSchema
>

export const S3MonitoringConfigurationSchema = z
  .object({
    logUri: z.intersection(
      UriStringSchema,
      z.any().meta({ description: 'Amazon S3 destination URI for log publishing.' }),
    ),
  })
  .meta({
    description:
      ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3.',
  })

export type S3MonitoringConfigurationSchema = z.infer<typeof S3MonitoringConfigurationSchema>

export const MonitoringConfigurationSchema = z
  .object({
    persistentAppUI: z
      .intersection(
        PersistentAppUISchema,
        z
          .any()
          .meta({ description: 'Monitoring configurations for the persistent application UI. ' }),
      )
      .exactOptional(),
    cloudWatchMonitoringConfiguration: z
      .intersection(
        CloudWatchMonitoringConfigurationSchema,
        z.any().meta({ description: 'Monitoring configurations for CloudWatch.' }),
      )
      .exactOptional(),
    s3MonitoringConfiguration: z
      .intersection(
        S3MonitoringConfigurationSchema,
        z.any().meta({ description: 'Amazon S3 configuration for monitoring log publishing.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Configuration setting for monitoring.' })

export type MonitoringConfigurationSchema = z.infer<typeof MonitoringConfigurationSchema>

export const VirtualClusterArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+$/)
  .min(60)
  .max(1024)

export type VirtualClusterArnSchema = z.infer<typeof VirtualClusterArnSchema>

export const CreateVirtualClusterResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'This output contains the virtual cluster ID.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      ResourceNameStringSchema,
      z.any().meta({ description: 'This output contains the name of the virtual cluster.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      VirtualClusterArnSchema,
      z.any().meta({ description: 'This output contains the ARN of virtual cluster.' }),
    )
    .exactOptional(),
})

export type CreateVirtualClusterResponseSchema = z.infer<typeof CreateVirtualClusterResponseSchema>

export const ContainerProviderTypeSchema = z.literal('EKS')

export type ContainerProviderTypeSchema = z.infer<typeof ContainerProviderTypeSchema>

export const ClusterIdSchema = z
  .string()
  .regex(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
  .min(1)
  .max(100)

export type ClusterIdSchema = z.infer<typeof ClusterIdSchema>

export const KubernetesNamespaceSchema = z
  .string()
  .regex(/[a-z0-9]([-a-z0-9]*[a-z0-9])?/)
  .min(1)
  .max(63)

export type KubernetesNamespaceSchema = z.infer<typeof KubernetesNamespaceSchema>

export const EksInfoSchema = z
  .object({
    namespace: z
      .intersection(
        KubernetesNamespaceSchema,
        z.any().meta({ description: 'The namespaces of the Amazon EKS cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information about the Amazon EKS cluster.' })

export type EksInfoSchema = z.infer<typeof EksInfoSchema>

export const ContainerInfoSchema = z
  .object({
    eksInfo: z
      .intersection(
        EksInfoSchema,
        z.any().meta({ description: 'The information about the Amazon EKS cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The information about the container used for a job run or a managed endpoint.',
  })

export type ContainerInfoSchema = z.infer<typeof ContainerInfoSchema>

export const DeleteJobTemplateResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({ description: 'This output contains the ID of the job template that was deleted.' }),
    )
    .exactOptional(),
})

export type DeleteJobTemplateResponseSchema = z.infer<typeof DeleteJobTemplateResponseSchema>

export const DeleteManagedEndpointResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The output displays the ID of the managed endpoint.' }),
    )
    .exactOptional(),
  virtualClusterId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({ description: "The output displays the ID of the endpoint's virtual cluster." }),
    )
    .exactOptional(),
})

export type DeleteManagedEndpointResponseSchema = z.infer<
  typeof DeleteManagedEndpointResponseSchema
>

export const DeleteVirtualClusterResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({
          description: 'This output contains the ID of the virtual cluster that will be deleted. ',
        }),
    )
    .exactOptional(),
})

export type DeleteVirtualClusterResponseSchema = z.infer<typeof DeleteVirtualClusterResponseSchema>

export const JobArnSchema = z
  .string()
  .regex(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/jobruns\/[0-9a-zA-Z]+$/,
  )
  .min(60)
  .max(1024)

export type JobArnSchema = z.infer<typeof JobArnSchema>

export const JobRunStateSchema = z.enum([
  'PENDING',
  'SUBMITTED',
  'RUNNING',
  'FAILED',
  'CANCELLED',
  'CANCEL_PENDING',
  'COMPLETED',
])

export type JobRunStateSchema = z.infer<typeof JobRunStateSchema>

export const ClientTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type ClientTokenSchema = z.infer<typeof ClientTokenSchema>

export const IAMRoleArnSchema = z
  .string()
  .regex(
    /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
  )
  .min(20)
  .max(2048)

export type IAMRoleArnSchema = z.infer<typeof IAMRoleArnSchema>

export const ReleaseLabelSchema = z
  .string()
  .regex(/[\.\-_\/A-Za-z0-9]+/)
  .min(1)
  .max(64)

export type ReleaseLabelSchema = z.infer<typeof ReleaseLabelSchema>

export const ConfigurationOverridesSchema = z
  .object({
    applicationConfiguration: z
      .intersection(
        ConfigurationListSchema,
        z
          .any()
          .meta({ description: 'The configurations for the application running by the job run. ' }),
      )
      .exactOptional(),
    monitoringConfiguration: z
      .intersection(
        MonitoringConfigurationSchema,
        z.any().meta({ description: 'The configurations for monitoring.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A configuration specification to be used to override existing configurations.',
  })

export type ConfigurationOverridesSchema = z.infer<typeof ConfigurationOverridesSchema>

export const RequestIdentityUserArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\d{12})?:[\w\/+=,.@-]+$/)
  .min(20)
  .max(2048)

export type RequestIdentityUserArnSchema = z.infer<typeof RequestIdentityUserArnSchema>

export const FailureReasonSchema = z.enum([
  'INTERNAL_ERROR',
  'USER_ERROR',
  'VALIDATION_ERROR',
  'CLUSTER_UNAVAILABLE',
])

export type FailureReasonSchema = z.infer<typeof FailureReasonSchema>

export const JavaIntegerSchema = z.int()

export type JavaIntegerSchema = z.infer<typeof JavaIntegerSchema>

export const RetryPolicyConfigurationSchema = z
  .object({
    maxAttempts: z.intersection(
      JavaIntegerSchema,
      z.any().meta({ description: "The maximum number of attempts on the job's driver." }),
    ),
  })
  .meta({ description: 'The configuration of the retry policy that the job runs on.' })

export type RetryPolicyConfigurationSchema = z.infer<typeof RetryPolicyConfigurationSchema>

export const RetryPolicyExecutionSchema = z
  .object({
    currentAttemptCount: z.intersection(
      JavaIntegerSchema,
      z
        .any()
        .meta({ description: 'The current number of attempts made on the driver of the job.' }),
    ),
  })
  .meta({ description: 'The current status of the retry policy executed on the job.' })

export type RetryPolicyExecutionSchema = z.infer<typeof RetryPolicyExecutionSchema>

export const JobRunSchema = z
  .object({
    id: z
      .intersection(ResourceIdStringSchema, z.any().meta({ description: 'The ID of the job run.' }))
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameStringSchema,
        z.any().meta({ description: 'The name of the job run.' }),
      )
      .exactOptional(),
    virtualClusterId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: "The ID of the job run's virtual cluster." }),
      )
      .exactOptional(),
    arn: z
      .intersection(JobArnSchema, z.any().meta({ description: 'The ARN of job run.' }))
      .exactOptional(),
    state: z
      .intersection(JobRunStateSchema, z.any().meta({ description: 'The state of the job run. ' }))
      .exactOptional(),
    clientToken: z
      .intersection(
        ClientTokenSchema,
        z.any().meta({ description: 'The client token used to start a job run.' }),
      )
      .exactOptional(),
    executionRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z.any().meta({ description: 'The execution role ARN of the job run.' }),
      )
      .exactOptional(),
    releaseLabel: z
      .intersection(
        ReleaseLabelSchema,
        z.any().meta({ description: 'The release version of Amazon EMR.' }),
      )
      .exactOptional(),
    configurationOverrides: z
      .intersection(
        ConfigurationOverridesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration settings that are used to override default configuration.',
          }),
      )
      .exactOptional(),
    jobDriver: z
      .intersection(
        JobDriverSchema,
        z.any().meta({ description: 'Parameters of job driver for the job run.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job run was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        RequestIdentityUserArnSchema,
        z.any().meta({ description: 'The user who created the job run.' }),
      )
      .exactOptional(),
    finishedAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job run has finished.' }),
      )
      .exactOptional(),
    stateDetails: z
      .intersection(
        String256Schema,
        z.any().meta({ description: 'Additional details of the job run state.' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: 'The reasons why the job run has failed.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The assigned tags of the job run.' }),
      )
      .exactOptional(),
    retryPolicyConfiguration: z
      .intersection(
        RetryPolicyConfigurationSchema,
        z
          .any()
          .meta({ description: 'The configuration of the retry policy that the job runs on.' }),
      )
      .exactOptional(),
    retryPolicyExecution: z
      .intersection(
        RetryPolicyExecutionSchema,
        z
          .any()
          .meta({ description: 'The current status of the retry policy executed on the job.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This entity describes a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. ',
  })

export type JobRunSchema = z.infer<typeof JobRunSchema>

export const DescribeJobRunResponseSchema = z.object({
  jobRun: z
    .intersection(
      JobRunSchema,
      z.any().meta({ description: 'The output displays information about a job run.' }),
    )
    .exactOptional(),
})

export type DescribeJobRunResponseSchema = z.infer<typeof DescribeJobRunResponseSchema>

export const JobTemplateDataSchema = z
  .object({
    executionRoleArn: z.intersection(
      ParametricIAMRoleArnSchema,
      z.any().meta({ description: 'The execution role ARN of the job run.' }),
    ),
    releaseLabel: z.intersection(
      ParametricReleaseLabelSchema,
      z.any().meta({ description: ' The release version of Amazon EMR.' }),
    ),
    configurationOverrides: z
      .intersection(
        ParametricConfigurationOverridesSchema,
        z
          .any()
          .meta({
            description:
              ' The configuration settings that are used to override defaults configuration.',
          }),
      )
      .exactOptional(),
    jobDriver: JobDriverSchema,
    parameterConfiguration: z
      .intersection(
        TemplateParameterConfigurationMapSchema,
        z
          .any()
          .meta({ description: 'The configuration of parameters existing in the job template.' }),
      )
      .exactOptional(),
    jobTags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags assigned to jobs started using the job template.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values of StartJobRun API requests used in job runs started using the job template.',
  })

export type JobTemplateDataSchema = z.infer<typeof JobTemplateDataSchema>

export const KmsKeyArnSchema = z
  .string()
  .regex(
    /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
  )
  .min(3)
  .max(2048)

export type KmsKeyArnSchema = z.infer<typeof KmsKeyArnSchema>

export const String2048Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(2048)

export type String2048Schema = z.infer<typeof String2048Schema>

export const JobTemplateSchema = z
  .object({
    name: z
      .intersection(
        ResourceNameStringSchema,
        z.any().meta({ description: 'The name of the job template.' }),
      )
      .exactOptional(),
    id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The ID of the job template.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        JobTemplateArnSchema,
        z.any().meta({ description: 'The ARN of the job template.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' The date and time when the job template was created.' }),
      )
      .exactOptional(),
    createdBy: z
      .intersection(
        RequestIdentityUserArnSchema,
        z.any().meta({ description: ' The user who created the job template.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The tags assigned to the job template.' }),
      )
      .exactOptional(),
    jobTemplateData: z.intersection(
      JobTemplateDataSchema,
      z
        .any()
        .meta({
          description: 'The job template data which holds values of StartJobRun API request.',
        }),
    ),
    kmsKeyArn: z
      .intersection(
        KmsKeyArnSchema,
        z.any().meta({ description: ' The KMS key ARN used to encrypt the job template.' }),
      )
      .exactOptional(),
    decryptionError: z
      .intersection(
        String2048Schema,
        z
          .any()
          .meta({ description: 'The error message in case the decryption of job template fails.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This entity describes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
  })

export type JobTemplateSchema = z.infer<typeof JobTemplateSchema>

export const DescribeJobTemplateResponseSchema = z.object({
  jobTemplate: z
    .intersection(
      JobTemplateSchema,
      z
        .any()
        .meta({
          description: 'This output displays information about the specified job template.',
        }),
    )
    .exactOptional(),
})

export type DescribeJobTemplateResponseSchema = z.infer<typeof DescribeJobTemplateResponseSchema>

export const EndpointTypeSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(64)

export type EndpointTypeSchema = z.infer<typeof EndpointTypeSchema>

export const EndpointStateSchema = z.enum([
  'CREATING',
  'ACTIVE',
  'TERMINATING',
  'TERMINATED',
  'TERMINATED_WITH_ERRORS',
])

export type EndpointStateSchema = z.infer<typeof EndpointStateSchema>

export const ACMCertArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
  .min(44)
  .max(2048)

export type ACMCertArnSchema = z.infer<typeof ACMCertArnSchema>

export const Base64EncodedSchema = z
  .string()
  .regex(/^([A-Za-z0-9+\/]{4})*([A-Za-z0-9+\/]{4}|[A-Za-z0-9+\/]{3}=|[A-Za-z0-9+\/]{2}==)?$/)
  .max(5000)

export type Base64EncodedSchema = z.infer<typeof Base64EncodedSchema>

export const CertificateSchema = z
  .object({
    certificateArn: z
      .intersection(
        ACMCertArnSchema,
        z.any().meta({ description: 'The ARN of the certificate generated for managed endpoint.' }),
      )
      .exactOptional(),
    certificateData: z
      .intersection(
        Base64EncodedSchema,
        z
          .any()
          .meta({
            description: 'The base64 encoded PEM certificate data generated for managed endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The entity representing certificate data generated for managed endpoint.' })

export type CertificateSchema = z.infer<typeof CertificateSchema>

export const SubnetIdsSchema = z.array(String256Schema)

export type SubnetIdsSchema = z.infer<typeof SubnetIdsSchema>

export const EndpointSchema = z
  .object({
    id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The ID of the endpoint.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameStringSchema,
        z.any().meta({ description: 'The name of the endpoint.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(EndpointArnSchema, z.any().meta({ description: 'The ARN of the endpoint.' }))
      .exactOptional(),
    virtualClusterId: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: "The ID of the endpoint's virtual cluster." }),
      )
      .exactOptional(),
    type: z
      .intersection(EndpointTypeSchema, z.any().meta({ description: 'The type of the endpoint.' }))
      .exactOptional(),
    state: z
      .intersection(
        EndpointStateSchema,
        z.any().meta({ description: 'The state of the endpoint.' }),
      )
      .exactOptional(),
    releaseLabel: z
      .intersection(
        ReleaseLabelSchema,
        z.any().meta({ description: 'The EMR release version to be used for the endpoint.' }),
      )
      .exactOptional(),
    executionRoleArn: z
      .intersection(
        IAMRoleArnSchema,
        z.any().meta({ description: 'The execution role ARN of the endpoint.' }),
      )
      .exactOptional(),
    certificateArn: z
      .intersection(
        ACMCertArnSchema,
        z
          .any()
          .meta({
            description:
              'The certificate ARN of the endpoint. This field is under deprecation and will be removed in future.Customer provided certificate-arn is deprecated and would be removed in future.',
            deprecated: true,
          }),
      )
      .exactOptional(),
    certificateAuthority: z
      .intersection(
        CertificateSchema,
        z
          .any()
          .meta({
            description:
              'The certificate generated by emr control plane on customer behalf to secure the managed endpoint.',
          }),
      )
      .exactOptional(),
    configurationOverrides: z
      .intersection(
        ConfigurationOverridesSchema,
        z
          .any()
          .meta({
            description:
              'The configuration settings that are used to override existing configurations for endpoints.',
          }),
      )
      .exactOptional(),
    serverUrl: z
      .intersection(
        UriStringSchema,
        z.any().meta({ description: 'The server URL of the endpoint.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the endpoint was created.' }),
      )
      .exactOptional(),
    securityGroup: z
      .intersection(
        String256Schema,
        z.any().meta({ description: 'The security group configuration of the endpoint. ' }),
      )
      .exactOptional(),
    subnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The subnet IDs of the endpoint. ' }),
      )
      .exactOptional(),
    stateDetails: z
      .intersection(
        String256Schema,
        z.any().meta({ description: ' Additional details of the endpoint state. ' }),
      )
      .exactOptional(),
    failureReason: z
      .intersection(
        FailureReasonSchema,
        z.any().meta({ description: ' The reasons why the endpoint has failed. ' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the endpoint. ' }))
      .exactOptional(),
  })
  .meta({
    description: 'This entity represents the endpoint that is managed by Amazon EMR on EKS.',
  })

export type EndpointSchema = z.infer<typeof EndpointSchema>

export const DescribeManagedEndpointResponseSchema = z.object({
  endpoint: z
    .intersection(
      EndpointSchema,
      z.any().meta({ description: 'This output displays information about a managed endpoint.' }),
    )
    .exactOptional(),
})

export type DescribeManagedEndpointResponseSchema = z.infer<
  typeof DescribeManagedEndpointResponseSchema
>

export const VirtualClusterStateSchema = z.enum([
  'RUNNING',
  'TERMINATING',
  'TERMINATED',
  'ARRESTED',
])

export type VirtualClusterStateSchema = z.infer<typeof VirtualClusterStateSchema>

export const ContainerProviderSchema = z
  .object({
    type: z.intersection(
      ContainerProviderTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the container provider. Amazon EKS is the only supported type as of now.',
        }),
    ),
    id: z.intersection(
      ClusterIdSchema,
      z.any().meta({ description: 'The ID of the container cluster.' }),
    ),
    info: z
      .intersection(
        ContainerInfoSchema,
        z.any().meta({ description: 'The information about the container cluster.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information about the container provider.' })

export type ContainerProviderSchema = z.infer<typeof ContainerProviderSchema>

export const VirtualClusterSchema = z
  .object({
    id: z
      .intersection(
        ResourceIdStringSchema,
        z.any().meta({ description: 'The ID of the virtual cluster.' }),
      )
      .exactOptional(),
    name: z
      .intersection(
        ResourceNameStringSchema,
        z.any().meta({ description: 'The name of the virtual cluster.' }),
      )
      .exactOptional(),
    arn: z
      .intersection(
        VirtualClusterArnSchema,
        z.any().meta({ description: 'The ARN of the virtual cluster.' }),
      )
      .exactOptional(),
    state: z
      .intersection(
        VirtualClusterStateSchema,
        z.any().meta({ description: 'The state of the virtual cluster.' }),
      )
      .exactOptional(),
    containerProvider: z
      .intersection(
        ContainerProviderSchema,
        z.any().meta({ description: 'The container provider of the virtual cluster.' }),
      )
      .exactOptional(),
    createdAt: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the virtual cluster is created.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'The assigned tags of the virtual cluster.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'This entity describes a virtual cluster. A virtual cluster is a Kubernetes namespace that Amazon EMR is registered with. Amazon EMR uses virtual clusters to run jobs and host endpoints. Multiple virtual clusters can be backed by the same physical cluster. However, each virtual cluster maps to one namespace on an Amazon EKS cluster. Virtual clusters do not create any active resources that contribute to your bill or that require lifecycle management outside the service.',
  })

export type VirtualClusterSchema = z.infer<typeof VirtualClusterSchema>

export const DescribeVirtualClusterResponseSchema = z.object({
  virtualCluster: z
    .intersection(
      VirtualClusterSchema,
      z
        .any()
        .meta({
          description: 'This output displays information about the specified virtual cluster.',
        }),
    )
    .exactOptional(),
})

export type DescribeVirtualClusterResponseSchema = z.infer<
  typeof DescribeVirtualClusterResponseSchema
>

export const JobRunsSchema = z.array(JobRunSchema)

export type JobRunsSchema = z.infer<typeof JobRunsSchema>

export const NextTokenSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(1024)

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListJobRunsResponseSchema = z.object({
  jobRuns: z
    .intersection(
      JobRunsSchema,
      z.any().meta({ description: 'This output lists information about the specified job runs.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'This output displays the token for the next set of job runs.' }),
    )
    .exactOptional(),
})

export type ListJobRunsResponseSchema = z.infer<typeof ListJobRunsResponseSchema>

export const JobTemplatesSchema = z.array(JobTemplateSchema)

export type JobTemplatesSchema = z.infer<typeof JobTemplatesSchema>

export const ListJobTemplatesResponseSchema = z.object({
  templates: z
    .intersection(
      JobTemplatesSchema,
      z
        .any()
        .meta({ description: 'This output lists information about the specified job templates.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: ' This output displays the token for the next set of job templates.',
        }),
    )
    .exactOptional(),
})

export type ListJobTemplatesResponseSchema = z.infer<typeof ListJobTemplatesResponseSchema>

export const EndpointsSchema = z.array(EndpointSchema)

export type EndpointsSchema = z.infer<typeof EndpointsSchema>

export const ListManagedEndpointsResponseSchema = z.object({
  endpoints: z
    .intersection(
      EndpointsSchema,
      z.any().meta({ description: 'The managed endpoints to be listed.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: ' The token for the next set of endpoints to return. ' }),
    )
    .exactOptional(),
})

export type ListManagedEndpointsResponseSchema = z.infer<typeof ListManagedEndpointsResponseSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags assigned to resources.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponseSchema = z.infer<typeof ListTagsForResourceResponseSchema>

export const VirtualClustersSchema = z.array(VirtualClusterSchema)

export type VirtualClustersSchema = z.infer<typeof VirtualClustersSchema>

export const ListVirtualClustersResponseSchema = z.object({
  virtualClusters: z
    .intersection(
      VirtualClustersSchema,
      z.any().meta({ description: 'This output lists the specified virtual clusters.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'This output displays the token for the next set of virtual clusters.',
        }),
    )
    .exactOptional(),
})

export type ListVirtualClustersResponseSchema = z.infer<typeof ListVirtualClustersResponseSchema>

export const StartJobRunResponseSchema = z.object({
  id: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'This output displays the started job run ID.' }),
    )
    .exactOptional(),
  name: z
    .intersection(
      ResourceNameStringSchema,
      z.any().meta({ description: 'This output displays the name of the started job run.' }),
    )
    .exactOptional(),
  arn: z
    .intersection(
      JobArnSchema,
      z.any().meta({ description: 'This output lists the ARN of job run.' }),
    )
    .exactOptional(),
  virtualClusterId: z
    .intersection(
      ResourceIdStringSchema,
      z
        .any()
        .meta({
          description:
            'This output displays the virtual cluster ID for which the job run was submitted.',
        }),
    )
    .exactOptional(),
})

export type StartJobRunResponseSchema = z.infer<typeof StartJobRunResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponseSchema = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponseSchema = z.infer<typeof UntagResourceResponseSchema>

export const String128Schema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(128)

export type String128Schema = z.infer<typeof String128Schema>

export const CancelJobRunRequestSchema = z.object({})

export type CancelJobRunRequestSchema = z.infer<typeof CancelJobRunRequestSchema>

export const CreateJobTemplateRequestSchema = z.object({
  name: z.intersection(
    ResourceNameStringSchema,
    z.any().meta({ description: 'The specified name of the job template.' }),
  ),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The client token of the job template.' }),
  ),
  jobTemplateData: z.intersection(
    JobTemplateDataSchema,
    z
      .any()
      .meta({
        description: 'The job template data which holds values of StartJobRun API request.',
      }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags that are associated with the job template.' }),
    )
    .exactOptional(),
  kmsKeyArn: z
    .intersection(
      KmsKeyArnSchema,
      z.any().meta({ description: 'The KMS key ARN used to encrypt the job template.' }),
    )
    .exactOptional(),
})

export type CreateJobTemplateRequestSchema = z.infer<typeof CreateJobTemplateRequestSchema>

export const CreateManagedEndpointRequestSchema = z.object({
  name: z.intersection(
    ResourceNameStringSchema,
    z.any().meta({ description: 'The name of the managed endpoint.' }),
  ),
  type: z.intersection(
    EndpointTypeSchema,
    z.any().meta({ description: 'The type of the managed endpoint.' }),
  ),
  releaseLabel: z.intersection(
    ReleaseLabelSchema,
    z.any().meta({ description: 'The Amazon EMR release version.' }),
  ),
  executionRoleArn: z.intersection(
    IAMRoleArnSchema,
    z.any().meta({ description: 'The ARN of the execution role.' }),
  ),
  certificateArn: z
    .intersection(
      ACMCertArnSchema,
      z
        .any()
        .meta({
          description:
            'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.Customer provided certificate-arn is deprecated and would be removed in future.',
          deprecated: true,
        }),
    )
    .exactOptional(),
  configurationOverrides: z
    .intersection(
      ConfigurationOverridesSchema,
      z
        .any()
        .meta({
          description:
            'The configuration settings that will be used to override existing configurations.',
        }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The client idempotency token for this create call.' }),
  ),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags of the managed endpoint. ' }))
    .exactOptional(),
})

export type CreateManagedEndpointRequestSchema = z.infer<typeof CreateManagedEndpointRequestSchema>

export const CreateVirtualClusterRequestSchema = z.object({
  name: z.intersection(
    ResourceNameStringSchema,
    z.any().meta({ description: 'The specified name of the virtual cluster.' }),
  ),
  containerProvider: z.intersection(
    ContainerProviderSchema,
    z.any().meta({ description: 'The container provider of the virtual cluster.' }),
  ),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The client token of the virtual cluster.' }),
  ),
  tags: z
    .intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags assigned to the virtual cluster.' }),
    )
    .exactOptional(),
})

export type CreateVirtualClusterRequestSchema = z.infer<typeof CreateVirtualClusterRequestSchema>

export const DeleteJobTemplateRequestSchema = z.object({})

export type DeleteJobTemplateRequestSchema = z.infer<typeof DeleteJobTemplateRequestSchema>

export const DeleteManagedEndpointRequestSchema = z.object({})

export type DeleteManagedEndpointRequestSchema = z.infer<typeof DeleteManagedEndpointRequestSchema>

export const DeleteVirtualClusterRequestSchema = z.object({})

export type DeleteVirtualClusterRequestSchema = z.infer<typeof DeleteVirtualClusterRequestSchema>

export const DescribeJobRunRequestSchema = z.object({})

export type DescribeJobRunRequestSchema = z.infer<typeof DescribeJobRunRequestSchema>

export const DescribeJobTemplateRequestSchema = z.object({})

export type DescribeJobTemplateRequestSchema = z.infer<typeof DescribeJobTemplateRequestSchema>

export const DescribeManagedEndpointRequestSchema = z.object({})

export type DescribeManagedEndpointRequestSchema = z.infer<
  typeof DescribeManagedEndpointRequestSchema
>

export const DescribeVirtualClusterRequestSchema = z.object({})

export type DescribeVirtualClusterRequestSchema = z.infer<
  typeof DescribeVirtualClusterRequestSchema
>

export const EndpointStatesSchema = z.array(EndpointStateSchema).max(10)

export type EndpointStatesSchema = z.infer<typeof EndpointStatesSchema>

export const EndpointTypesSchema = z.array(EndpointTypeSchema).max(10)

export type EndpointTypesSchema = z.infer<typeof EndpointTypesSchema>

export const JobRunStatesSchema = z.array(JobRunStateSchema).max(10)

export type JobRunStatesSchema = z.infer<typeof JobRunStatesSchema>

export const ListJobRunsRequestSchema = z.object({})

export type ListJobRunsRequestSchema = z.infer<typeof ListJobRunsRequestSchema>

export const ListJobTemplatesRequestSchema = z.object({})

export type ListJobTemplatesRequestSchema = z.infer<typeof ListJobTemplatesRequestSchema>

export const ListManagedEndpointsRequestSchema = z.object({})

export type ListManagedEndpointsRequestSchema = z.infer<typeof ListManagedEndpointsRequestSchema>

export const RsiArnSchema = z
  .string()
  .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
  .min(60)
  .max(500)

export type RsiArnSchema = z.infer<typeof RsiArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequestSchema = z.infer<typeof ListTagsForResourceRequestSchema>

export const VirtualClusterStatesSchema = z.array(VirtualClusterStateSchema).max(10)

export type VirtualClusterStatesSchema = z.infer<typeof VirtualClusterStatesSchema>

export const ListVirtualClustersRequestSchema = z.object({})

export type ListVirtualClustersRequestSchema = z.infer<typeof ListVirtualClustersRequestSchema>

export const SensitivePropertiesMapSchema = z.record(z.string(), String1024Schema)

export type SensitivePropertiesMapSchema = z.infer<typeof SensitivePropertiesMapSchema>

export const TemplateParameterInputMapSchema = z.record(z.string(), String1024Schema)

export type TemplateParameterInputMapSchema = z.infer<typeof TemplateParameterInputMapSchema>

export const StartJobRunRequestSchema = z.object({
  name: z
    .intersection(
      ResourceNameStringSchema,
      z.any().meta({ description: 'The name of the job run.' }),
    )
    .exactOptional(),
  clientToken: z.intersection(
    ClientTokenSchema,
    z.any().meta({ description: 'The client idempotency token of the job run request. ' }),
  ),
  executionRoleArn: z
    .intersection(
      IAMRoleArnSchema,
      z.any().meta({ description: 'The execution role ARN for the job run.' }),
    )
    .exactOptional(),
  releaseLabel: z
    .intersection(
      ReleaseLabelSchema,
      z.any().meta({ description: 'The Amazon EMR release version to use for the job run.' }),
    )
    .exactOptional(),
  jobDriver: z
    .intersection(JobDriverSchema, z.any().meta({ description: 'The job driver for the job run.' }))
    .exactOptional(),
  configurationOverrides: z
    .intersection(
      ConfigurationOverridesSchema,
      z.any().meta({ description: 'The configuration overrides for the job run.' }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'The tags assigned to job runs.' }))
    .exactOptional(),
  jobTemplateId: z
    .intersection(
      ResourceIdStringSchema,
      z.any().meta({ description: 'The job template ID to be used to start the job run.' }),
    )
    .exactOptional(),
  jobTemplateParameters: z
    .intersection(
      TemplateParameterInputMapSchema,
      z.any().meta({ description: 'The values of job template parameters to start a job run.' }),
    )
    .exactOptional(),
  retryPolicyConfiguration: z
    .intersection(
      RetryPolicyConfigurationSchema,
      z.any().meta({ description: 'The retry policy configuration for the job run.' }),
    )
    .exactOptional(),
})

export type StartJobRunRequestSchema = z.infer<typeof StartJobRunRequestSchema>

export const TagKeyListSchema = z.array(String128Schema).min(0).max(50)

export type TagKeyListSchema = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagMapSchema,
    z.any().meta({ description: 'The tags assigned to resources.' }),
  ),
})

export type TagResourceRequestSchema = z.infer<typeof TagResourceRequestSchema>

export const TemplateParameterNameSchema = z
  .string()
  .regex(/[\.\-_\#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type TemplateParameterNameSchema = z.infer<typeof TemplateParameterNameSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequestSchema = z.infer<typeof UntagResourceRequestSchema>
