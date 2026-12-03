import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AutoscalingPolicySchema,
  BasicAutoscalingAlgorithmSchema,
  ClusterConfigSchema,
  ClusterMetricsSchema,
  ClusterSchema,
  ClusterStatusSchema,
  DriverSchedulingConfigSchema,
  EmptySchema,
  EnvironmentConfigSchema,
  GetPolicyOptionsSchema,
  HadoopJobSchema,
  HiveJobSchema,
  InstanceGroupAutoscalingPolicyConfigSchema,
  InstanceGroupConfigSchema,
  IntervalSchema,
  JobPlacementSchema,
  JobReferenceSchema,
  JobSchedulingSchema,
  JobSchema,
  JobStatusSchema,
  ListAutoscalingPoliciesResponseSchema,
  ListBatchesResponseSchema,
  ListClustersResponseSchema,
  ListJobsResponseSchema,
  ListWorkflowTemplatesResponseSchema,
  NodePoolSchema,
  OperationSchema,
  OrderedJobSchema,
  PigJobSchema,
  PolicySchema,
  PrestoJobSchema,
  PySparkBatchSchema,
  PySparkJobSchema,
  RuntimeConfigSchema,
  RuntimeInfoSchema,
  SparkBatchSchema,
  SparkJobSchema,
  SparkRBatchSchema,
  SparkRJobSchema,
  SparkSqlBatchSchema,
  SparkSqlJobSchema,
  StateHistorySchema,
  TemplateParameterSchema,
  TestIamPermissionsResponseSchema,
  TrinoJobSchema,
  VirtualClusterConfigSchema,
  WorkflowTemplatePlacementSchema,
  WorkflowTemplateSchema,
  YarnApplicationSchema,
} from './components'

