import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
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
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/#A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The specified name of the job template.'),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The client token of the job template.'),
        ),
        jobTemplateData: v.pipe(
          v.partial(
            v.object({
              executionRoleArn: v.intersect([
                ParametricIAMRoleArnSchema,
                v.pipe(v.any(), v.description('The execution role ARN of the job run.')),
              ]),
              releaseLabel: v.intersect([
                ParametricReleaseLabelSchema,
                v.pipe(v.any(), v.description(' The release version of Amazon EMR.')),
              ]),
              configurationOverrides: v.intersect([
                ParametricConfigurationOverridesSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    ' The configuration settings that are used to override defaults configuration.',
                  ),
                ),
              ]),
              jobDriver: JobDriverSchema,
              parameterConfiguration: v.intersect([
                TemplateParameterConfigurationMapSchema,
                v.pipe(
                  v.any(),
                  v.description('The configuration of parameters existing in the job template.'),
                ),
              ]),
              jobTags: v.intersect([
                TagMapSchema,
                v.pipe(
                  v.any(),
                  v.description('The tags assigned to jobs started using the job template.'),
                ),
              ]),
            }),
          ),
          v.description(
            'The values of StartJobRun API requests used in job runs started using the job template.',
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringEmpty256Schema),
            v.description('The tags that are associated with the job template.'),
          ),
        ),
        kmsKeyArn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
              ),
              v.minCodePoints(3),
              v.maxCodePoints(2048),
            ),
            v.description('The KMS key ARN used to encrypt the job template.'),
          ),
        ),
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
          v.pipe(
            v.string(),
            v.regex(/[\.\-_\/A-Za-z0-9]+/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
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
                    v.description(
                      'The configurations for the application running by the job run. ',
                    ),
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
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        templateId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        endpointId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        endpointId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
      v.object({
        virtualClusterId: v.pipe(
          v.string(),
          v.regex(/[0-9a-z]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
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
                    v.description(
                      'The configurations for the application running by the job run. ',
                    ),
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
    .output(StartJobRunResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags assigned to the resources.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
        ),
        tags: v.pipe(
          v.record(v.string(), StringEmpty256Schema),
          v.description('The tags assigned to resources.'),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/),
          v.minCodePoints(60),
          v.maxCodePoints(500),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(String128Schema),
          v.minLength(0),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
