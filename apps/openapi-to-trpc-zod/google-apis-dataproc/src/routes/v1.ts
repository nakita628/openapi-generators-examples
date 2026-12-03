import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1ProjectsProjectIdRegionsRegionClusters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        filter: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionClusters: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        actionOnFailedPrimaryWorkers: z
          .enum(['FAILURE_ACTION_UNSPECIFIED', 'NO_ACTION', 'DELETE'])
          .exactOptional(),
        requestId: z.string().exactOptional(),
        clusterName: z
          .string()
          .meta({
            description:
              'Required. The cluster name, which must be unique within a project. The name must start with a lowercase letter, and can contain up to 51 lowercase letters, numbers, and hyphens. It cannot end with a hyphen. The name of a deleted cluster can be reused.',
          })
          .exactOptional(),
        clusterUuid: z
          .string()
          .meta({
            description:
              'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
            readOnly: true,
          })
          .exactOptional(),
        config: ClusterConfigSchema.meta({
          description:
            'Optional. The cluster config for a cluster of Compute Engine Instances. Note that Dataproc may set default values, and values may change when clusters are updated.Exactly one of ClusterConfig or VirtualClusterConfig must be specified.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
          })
          .exactOptional(),
        metrics: ClusterMetricsSchema.meta({
          description:
            'Output only. Contains cluster daemon metrics such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
          readOnly: true,
        }).exactOptional(),
        status: ClusterStatusSchema.meta({
          description: 'Output only. Cluster status.',
          readOnly: true,
        }).exactOptional(),
        statusHistory: z
          .array(ClusterStatusSchema)
          .meta({ description: 'Output only. The previous cluster status.', readOnly: true })
          .exactOptional(),
        virtualClusterConfig: VirtualClusterConfigSchema.meta({
          description:
            'Optional. The virtual cluster config is used when creating a Dataproc cluster that does not directly control the underlying compute resources, for example, when creating a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview). Dataproc may set default values, and values may change when clusters are updated. Exactly one of config or virtual_cluster_config must be specified.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRegionsRegionClustersClusterName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
      }),
    )
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdRegionsRegionClustersClusterName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        clusterUuid: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdRegionsRegionClustersClusterName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        gracefulDecommissionTimeout: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        clusterUuid: z
          .string()
          .meta({
            description:
              'Output only. A cluster UUID (Unique Universal Identifier). Dataproc generates this value when it creates the cluster.',
            readOnly: true,
          })
          .exactOptional(),
        config: ClusterConfigSchema.meta({
          description:
            'Optional. The cluster config for a cluster of Compute Engine Instances. Note that Dataproc may set default values, and values may change when clusters are updated.Exactly one of ClusterConfig or VirtualClusterConfig must be specified.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this cluster. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a cluster.',
          })
          .exactOptional(),
        metrics: ClusterMetricsSchema.meta({
          description:
            'Output only. Contains cluster daemon metrics such as HDFS and YARN stats.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
          readOnly: true,
        }).exactOptional(),
        status: ClusterStatusSchema.meta({
          description: 'Output only. Cluster status.',
          readOnly: true,
        }).exactOptional(),
        statusHistory: z
          .array(ClusterStatusSchema)
          .meta({ description: 'Output only. The previous cluster status.', readOnly: true })
          .exactOptional(),
        virtualClusterConfig: VirtualClusterConfigSchema.meta({
          description:
            'Optional. The virtual cluster config is used when creating a Dataproc cluster that does not directly control the underlying compute resources, for example, when creating a Dataproc-on-GKE cluster (https://cloud.google.com/dataproc/docs/guides/dpgke/dataproc-gke-overview). Dataproc may set default values, and values may change when clusters are updated. Exactly one of config or virtual_cluster_config must be specified.',
        }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameDiagnose: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        diagnosisInterval: IntervalSchema.meta({
          description:
            'Optional. Time interval in which diagnosis should be carried out on the cluster.',
        }).exactOptional(),
        job: z
          .string()
          .meta({
            description:
              'Optional. DEPRECATED Specifies the job on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
          })
          .exactOptional(),
        jobs: z
          .array(z.string())
          .meta({
            description:
              'Optional. Specifies a list of jobs on which diagnosis is to be performed. Format: projects/{project}/regions/{region}/jobs/{job}',
          })
          .exactOptional(),
        yarnApplicationId: z
          .string()
          .meta({
            description:
              'Optional. DEPRECATED Specifies the yarn application on which diagnosis is to be performed.',
          })
          .exactOptional(),
        yarnApplicationIds: z
          .array(z.string())
          .meta({
            description:
              'Optional. Specifies a list of yarn applications on which diagnosis is to be performed.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameRepair: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        clusterUuid: z
          .string()
          .meta({
            description:
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
          })
          .exactOptional(),
        gracefulDecommissionTimeout: z
          .string()
          .meta({
            description:
              'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning facilitates the removal of cluster nodes without interrupting jobs in progress. The timeout specifies the amount of time to wait for jobs finish before forcefully removing nodes. The default timeout is 0 for forceful decommissioning, and the maximum timeout period is 1 day. (see JSON Mapping—Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).graceful_decommission_timeout is supported in Dataproc image versions 1.2+.',
          })
          .exactOptional(),
        nodePools: z
          .array(NodePoolSchema)
          .meta({
            description:
              'Optional. Node pools and corresponding repair action to be taken. All node pools should be unique in this request. i.e. Multiple entries for the same node pool id are not allowed.',
          })
          .exactOptional(),
        parentOperationId: z
          .string()
          .meta({
            description:
              'Optional. operation id of the parent operation sending the repair request',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique ID used to identify the request. If the server receives two RepairClusterRequests with the same ID, the second request is ignored, and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStart: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        clusterUuid: z
          .string()
          .meta({
            description:
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique ID used to identify the request. If the server receives two StartClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StartClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionClustersClusterNameStop: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string(),
        clusterUuid: z
          .string()
          .meta({
            description:
              'Optional. Specifying the cluster_uuid means the RPC will fail (with error NOT_FOUND) if a cluster with the specified UUID does not exist.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique ID used to identify the request. If the server receives two StopClusterRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.StopClusterRequest)s with the same id, then the second request will be ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRegionsRegionJobs: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        clusterName: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        jobStateMatcher: z.enum(['ALL', 'ACTIVE', 'NON_ACTIVE']).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdRegionsRegionJobsJobId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        jobId: z.string(),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsProjectIdRegionsRegionJobsJobId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        jobId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1ProjectsProjectIdRegionsRegionJobsJobId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        jobId: z.string(),
        updateMask: z.string().exactOptional(),
        done: z
          .boolean()
          .meta({
            description:
              'Output only. Indicates whether the job is completed. If the value is false, the job is still in progress. If true, the job is completed, and status.state field will indicate if it was successful, failed, or cancelled.',
            readOnly: true,
          })
          .exactOptional(),
        driverControlFilesUri: z
          .string()
          .meta({
            description:
              'Output only. If present, the location of miscellaneous control files which may be used as part of job setup and handling. If not present, control files may be placed in the same location as driver_output_uri.',
            readOnly: true,
          })
          .exactOptional(),
        driverOutputResourceUri: z
          .string()
          .meta({
            description:
              "Output only. A URI pointing to the location of the stdout of the job's driver program.",
            readOnly: true,
          })
          .exactOptional(),
        driverSchedulingConfig: DriverSchedulingConfigSchema.meta({
          description: 'Optional. Driver scheduling configuration.',
        }).exactOptional(),
        hadoopJob: HadoopJobSchema.meta({
          description: 'Optional. Job is a Hadoop job.',
        }).exactOptional(),
        hiveJob: HiveJobSchema.meta({
          description: 'Optional. Job is a Hive job.',
        }).exactOptional(),
        jobUuid: z
          .string()
          .meta({
            description:
              'Output only. A UUID that uniquely identifies a job within the project over time. This is in contrast to a user-settable reference.job_id that may be reused over time.',
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this job. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a job.',
          })
          .exactOptional(),
        pigJob: PigJobSchema.meta({ description: 'Optional. Job is a Pig job.' }).exactOptional(),
        placement: JobPlacementSchema.meta({
          description: 'Required. Job information, including how, when, and where to run the job.',
        }).exactOptional(),
        prestoJob: PrestoJobSchema.meta({
          description: 'Optional. Job is a Presto job.',
        }).exactOptional(),
        pysparkJob: PySparkJobSchema.meta({
          description: 'Optional. Job is a PySpark job.',
        }).exactOptional(),
        reference: JobReferenceSchema.meta({
          description:
            'Optional. The fully qualified reference to the job, which can be used to obtain the equivalent REST path of the job resource. If this property is not specified when a job is created, the server generates a job_id.',
        }).exactOptional(),
        scheduling: JobSchedulingSchema.meta({
          description: 'Optional. Job scheduling configuration.',
        }).exactOptional(),
        sparkJob: SparkJobSchema.meta({
          description: 'Optional. Job is a Spark job.',
        }).exactOptional(),
        sparkRJob: SparkRJobSchema.meta({
          description: 'Optional. Job is a SparkR job.',
        }).exactOptional(),
        sparkSqlJob: SparkSqlJobSchema.meta({
          description: 'Optional. Job is a SparkSql job.',
        }).exactOptional(),
        status: JobStatusSchema.meta({
          description:
            'Output only. The job status. Additional application-specific status information may be contained in the type_job and yarn_applications fields.',
          readOnly: true,
        }).exactOptional(),
        statusHistory: z
          .array(JobStatusSchema)
          .meta({ description: 'Output only. The previous job status.', readOnly: true })
          .exactOptional(),
        trinoJob: TrinoJobSchema.meta({
          description: 'Optional. Job is a Trino job.',
        }).exactOptional(),
        yarnApplications: z
          .array(YarnApplicationSchema)
          .meta({
            description:
              'Output only. The collection of YARN applications spun up by this job.Beta Feature: This report is available for testing purposes only. It may be changed before final release.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionJobsJobIdCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        jobId: z.string(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionJobsSubmit: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        job: JobSchema.meta({ description: 'Required. The job resource.' }).exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdRegionsRegionJobsSubmitAsOperation: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        projectId: z.string(),
        region: z.string(),
        job: JobSchema.meta({ description: 'Required. The job resource.' }).exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique id used to identify the request. If the server receives two SubmitJobRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.SubmitJobRequest)s with the same id, then the second request will be ignored and the first Job created and stored in the backend is returned.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        version: z.int().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(WorkflowTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time template was created.', readOnly: true })
          .exactOptional(),
        dagTimeout: z
          .string()
          .meta({
            description:
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        jobs: z
          .array(OrderedJobSchema)
          .meta({ description: 'Required. The Directed Acyclic Graph of Jobs to submit.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
          })
          .exactOptional(),
        parameters: z
          .array(TemplateParameterSchema)
          .meta({
            description:
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
          })
          .exactOptional(),
        placement: WorkflowTemplatePlacementSchema.meta({
          description: 'Required. WorkflowTemplate scheduling information.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time template was last updated.', readOnly: true })
          .exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        version: z.int().exactOptional(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameCancel: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameInstantiate: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        parameters: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Map from parameter names to values that should be used for those parameters. Values may not exceed 1000 characters.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A tag that prevents multiple concurrent workflow instances with the same tag from running. This mitigates risk of concurrent instances started due to retries.It is recommended to always set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The tag must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'Optional. The version of workflow template to instantiate. If specified, the workflow will be instantiated only if the current version of the workflow template has the supplied version.This option cannot be used to instantiate a previous version of workflow template.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1NameResize: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        gracefulDecommissionTimeout: z
          .string()
          .meta({
            description:
              'Optional. Timeout for graceful YARN decommissioning. Graceful decommissioning (https://cloud.google.com/dataproc/docs/concepts/configuring-clusters/scaling-clusters#graceful_decommissioning) allows the removal of nodes from the Compute Engine node group without interrupting jobs in progress. This timeout specifies how long to wait for jobs in progress to finish before forcefully removing nodes (and potentially interrupting jobs). Default timeout is 0 (for forceful decommission), and the maximum allowed timeout is 1 day. (see JSON representation of Duration (https://developers.google.com/protocol-buffers/docs/proto3#json)).Only supported on Dataproc image versions 1.2 and higher.',
          })
          .exactOptional(),
        requestId: z
          .string()
          .meta({
            description:
              'Optional. A unique ID used to identify the request. If the server receives two ResizeNodeGroupRequest (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#google.cloud.dataproc.v1.ResizeNodeGroupRequests) with the same ID, the second request is ignored and the first google.longrunning.Operation created and stored in the backend is returned.Recommendation: Set this value to a UUID (https://en.wikipedia.org/wiki/Universally_unique_identifier).The ID must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). The maximum length is 40 characters.',
          })
          .exactOptional(),
        size: z
          .int32()
          .meta({
            description:
              'Required. The number of running instances for the node group to maintain. The group adds or removes instances to maintain the number of instances specified by this parameter.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentAutoscalingPolicies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAutoscalingPoliciesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentAutoscalingPolicies: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        basicAlgorithm: BasicAutoscalingAlgorithmSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Required. The policy id.The id must contain only letters (a-z, A-Z), numbers (0-9), underscores (_), and hyphens (-). Cannot begin or end with underscore or hyphen. Must consist of between 3 and 50 characters.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this autoscaling policy. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with an autoscaling policy.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The "resource name" of the autoscaling policy, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/regions/{region}/autoscalingPolicies/{policy_id} For projects.locations.autoscalingPolicies, the resource name of the policy has the following format: projects/{project_id}/locations/{location}/autoscalingPolicies/{policy_id}',
            readOnly: true,
          })
          .exactOptional(),
        secondaryWorkerConfig: InstanceGroupAutoscalingPolicyConfigSchema.meta({
          description: 'Optional. Describes how the autoscaler will operate for secondary workers.',
        }).exactOptional(),
        workerConfig: InstanceGroupAutoscalingPolicyConfigSchema.meta({
          description: 'Required. Describes how the autoscaler will operate for primary workers.',
        }).exactOptional(),
      }),
    )
    .output(AutoscalingPolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentBatches: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListBatchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentBatches: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        batchId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the batch was created.',
            readOnly: true,
          })
          .exactOptional(),
        creator: z
          .string()
          .meta({
            description: 'Output only. The email address of the user who created the batch.',
            readOnly: true,
          })
          .exactOptional(),
        environmentConfig: EnvironmentConfigSchema.meta({
          description: 'Optional. Environment configuration for the batch execution.',
        }).exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this batch. Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). No more than 32 labels can be associated with a batch.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The resource name of the batch.', readOnly: true })
          .exactOptional(),
        operation: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the operation associated with this batch.',
            readOnly: true,
          })
          .exactOptional(),
        pysparkBatch: PySparkBatchSchema.meta({
          description: 'Optional. PySpark batch config.',
        }).exactOptional(),
        runtimeConfig: RuntimeConfigSchema.meta({
          description: 'Optional. Runtime configuration for the batch execution.',
        }).exactOptional(),
        runtimeInfo: RuntimeInfoSchema.meta({
          description: 'Output only. Runtime information about batch execution.',
          readOnly: true,
        }).exactOptional(),
        sparkBatch: SparkBatchSchema.meta({
          description: 'Optional. Spark batch config.',
        }).exactOptional(),
        sparkRBatch: SparkRBatchSchema.meta({
          description: 'Optional. SparkR batch config.',
        }).exactOptional(),
        sparkSqlBatch: SparkSqlBatchSchema.meta({
          description: 'Optional. SparkSql batch config.',
        }).exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'PENDING',
            'RUNNING',
            'CANCELLING',
            'CANCELLED',
            'SUCCEEDED',
            'FAILED',
          ])
          .meta({ description: 'Output only. The state of the batch.', readOnly: true })
          .exactOptional(),
        stateHistory: z
          .array(StateHistorySchema)
          .meta({
            description: 'Output only. Historical state information for the batch.',
            readOnly: true,
          })
          .exactOptional(),
        stateMessage: z
          .string()
          .meta({
            description:
              'Output only. Batch state details, such as a failure description if the state is FAILED.',
            readOnly: true,
          })
          .exactOptional(),
        stateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the batch entered a current state.',
            readOnly: true,
          })
          .exactOptional(),
        uuid: z
          .string()
          .meta({
            description:
              'Output only. A batch UUID (Unique Universal Identifier). The service generates this value when it creates the batch.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentNodeGroups: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        nodeGroupId: z.string().exactOptional(),
        requestId: z.string().exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. Node group labels. Label keys must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). Label values can be empty. If specified, they must consist of from 1 to 63 characters and conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt). The node group must have no more than 32 labelsn.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The Node group resource name (https://aip.dev/122).' })
          .exactOptional(),
        nodeGroupConfig: InstanceGroupConfigSchema.meta({
          description: 'Optional. The node group instance group configuration.',
        }).exactOptional(),
        roles: z
          .array(z.enum(['ROLE_UNSPECIFIED', 'DRIVER']))
          .meta({ description: 'Required. Node group roles.' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentWorkflowTemplates: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListWorkflowTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentWorkflowTemplates: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time template was created.', readOnly: true })
          .exactOptional(),
        dagTimeout: z
          .string()
          .meta({
            description:
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        jobs: z
          .array(OrderedJobSchema)
          .meta({ description: 'Required. The Directed Acyclic Graph of Jobs to submit.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
            readOnly: true,
          })
          .exactOptional(),
        parameters: z
          .array(TemplateParameterSchema)
          .meta({
            description:
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
          })
          .exactOptional(),
        placement: WorkflowTemplatePlacementSchema.meta({
          description: 'Required. WorkflowTemplate scheduling information.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time template was last updated.', readOnly: true })
          .exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
          })
          .exactOptional(),
      }),
    )
    .output(WorkflowTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ParentWorkflowTemplatesInstantiateInline: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        requestId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time template was created.', readOnly: true })
          .exactOptional(),
        dagTimeout: z
          .string()
          .meta({
            description:
              'Optional. Timeout duration for the DAG of jobs, expressed in seconds (see JSON representation of duration (https://developers.google.com/protocol-buffers/docs/proto3#json)). The timeout duration must be from 10 minutes ("600s") to 24 hours ("86400s"). The timer begins when the first job is submitted. If the workflow is running at the end of the timeout period, any remaining jobs are cancelled, the workflow is ended, and if the workflow was running on a managed cluster, the cluster is deleted.',
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        jobs: z
          .array(OrderedJobSchema)
          .meta({ description: 'Required. The Directed Acyclic Graph of Jobs to submit.' })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. The labels to associate with this template. These labels will be propagated to all jobs and clusters created by the workflow instance.Label keys must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).Label values may be empty, but, if present, must contain 1 to 63 characters, and must conform to RFC 1035 (https://www.ietf.org/rfc/rfc1035.txt).No more than 32 labels can be associated with a template.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the workflow template, as described in https://cloud.google.com/apis/design/resource_names. For projects.regions.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/regions/{region}/workflowTemplates/{template_id} For projects.locations.workflowTemplates, the resource name of the template has the following format: projects/{project_id}/locations/{location}/workflowTemplates/{template_id}',
            readOnly: true,
          })
          .exactOptional(),
        parameters: z
          .array(TemplateParameterSchema)
          .meta({
            description:
              'Optional. Template parameters whose values are substituted into the template. Values for parameters must be provided when the template is instantiated.',
          })
          .exactOptional(),
        placement: WorkflowTemplatePlacementSchema.meta({
          description: 'Required. WorkflowTemplate scheduling information.',
        }).exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'Output only. The time template was last updated.', readOnly: true })
          .exactOptional(),
        version: z
          .int32()
          .meta({
            description:
              'Optional. Used to perform a consistent read-modify-write.This field should be left blank for a CreateWorkflowTemplate request. It is required for an UpdateWorkflowTemplate request, and must match the current server version. A typical update template flow would fetch the current template with a GetWorkflowTemplate request, which will return the current template with the version field filled in with the current server version. The user updates other fields in the template, then returns it as part of the UpdateWorkflowTemplate request.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectRegionClusterInjectCredentials: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        project: z.string(),
        region: z.string(),
        cluster: z.string(),
        clusterUuid: z
          .string()
          .meta({ description: 'Required. The cluster UUID.' })
          .exactOptional(),
        credentialsCiphertext: z
          .string()
          .meta({
            description:
              'Required. The encrypted credentials being injected in to the cluster.The client is responsible for encrypting the credentials in a way that is supported by the cluster.A wrapped value is used here so that the actual contents of the encrypted credentials are not written to audit logs.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceGetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        options: GetPolicyOptionsSchema.meta({
          description:
            'OPTIONAL: A GetPolicyOptions object for specifying options to GetIamPolicy.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceSetIamPolicy: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        policy: PolicySchema.meta({
          description:
            'REQUIRED: The complete policy to be applied to the resource. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        }).exactOptional(),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ResourceTestIamPermissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        resource: z.string(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the resource. Permissions with wildcards (such as * or storage.*) are not allowed. For more information see IAM Overview (https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
