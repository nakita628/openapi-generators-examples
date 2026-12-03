import { type, scope } from 'arktype'

export const ResourceIdStringSchema = type('string')
  .and(/[0-9a-z]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceIdStringSchema = typeof ResourceIdStringSchema.infer

export const CancelJobRunResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The output contains the ID of the cancelled job run.'),
  ),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'The output contains the virtual cluster ID for which the job run is cancelled.',
    ),
  ),
})

export type CancelJobRunResponseSchema = typeof CancelJobRunResponseSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const ResourceNameStringSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ResourceNameStringSchema = typeof ResourceNameStringSchema.infer

export const JobTemplateArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/jobtemplates\/[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type JobTemplateArnSchema = typeof JobTemplateArnSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateSchema = typeof DateSchema.infer

export const CreateJobTemplateResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('This output display the created job template ID.'),
  ),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('This output displays the name of the created job template.'),
  ),
  'arn?': type(JobTemplateArnSchema).and(
    type('unknown').describe('This output display the ARN of the created job template.'),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe(
      'This output displays the date and time when the job template was created.',
    ),
  ),
})

export type CreateJobTemplateResponseSchema = typeof CreateJobTemplateResponseSchema.infer

export const ParametricIAMRoleArnSchema = type('string')
  .and(
    /(^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$)|([\.\-_\#A-Za-z0-9\$\{\}]+)/,
  )
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ParametricIAMRoleArnSchema = typeof ParametricIAMRoleArnSchema.infer

export const ParametricReleaseLabelSchema = type('string')
  .and(/([\.\-_\/A-Za-z0-9]+|\$\{[a-zA-Z]\w*\})/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ParametricReleaseLabelSchema = typeof ParametricReleaseLabelSchema.infer

export const String1024Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type String1024Schema = typeof String1024Schema.infer

export const ConfigurationListSchema = scope({
  String1024Schema: String1024Schema,
  ConfigurationSchema: [
    {
      classification: [
        'String1024Schema',
        '&',
        ['unknown', '@', 'The classification within a configuration.'],
      ],
      'properties?': [
        'unknown',
        '@',
        'A set of properties specified within a configuration classification.',
      ],
      'configurations?': [
        'ConfigurationListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of additional configurations to apply within a configuration object.',
        ],
      ],
    },
    '@',
    'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
  ],
  ConfigurationListSchema: ['ConfigurationSchema[]', '&', 'unknown[] <= 100'],
}).export().ConfigurationListSchema

export type ConfigurationListSchema = typeof ConfigurationListSchema.infer

export const ConfigurationSchema = scope({
  String1024Schema: String1024Schema,
  ConfigurationSchema: [
    {
      classification: [
        'String1024Schema',
        '&',
        ['unknown', '@', 'The classification within a configuration.'],
      ],
      'properties?': [
        'unknown',
        '@',
        'A set of properties specified within a configuration classification.',
      ],
      'configurations?': [
        'ConfigurationListSchema',
        '&',
        [
          'unknown',
          '@',
          'A list of additional configurations to apply within a configuration object.',
        ],
      ],
    },
    '@',
    'A configuration specification to be used when provisioning virtual clusters, which can include configurations for applications and software bundled with Amazon EMR on EKS. A configuration consists of a classification, properties, and optional nested configurations. A classification refers to an application-specific configuration file. Properties are the settings you want to change in that file.',
  ],
  ConfigurationListSchema: ['ConfigurationSchema[]', '&', 'unknown[] <= 100'],
}).export().ConfigurationSchema

export type ConfigurationSchema = typeof ConfigurationSchema.infer

export const TemplateParameterSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9\$\{\}]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TemplateParameterSchema = typeof TemplateParameterSchema.infer

export const String256Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type String256Schema = typeof String256Schema.infer

export const ParametricCloudWatchMonitoringConfigurationSchema = type({
  'logGroupName?': type(TemplateParameterSchema).and(
    type('unknown').describe(' The name of the log group for log publishing.'),
  ),
  'logStreamNamePrefix?': type(String256Schema).and(
    type('unknown').describe(' The specified name prefix for log streams.'),
  ),
}).describe(
  ' A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs. This data type allows job template parameters to be specified within.',
)

export type ParametricCloudWatchMonitoringConfigurationSchema =
  typeof ParametricCloudWatchMonitoringConfigurationSchema.infer

export const UriStringSchema = type('string')
  .and(/[\u0020-\uD7FF\uE000-\uFFFD\uD800\uDBFF-\uDC00\uDFFF\r\n\t]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10280 || ctx.mustBe('at most 10280 characters'))

export type UriStringSchema = typeof UriStringSchema.infer

export const ParametricS3MonitoringConfigurationSchema = type({
  'logUri?': type(UriStringSchema).and(
    type('unknown').describe('Amazon S3 destination URI for log publishing.'),
  ),
}).describe(
  ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3. This data type allows job template parameters to be specified within.',
)

export type ParametricS3MonitoringConfigurationSchema =
  typeof ParametricS3MonitoringConfigurationSchema.infer

export const ParametricMonitoringConfigurationSchema = type({
  'persistentAppUI?': type(TemplateParameterSchema).and(
    type('unknown').describe(' Monitoring configurations for the persistent application UI.'),
  ),
  'cloudWatchMonitoringConfiguration?': type(ParametricCloudWatchMonitoringConfigurationSchema).and(
    type('unknown').describe(' Monitoring configurations for CloudWatch.'),
  ),
  's3MonitoringConfiguration?': type(ParametricS3MonitoringConfigurationSchema).and(
    type('unknown').describe(' Amazon S3 configuration for monitoring log publishing.'),
  ),
}).describe(
  ' Configuration setting for monitoring. This data type allows job template parameters to be specified within.',
)

export type ParametricMonitoringConfigurationSchema =
  typeof ParametricMonitoringConfigurationSchema.infer

export const ParametricConfigurationOverridesSchema = type({
  'applicationConfiguration?': type(ConfigurationListSchema).and(
    type('unknown').describe(' The configurations for the application running by the job run.'),
  ),
  'monitoringConfiguration?': type(ParametricMonitoringConfigurationSchema).and(
    type('unknown').describe(' The configurations for monitoring. '),
  ),
}).describe(
  ' A configuration specification to be used to override existing configurations. This data type allows job template parameters to be specified within.',
)

export type ParametricConfigurationOverridesSchema =
  typeof ParametricConfigurationOverridesSchema.infer

export const EntryPointPathSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type EntryPointPathSchema = typeof EntryPointPathSchema.infer

export const EntryPointArgumentSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10280 || ctx.mustBe('at most 10280 characters'))

