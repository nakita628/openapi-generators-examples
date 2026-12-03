import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        name: type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The specified name of the job template.'),
        clientToken: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client token of the job template.'),
        jobTemplateData: type({
          'executionRoleArn?': type(ParametricIAMRoleArnSchema).and(
            type('unknown').describe('The execution role ARN of the job run.'),
          ),
          'releaseLabel?': type(ParametricReleaseLabelSchema).and(
            type('unknown').describe(' The release version of Amazon EMR.'),
          ),
          'configurationOverrides?': type(ParametricConfigurationOverridesSchema).and(
            type('unknown').describe(
              ' The configuration settings that are used to override defaults configuration.',
            ),
          ),
          'jobDriver?': JobDriverSchema,
          'parameterConfiguration?': type(TemplateParameterConfigurationMapSchema).and(
            type('unknown').describe(
              'The configuration of parameters existing in the job template.',
            ),
          ),
          'jobTags?': type(TagMapSchema).and(
            type('unknown').describe('The tags assigned to jobs started using the job template.'),
          ),
        }).describe(
          'The values of StartJobRun API requests used in job runs started using the job template.',
        ),
        'tags?': type({ '[string]': StringEmpty256Schema }).describe(
          'The tags that are associated with the job template.',
        ),
        'kmsKeyArn?': type('string')
          .and(
            /^(arn:(aws[a-zA-Z0-9-]*):kms:([a-zA-Z0-9]+-?)+:(\d{12})?:key\/[(0-9a-zA-Z)-?]+|\$\{[a-zA-Z]\w*\})$/,
          )
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The KMS key ARN used to encrypt the job template.'),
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
        }).describe(
          'A configuration specification to be used to override existing configurations.',
        ),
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
      type({
        templateId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
      type({
        templateId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
        }).describe(
          'A configuration specification to be used to override existing configurations.',
        ),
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
    .output(StartJobRunResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Lists the tags assigned to the resources.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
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
      type({
        resourceArn: type('string')
          .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        tags: type({ '[string]': StringEmpty256Schema }).describe(
          'The tags assigned to resources.',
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
      type({
        resourceArn: type('string')
          .and(/^arn:(aws[a-zA-Z0-9-]*):emr-containers:.+:(\d{12}):\/virtualclusters\/.+$/)
          .narrow((data, ctx) => [...data].length >= 60 || ctx.mustBe('at least 60 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(String128Schema).array()).and(type('0 <= unknown[] <= 50')),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
