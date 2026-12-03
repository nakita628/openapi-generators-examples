import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CancelJobRunResponseSchema,
  ClusterIdSchema,
  ConfigurationListSchema,
  ContainerInfoSchema,
  ContainerProviderTypeSchema,
  CreateManagedEndpointResponseSchema,
  CreateVirtualClusterResponseSchema,
  DeleteManagedEndpointResponseSchema,
  DeleteVirtualClusterResponseSchema,
  DescribeJobRunResponseSchema,
  DescribeManagedEndpointResponseSchema,
  DescribeVirtualClusterResponseSchema,
  EndpointStateSchema,
  EndpointTypeSchema,
  JavaIntegerSchema,
  JobRunStateSchema,
  ListJobRunsResponseSchema,
  ListManagedEndpointsResponseSchema,
  ListVirtualClustersResponseSchema,
  MonitoringConfigurationSchema,
  SparkSqlJobDriverSchema,
  SparkSubmitJobDriverSchema,
  StartJobRunResponseSchema,
  String1024Schema,
  StringEmpty256Schema,
  VirtualClusterStateSchema,
} from '../components'

export const getVirtualclustersVirtualClusterIdJobrunsJobRunId = os
  .route({
    method: 'GET',
    path: '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    description:
      'Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobRunId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DescribeJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualclustersVirtualClusterIdJobrunsJobRunId = os
  .route({
    method: 'DELETE',
    path: '/virtualclusters/{virtualClusterId}/jobruns/{jobRunId}',
    description:
      'Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobRunId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(CancelJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualclustersVirtualClusterIdEndpoints = os
  .route({
    method: 'GET',
    path: '/virtualclusters/{virtualClusterId}/endpoints',
    description:
      'Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(EndpointTypeSchema).array()).and(type('unknown[] <= 10')),
      ),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(EndpointStateSchema).array()).and(type('unknown[] <= 10')),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListManagedEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualclustersVirtualClusterIdEndpoints = os
  .route({
    method: 'POST',
    path: '/virtualclusters/{virtualClusterId}/endpoints',
    description:
      'Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      name: type('string')
        .and(/[\.\-_\/#A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the managed endpoint.'),
      type: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The type of the managed endpoint.'),
      releaseLabel: type('string')
        .and(/[\.\-_\/A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The Amazon EMR release version.'),
      executionRoleArn: type('string')
        .and(
          /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the execution role.'),
      'certificateArn?': type('string')
        .and(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
        .narrow((data, ctx) => [...data].length >= 44 || ctx.mustBe('at least 44 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
        ),
      'configurationOverrides?': type({
        'applicationConfiguration?': type(ConfigurationListSchema).and(
          type('unknown').describe(
            'The configurations for the application running by the job run. ',
          ),
        ),
        'monitoringConfiguration?': type(MonitoringConfigurationSchema).and(
          type('unknown').describe('The configurations for monitoring.'),
        ),
      }).describe('A configuration specification to be used to override existing configurations.'),
      clientToken: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client idempotency token for this create call.'),
      'tags?': type({ '[string]': StringEmpty256Schema }).describe(
        'The tags of the managed endpoint. ',
      ),
    }),
  )
  .output(CreateManagedEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualclusters = os
  .route({
    method: 'GET',
    path: '/virtualclusters',
    description:
      'Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
    successDescription: 'Success',
  })
  .input(
    type({
      'containerProviderId?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'containerProviderType?': type("'EKS'"),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VirtualClusterStateSchema).array()).and(type('unknown[] <= 10')),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListVirtualClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualclusters = os
  .route({
    method: 'POST',
    path: '/virtualclusters',
    description:
      'Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
    successDescription: 'Success',
  })
  .input(
    type({
      name: type('string')
        .and(/[\.\-_\/#A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The specified name of the virtual cluster.'),
      containerProvider: type({
        'type?': type(ContainerProviderTypeSchema).and(
          type('unknown').describe(
            'The type of the container provider. Amazon EKS is the only supported type as of now.',
          ),
        ),
        'id?': type(ClusterIdSchema).and(
          type('unknown').describe('The ID of the container cluster.'),
        ),
        'info?': type(ContainerInfoSchema).and(
          type('unknown').describe('The information about the container cluster.'),
        ),
      }).describe('The information about the container provider.'),
      clientToken: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client token of the virtual cluster.'),
      'tags?': type({ '[string]': StringEmpty256Schema }).describe(
        'The tags assigned to the virtual cluster.',
      ),
    }),
  )
  .output(CreateVirtualClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualclustersVirtualClusterIdEndpointsEndpointId = os
  .route({
    method: 'GET',
    path: '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    description:
      'Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      endpointId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DescribeManagedEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualclustersVirtualClusterIdEndpointsEndpointId = os
  .route({
    method: 'DELETE',
    path: '/virtualclusters/{virtualClusterId}/endpoints/{endpointId}',
    description:
      'Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      endpointId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DeleteManagedEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualclustersVirtualClusterId = os
  .route({
    method: 'GET',
    path: '/virtualclusters/{virtualClusterId}',
    description:
      'Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DescribeVirtualClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualclustersVirtualClusterId = os
  .route({
    method: 'DELETE',
    path: '/virtualclusters/{virtualClusterId}',
    description:
      'Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    }),
  )
  .output(DeleteVirtualClusterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualclustersVirtualClusterIdJobruns = os
  .route({
    method: 'GET',
    path: '/virtualclusters/{virtualClusterId}/jobruns',
    description:
      'Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'name?': type('string')
        .and(/[\.\-_\/#A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'states?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(JobRunStateSchema).array()).and(type('unknown[] <= 10')),
      ),
      'maxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'nextToken?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    }),
  )
  .output(ListJobRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualclustersVirtualClusterIdJobruns = os
  .route({
    method: 'POST',
    path: '/virtualclusters/{virtualClusterId}/jobruns',
    description:
      'Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
    successDescription: 'Success',
  })
  .input(
    type({
      virtualClusterId: type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'name?': type('string')
        .and(/[\.\-_\/#A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the job run.'),
      clientToken: type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The client idempotency token of the job run request. '),
      'executionRoleArn?': type('string')
        .and(
          /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
        )
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The execution role ARN for the job run.'),
      'releaseLabel?': type('string')
        .and(/[\.\-_\/A-Za-z0-9]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The Amazon EMR release version to use for the job run.'),
      'jobDriver?': type({
        'sparkSubmitJobDriver?': type(SparkSubmitJobDriverSchema).and(
          type('unknown').describe('The job driver parameters specified for spark submit.'),
        ),
        'sparkSqlJobDriver?': type(SparkSqlJobDriverSchema).and(
          type('unknown').describe('The job driver for job type.'),
        ),
      }).describe(
        'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
      ),
      'configurationOverrides?': type({
        'applicationConfiguration?': type(ConfigurationListSchema).and(
          type('unknown').describe(
            'The configurations for the application running by the job run. ',
          ),
        ),
        'monitoringConfiguration?': type(MonitoringConfigurationSchema).and(
          type('unknown').describe('The configurations for monitoring.'),
        ),
      }).describe('A configuration specification to be used to override existing configurations.'),
      'tags?': type({ '[string]': StringEmpty256Schema }).describe(
        'The tags assigned to job runs.',
      ),
      'jobTemplateId?': type('string')
        .and(/[0-9a-z]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The job template ID to be used to start the job run.'),
      'jobTemplateParameters?': type({ '[string]': String1024Schema }).describe(
        'The values of job template parameters to start a job run.',
      ),
      'retryPolicyConfiguration?': type({
        'maxAttempts?': type(JavaIntegerSchema).and(
          type('unknown').describe("The maximum number of attempts on the job's driver."),
        ),
      }).describe('The configuration of the retry policy that the job runs on.'),
    }),
  )
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