export type EntryPointArgumentSchema = typeof EntryPointArgumentSchema.infer

export const EntryPointArgumentsSchema = type(EntryPointArgumentSchema).array()

export type EntryPointArgumentsSchema = typeof EntryPointArgumentsSchema.infer

export const SparkSubmitParametersSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type SparkSubmitParametersSchema = typeof SparkSubmitParametersSchema.infer

export const SparkSubmitJobDriverSchema = type({
  entryPoint: type(EntryPointPathSchema).and(
    type('unknown').describe('The entry point of job application.'),
  ),
  'entryPointArguments?': type(EntryPointArgumentsSchema).and(
    type('unknown').describe('The arguments for job application.'),
  ),
  'sparkSubmitParameters?': type(SparkSubmitParametersSchema).and(
    type('unknown').describe('The Spark submit parameters that are used for job runs.'),
  ),
}).describe('The information about job driver for Spark submit.')

export type SparkSubmitJobDriverSchema = typeof SparkSubmitJobDriverSchema.infer

export const SparkSqlParametersSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type SparkSqlParametersSchema = typeof SparkSqlParametersSchema.infer

export const SparkSqlJobDriverSchema = type({
  'entryPoint?': type(EntryPointPathSchema).and(
    type('unknown').describe('The SQL file to be executed.'),
  ),
  'sparkSqlParameters?': type(SparkSqlParametersSchema).and(
    type('unknown').describe('The Spark parameters to be included in the Spark SQL command.'),
  ),
}).describe('The job driver for job type.')

export type SparkSqlJobDriverSchema = typeof SparkSqlJobDriverSchema.infer

export const JobDriverSchema = type({
  'sparkSubmitJobDriver?': type(SparkSubmitJobDriverSchema).and(
    type('unknown').describe('The job driver parameters specified for spark submit.'),
  ),
  'sparkSqlJobDriver?': type(SparkSqlJobDriverSchema).and(
    type('unknown').describe('The job driver for job type.'),
  ),
}).describe(
  'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
)

export type JobDriverSchema = typeof JobDriverSchema.infer

export const TemplateParameterDataTypeSchema = type("'NUMBER' | 'STRING'")

export type TemplateParameterDataTypeSchema = typeof TemplateParameterDataTypeSchema.infer

export const TemplateParameterConfigurationSchema = type({
  'type?': type(TemplateParameterDataTypeSchema).and(
    type('unknown').describe(
      'The type of the job template parameter. Allowed values are: ‘STRING’, ‘NUMBER’.',
    ),
  ),
  'defaultValue?': type(String1024Schema).and(
    type('unknown').describe('The default value for the job template parameter.'),
  ),
}).describe('The configuration of a job template parameter.')

export type TemplateParameterConfigurationSchema = typeof TemplateParameterConfigurationSchema.infer

export const TemplateParameterConfigurationMapSchema = type({
  '[string]': TemplateParameterConfigurationSchema,
})