export const contract = {
  getV1ProjectsProjectIdRegionsRegionClusters: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{projectId}/regions/{region}/clusters',
      tags: ['projects'],
      description: 'Lists all regions/{region}/clusters in a project alphabetically.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema),
  postV1ProjectsProjectIdRegionsRegionClusters: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/clusters',
      tags: ['projects'],
      description:
        'Creates a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        actionOnFailedPrimaryWorkers: v.optional(
          v.picklist(['FAILURE_ACTION_UNSPECIFIED', 'NO_ACTION', 'DELETE']),
        ),
        requestId: v.optional(v.string()),
        clusterName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
            ),
          ),
        ),
        clusterUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        config: v.optional(ClusterConfigSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
            ),
          ),
        ),
        metrics: v.optional(ClusterMetricsSchema),
        status: v.optional(ClusterStatusSchema),
        statusHistory: v.optional(
          v.pipe(
            v.array(ClusterStatusSchema),
            v.description('Output only. The previous cluster status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        virtualClusterConfig: v.optional(VirtualClusterConfigSchema),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectIdRegionsRegionClustersClusterName: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}',
      tags: ['projects'],
      description: 'Gets the resource representation for a cluster in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(ClusterSchema),
  deleteV1ProjectsProjectIdRegionsRegionClustersClusterName: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}',
      tags: ['projects'],
      description:
        'Deletes a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterUuid: v.optional(v.string()),
        requestId: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  patchV1ProjectsProjectIdRegionsRegionClustersClusterName: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}',
      tags: ['projects'],
      description:
        'Updates a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata). The cluster must be in a RUNNING state or an error is returned.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        gracefulDecommissionTimeout: v.optional(v.string()),
        requestId: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        clusterUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        config: v.optional(ClusterConfigSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
            ),
          ),
        ),
        metrics: v.optional(ClusterMetricsSchema),
        status: v.optional(ClusterStatusSchema),
        statusHistory: v.optional(
          v.pipe(
            v.array(ClusterStatusSchema),
            v.description('Output only. The previous cluster status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        virtualClusterConfig: v.optional(VirtualClusterConfigSchema),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnose: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}:diagnose',
      tags: ['projects'],
      description:
        'Gets cluster diagnostic information. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata). After the operation completes, Operation.response contains DiagnoseClusterResults (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#diagnoseclusterresults).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        diagnosisInterval: v.optional(IntervalSchema),
        job: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
            ),
          ),
        ),
        jobs: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
            ),
          ),
        ),
        yarnApplicationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
            ),
          ),
        ),
        yarnApplicationIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepair: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}:repair',
      tags: ['projects'],
      description: 'Repairs a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
            ),
          ),
        ),
        gracefulDecommissionTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
            ),
          ),
        ),
        nodePools: v.optional(
          v.pipe(
            v.array(NodePoolSchema),
            v.description(
              'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
            ),
          ),
        ),
        parentOperationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. operation id of the parent operation sending the repair request',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStart: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}:start',
      tags: ['projects'],
      description: 'Starts a cluster in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStop: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/clusters/{clusterName}:stop',
      tags: ['projects'],
      description: 'Stops a cluster in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        clusterName: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ProjectsProjectIdRegionsRegionJobs: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{projectId}/regions/{region}/jobs',
      tags: ['projects'],
      description: 'Lists regions/{region}/jobs in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterName: v.optional(v.string()),
        filter: v.optional(v.string()),
        jobStateMatcher: v.optional(v.picklist(['ALL', 'ACTIVE', 'NON_ACTIVE'])),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListJobsResponseSchema),
  getV1ProjectsProjectIdRegionsRegionJobsJobId: oc
    .route({
      method: 'GET',
      path: '/v1/projects/{projectId}/regions/{region}/jobs/{jobId}',
      tags: ['projects'],
      description: 'Gets the resource representation for a job in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(JobSchema),
  deleteV1ProjectsProjectIdRegionsRegionJobsJobId: oc
    .route({
      method: 'DELETE',
      path: '/v1/projects/{projectId}/regions/{region}/jobs/{jobId}',
      tags: ['projects'],
      description:
        'Deletes the job from the project. If the job is active, the delete fails, and the response returns FAILED_PRECONDITION.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  patchV1ProjectsProjectIdRegionsRegionJobsJobId: oc
    .route({
      method: 'PATCH',
      path: '/v1/projects/{projectId}/regions/{region}/jobs/{jobId}',
      tags: ['projects'],
      description: 'Updates a job in a project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        done: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        driverControlFilesUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        driverOutputResourceUri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Output only. A URI pointing to the location of the stdout of the job's driver program.",
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        driverSchedulingConfig: v.optional(DriverSchedulingConfigSchema),
        hadoopJob: v.optional(HadoopJobSchema),
        hiveJob: v.optional(HiveJobSchema),
        jobUuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
            ),
          ),
        ),
        pigJob: v.optional(PigJobSchema),
        placement: v.optional(JobPlacementSchema),
        prestoJob: v.optional(PrestoJobSchema),
        pysparkJob: v.optional(PySparkJobSchema),
        reference: v.optional(JobReferenceSchema),
        scheduling: v.optional(JobSchedulingSchema),
        sparkJob: v.optional(SparkJobSchema),
        sparkRJob: v.optional(SparkRJobSchema),
        sparkSqlJob: v.optional(SparkSqlJobSchema),
        status: v.optional(JobStatusSchema),
        statusHistory: v.optional(
          v.pipe(
            v.array(JobStatusSchema),
            v.description('Output only. The previous job status.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        trinoJob: v.optional(TrinoJobSchema),
        yarnApplications: v.optional(
          v.pipe(
            v.array(YarnApplicationSchema),
            v.description(
              'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(JobSchema),
  postV1ProjectsProjectIdRegionsRegionJobsJobIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/jobs/{jobId}:cancel',
      tags: ['projects'],
      description:
        'Starts a job cancellation request. To access the job resource after cancellation, call regions/{region}/jobs.list (https://cloud.google.com/dataproc/docs/reference/rest/v1/projects.regions.jobs/list) or regions/{region}/jobs.get (https://cloud.google.com/dataproc/docs/reference/rest/v1/projects.regions.jobs/get).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        jobId: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(JobSchema),
  postV1ProjectsProjectIdRegionsRegionJobsSubmit: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/jobs:submit',
      tags: ['projects'],
      description: 'Submits a job to a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        job: v.optional(JobSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
      }),
    )
    .output(JobSchema),
  postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperation: oc
    .route({
      method: 'POST',
      path: '/v1/projects/{projectId}/regions/{region}/jobs:submitAsOperation',
      tags: ['projects'],
      description: 'Submits job to a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        region: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        job: v.optional(JobSchema),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Retrieves the latest workflow template.Can retrieve previously instantiated template by specifying optional version parameter.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(WorkflowTemplateSchema),
  putV1Name: oc
    .route({
      method: 'PUT',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates (replaces) workflow template. The updated template must contain version that matches the current server version.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dagTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        jobs: v.optional(
          v.pipe(
            v.array(OrderedJobSchema),
            v.description('Required. The Directed Acyclic Graph of Jobs to submit.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
            ),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.array(TemplateParameterSchema),
            v.description(
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
            ),
          ),
        ),
        placement: v.optional(WorkflowTemplatePlacementSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowTemplateSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a workflow template. It does not cancel in-progress workflows.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        version: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(EmptySchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns google.rpc.Code.UNIMPLEMENTED. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to Code.CANCELLED.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
  postV1NameInstantiate: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:instantiate',
      tags: ['projects'],
      description:
        'Instantiates a template and begins execution.The returned Operation can be used to track execution of workflow by polling operations.get. The Operation will complete when entire workflow is finished.The running workflow can be aborted via operations.cancel. This will cause any inflight jobs to be cancelled and workflow-owned clusters to be deleted.The Operation.metadata will be WorkflowMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#workflowmetadata). Also see Using WorkflowMetadata (https://cloud.google.com/dataproc/docs/concepts/workflows/debugging#using_workflowmetadata).On successful completion, Operation.response will be Empty.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parameters: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1NameResize: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:resize',
      tags: ['projects'],
      description:
        'Resizes a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        gracefulDecommissionTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
            ),
          ),
        ),
        requestId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ParentAutoscalingPolicies: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/autoscalingPolicies',
      tags: ['projects'],
      description: 'Lists autoscaling policies in the project.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAutoscalingPoliciesResponseSchema),
  postV1ParentAutoscalingPolicies: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/autoscalingPolicies',
      tags: ['projects'],
      description: 'Creates new autoscaling policy.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        basicAlgorithm: v.optional(BasicAutoscalingAlgorithmSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        secondaryWorkerConfig: v.optional(InstanceGroupAutoscalingPolicyConfigSchema),
        workerConfig: v.optional(InstanceGroupAutoscalingPolicyConfigSchema),
      }),
    )
    .output(AutoscalingPolicySchema),
  getV1ParentBatches: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/batches',
      tags: ['projects'],
      description: 'Lists batch workloads.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListBatchesResponseSchema),
  postV1ParentBatches: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/batches',
      tags: ['projects'],
      description: 'Creates a batch workload that executes asynchronously.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        batchId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the batch was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The email address of the user who created the batch.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        environmentConfig: v.optional(EnvironmentConfigSchema),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The resource name of the batch.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        operation: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the operation associated with this batch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        pysparkBatch: v.optional(PySparkBatchSchema),
        runtimeConfig: v.optional(RuntimeConfigSchema),
        runtimeInfo: v.optional(RuntimeInfoSchema),
        sparkBatch: v.optional(SparkBatchSchema),
        sparkRBatch: v.optional(SparkRBatchSchema),
        sparkSqlBatch: v.optional(SparkSqlBatchSchema),
        state: v.optional(
          v.pipe(
            v.picklist([
              'STATE_UNSPECIFIED',
              'PENDING',
              'RUNNING',
              'CANCELLING',
              'CANCELLED',
              'SUCCEEDED',
              'FAILED',
            ]),
            v.description('Output only. The state of the batch.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateHistory: v.optional(
          v.pipe(
            v.array(StateHistorySchema),
            v.description('Output only. Historical state information for the batch.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateMessage: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. Batch state details, such as a failure description if the state is FAILED.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        stateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the batch entered a current state.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uuid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ParentNodeGroups: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/nodeGroups',
      tags: ['projects'],
      description:
        'Creates a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        nodeGroupId: v.optional(v.string()),
        requestId: v.optional(v.string()),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The Node group resource name (https://aip.dev/122).')),
        ),
        nodeGroupConfig: v.optional(InstanceGroupConfigSchema),
        roles: v.optional(
          v.pipe(
            v.array(v.picklist(['ROLE_UNSPECIFIED', 'DRIVER'])),
            v.description('Required. Node group roles.'),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  getV1ParentWorkflowTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/workflowTemplates',
      tags: ['projects'],
      description: 'Lists workflows that match the specified filter in the request.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListWorkflowTemplatesResponseSchema),
  postV1ParentWorkflowTemplates: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/workflowTemplates',
      tags: ['projects'],
      description: 'Creates new workflow template.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dagTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        jobs: v.optional(
          v.pipe(
            v.array(OrderedJobSchema),
            v.description('Required. The Directed Acyclic Graph of Jobs to submit.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.array(TemplateParameterSchema),
            v.description(
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
            ),
          ),
        ),
        placement: v.optional(WorkflowTemplatePlacementSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
            ),
          ),
        ),
      }),
    )
    .output(WorkflowTemplateSchema),
  postV1ParentWorkflowTemplatesInstantiateInline: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/workflowTemplates:instantiateInline',
      tags: ['projects'],
      description:
        'Instantiates a template and begins execution.This method is equivalent to executing the sequence CreateWorkflowTemplate, InstantiateWorkflowTemplate, DeleteWorkflowTemplate.The returned Operation can be used to track execution of workflow by polling operations.get. The Operation will complete when entire workflow is finished.The running workflow can be aborted via operations.cancel. This will cause any inflight jobs to be cancelled and workflow-owned clusters to be deleted.The Operation.metadata will be WorkflowMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#workflowmetadata). Also see Using WorkflowMetadata (https://cloud.google.com/dataproc/docs/concepts/workflows/debugging#using_workflowmetadata).On successful completion, Operation.response will be Empty.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        requestId: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        dagTimeout: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
            ),
          ),
        ),
        id: v.optional(v.string()),
        jobs: v.optional(
          v.pipe(
            v.array(OrderedJobSchema),
            v.description('Required. The Directed Acyclic Graph of Jobs to submit.'),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        parameters: v.optional(
          v.pipe(
            v.array(TemplateParameterSchema),
            v.description(
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
            ),
          ),
        ),
        placement: v.optional(WorkflowTemplatePlacementSchema),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time template was last updated.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        version: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ProjectRegionClusterInjectCredentials: oc
    .route({
      method: 'POST',
      path: '/v1/{project}/{region}/{cluster}:injectCredentials',
      tags: ['projects'],
      description:
        'Inject encrypted credentials into all of the VMs in a cluster.The target cluster must be a personal auth cluster assigned to the user who is issuing the RPC.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        project: v.string(),
        region: v.string(),
        cluster: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        clusterUuid: v.optional(v.pipe(v.string(), v.description('Required. The cluster UUID.'))),
        credentialsCiphertext: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema),
  postV1ResourceGetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        options: v.optional(GetPolicyOptionsSchema),
      }),
    )
    .output(PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy.Can return NOT_FOUND, INVALID_ARGUMENT, and PERMISSION_DENIED errors.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        policy: v.optional(PolicySchema),
      }),
    )
    .output(PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a NOT_FOUND error.Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        resource: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        permissions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
            ),
          ),
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema),
}
