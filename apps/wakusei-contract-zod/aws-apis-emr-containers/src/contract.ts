import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CancelJobRunResponseSchema,
  ClusterIdSchema,
  ConfigurationListSchema,
  ContainerInfoSchema,
  ContainerProviderTypeSchema,
  CreateJobTemplateResponseSchema,
  CreateManagedEndpointResponseSchema,
  CreateVirtualClusterResponseSchema,
  DeleteJobTemplateResponseSchema,
  DeleteManagedEndpointResponseSchema,
  DeleteVirtualClusterResponseSchema,
  DescribeJobRunResponseSchema,
  DescribeJobTemplateResponseSchema,
  DescribeManagedEndpointResponseSchema,
  DescribeVirtualClusterResponseSchema,
  EndpointStateSchema,
  EndpointTypeSchema,
  JavaIntegerSchema,
  JobDriverSchema,
  JobRunStateSchema,
  ListJobRunsResponseSchema,
  ListJobTemplatesResponseSchema,
  ListManagedEndpointsResponseSchema,
  ListTagsForResourceResponseSchema,
  ListVirtualClustersResponseSchema,
  MonitoringConfigurationSchema,
  ParametricConfigurationOverridesSchema,
  ParametricIAMRoleArnSchema,
  ParametricReleaseLabelSchema,
  SparkSqlJobDriverSchema,
  SparkSubmitJobDriverSchema,
  StartJobRunResponseSchema,
  String1024Schema,
  String128Schema,
  StringEmpty256Schema,
  TagMapSchema,
  TagResourceResponseSchema,
  TemplateParameterConfigurationMapSchema,
  UntagResourceResponseSchema,
  VirtualClusterStateSchema,
} from './components'

export const contract = {
  getVirtualclustersVirtualClusterIdJobrunsJobRunId: oc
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
    .output(DescribeJobRunResponseSchema),
  deleteVirtualclustersVirtualClusterIdJobrunsJobRunId: oc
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
    .output(CancelJobRunResponseSchema),
  getJobtemplates: oc
    .route({
      method: 'GET',
      path: '/jobtemplates',
      description:
        'Lists job templates based on a set of parameters. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListJobTemplatesResponseSchema),
  postJobtemplates: oc
    .route({
      method: 'POST',
      path: '/jobtemplates',
      description:
        'Creates a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        name: z
          .string()
          .regex(/[\.\-_\/#A-Za-z0-9]+/)
          .min(1)
          .max(64)
          .meta({ description: 'The specified name of the job template.' }),
        clientToken: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(64)
          .meta({ description: 'The client token of the job template.' }),
        jobTemplateData: z
          .object({
            executionRoleArn: z
              .intersection(
                ParametricIAMRoleArnSchema,
                z.any().meta({ description: 'The execution role ARN of the job run.' }),
              )
              .exactOptional(),
            releaseLabel: z
              .intersection(
                ParametricReleaseLabelSchema,
                z.any().meta({ description: ' The release version of Amazon EMR.' }),
              )
              .exactOptional(),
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
            jobDriver: JobDriverSchema.exactOptional(),
            parameterConfiguration: z
              .intersection(
                TemplateParameterConfigurationMapSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of parameters existing in the job template.',
                  }),
              )
              .exactOptional(),
            jobTags: z
              .intersection(
                TagMapSchema,
                z
                  .any()
                  .meta({
                    description: 'The tags assigned to jobs started using the job template.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The values of StartJobRun API requests used in job runs started using the job template.',
          }),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags that are associated with the job template.' })
          .exactOptional(),
        kmsKeyArn: z
          .string()
          .regex(
            /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
          )
          .min(3)
          .max(2048)
          .meta({ description: 'The KMS key ARN used to encrypt the job template.' })
          .exactOptional(),
      }),
    )
    .output(CreateJobTemplateResponseSchema),
  getVirtualclustersVirtualClusterIdEndpoints: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListManagedEndpointsResponseSchema),
  postVirtualclustersVirtualClusterIdEndpoints: oc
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
    .output(CreateManagedEndpointResponseSchema),
  getVirtualclusters: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListVirtualClustersResponseSchema),
  postVirtualclusters: oc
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
    .output(CreateVirtualClusterResponseSchema),
  getJobtemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/jobtemplates/{templateId}',
      description:
        'Displays detailed information about a specified job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    )
    .output(DescribeJobTemplateResponseSchema),
  deleteJobtemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/jobtemplates/{templateId}',
      description:
        'Deletes a job template. Job template stores values of StartJobRun API request in a template and can be used to start a job run. Job template allows two use cases: avoid repeating recurring StartJobRun API request values, enforcing certain values in StartJobRun API request.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        templateId: z
          .string()
          .regex(/[0-9a-z]+/)
          .min(1)
          .max(64),
      }),
    )
    .output(DeleteJobTemplateResponseSchema),
  getVirtualclustersVirtualClusterIdEndpointsEndpointId: oc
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
    .output(DescribeManagedEndpointResponseSchema),
  deleteVirtualclustersVirtualClusterIdEndpointsEndpointId: oc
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
    .output(DeleteManagedEndpointResponseSchema),
  getVirtualclustersVirtualClusterId: oc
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
    .output(DescribeVirtualClusterResponseSchema),
  deleteVirtualclustersVirtualClusterId: oc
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
    .output(DeleteVirtualClusterResponseSchema),
  getVirtualclustersVirtualClusterIdJobruns: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListJobRunsResponseSchema),
  postVirtualclustersVirtualClusterIdJobruns: oc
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
                z
                  .any()
                  .meta({ description: "The maximum number of attempts on the job's driver." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The configuration of the retry policy that the job runs on.' })
          .exactOptional(),
      }),
    )
    .output(StartJobRunResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags assigned to the resources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .min(60)
          .max(500),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        "Assigns tags to resources. A tag is a label that you assign to an Amazon Web Services resource. Each tag consists of a key and an optional value, both of which you define. Tags enable you to categorize your Amazon Web Services resources by attributes such as purpose, owner, or environment. When you have many resources of the same type, you can quickly identify a specific resource based on the tags you've assigned to it. For example, you can define a set of tags for your Amazon EMR on EKS clusters to help you track each cluster's owner and stack level. We recommend that you devise a consistent set of tag keys for each resource type. You can then search and filter the resources based on the tags that you add.",
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .min(60)
          .max(500),
        tags: z
          .record(z.string(), StringEmpty256Schema)
          .meta({ description: 'The tags assigned to resources.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes tags from resources.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .min(60)
          .max(500),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(String128Schema).min(0).max(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