export type TemplateParameterConfigurationMapSchema =
  typeof TemplateParameterConfigurationMapSchema.infer

export const StringEmpty256Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringEmpty256Schema = typeof StringEmpty256Schema.infer

export const TagMapSchema = type({ '[string]': StringEmpty256Schema })

export type TagMapSchema = typeof TagMapSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const EndpointArnSchema = type('string')
  .and(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/endpoints\/[0-9a-zA-Z]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EndpointArnSchema = typeof EndpointArnSchema.infer

export const CreateManagedEndpointResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The output contains the ID of the managed endpoint.'),
  ),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('The output contains the name of the managed endpoint.'),
  ),
  'arn?': type(EndpointArnSchema).and(
    type('unknown').describe('The output contains the ARN of the managed endpoint.'),
  ),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The output contains the ID of the virtual cluster.'),
  ),
})

export type CreateManagedEndpointResponseSchema = typeof CreateManagedEndpointResponseSchema.infer

export const PersistentAppUISchema = type("'ENABLED' | 'DISABLED'")

export type PersistentAppUISchema = typeof PersistentAppUISchema.infer

export const LogGroupNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupNameSchema = typeof LogGroupNameSchema.infer

export const CloudWatchMonitoringConfigurationSchema = type({
  logGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group for log publishing.'),
  ),
  'logStreamNamePrefix?': type(String256Schema).and(
    type('unknown').describe('The specified name prefix for log streams.'),
  ),
}).describe(
  'A configuration for CloudWatch monitoring. You can configure your jobs to send log information to CloudWatch Logs.',
)

export type CloudWatchMonitoringConfigurationSchema =
  typeof CloudWatchMonitoringConfigurationSchema.infer

export const S3MonitoringConfigurationSchema = type({
  logUri: type(UriStringSchema).and(
    type('unknown').describe('Amazon S3 destination URI for log publishing.'),
  ),
}).describe(
  ' Amazon S3 configuration for monitoring log publishing. You can configure your jobs to send log information to Amazon S3.',
)

export type S3MonitoringConfigurationSchema = typeof S3MonitoringConfigurationSchema.infer

export const MonitoringConfigurationSchema = type({
  'persistentAppUI?': type(PersistentAppUISchema).and(
    type('unknown').describe('Monitoring configurations for the persistent application UI. '),
  ),
  'cloudWatchMonitoringConfiguration?': type(CloudWatchMonitoringConfigurationSchema).and(
    type('unknown').describe('Monitoring configurations for CloudWatch.'),
  ),
  's3MonitoringConfiguration?': type(S3MonitoringConfigurationSchema).and(
    type('unknown').describe('Amazon S3 configuration for monitoring log publishing.'),
  ),
}).describe('Configuration setting for monitoring.')

export type MonitoringConfigurationSchema = typeof MonitoringConfigurationSchema.infer

export const VirtualClusterArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type VirtualClusterArnSchema = typeof VirtualClusterArnSchema.infer

export const CreateVirtualClusterResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('This output contains the virtual cluster ID.'),
  ),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('This output contains the name of the virtual cluster.'),
  ),
  'arn?': type(VirtualClusterArnSchema).and(
    type('unknown').describe('This output contains the ARN of virtual cluster.'),
  ),
})

export type CreateVirtualClusterResponseSchema = typeof CreateVirtualClusterResponseSchema.infer

export const ContainerProviderTypeSchema = type("'EKS'")

export type ContainerProviderTypeSchema = typeof ContainerProviderTypeSchema.infer

export const ClusterIdSchema = type('string')
  .and(/^[0-9A-Za-z][A-Za-z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ClusterIdSchema = typeof ClusterIdSchema.infer

export const KubernetesNamespaceSchema = type('string')
  .and(/[a-z0-9]([-a-z0-9]*[a-z0-9])?/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type KubernetesNamespaceSchema = typeof KubernetesNamespaceSchema.infer

export const EksInfoSchema = type({
  'namespace?': type(KubernetesNamespaceSchema).and(
    type('unknown').describe('The namespaces of the Amazon EKS cluster.'),
  ),
}).describe('The information about the Amazon EKS cluster.')

export type EksInfoSchema = typeof EksInfoSchema.infer

export const ContainerInfoSchema = type({
  'eksInfo?': type(EksInfoSchema).and(
    type('unknown').describe('The information about the Amazon EKS cluster.'),
  ),
}).describe('The information about the container used for a job run or a managed endpoint.')

export type ContainerInfoSchema = typeof ContainerInfoSchema.infer

export const DeleteJobTemplateResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('This output contains the ID of the job template that was deleted.'),
  ),
})

export type DeleteJobTemplateResponseSchema = typeof DeleteJobTemplateResponseSchema.infer

export const DeleteManagedEndpointResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The output displays the ID of the managed endpoint.'),
  ),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe("The output displays the ID of the endpoint's virtual cluster."),
  ),
})

