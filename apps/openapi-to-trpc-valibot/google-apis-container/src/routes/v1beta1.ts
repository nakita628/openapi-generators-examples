import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddonsConfigSchema,
  CheckAutopilotCompatibilityResponseSchema,
  ClusterSchema,
  ClusterUpdateSchema,
  ConfidentialNodesSchema,
  EmptySchema,
  FastSocketSchema,
  GcfsConfigSchema,
  GetJSONWebKeysResponseSchema,
  GetOpenIDConfigResponseSchema,
  LinuxNodeConfigSchema,
  ListClustersResponseSchema,
  ListLocationsResponseSchema,
  ListNodePoolsResponseSchema,
  ListOperationsResponseSchema,
  ListUsableSubnetworksResponseSchema,
  MaintenancePolicySchema,
  MasterAuthSchema,
  NetworkPolicySchema,
  NetworkTagsSchema,
  NodeKubeletConfigSchema,
  NodeLabelsSchema,
  NodeManagementSchema,
  NodeNetworkConfigSchema,
  NodePoolAutoscalingSchema,
  NodePoolLoggingConfigSchema,
  NodePoolSchema,
  NodeTaintsSchema,
  OperationSchema,
  QueuedProvisioningSchema,
  ResourceLabelsSchema,
  ResourceManagerTagsSchema,
  ServerConfigSchema,
  UpgradeSettingsSchema,
  VirtualNICSchema,
  WindowsNodeConfigSchema,
  WorkloadMetadataConfigSchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1ProjectsProjectIdZonesZoneClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        parent: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        cluster: v.optional(
          v.pipe(
            ClusterSchema,
            v.description(
              'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
            ),
          ),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(ClusterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1ProjectsProjectIdZonesZoneClustersClusterId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(ClusterUpdateSchema, v.description('Required. A description of the update.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddons: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        addonsConfig: v.optional(
          v.pipe(
            AddonsConfigSchema,
            v.description(
              'Required. The desired configurations for the various addons available to run in the cluster.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbac: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Required. Whether ABAC authorization will be enabled in the cluster.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLogging: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        loggingService: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMaster: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        masterVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoring: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        monitoringService: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        parent: v.optional(v.string()),
      }),
    )
    .output(ListNodePoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePool: v.optional(
          v.pipe(NodePoolSchema, v.description('Required. The node pool to create.')),
        ),
        parent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(NodePoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscaling: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        autoscaling: v.optional(
          v.pipe(
            NodePoolAutoscalingSchema,
            v.description('Required. Autoscaling configuration for the node pool.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagement:
    t.procedure
      .input(
        v.object({
          '$.xgafv': v.optional(v.picklist(['1', '2'])),
          access_token: v.optional(v.string()),
          alt: v.optional(v.picklist(['json', 'media', 'proto'])),
          callback: v.optional(v.string()),
          fields: v.optional(v.string()),
          key: v.optional(v.string()),
          oauth_token: v.optional(v.string()),
          prettyPrint: v.optional(v.boolean()),
          quotaUser: v.optional(v.string()),
          upload_protocol: v.optional(v.string()),
          uploadType: v.optional(v.string()),
          projectId: v.string(),
          zone: v.string(),
          clusterId: v.string(),
          nodePoolId: v.string(),
          management: v.optional(
            v.pipe(
              NodeManagementSchema,
              v.description('Required. NodeManagement configuration for the node pool.'),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
              ),
            ),
          ),
        }),
      )
      .output(OperationSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSize: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
            ),
          ),
        ),
        nodeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Required. The desired node count for the pool.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdate: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        confidentialNodes: v.optional(
          v.pipe(
            ConfidentialNodesSchema,
            v.description(
              'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
            ),
          ),
        ),
        diskSizeGb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
            ),
          ),
        ),
        diskType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
            ),
          ),
        ),
        fastSocket: v.optional(
          v.pipe(
            FastSocketSchema,
            v.description('Enable or disable NCCL fast socket for the node pool.'),
          ),
        ),
        gcfsConfig: v.optional(v.pipe(GcfsConfigSchema, v.description('GCFS config.'))),
        gvnic: v.optional(
          v.pipe(VirtualNICSchema, v.description('Enable or disable gvnic on the node pool.')),
        ),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
            ),
          ),
        ),
        kubeletConfig: v.optional(
          v.pipe(NodeKubeletConfigSchema, v.description('Node kubelet configs.')),
        ),
        labels: v.optional(
          v.pipe(
            NodeLabelsSchema,
            v.description(
              'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
            ),
          ),
        ),
        linuxNodeConfig: v.optional(
          v.pipe(
            LinuxNodeConfigSchema,
            v.description('Parameters that can be configured on Linux nodes.'),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
            ),
          ),
        ),
        loggingConfig: v.optional(
          v.pipe(NodePoolLoggingConfigSchema, v.description('Logging configuration.')),
        ),
        machineType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
            ),
          ),
        ),
        nodeNetworkConfig: v.optional(
          v.pipe(NodeNetworkConfigSchema, v.description('Node network config.')),
        ),
        nodeVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
            ),
          ),
        ),
        queuedProvisioning: v.optional(
          v.pipe(
            QueuedProvisioningSchema,
            v.description('Specifies the configuration of queued provisioning.'),
          ),
        ),
        resourceLabels: v.optional(
          v.pipe(
            ResourceLabelsSchema,
            v.description(
              'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
            ),
          ),
        ),
        resourceManagerTags: v.optional(
          v.pipe(
            ResourceManagerTagsSchema,
            v.description(
              'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            NetworkTagsSchema,
            v.description(
              'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
            ),
          ),
        ),
        taints: v.optional(
          v.pipe(
            NodeTaintsSchema,
            v.description(
              'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
            ),
          ),
        ),
        upgradeSettings: v.optional(
          v.pipe(
            UpgradeSettingsSchema,
            v.description('Upgrade settings control disruption and speed of the upgrade.'),
          ),
        ),
        windowsNodeConfig: v.optional(
          v.pipe(
            WindowsNodeConfigSchema,
            v.description('Parameters that can be configured on Windows nodes.'),
          ),
        ),
        workloadMetadataConfig: v.optional(
          v.pipe(
            WorkloadMetadataConfigSchema,
            v.description('The desired workload metadata config for the node pool.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollback: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
            ),
          ),
        ),
        respectPdb: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        labelFingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        resourceLabels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Required. The labels to set for that cluster.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotation: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        maintenancePolicy: v.optional(
          v.pipe(
            MaintenancePolicySchema,
            v.description(
              'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuth: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME']),
            v.description('Required. The exact form of action to be taken on the master auth.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        update: v.optional(
          v.pipe(MasterAuthSchema, v.description('Required. A description of the update.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        networkPolicy: v.optional(
          v.pipe(
            NetworkPolicySchema,
            v.description('Required. Configuration options for the NetworkPolicy feature.'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotation: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        rotateCredentials: v.optional(
          v.pipe(v.boolean(), v.description('Whether to rotate credentials during IP rotation.')),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        parent: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneOperationsOperationId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        operationId: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        operationId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
            ),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ProjectsProjectIdZonesZoneServerconfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        projectId: v.string(),
        zone: v.string(),
        name: v.optional(v.string()),
      }),
    )
    .output(ServerConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        operationId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        confidentialNodes: v.optional(
          v.pipe(
            ConfidentialNodesSchema,
            v.description(
              'Confidential nodes config. All the nodes in the node pool will be Confidential VM once enabled.',
            ),
          ),
        ),
        diskSizeGb: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
            ),
          ),
        ),
        diskType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
            ),
          ),
        ),
        etag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
            ),
          ),
        ),
        fastSocket: v.optional(
          v.pipe(
            FastSocketSchema,
            v.description('Enable or disable NCCL fast socket for the node pool.'),
          ),
        ),
        gcfsConfig: v.optional(v.pipe(GcfsConfigSchema, v.description('GCFS config.'))),
        gvnic: v.optional(
          v.pipe(VirtualNICSchema, v.description('Enable or disable gvnic on the node pool.')),
        ),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
            ),
          ),
        ),
        kubeletConfig: v.optional(
          v.pipe(NodeKubeletConfigSchema, v.description('Node kubelet configs.')),
        ),
        labels: v.optional(
          v.pipe(
            NodeLabelsSchema,
            v.description(
              'The desired node labels to be applied to all nodes in the node pool. If this field is not present, the labels will not be changed. Otherwise, the existing node labels will be *replaced* with the provided labels.',
            ),
          ),
        ),
        linuxNodeConfig: v.optional(
          v.pipe(
            LinuxNodeConfigSchema,
            v.description('Parameters that can be configured on Linux nodes.'),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
            ),
          ),
        ),
        loggingConfig: v.optional(
          v.pipe(NodePoolLoggingConfigSchema, v.description('Logging configuration.')),
        ),
        machineType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
            ),
          ),
        ),
        nodeNetworkConfig: v.optional(
          v.pipe(NodeNetworkConfigSchema, v.description('Node network config.')),
        ),
        nodePoolId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodeVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        queuedProvisioning: v.optional(
          v.pipe(
            QueuedProvisioningSchema,
            v.description('Specifies the configuration of queued provisioning.'),
          ),
        ),
        resourceLabels: v.optional(
          v.pipe(
            ResourceLabelsSchema,
            v.description(
              'The resource labels for the node pool to use to annotate any related Google Compute Engine resources.',
            ),
          ),
        ),
        resourceManagerTags: v.optional(
          v.pipe(
            ResourceManagerTagsSchema,
            v.description(
              'Desired resource manager tag keys and values to be attached to the nodes for managing Compute Engine firewalls using Network Firewall Policies. Existing tags will be replaced with new values.',
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            NetworkTagsSchema,
            v.description(
              'The desired network tags to be applied to all nodes in the node pool. If this field is not present, the tags will not be changed. Otherwise, the existing network tags will be *replaced* with the provided tags.',
            ),
          ),
        ),
        taints: v.optional(
          v.pipe(
            NodeTaintsSchema,
            v.description(
              'The desired node taints to be applied to all nodes in the node pool. If this field is not present, the taints will not be changed. Otherwise, the existing node taints will be *replaced* with the provided taints.',
            ),
          ),
        ),
        upgradeSettings: v.optional(
          v.pipe(
            UpgradeSettingsSchema,
            v.description('Upgrade settings control disruption and speed of the upgrade.'),
          ),
        ),
        windowsNodeConfig: v.optional(
          v.pipe(
            WindowsNodeConfigSchema,
            v.description('Parameters that can be configured on Windows nodes.'),
          ),
        ),
        workloadMetadataConfig: v.optional(
          v.pipe(
            WorkloadMetadataConfigSchema,
            v.description('The desired workload metadata config for the node pool.'),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(v.string()),
        nodePoolId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameServerConfig: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ServerConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCancel: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        operationId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameCheckAutopilotCompatibility: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(CheckAutopilotCompatibilityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCompleteIpRotation: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCompleteUpgrade: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameRollback: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodePoolId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        respectPdb: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
            ),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetAddons: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        addonsConfig: v.optional(
          v.pipe(
            AddonsConfigSchema,
            v.description(
              'Required. The desired configurations for the various addons available to run in the cluster.',
            ),
          ),
        ),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetAutoscaling: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        autoscaling: v.optional(
          v.pipe(
            NodePoolAutoscalingSchema,
            v.description('Required. Autoscaling configuration for the node pool.'),
          ),
        ),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodePoolId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetLegacyAbac: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Required. Whether ABAC authorization will be enabled in the cluster.'),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetLogging: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        loggingService: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetMaintenancePolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(v.string(), v.description('Required. The name of the cluster to update.')),
        ),
        maintenancePolicy: v.optional(
          v.pipe(
            MaintenancePolicySchema,
            v.description(
              'Required. The maintenance policy to be set for the cluster. An empty field clears the existing maintenance policy.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
            ),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetManagement: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        management: v.optional(
          v.pipe(
            NodeManagementSchema,
            v.description('Required. NodeManagement configuration for the node pool.'),
          ),
        ),
        nodePoolId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetMasterAuth: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME']),
            v.description('Required. The exact form of action to be taken on the master auth.'),
          ),
        ),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        update: v.optional(
          v.pipe(MasterAuthSchema, v.description('Required. A description of the update.')),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetMonitoring: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        monitoringService: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetNetworkPolicy: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        networkPolicy: v.optional(
          v.pipe(
            NetworkPolicySchema,
            v.description('Required. Configuration options for the NetworkPolicy feature.'),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetResourceLabels: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        labelFingerprint: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        resourceLabels: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Required. The labels to set for that cluster.'),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameSetSize: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodeCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Required. The desired node count for the pool.'),
          ),
        ),
        nodePoolId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameStartIpRotation: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        rotateCredentials: v.optional(
          v.pipe(v.boolean(), v.description('Whether to rotate credentials during IP rotation.')),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameUpdateMaster: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        masterVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentWellKnownOpenidConfiguration: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GetOpenIDConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAggregatedUsableSubnetworks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        filter: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListUsableSubnetworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentClusters: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        cluster: v.optional(
          v.pipe(
            ClusterSchema,
            v.description(
              'Required. A [cluster resource](https://cloud.google.com/container-engine/reference/rest/v1beta1/projects.locations.clusters)',
            ),
          ),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentJwks: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(GetJSONWebKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentLocations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNodePools: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        clusterId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListNodePoolsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNodePools: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodePool: v.optional(
          v.pipe(NodePoolSchema, v.description('Required. The node pool to create.')),
        ),
        projectId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        zone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOperations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        parent: v.string(),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
