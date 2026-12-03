import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      jobRunId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      jobRunId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EndpointTypeSchema).max(10),
        )
        .exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EndpointStateSchema).max(10),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(1024)
        .exactOptional(),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      name: z
        .string()
        .regex(/[\.\-_\/#A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the managed endpoint.' }),
      type: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(64)
        .meta({ description: 'The type of the managed endpoint.' }),
      releaseLabel: z
        .string()
        .regex(/[\.\-_\/A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The Amazon EMR release version.' }),
      executionRoleArn: z
        .string()
        .regex(
          /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
        )
        .min(20)
        .max(2048)
        .meta({ description: 'The ARN of the execution role.' }),
      certificateArn: z
        .string()
        .regex(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
        .min(44)
        .max(2048)
        .meta({
          description:
            'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
        })
        .exactOptional(),
      configurationOverrides: z
        .object({
          applicationConfiguration: z
            .intersection(
              ConfigurationListSchema,
              z
                .any()
                .meta({
                  description: 'The configurations for the application running by the job run. ',
                }),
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
          description:
            'A configuration specification to be used to override existing configurations.',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(64)
        .meta({ description: 'The client idempotency token for this create call.' }),
      tags: z
        .record(z.string(), StringEmpty256Schema)
        .meta({ description: 'The tags of the managed endpoint. ' })
        .exactOptional(),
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
    z.object({
      containerProviderId: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(1024)
        .exactOptional(),
      containerProviderType: z.literal('EKS').exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VirtualClusterStateSchema).max(10),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(1024)
        .exactOptional(),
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
    z.object({
      name: z
        .string()
        .regex(/[\.\-_\/#A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The specified name of the virtual cluster.' }),
      containerProvider: z
        .object({
          type: z
            .intersection(
              ContainerProviderTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'The type of the container provider. Amazon EKS is the only supported type as of now.',
                }),
            )
            .exactOptional(),
          id: z
            .intersection(
              ClusterIdSchema,
              z.any().meta({ description: 'The ID of the container cluster.' }),
            )
            .exactOptional(),
          info: z
            .intersection(
              ContainerInfoSchema,
              z.any().meta({ description: 'The information about the container cluster.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The information about the container provider.' }),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(64)
        .meta({ description: 'The client token of the virtual cluster.' }),
      tags: z
        .record(z.string(), StringEmpty256Schema)
        .meta({ description: 'The tags assigned to the virtual cluster.' })
        .exactOptional(),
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
    z.object({
      endpointId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      endpointId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      name: z
        .string()
        .regex(/[\.\-_\/#A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .exactOptional(),
      states: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(JobRunStateSchema).max(10),
        )
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(1024)
        .exactOptional(),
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
    z.object({
      virtualClusterId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64),
      name: z
        .string()
        .regex(/[\.\-_\/#A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The name of the job run.' })
        .exactOptional(),
      clientToken: z
        .string()
        .regex(/.*\S.*/)
        .min(1)
        .max(64)
        .meta({ description: 'The client idempotency token of the job run request. ' }),
      executionRoleArn: z
        .string()
        .regex(
          /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
        )
        .min(20)
        .max(2048)
        .meta({ description: 'The execution role ARN for the job run.' })
        .exactOptional(),
      releaseLabel: z
        .string()
        .regex(/[\.\-_\/A-Za-z0-9]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The Amazon EMR release version to use for the job run.' })
        .exactOptional(),
      jobDriver: z
        .object({
          sparkSubmitJobDriver: z
            .intersection(
              SparkSubmitJobDriverSchema,
              z
                .any()
                .meta({ description: 'The job driver parameters specified for spark submit.' }),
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
        .exactOptional(),
      configurationOverrides: z
        .object({
          applicationConfiguration: z
            .intersection(
              ConfigurationListSchema,
              z
                .any()
                .meta({
                  description: 'The configurations for the application running by the job run. ',
                }),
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
          description:
            'A configuration specification to be used to override existing configurations.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), StringEmpty256Schema)
        .meta({ description: 'The tags assigned to job runs.' })
        .exactOptional(),
      jobTemplateId: z
        .string()
        .regex(/[0-9a-z]+/)
        .min(1)
        .max(64)
        .meta({ description: 'The job template ID to be used to start the job run.' })
        .exactOptional(),
      jobTemplateParameters: z
        .record(z.string(), String1024Schema)
        .meta({ description: 'The values of job template parameters to start a job run.' })
        .exactOptional(),
      retryPolicyConfiguration: z
        .object({
          maxAttempts: z
            .intersection(
              JavaIntegerSchema,
              z.any().meta({ description: "The maximum number of attempts on the job's driver." }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The configuration of the retry policy that the job runs on.' })
        .exactOptional(),
    }),
  )
  .output(StartJobRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