export type DeleteManagedEndpointResponseSchema = typeof DeleteManagedEndpointResponseSchema.infer

export const DeleteVirtualClusterResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'This output contains the ID of the virtual cluster that will be deleted. ',
    ),
  ),
})

export type DeleteVirtualClusterResponseSchema = typeof DeleteVirtualClusterResponseSchema.infer

export const JobArnSchema = type('string')
  .and(
    /^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/[0-9a-zA-Z]+\/jobruns\/[0-9a-zA-Z]+$/,
  )
  .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type JobArnSchema = typeof JobArnSchema.infer

export const JobRunStateSchema = type(
  "'PENDING' | 'SUBMITTED' | 'RUNNING' | 'FAILED' | 'CANCELLED' | 'CANCEL_PENDING' | 'COMPLETED'",
)

export type JobRunStateSchema = typeof JobRunStateSchema.infer

export const ClientTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientTokenSchema = typeof ClientTokenSchema.infer

export const IAMRoleArnSchema = type('string')
  .and(
    /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
  )
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IAMRoleArnSchema = typeof IAMRoleArnSchema.infer

export const ReleaseLabelSchema = type('string')
  .and(/[\.\-_\/A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ReleaseLabelSchema = typeof ReleaseLabelSchema.infer

export const ConfigurationOverridesSchema = type({
  'applicationConfiguration?': type(ConfigurationListSchema).and(
    type('unknown').describe('The configurations for the application running by the job run. '),
  ),
  'monitoringConfiguration?': type(MonitoringConfigurationSchema).and(
    type('unknown').describe('The configurations for monitoring.'),
  ),
}).describe('A configuration specification to be used to override existing configurations.')

export type ConfigurationOverridesSchema = typeof ConfigurationOverridesSchema.infer

export const RequestIdentityUserArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z0-9-]*):(iam|sts)::(\d{12})?:[\w\/+=,.@-]+$/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type RequestIdentityUserArnSchema = typeof RequestIdentityUserArnSchema.infer

export const FailureReasonSchema = type(
  "'INTERNAL_ERROR' | 'USER_ERROR' | 'VALIDATION_ERROR' | 'CLUSTER_UNAVAILABLE'",
)

export type FailureReasonSchema = typeof FailureReasonSchema.infer

export const JavaIntegerSchema = type('number.integer')

export type JavaIntegerSchema = typeof JavaIntegerSchema.infer

export const RetryPolicyConfigurationSchema = type({
  maxAttempts: type(JavaIntegerSchema).and(
    type('unknown').describe("The maximum number of attempts on the job's driver."),
  ),
}).describe('The configuration of the retry policy that the job runs on.')

export type RetryPolicyConfigurationSchema = typeof RetryPolicyConfigurationSchema.infer

export const RetryPolicyExecutionSchema = type({
  currentAttemptCount: type(JavaIntegerSchema).and(
    type('unknown').describe('The current number of attempts made on the driver of the job.'),
  ),
}).describe('The current status of the retry policy executed on the job.')

export type RetryPolicyExecutionSchema = typeof RetryPolicyExecutionSchema.infer

export const JobRunSchema = type({
  'id?': type(ResourceIdStringSchema).and(type('unknown').describe('The ID of the job run.')),
  'name?': type(ResourceNameStringSchema).and(type('unknown').describe('The name of the job run.')),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe("The ID of the job run's virtual cluster."),
  ),
  'arn?': type(JobArnSchema).and(type('unknown').describe('The ARN of job run.')),
  'state?': type(JobRunStateSchema).and(type('unknown').describe('The state of the job run. ')),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe('The client token used to start a job run.'),
  ),
  'executionRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe('The execution role ARN of the job run.'),
  ),
  'releaseLabel?': type(ReleaseLabelSchema).and(
    type('unknown').describe('The release version of Amazon EMR.'),
  ),
  'configurationOverrides?': type(ConfigurationOverridesSchema).and(
    type('unknown').describe(
      'The configuration settings that are used to override default configuration.',
    ),
  ),
  'jobDriver?': type(JobDriverSchema).and(
    type('unknown').describe('Parameters of job driver for the job run.'),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job run was created.'),
  ),
  'createdBy?': type(RequestIdentityUserArnSchema).and(
    type('unknown').describe('The user who created the job run.'),
  ),
  'finishedAt?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job run has finished.'),
  ),
  'stateDetails?': type(String256Schema).and(
    type('unknown').describe('Additional details of the job run state.'),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe('The reasons why the job run has failed.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The assigned tags of the job run.')),
  'retryPolicyConfiguration?': type(RetryPolicyConfigurationSchema).and(
    type('unknown').describe('The configuration of the retry policy that the job runs on.'),
  ),
  'retryPolicyExecution?': type(RetryPolicyExecutionSchema).and(
    type('unknown').describe('The current status of the retry policy executed on the job.'),
  ),
}).describe(
  'This entity describes a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS. ',
)

