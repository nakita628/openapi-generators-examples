import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      jobRunId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      types: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EndpointTypeSchema),
          v.maxLength(10),
        ),
      ),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EndpointStateSchema),
          v.maxLength(10),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\.\-_\/#A-Za-z0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The name of the managed endpoint.'),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The type of the managed endpoint.'),
      ),
      releaseLabel: v.pipe(
        v.pipe(v.string(), v.regex(/[\.\-_\/A-Za-z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The Amazon EMR release version.'),
      ),
      executionRoleArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        v.description('The ARN of the execution role.'),
      ),
      certificateArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/),
            v.minCodePoints(44),
            v.maxCodePoints(2048),
          ),
          v.description(
            'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
          ),
        ),
      ),
      configurationOverrides: v.optional(
        v.pipe(
          v.partial(
            v.object({
              applicationConfiguration: v.intersect([
                ConfigurationListSchema,
                v.pipe(
                  v.any(),
                  v.description('The configurations for the application running by the job run. '),
                ),
              ]),
              monitoringConfiguration: v.intersect([
                MonitoringConfigurationSchema,
                v.pipe(v.any(), v.description('The configurations for monitoring.')),
              ]),
            }),
          ),
          v.description(
            'A configuration specification to be used to override existing configurations.',
          ),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The client idempotency token for this create call.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringEmpty256Schema),
          v.description('The tags of the managed endpoint. '),
        ),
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
    v.object({
      containerProviderId: v.optional(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
      containerProviderType: v.optional(v.literal('EKS')),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VirtualClusterStateSchema),
          v.maxLength(10),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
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
    v.object({
      name: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[\.\-_\/#A-Za-z0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        v.description('The specified name of the virtual cluster.'),
      ),
      containerProvider: v.pipe(
        v.partial(
          v.object({
            type: v.intersect([
              ContainerProviderTypeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The type of the container provider. Amazon EKS is the only supported type as of now.',
                ),
              ),
            ]),
            id: v.intersect([
              ClusterIdSchema,
              v.pipe(v.any(), v.description('The ID of the container cluster.')),
            ]),
            info: v.intersect([
              ContainerInfoSchema,
              v.pipe(v.any(), v.description('The information about the container cluster.')),
            ]),
          }),
        ),
        v.description('The information about the container provider.'),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The client token of the virtual cluster.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringEmpty256Schema),
          v.description('The tags assigned to the virtual cluster.'),
        ),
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
    v.object({
      endpointId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      endpointId: v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      createdBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.regex(/[\.\-_\/#A-Za-z0-9]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      ),
      states: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(JobRunStateSchema),
          v.maxLength(10),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(1024)),
      ),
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
    v.object({
      virtualClusterId: v.pipe(
        v.string(),
        v.regex(/[0-9a-z]+/),
        v.minCodePoints(1),
        v.maxCodePoints(64),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The name of the job run.'),
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('The client idempotency token of the job run request. '),
      ),
      executionRoleArn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
            ),
            v.minCodePoints(20),
            v.maxCodePoints(2048),
          ),
          v.description('The execution role ARN for the job run.'),
        ),
      ),
      releaseLabel: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The Amazon EMR release version to use for the job run.'),
        ),
      ),
      jobDriver: v.optional(
        v.pipe(
          v.partial(
            v.object({
              sparkSubmitJobDriver: v.intersect([
                SparkSubmitJobDriverSchema,
                v.pipe(
                  v.any(),
                  v.description('The job driver parameters specified for spark submit.'),
                ),
              ]),
              sparkSqlJobDriver: v.intersect([
                SparkSqlJobDriverSchema,
                v.pipe(v.any(), v.description('The job driver for job type.')),
              ]),
            }),
          ),
          v.description(
            'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
          ),
        ),
      ),
      configurationOverrides: v.optional(
        v.pipe(
          v.partial(
            v.object({
              applicationConfiguration: v.intersect([
                ConfigurationListSchema,
                v.pipe(
                  v.any(),
                  v.description('The configurations for the application running by the job run. '),
                ),
              ]),
              monitoringConfiguration: v.intersect([
                MonitoringConfigurationSchema,
                v.pipe(v.any(), v.description('The configurations for monitoring.')),
              ]),
            }),
          ),
          v.description(
            'A configuration specification to be used to override existing configurations.',
          ),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringEmpty256Schema),
          v.description('The tags assigned to job runs.'),
        ),
      ),
      jobTemplateId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[0-9a-z]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The job template ID to be used to start the job run.'),
        ),
      ),
      jobTemplateParameters: v.optional(
        v.pipe(
          v.record(v.string(), String1024Schema),
          v.description('The values of job template parameters to start a job run.'),
        ),
      ),
      retryPolicyConfiguration: v.optional(
        v.pipe(
          v.partial(
            v.object({
              maxAttempts: v.intersect([
                JavaIntegerSchema,
                v.pipe(
                  v.any(),
                  v.description("The maximum number of attempts on the job's driver."),
                ),
              ]),
            }),
          ),
          v.description('The configuration of the retry policy that the job runs on.'),
        ),
      ),
    }),
  )
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
