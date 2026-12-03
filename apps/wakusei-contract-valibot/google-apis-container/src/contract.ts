import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1beta1ProjectsProjectIdZonesZoneClusters: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
      tags: ['projects'],
      description:
        'Lists all clusters owned by a project in either the specified zone or all zones.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema),
  postV1beta1ProjectsProjectIdZonesZoneClusters: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
      tags: ['projects'],
      description:
        "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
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
        cluster: v.optional(ClusterSchema),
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
    .output(OperationSchema),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterId: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
      tags: ['projects'],
      description: 'Gets the details for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(ClusterSchema),
  putV1beta1ProjectsProjectIdZonesZoneClustersClusterId: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
      tags: ['projects'],
      description: 'Updates the settings for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        update: v.optional(ClusterUpdateSchema),
      }),
    )
    .output(OperationSchema),
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterId: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
      tags: ['projects'],
      description:
        "Deletes the cluster, including the Kubernetes endpoint and all worker nodes. Firewalls and routes that were configured during cluster creation are also deleted. Other Google Compute Engine resources that might be in use by the cluster, such as load balancer resources, are not deleted if they weren't present when the cluster was initially created.",
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddons: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/addons',
      tags: ['projects'],
      description: 'Sets the addons for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        addonsConfig: v.optional(AddonsConfigSchema),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbac: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/legacyAbac',
      tags: ['projects'],
      description: 'Enables or disables the ABAC authorization mechanism on a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocations: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/locations',
      tags: ['projects'],
      description:
        'Sets the locations for a specific cluster. Deprecated. Use [projects.locations.clusters.update](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters/update) instead.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLogging: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/logging',
      tags: ['projects'],
      description: 'Sets the logging service for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMaster: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/master',
      tags: ['projects'],
      description: 'Updates the master for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoring: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/monitoring',
      tags: ['projects'],
      description: 'Sets the monitoring service for a specific cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
      tags: ['projects'],
      description: 'Lists the node pools for a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListNodePoolsResponseSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
      tags: ['projects'],
      description: 'Creates a node pool for a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        nodePool: v.optional(NodePoolSchema),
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
    .output(OperationSchema),
  getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
      tags: ['projects'],
      description: 'Retrieves the requested node pool.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(NodePoolSchema),
  deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
      tags: ['projects'],
      description: 'Deletes a node pool from a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscaling: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/autoscaling',
      tags: ['projects'],
      description: 'Sets the autoscaling settings of a specific node pool.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
        autoscaling: v.optional(NodePoolAutoscalingSchema),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagement: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setManagement',
      tags: ['projects'],
      description: 'Sets the NodeManagement options for a node pool.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
        management: v.optional(NodeManagementSchema),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSize: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setSize',
      tags: ['projects'],
      description:
        'SetNodePoolSizeRequest sets the size of a node pool. The new size will be used for all replicas, including future replicas created by modifying NodePool.locations.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdate: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/update',
      tags: ['projects'],
      description: 'Updates the version and/or image type of a specific node pool.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
        confidentialNodes: v.optional(ConfidentialNodesSchema),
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
        fastSocket: v.optional(FastSocketSchema),
        gcfsConfig: v.optional(GcfsConfigSchema),
        gvnic: v.optional(VirtualNICSchema),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
            ),
          ),
        ),
        kubeletConfig: v.optional(NodeKubeletConfigSchema),
        labels: v.optional(NodeLabelsSchema),
        linuxNodeConfig: v.optional(LinuxNodeConfigSchema),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
            ),
          ),
        ),
        loggingConfig: v.optional(NodePoolLoggingConfigSchema),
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
        nodeNetworkConfig: v.optional(NodeNetworkConfigSchema),
        nodeVersion: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
            ),
          ),
        ),
        queuedProvisioning: v.optional(QueuedProvisioningSchema),
        resourceLabels: v.optional(ResourceLabelsSchema),
        resourceManagerTags: v.optional(ResourceManagerTagsSchema),
        tags: v.optional(NetworkTagsSchema),
        taints: v.optional(NodeTaintsSchema),
        upgradeSettings: v.optional(UpgradeSettingsSchema),
        windowsNodeConfig: v.optional(WindowsNodeConfigSchema),
        workloadMetadataConfig: v.optional(WorkloadMetadataConfigSchema),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollback: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}:rollback',
      tags: ['projects'],
      description:
        'Rolls back a previously Aborted or Failed NodePool upgrade. This makes no changes if the last upgrade successfully completed.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
        nodePoolId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabels: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/resourceLabels',
      tags: ['projects'],
      description: 'Sets labels on a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotation: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:completeIpRotation',
      tags: ['projects'],
      description: 'Completes master IP rotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setMaintenancePolicy',
      tags: ['projects'],
      description: 'Sets the maintenance policy for a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        maintenancePolicy: v.optional(MaintenancePolicySchema),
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
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuth: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setMasterAuth',
      tags: ['projects'],
      description:
        'Sets master auth materials. Currently supports changing the admin password or a specific cluster, either via password generation or explicitly setting the password.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        update: v.optional(MasterAuthSchema),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setNetworkPolicy',
      tags: ['projects'],
      description: 'Enables or disables Network Policy for a cluster.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
            ),
          ),
        ),
        networkPolicy: v.optional(NetworkPolicySchema),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotation: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:startIpRotation',
      tags: ['projects'],
      description: 'Starts master IP rotation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        clusterId: v.string(),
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
    .output(OperationSchema),
  getV1beta1ProjectsProjectIdZonesZoneOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/operations',
      tags: ['projects'],
      description: 'Lists all operations in a project in the specified zone or all zones.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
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
        parent: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema),
  getV1beta1ProjectsProjectIdZonesZoneOperationsOperationId: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}',
      tags: ['projects'],
      description: 'Gets the specified operation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        operationId: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}:cancel',
      tags: ['projects'],
      description: 'Cancels the specified operation.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
        operationId: v.string(),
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
    .output(EmptySchema),
  getV1beta1ProjectsProjectIdZonesZoneServerconfig: oc
    .route({
      method: 'GET',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/serverconfig',
      tags: ['projects'],
      description: 'Returns configuration info about the Google Kubernetes Engine service.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        projectId: v.string(),
        zone: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(ServerConfigSchema),
  getV1beta1Name: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Gets the specified operation.',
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
        operationId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  putV1beta1Name: oc
    .route({
      method: 'PUT',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Updates the version and/or image type of a specific node pool.',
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
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        confidentialNodes: v.optional(ConfidentialNodesSchema),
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
        fastSocket: v.optional(FastSocketSchema),
        gcfsConfig: v.optional(GcfsConfigSchema),
        gvnic: v.optional(VirtualNICSchema),
        imageType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
            ),
          ),
        ),
        kubeletConfig: v.optional(NodeKubeletConfigSchema),
        labels: v.optional(NodeLabelsSchema),
        linuxNodeConfig: v.optional(LinuxNodeConfigSchema),
        locations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
            ),
          ),
        ),
        loggingConfig: v.optional(NodePoolLoggingConfigSchema),
        machineType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
            ),
          ),
        ),
        nodeNetworkConfig: v.optional(NodeNetworkConfigSchema),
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
        queuedProvisioning: v.optional(QueuedProvisioningSchema),
        resourceLabels: v.optional(ResourceLabelsSchema),
        resourceManagerTags: v.optional(ResourceManagerTagsSchema),
        tags: v.optional(NetworkTagsSchema),
        taints: v.optional(NodeTaintsSchema),
        upgradeSettings: v.optional(UpgradeSettingsSchema),
        windowsNodeConfig: v.optional(WindowsNodeConfigSchema),
        workloadMetadataConfig: v.optional(WorkloadMetadataConfigSchema),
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
    .output(OperationSchema),
  deleteV1beta1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1beta1/{name}',
      tags: ['projects'],
      description: 'Deletes a node pool from a cluster.',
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
        clusterId: v.optional(v.string()),
        nodePoolId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(OperationSchema),
  getV1beta1NameServerConfig: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}/serverConfig',
      tags: ['projects'],
      description: 'Returns configuration info about the Google Kubernetes Engine service.',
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
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ServerConfigSchema),
  postV1beta1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:cancel',
      tags: ['projects'],
      description: 'Cancels the specified operation.',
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
    .output(EmptySchema),
  getV1beta1NameCheckAutopilotCompatibility: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{name}:checkAutopilotCompatibility',
      tags: ['projects'],
      description:
        'Checks the cluster compatibility with Autopilot mode, and returns a list of compatibility issues.',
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
    .output(CheckAutopilotCompatibilityResponseSchema),
  postV1beta1NameCompleteIpRotation: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:completeIpRotation',
      tags: ['projects'],
      description: 'Completes master IP rotation.',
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
    .output(OperationSchema),
  postV1beta1NameCompleteUpgrade: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:completeUpgrade',
      tags: ['projects'],
      description: 'CompleteNodePoolUpgrade will signal an on-going node pool upgrade to complete.',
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
  postV1beta1NameRollback: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:rollback',
      tags: ['projects'],
      description:
        'Rolls back a previously Aborted or Failed NodePool upgrade. This makes no changes if the last upgrade successfully completed.',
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
    .output(OperationSchema),
  postV1beta1NameSetAddons: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setAddons',
      tags: ['projects'],
      description: 'Sets the addons for a specific cluster.',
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
        addonsConfig: v.optional(AddonsConfigSchema),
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
    .output(OperationSchema),
  postV1beta1NameSetAutoscaling: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setAutoscaling',
      tags: ['projects'],
      description: 'Sets the autoscaling settings of a specific node pool.',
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
        autoscaling: v.optional(NodePoolAutoscalingSchema),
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
    .output(OperationSchema),
  postV1beta1NameSetLegacyAbac: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setLegacyAbac',
      tags: ['projects'],
      description: 'Enables or disables the ABAC authorization mechanism on a cluster.',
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
    .output(OperationSchema),
  postV1beta1NameSetLocations: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setLocations',
      tags: ['projects'],
      description:
        'Sets the locations for a specific cluster. Deprecated. Use [projects.locations.clusters.update](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters/update) instead.',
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
    .output(OperationSchema),
  postV1beta1NameSetLogging: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setLogging',
      tags: ['projects'],
      description: 'Sets the logging service for a specific cluster.',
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
    .output(OperationSchema),
  postV1beta1NameSetMaintenancePolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setMaintenancePolicy',
      tags: ['projects'],
      description: 'Sets the maintenance policy for a cluster.',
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
        clusterId: v.optional(
          v.pipe(v.string(), v.description('Required. The name of the cluster to update.')),
        ),
        maintenancePolicy: v.optional(MaintenancePolicySchema),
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
    .output(OperationSchema),
  postV1beta1NameSetManagement: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setManagement',
      tags: ['projects'],
      description: 'Sets the NodeManagement options for a node pool.',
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
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        management: v.optional(NodeManagementSchema),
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
    .output(OperationSchema),
  postV1beta1NameSetMasterAuth: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setMasterAuth',
      tags: ['projects'],
      description:
        'Sets master auth materials. Currently supports changing the admin password or a specific cluster, either via password generation or explicitly setting the password.',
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
        update: v.optional(MasterAuthSchema),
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
    .output(OperationSchema),
  postV1beta1NameSetMonitoring: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setMonitoring',
      tags: ['projects'],
      description: 'Sets the monitoring service for a specific cluster.',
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
    .output(OperationSchema),
  postV1beta1NameSetNetworkPolicy: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setNetworkPolicy',
      tags: ['projects'],
      description: 'Enables or disables Network Policy for a cluster.',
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
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        networkPolicy: v.optional(NetworkPolicySchema),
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
    .output(OperationSchema),
  postV1beta1NameSetResourceLabels: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setResourceLabels',
      tags: ['projects'],
      description: 'Sets labels on a cluster.',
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
    .output(OperationSchema),
  postV1beta1NameSetSize: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:setSize',
      tags: ['projects'],
      description:
        'SetNodePoolSizeRequest sets the size of a node pool. The new size will be used for all replicas, including future replicas created by modifying NodePool.locations.',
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
    .output(OperationSchema),
  postV1beta1NameStartIpRotation: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:startIpRotation',
      tags: ['projects'],
      description: 'Starts master IP rotation.',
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
    .output(OperationSchema),
  postV1beta1NameUpdateMaster: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{name}:updateMaster',
      tags: ['projects'],
      description: 'Updates the master for a specific cluster.',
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
    .output(OperationSchema),
  getV1beta1ParentWellKnownOpenidConfiguration: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/.well-known/openid-configuration',
      tags: ['projects'],
      description:
        'Gets the OIDC discovery document for the cluster. See the [OpenID Connect Discovery 1.0 specification](https://openid.net/specs/openid-connect-discovery-1_0.html) for details.',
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
      }),
    )
    .output(GetOpenIDConfigResponseSchema),
  getV1beta1ParentAggregatedUsableSubnetworks: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/aggregated/usableSubnetworks',
      tags: ['projects'],
      description: 'Lists subnetworks that can be used for creating clusters in a project.',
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
    .output(ListUsableSubnetworksResponseSchema),
  getV1beta1ParentClusters: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/clusters',
      tags: ['projects'],
      description:
        'Lists all clusters owned by a project in either the specified zone or all zones.',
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
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListClustersResponseSchema),
  postV1beta1ParentClusters: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/clusters',
      tags: ['projects'],
      description:
        "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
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
        cluster: v.optional(ClusterSchema),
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
    .output(OperationSchema),
  getV1beta1ParentJwks: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/jwks',
      tags: ['projects'],
      description: 'Gets the public component of the cluster signing keys in JSON Web Key format.',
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
      }),
    )
    .output(GetJSONWebKeysResponseSchema),
  getV1beta1ParentLocations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/locations',
      tags: ['projects'],
      description: 'Fetches locations that offer Google Kubernetes Engine.',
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
      }),
    )
    .output(ListLocationsResponseSchema),
  getV1beta1ParentNodePools: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/nodePools',
      tags: ['projects'],
      description: 'Lists the node pools for a cluster.',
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
        clusterId: v.optional(v.string()),
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListNodePoolsResponseSchema),
  postV1beta1ParentNodePools: oc
    .route({
      method: 'POST',
      path: '/v1beta1/{parent}/nodePools',
      tags: ['projects'],
      description: 'Creates a node pool for a cluster.',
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
        clusterId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        nodePool: v.optional(NodePoolSchema),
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
    .output(OperationSchema),
  getV1beta1ParentOperations: oc
    .route({
      method: 'GET',
      path: '/v1beta1/{parent}/operations',
      tags: ['projects'],
      description: 'Lists all operations in a project in the specified zone or all zones.',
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
        projectId: v.optional(v.string()),
        zone: v.optional(v.string()),
      }),
    )
    .output(ListOperationsResponseSchema),
}