export type JobRunSchema = typeof JobRunSchema.infer

export const DescribeJobRunResponseSchema = type({
  'jobRun?': type(JobRunSchema).and(
    type('unknown').describe('The output displays information about a job run.'),
  ),
})

export type DescribeJobRunResponseSchema = typeof DescribeJobRunResponseSchema.infer

export const JobTemplateDataSchema = type({
  executionRoleArn: type(ParametricIAMRoleArnSchema).and(
    type('unknown').describe('The execution role ARN of the job run.'),
  ),
  releaseLabel: type(ParametricReleaseLabelSchema).and(
    type('unknown').describe(' The release version of Amazon EMR.'),
  ),
  'configurationOverrides?': type(ParametricConfigurationOverridesSchema).and(
    type('unknown').describe(
      ' The configuration settings that are used to override defaults configuration.',
    ),
  ),
  jobDriver: JobDriverSchema,
  'parameterConfiguration?': type(TemplateParameterConfigurationMapSchema).and(
    type('unknown').describe('The configuration of parameters existing in the job template.'),
  ),
  'jobTags?': type(TagMapSchema).and(
    type('unknown').describe('The tags assigned to jobs started using the job template.'),
  ),
}).describe(
  'The values of StartJobRun API requests used in job runs started using the job template.',
)

export type JobTemplateDataSchema = typeof JobTemplateDataSchema.infer

export const KmsKeyArnSchema = type('string')
  .and(
    /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
  )
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type KmsKeyArnSchema = typeof KmsKeyArnSchema.infer

export const String2048Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type String2048Schema = typeof String2048Schema.infer

export const JobTemplateSchema = type({
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('The name of the job template.'),
  ),
  'id?': type(ResourceIdStringSchema).and(type('unknown').describe('The ID of the job template.')),
  'arn?': type(JobTemplateArnSchema).and(type('unknown').describe('The ARN of the job template.')),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe(' The date and time when the job template was created.'),
  ),
  'createdBy?': type(RequestIdentityUserArnSchema).and(
    type('unknown').describe(' The user who created the job template.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags assigned to the job template.'),
  ),
  jobTemplateData: type(JobTemplateDataSchema).and(
    type('unknown').describe(
      'The job template data which holds values of StartJobRun API request.',
    ),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe(' The KMS key ARN used to encrypt the job template.'),
  ),
  'decryptionError?': type(String2048Schema).and(
    type('unknown').describe('The error message in case the decryption of job template fails.'),
  ),
}).describe(
  'This entity describes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
)

export type JobTemplateSchema = typeof JobTemplateSchema.infer

export const DescribeJobTemplateResponseSchema = type({
  'jobTemplate?': type(JobTemplateSchema).and(
    type('unknown').describe('This output displays information about the specified job template.'),
  ),
})

export type DescribeJobTemplateResponseSchema = typeof DescribeJobTemplateResponseSchema.infer

export const EndpointTypeSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type EndpointTypeSchema = typeof EndpointTypeSchema.infer

export const EndpointStateSchema = type(
  "'CREATING' | 'ACTIVE' | 'TERMINATING' | 'TERMINATED' | 'TERMINATED_WITH_ERRORS'",
)

export type EndpointStateSchema = typeof EndpointStateSchema.infer

export const ACMCertArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
  .narrow((data, ctx) => [...data].length >= 44 || ctx.mustBe('at least 44 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ACMCertArnSchema = typeof ACMCertArnSchema.infer

export const Base64EncodedSchema = type('string')
  .and(/^([A-Za-z0-9+\/]{4})*([A-Za-z0-9+\/]{4}|[A-Za-z0-9+\/]{3}=|[A-Za-z0-9+\/]{2}==)?$/)
  .narrow((data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'))

export type Base64EncodedSchema = typeof Base64EncodedSchema.infer

export const CertificateSchema = type({
  'certificateArn?': type(ACMCertArnSchema).and(
    type('unknown').describe('The ARN of the certificate generated for managed endpoint.'),
  ),
  'certificateData?': type(Base64EncodedSchema).and(
    type('unknown').describe(
      'The base64 encoded PEM certificate data generated for managed endpoint.',
    ),
  ),
}).describe('The entity representing certificate data generated for managed endpoint.')

export type CertificateSchema = typeof CertificateSchema.infer

export const SubnetIdsSchema = type(String256Schema).array()

export type SubnetIdsSchema = typeof SubnetIdsSchema.infer

export const EndpointSchema = type({
  'id?': type(ResourceIdStringSchema).and(type('unknown').describe('The ID of the endpoint.')),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('The name of the endpoint.'),
  ),
  'arn?': type(EndpointArnSchema).and(type('unknown').describe('The ARN of the endpoint.')),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe("The ID of the endpoint's virtual cluster."),
  ),
  'type?': type(EndpointTypeSchema).and(type('unknown').describe('The type of the endpoint.')),
  'state?': type(EndpointStateSchema).and(type('unknown').describe('The state of the endpoint.')),
  'releaseLabel?': type(ReleaseLabelSchema).and(
    type('unknown').describe('The EMR release version to be used for the endpoint.'),
  ),
  'executionRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe('The execution role ARN of the endpoint.'),
  ),
  'certificateArn?': type(ACMCertArnSchema).and(
    type('unknown').describe(
      'The certificate ARN of the endpoint. This field is under deprecation and will be removed in future.Customer provided certificate-arn is deprecated and would be removed in future.',
    ),
  ),
  'certificateAuthority?': type(CertificateSchema).and(
    type('unknown').describe(
      'The certificate generated by emr control plane on customer behalf to secure the managed endpoint.',
    ),
  ),
  'configurationOverrides?': type(ConfigurationOverridesSchema).and(
    type('unknown').describe(
      'The configuration settings that are used to override existing configurations for endpoints.',
    ),
  ),
  'serverUrl?': type(UriStringSchema).and(
    type('unknown').describe('The server URL of the endpoint.'),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe('The date and time when the endpoint was created.'),
  ),
  'securityGroup?': type(String256Schema).and(
    type('unknown').describe('The security group configuration of the endpoint. '),
  ),
  'subnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe('The subnet IDs of the endpoint. '),
  ),
  'stateDetails?': type(String256Schema).and(
    type('unknown').describe(' Additional details of the endpoint state. '),
  ),
  'failureReason?': type(FailureReasonSchema).and(
    type('unknown').describe(' The reasons why the endpoint has failed. '),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the endpoint. ')),
}).describe('This entity represents the endpoint that is managed by Amazon EMR on EKS.')

export type EndpointSchema = typeof EndpointSchema.infer

export const DescribeManagedEndpointResponseSchema = type({
  'endpoint?': type(EndpointSchema).and(
    type('unknown').describe('This output displays information about a managed endpoint.'),
  ),
})

export type DescribeManagedEndpointResponseSchema =
  typeof DescribeManagedEndpointResponseSchema.infer

export const VirtualClusterStateSchema = type(
  "'RUNNING' | 'TERMINATING' | 'TERMINATED' | 'ARRESTED'",
)

export type VirtualClusterStateSchema = typeof VirtualClusterStateSchema.infer

export const ContainerProviderSchema = type({
  type: type(ContainerProviderTypeSchema).and(
    type('unknown').describe(
      'The type of the container provider. Amazon EKS is the only supported type as of now.',
    ),
  ),
  id: type(ClusterIdSchema).and(type('unknown').describe('The ID of the container cluster.')),
  'info?': type(ContainerInfoSchema).and(
    type('unknown').describe('The information about the container cluster.'),
  ),
}).describe('The information about the container provider.')

export type ContainerProviderSchema = typeof ContainerProviderSchema.infer

export const VirtualClusterSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The ID of the virtual cluster.'),
  ),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('The name of the virtual cluster.'),
  ),
  'arn?': type(VirtualClusterArnSchema).and(
    type('unknown').describe('The ARN of the virtual cluster.'),
  ),
  'state?': type(VirtualClusterStateSchema).and(
    type('unknown').describe('The state of the virtual cluster.'),
  ),
  'containerProvider?': type(ContainerProviderSchema).and(
    type('unknown').describe('The container provider of the virtual cluster.'),
  ),
  'createdAt?': type(DateSchema).and(
    type('unknown').describe('The date and time when the virtual cluster is created.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The assigned tags of the virtual cluster.'),
  ),
}).describe(
  'This entity describes a virtual cluster. A virtual cluster is a Kubernetes namespace that Amazon EMR is registered with. Amazon EMR uses virtual clusters to run jobs and host endpoints. Multiple virtual clusters can be backed by the same physical cluster. However, each virtual cluster maps to one namespace on an Amazon EKS cluster. Virtual clusters do not create any active resources that contribute to your bill or that require lifecycle management outside the service.',
)

export type VirtualClusterSchema = typeof VirtualClusterSchema.infer

export const DescribeVirtualClusterResponseSchema = type({
  'virtualCluster?': type(VirtualClusterSchema).and(
    type('unknown').describe(
      'This output displays information about the specified virtual cluster.',
    ),
  ),
})

export type DescribeVirtualClusterResponseSchema = typeof DescribeVirtualClusterResponseSchema.infer

export const JobRunsSchema = type(JobRunSchema).array()

export type JobRunsSchema = typeof JobRunsSchema.infer

export const NextTokenSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListJobRunsResponseSchema = type({
  'jobRuns?': type(JobRunsSchema).and(
    type('unknown').describe('This output lists information about the specified job runs.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe('This output displays the token for the next set of job runs.'),
  ),
})

export type ListJobRunsResponseSchema = typeof ListJobRunsResponseSchema.infer

export const JobTemplatesSchema = type(JobTemplateSchema).array()

export type JobTemplatesSchema = typeof JobTemplatesSchema.infer

export const ListJobTemplatesResponseSchema = type({
  'templates?': type(JobTemplatesSchema).and(
    type('unknown').describe('This output lists information about the specified job templates.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' This output displays the token for the next set of job templates.'),
  ),
})

export type ListJobTemplatesResponseSchema = typeof ListJobTemplatesResponseSchema.infer

export const EndpointsSchema = type(EndpointSchema).array()

export type EndpointsSchema = typeof EndpointsSchema.infer

export const ListManagedEndpointsResponseSchema = type({
  'endpoints?': type(EndpointsSchema).and(
    type('unknown').describe('The managed endpoints to be listed.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(' The token for the next set of endpoints to return. '),
  ),
})

export type ListManagedEndpointsResponseSchema = typeof ListManagedEndpointsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags assigned to resources.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const VirtualClustersSchema = type(VirtualClusterSchema).array()

export type VirtualClustersSchema = typeof VirtualClustersSchema.infer

export const ListVirtualClustersResponseSchema = type({
  'virtualClusters?': type(VirtualClustersSchema).and(
    type('unknown').describe('This output lists the specified virtual clusters.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'This output displays the token for the next set of virtual clusters.',
    ),
  ),
})

export type ListVirtualClustersResponseSchema = typeof ListVirtualClustersResponseSchema.infer

export const StartJobRunResponseSchema = type({
  'id?': type(ResourceIdStringSchema).and(
    type('unknown').describe('This output displays the started job run ID.'),
  ),
  'name?': type(ResourceNameStringSchema).and(
    type('unknown').describe('This output displays the name of the started job run.'),
  ),
  'arn?': type(JobArnSchema).and(type('unknown').describe('This output lists the ARN of job run.')),
  'virtualClusterId?': type(ResourceIdStringSchema).and(
    type('unknown').describe(
      'This output displays the virtual cluster ID for which the job run was submitted.',
    ),
  ),
})

export type StartJobRunResponseSchema = typeof StartJobRunResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const String128Schema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type String128Schema = typeof String128Schema.infer

export const CancelJobRunRequestSchema = type({})

export type CancelJobRunRequestSchema = typeof CancelJobRunRequestSchema.infer

export const CreateJobTemplateRequestSchema = type({
  name: type(ResourceNameStringSchema).and(
    type('unknown').describe('The specified name of the job template.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The client token of the job template.'),
  ),
  jobTemplateData: type(JobTemplateDataSchema).and(
    type('unknown').describe(
      'The job template data which holds values of StartJobRun API request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags that are associated with the job template.'),
  ),
  'kmsKeyArn?': type(KmsKeyArnSchema).and(
    type('unknown').describe('The KMS key ARN used to encrypt the job template.'),
  ),
})

export type CreateJobTemplateRequestSchema = typeof CreateJobTemplateRequestSchema.infer

export const CreateManagedEndpointRequestSchema = type({
  name: type(ResourceNameStringSchema).and(
    type('unknown').describe('The name of the managed endpoint.'),
  ),
  type: type(EndpointTypeSchema).and(type('unknown').describe('The type of the managed endpoint.')),
  releaseLabel: type(ReleaseLabelSchema).and(
    type('unknown').describe('The Amazon EMR release version.'),
  ),
  executionRoleArn: type(IAMRoleArnSchema).and(
    type('unknown').describe('The ARN of the execution role.'),
  ),
  'certificateArn?': type(ACMCertArnSchema).and(
    type('unknown').describe(
      'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.Customer provided certificate-arn is deprecated and would be removed in future.',
    ),
  ),
  'configurationOverrides?': type(ConfigurationOverridesSchema).and(
    type('unknown').describe(
      'The configuration settings that will be used to override existing configurations.',
    ),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The client idempotency token for this create call.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags of the managed endpoint. ')),
})

export type CreateManagedEndpointRequestSchema = typeof CreateManagedEndpointRequestSchema.infer

export const CreateVirtualClusterRequestSchema = type({
  name: type(ResourceNameStringSchema).and(
    type('unknown').describe('The specified name of the virtual cluster.'),
  ),
  containerProvider: type(ContainerProviderSchema).and(
    type('unknown').describe('The container provider of the virtual cluster.'),
  ),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The client token of the virtual cluster.'),
  ),
  'tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags assigned to the virtual cluster.'),
  ),
})

export type CreateVirtualClusterRequestSchema = typeof CreateVirtualClusterRequestSchema.infer

export const DeleteJobTemplateRequestSchema = type({})

export type DeleteJobTemplateRequestSchema = typeof DeleteJobTemplateRequestSchema.infer

export const DeleteManagedEndpointRequestSchema = type({})

export type DeleteManagedEndpointRequestSchema = typeof DeleteManagedEndpointRequestSchema.infer

export const DeleteVirtualClusterRequestSchema = type({})

export type DeleteVirtualClusterRequestSchema = typeof DeleteVirtualClusterRequestSchema.infer

export const DescribeJobRunRequestSchema = type({})

export type DescribeJobRunRequestSchema = typeof DescribeJobRunRequestSchema.infer

export const DescribeJobTemplateRequestSchema = type({})

export type DescribeJobTemplateRequestSchema = typeof DescribeJobTemplateRequestSchema.infer

export const DescribeManagedEndpointRequestSchema = type({})

export type DescribeManagedEndpointRequestSchema = typeof DescribeManagedEndpointRequestSchema.infer

export const DescribeVirtualClusterRequestSchema = type({})

export type DescribeVirtualClusterRequestSchema = typeof DescribeVirtualClusterRequestSchema.infer

export const EndpointStatesSchema = type(type(EndpointStateSchema).array()).and(
  type('unknown[] <= 10'),
)

export type EndpointStatesSchema = typeof EndpointStatesSchema.infer

export const EndpointTypesSchema = type(type(EndpointTypeSchema).array()).and(
  type('unknown[] <= 10'),
)

export type EndpointTypesSchema = typeof EndpointTypesSchema.infer

export const JobRunStatesSchema = type(type(JobRunStateSchema).array()).and(type('unknown[] <= 10'))

export type JobRunStatesSchema = typeof JobRunStatesSchema.infer

export const ListJobRunsRequestSchema = type({})

export type ListJobRunsRequestSchema = typeof ListJobRunsRequestSchema.infer

export const ListJobTemplatesRequestSchema = type({})

export type ListJobTemplatesRequestSchema = typeof ListJobTemplatesRequestSchema.infer

export const ListManagedEndpointsRequestSchema = type({})

export type ListManagedEndpointsRequestSchema = typeof ListManagedEndpointsRequestSchema.infer

export const RsiArnSchema = type('string')
  .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
  .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type RsiArnSchema = typeof RsiArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const VirtualClusterStatesSchema = type(type(VirtualClusterStateSchema).array()).and(
  type('unknown[] <= 10'),
)

export type VirtualClusterStatesSchema = typeof VirtualClusterStatesSchema.infer

export const ListVirtualClustersRequestSchema = type({})

export type ListVirtualClustersRequestSchema = typeof ListVirtualClustersRequestSchema.infer

export const SensitivePropertiesMapSchema = type({ '[string]': String1024Schema })

export type SensitivePropertiesMapSchema = typeof SensitivePropertiesMapSchema.infer

export const TemplateParameterInputMapSchema = type({ '[string]': String1024Schema })

export type TemplateParameterInputMapSchema = typeof TemplateParameterInputMapSchema.infer

export const StartJobRunRequestSchema = type({
  'name?': type(ResourceNameStringSchema).and(type('unknown').describe('The name of the job run.')),
  clientToken: type(ClientTokenSchema).and(
    type('unknown').describe('The client idempotency token of the job run request. '),
  ),
  'executionRoleArn?': type(IAMRoleArnSchema).and(
    type('unknown').describe('The execution role ARN for the job run.'),
  ),
  'releaseLabel?': type(ReleaseLabelSchema).and(
    type('unknown').describe('The Amazon EMR release version to use for the job run.'),
  ),
  'jobDriver?': type(JobDriverSchema).and(
    type('unknown').describe('The job driver for the job run.'),
  ),
  'configurationOverrides?': type(ConfigurationOverridesSchema).and(
    type('unknown').describe('The configuration overrides for the job run.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('The tags assigned to job runs.')),
  'jobTemplateId?': type(ResourceIdStringSchema).and(
    type('unknown').describe('The job template ID to be used to start the job run.'),
  ),
  'jobTemplateParameters?': type(TemplateParameterInputMapSchema).and(
    type('unknown').describe('The values of job template parameters to start a job run.'),
  ),
  'retryPolicyConfiguration?': type(RetryPolicyConfigurationSchema).and(
    type('unknown').describe('The retry policy configuration for the job run.'),
  ),
})

export type StartJobRunRequestSchema = typeof StartJobRunRequestSchema.infer

export const TagKeyListSchema = type(type(String128Schema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagMapSchema).and(type('unknown').describe('The tags assigned to resources.')),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const TemplateParameterNameSchema = type('string')
  .and(/[\.\-_\#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TemplateParameterNameSchema = typeof TemplateParameterNameSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer
