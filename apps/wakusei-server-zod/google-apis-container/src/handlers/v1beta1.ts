import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getV1beta1ProjectsProjectIdZonesZoneClusters = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
    tags: ['projects'],
    description: 'Lists all clusters owned by a project in either the specified zone or all zones.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      parent: z.string().exactOptional(),
    }),
  )
  .output(ListClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClusters = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters',
    tags: ['projects'],
    description:
      "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cluster: ClusterSchema.exactOptional(),
      parent: z
        .string()
        .meta({
          description:
            'The parent (project and location) where the cluster will be created. Specified in the format `projects/*/locations/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterId = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    tags: ['projects'],
    description: 'Gets the details for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1ProjectsProjectIdZonesZoneClustersClusterId = os
  .route({
    method: 'PUT',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    tags: ['projects'],
    description: 'Updates the settings for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
      update: ClusterUpdateSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterId = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}',
    tags: ['projects'],
    description:
      "Deletes the cluster, including the Kubernetes endpoint and all worker nodes. Firewalls and routes that were configured during cluster creation are also deleted. Other Google Compute Engine resources that might be in use by the cluster, such as load balancer resources, are not deleted if they weren't present when the cluster was initially created.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdAddons = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/addons',
    tags: ['projects'],
    description: 'Sets the addons for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      addonsConfig: AddonsConfigSchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to set addons. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLegacyAbac = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/legacyAbac',
    tags: ['projects'],
    description: 'Enables or disables the ABAC authorization mechanism on a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description: 'Required. Whether ABAC authorization will be enabled in the cluster.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to set legacy abac. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLocations = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/locations',
    tags: ['projects'],
    description:
      'Sets the locations for a specific cluster. Deprecated. Use [projects.locations.clusters.update](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters/update) instead.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      locations: z
        .array(z.string())
        .meta({
          description:
            "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to set locations. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdLogging = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/logging',
    tags: ['projects'],
    description: 'Sets the logging service for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      loggingService: z
        .string()
        .meta({
          description:
            'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to set logging. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMaster = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/master',
    tags: ['projects'],
    description: 'Updates the master for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      masterVersion: z
        .string()
        .meta({
          description:
            'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to update. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdMonitoring = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/monitoring',
    tags: ['projects'],
    description: 'Sets the monitoring service for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      monitoringService: z
        .string()
        .meta({
          description:
            'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to set monitoring. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
    tags: ['projects'],
    description: 'Lists the node pools for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      parent: z.string().exactOptional(),
    }),
  )
  .output(ListNodePoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePools = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools',
    tags: ['projects'],
    description: 'Creates a node pool for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      nodePool: NodePoolSchema.exactOptional(),
      parent: z
        .string()
        .meta({
          description:
            'The parent (project, location, cluster name) where the node pool will be created. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
    tags: ['projects'],
    description: 'Retrieves the requested node pool.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(NodePoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolId = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}',
    tags: ['projects'],
    description: 'Deletes a node pool from a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdAutoscaling =
  os
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/autoscaling',
      tags: ['projects'],
      description: 'Sets the autoscaling settings of a specific node pool.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        zone: z.string(),
        clusterId: z.string(),
        nodePoolId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        autoscaling: NodePoolAutoscalingSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name (project, location, cluster, node pool) of the node pool to set autoscaler settings. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetManagement =
  os
    .route({
      method: 'POST',
      path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setManagement',
      tags: ['projects'],
      description: 'Sets the NodeManagement options for a node pool.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        projectId: z.string(),
        zone: z.string(),
        clusterId: z.string(),
        nodePoolId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        management: NodeManagementSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name (project, location, cluster, node pool id) of the node pool to set management properties. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdSetSize = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/setSize',
    tags: ['projects'],
    description:
      'SetNodePoolSizeRequest sets the size of a node pool. The new size will be used for all replicas, including future replicas created by modifying NodePool.locations.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster, node pool id) of the node pool to set size. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        })
        .exactOptional(),
      nodeCount: z
        .int32()
        .meta({ description: 'Required. The desired node count for the pool.' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdUpdate = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}/update',
    tags: ['projects'],
    description: 'Updates the version and/or image type of a specific node pool.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      confidentialNodes: ConfidentialNodesSchema.exactOptional(),
      diskSizeGb: z
        .string()
        .meta({
          description:
            'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
        })
        .exactOptional(),
      diskType: z
        .string()
        .meta({
          description:
            'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
        })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
        })
        .exactOptional(),
      fastSocket: FastSocketSchema.exactOptional(),
      gcfsConfig: GcfsConfigSchema.exactOptional(),
      gvnic: VirtualNICSchema.exactOptional(),
      imageType: z
        .string()
        .meta({
          description:
            'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
        })
        .exactOptional(),
      kubeletConfig: NodeKubeletConfigSchema.exactOptional(),
      labels: NodeLabelsSchema.exactOptional(),
      linuxNodeConfig: LinuxNodeConfigSchema.exactOptional(),
      locations: z
        .array(z.string())
        .meta({
          description:
            "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
        })
        .exactOptional(),
      loggingConfig: NodePoolLoggingConfigSchema.exactOptional(),
      machineType: z
        .string()
        .meta({
          description:
            'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster, node pool) of the node pool to update. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        })
        .exactOptional(),
      nodeNetworkConfig: NodeNetworkConfigSchema.exactOptional(),
      nodeVersion: z
        .string()
        .meta({
          description:
            'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
        })
        .exactOptional(),
      queuedProvisioning: QueuedProvisioningSchema.exactOptional(),
      resourceLabels: ResourceLabelsSchema.exactOptional(),
      resourceManagerTags: ResourceManagerTagsSchema.exactOptional(),
      tags: NetworkTagsSchema.exactOptional(),
      taints: NodeTaintsSchema.exactOptional(),
      upgradeSettings: UpgradeSettingsSchema.exactOptional(),
      windowsNodeConfig: WindowsNodeConfigSchema.exactOptional(),
      workloadMetadataConfig: WorkloadMetadataConfigSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdNodePoolsNodePoolIdRollback = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/nodePools/{nodePoolId}:rollback',
    tags: ['projects'],
    description:
      'Rolls back a previously Aborted or Failed NodePool upgrade. This makes no changes if the last upgrade successfully completed.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      nodePoolId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster, node pool id) of the node poll to rollback upgrade. Specified in the format `projects/*/locations/*/clusters/*/nodePools/*`.',
        })
        .exactOptional(),
      respectPdb: z
        .boolean()
        .meta({
          description:
            'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdResourceLabels = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}/resourceLabels',
    tags: ['projects'],
    description: 'Sets labels on a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      labelFingerprint: z
        .string()
        .meta({
          description:
            'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to set labels. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
      resourceLabels: z
        .record(z.string(), z.string())
        .meta({ description: 'Required. The labels to set for that cluster.' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdCompleteIpRotation = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:completeIpRotation',
    tags: ['projects'],
    description: 'Completes master IP rotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to complete IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMaintenancePolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setMaintenancePolicy',
    tags: ['projects'],
    description: 'Sets the maintenance policy for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      maintenancePolicy: MaintenancePolicySchema.exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to set maintenance policy. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetMasterAuth = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setMasterAuth',
    tags: ['projects'],
    description:
      'Sets master auth materials. Currently supports changing the admin password or a specific cluster, either via password generation or explicitly setting the password.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      action: z
        .enum(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME'])
        .meta({ description: 'Required. The exact form of action to be taken on the master auth.' })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster) of the cluster to set auth. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
      update: MasterAuthSchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdSetNetworkPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:setNetworkPolicy',
    tags: ['projects'],
    description: 'Enables or disables Network Policy for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to set networking policy. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
      networkPolicy: NetworkPolicySchema.exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneClustersClusterIdStartIpRotation = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/clusters/{clusterId}:startIpRotation',
    tags: ['projects'],
    description: 'Starts master IP rotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      clusterId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, cluster name) of the cluster to start IP rotation. Specified in the format `projects/*/locations/*/clusters/*`.',
        })
        .exactOptional(),
      rotateCredentials: z
        .boolean()
        .meta({ description: 'Whether to rotate credentials during IP rotation.' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/operations',
    tags: ['projects'],
    description: 'Lists all operations in a project in the specified zone or all zones.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      parent: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}',
    tags: ['projects'],
    description: 'Gets the specified operation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      operationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ProjectsProjectIdZonesZoneOperationsOperationIdCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/operations/{operationId}:cancel',
    tags: ['projects'],
    description: 'Cancels the specified operation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      operationId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'The name (project, location, operation id) of the operation to cancel. Specified in the format `projects/*/locations/*/operations/*`.',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ProjectsProjectIdZonesZoneServerconfig = os
  .route({
    method: 'GET',
    path: '/v1beta1/projects/{projectId}/zones/{zone}/serverconfig',
    tags: ['projects'],
    description: 'Returns configuration info about the Google Kubernetes Engine service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      projectId: z.string(),
      zone: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(ServerConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1Name = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Gets the specified operation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      operationId: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1beta1Name = os
  .route({
    method: 'PUT',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Updates the version and/or image type of a specific node pool.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      confidentialNodes: ConfidentialNodesSchema.exactOptional(),
      diskSizeGb: z
        .string()
        .meta({
          description:
            'Optional. The desired disk size for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk size.',
        })
        .exactOptional(),
      diskType: z
        .string()
        .meta({
          description:
            'Optional. The desired disk type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified disk type.',
        })
        .exactOptional(),
      etag: z
        .string()
        .meta({
          description:
            'The current etag of the node pool. If an etag is provided and does not match the current etag of the node pool, update will be blocked and an ABORTED error will be returned.',
        })
        .exactOptional(),
      fastSocket: FastSocketSchema.exactOptional(),
      gcfsConfig: GcfsConfigSchema.exactOptional(),
      gvnic: VirtualNICSchema.exactOptional(),
      imageType: z
        .string()
        .meta({
          description:
            'Required. The desired image type for the node pool. Please see https://cloud.google.com/kubernetes-engine/docs/concepts/node-images for available image types.',
        })
        .exactOptional(),
      kubeletConfig: NodeKubeletConfigSchema.exactOptional(),
      labels: NodeLabelsSchema.exactOptional(),
      linuxNodeConfig: LinuxNodeConfigSchema.exactOptional(),
      locations: z
        .array(z.string())
        .meta({
          description:
            "The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the node pool's nodes should be located. Changing the locations for a node pool will result in nodes being either created or removed from the node pool, depending on whether locations are being added or removed.",
        })
        .exactOptional(),
      loggingConfig: NodePoolLoggingConfigSchema.exactOptional(),
      machineType: z
        .string()
        .meta({
          description:
            'Optional. The desired machine type for nodes in the node pool. Initiates an upgrade operation that migrates the nodes in the node pool to the specified machine type.',
        })
        .exactOptional(),
      nodeNetworkConfig: NodeNetworkConfigSchema.exactOptional(),
      nodePoolId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      nodeVersion: z
        .string()
        .meta({
          description:
            'Required. The Kubernetes version to change the nodes to (typically an upgrade). Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the Kubernetes master version',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      queuedProvisioning: QueuedProvisioningSchema.exactOptional(),
      resourceLabels: ResourceLabelsSchema.exactOptional(),
      resourceManagerTags: ResourceManagerTagsSchema.exactOptional(),
      tags: NetworkTagsSchema.exactOptional(),
      taints: NodeTaintsSchema.exactOptional(),
      upgradeSettings: UpgradeSettingsSchema.exactOptional(),
      windowsNodeConfig: WindowsNodeConfigSchema.exactOptional(),
      workloadMetadataConfig: WorkloadMetadataConfigSchema.exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1beta1Name = os
  .route({
    method: 'DELETE',
    path: '/v1beta1/{name}',
    tags: ['projects'],
    description: 'Deletes a node pool from a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z.string().exactOptional(),
      nodePoolId: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameServerConfig = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}/serverConfig',
    tags: ['projects'],
    description: 'Returns configuration info about the Google Kubernetes Engine service.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(ServerConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCancel = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:cancel',
    tags: ['projects'],
    description: 'Cancels the specified operation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      operationId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The server-assigned `name` of the operation. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the operation resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1NameCheckAutopilotCompatibility = os
  .route({
    method: 'GET',
    path: '/v1beta1/{name}:checkAutopilotCompatibility',
    tags: ['projects'],
    description:
      'Checks the cluster compatibility with Autopilot mode, and returns a list of compatibility issues.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(CheckAutopilotCompatibilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCompleteIpRotation = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:completeIpRotation',
    tags: ['projects'],
    description: 'Completes master IP rotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameCompleteUpgrade = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:completeUpgrade',
    tags: ['projects'],
    description: 'CompleteNodePoolUpgrade will signal an on-going node pool upgrade to complete.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameRollback = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:rollback',
    tags: ['projects'],
    description:
      'Rolls back a previously Aborted or Failed NodePool upgrade. This makes no changes if the last upgrade successfully completed.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to rollback. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      nodePoolId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the node pool to rollback. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      respectPdb: z
        .boolean()
        .meta({
          description:
            'Option for rollback to ignore the PodDisruptionBudget. Default value is false.',
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetAddons = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setAddons',
    tags: ['projects'],
    description: 'Sets the addons for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      addonsConfig: AddonsConfigSchema.exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetAutoscaling = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setAutoscaling',
    tags: ['projects'],
    description: 'Sets the autoscaling settings of a specific node pool.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      autoscaling: NodePoolAutoscalingSchema.exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      nodePoolId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the node pool to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetLegacyAbac = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setLegacyAbac',
    tags: ['projects'],
    description: 'Enables or disables the ABAC authorization mechanism on a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      enabled: z
        .boolean()
        .meta({
          description: 'Required. Whether ABAC authorization will be enabled in the cluster.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetLocations = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setLocations',
    tags: ['projects'],
    description:
      'Sets the locations for a specific cluster. Deprecated. Use [projects.locations.clusters.update](https://cloud.google.com/kubernetes-engine/docs/reference/rest/v1beta1/projects.locations.clusters/update) instead.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      locations: z
        .array(z.string())
        .meta({
          description:
            "Required. The desired list of Google Compute Engine [zones](https://cloud.google.com/compute/docs/zones#available) in which the cluster's nodes should be located. Changing the locations a cluster is in will result in nodes being either created or removed from the cluster, depending on whether locations are being added or removed. This list must always include the cluster's primary zone.",
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetLogging = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setLogging',
    tags: ['projects'],
    description: 'Sets the logging service for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      loggingService: z
        .string()
        .meta({
          description:
            'Required. The logging service the cluster should use to write logs. Currently available options: * `logging.googleapis.com/kubernetes` - The Cloud Logging service with a Kubernetes-native resource model * `logging.googleapis.com` - The legacy Cloud Logging service (no longer available as of GKE 1.15). * `none` - no logs will be exported from the cluster. If left as an empty string,`logging.googleapis.com/kubernetes` will be used for GKE 1.14+ or `logging.googleapis.com` for earlier versions.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetMaintenancePolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setMaintenancePolicy',
    tags: ['projects'],
    description: 'Sets the maintenance policy for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({ description: 'Required. The name of the cluster to update.' })
        .exactOptional(),
      maintenancePolicy: MaintenancePolicySchema.exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects).',
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides.',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetManagement = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setManagement',
    tags: ['projects'],
    description: 'Sets the NodeManagement options for a node pool.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      management: NodeManagementSchema.exactOptional(),
      nodePoolId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetMasterAuth = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setMasterAuth',
    tags: ['projects'],
    description:
      'Sets master auth materials. Currently supports changing the admin password or a specific cluster, either via password generation or explicitly setting the password.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      action: z
        .enum(['UNKNOWN', 'SET_PASSWORD', 'GENERATE_PASSWORD', 'SET_USERNAME'])
        .meta({ description: 'Required. The exact form of action to be taken on the master auth.' })
        .exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      update: MasterAuthSchema.exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetMonitoring = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setMonitoring',
    tags: ['projects'],
    description: 'Sets the monitoring service for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      monitoringService: z
        .string()
        .meta({
          description:
            'Required. The monitoring service the cluster should use to write metrics. Currently available options: * "monitoring.googleapis.com/kubernetes" - The Cloud Monitoring service with a Kubernetes-native resource model * `monitoring.googleapis.com` - The legacy Cloud Monitoring service (no longer available as of GKE 1.15). * `none` - No metrics will be exported from the cluster. If left as an empty string,`monitoring.googleapis.com/kubernetes` will be used for GKE 1.14+ or `monitoring.googleapis.com` for earlier versions.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetNetworkPolicy = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setNetworkPolicy',
    tags: ['projects'],
    description: 'Enables or disables Network Policy for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      networkPolicy: NetworkPolicySchema.exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetResourceLabels = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setResourceLabels',
    tags: ['projects'],
    description: 'Sets labels on a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      labelFingerprint: z
        .string()
        .meta({
          description:
            'Required. The fingerprint of the previous set of labels for this resource, used to detect conflicts. The fingerprint is initially generated by Kubernetes Engine and changes after every request to modify or update labels. You must always provide an up-to-date fingerprint hash when updating or changing labels. Make a `get()` request to the resource to get the latest fingerprint.',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      resourceLabels: z
        .record(z.string(), z.string())
        .meta({ description: 'Required. The labels to set for that cluster.' })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameSetSize = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:setSize',
    tags: ['projects'],
    description:
      'SetNodePoolSizeRequest sets the size of a node pool. The new size will be used for all replicas, including future replicas created by modifying NodePool.locations.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to update. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      nodeCount: z
        .int32()
        .meta({ description: 'Required. The desired node count for the pool.' })
        .exactOptional(),
      nodePoolId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the node pool to update. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameStartIpRotation = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:startIpRotation',
    tags: ['projects'],
    description: 'Starts master IP rotation.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      rotateCredentials: z
        .boolean()
        .meta({ description: 'Whether to rotate credentials during IP rotation.' })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1NameUpdateMaster = os
  .route({
    method: 'POST',
    path: '/v1beta1/{name}:updateMaster',
    tags: ['projects'],
    description: 'Updates the master for a specific cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster to upgrade. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      masterVersion: z
        .string()
        .meta({
          description:
            'Required. The Kubernetes version to change the master to. Users may specify either explicit versions offered by Kubernetes Engine or version aliases, which have the following behavior: - "latest": picks the highest valid Kubernetes version - "1.X": picks the highest valid patch+gke.N patch in the 1.X version - "1.X.Y": picks the highest valid gke.N patch in the 1.X.Y version - "1.X.Y-gke.N": picks an explicit Kubernetes version - "-": picks the default Kubernetes version',
        })
        .exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the name field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentWellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/.well-known/openid-configuration',
    tags: ['projects'],
    description:
      'Gets the OIDC discovery document for the cluster. See the [OpenID Connect Discovery 1.0 specification](https://openid.net/specs/openid-connect-discovery-1_0.html) for details.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GetOpenIDConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentAggregatedUsableSubnetworks = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/aggregated/usableSubnetworks',
    tags: ['projects'],
    description: 'Lists subnetworks that can be used for creating clusters in a project.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListUsableSubnetworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentClusters = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/clusters',
    tags: ['projects'],
    description: 'Lists all clusters owned by a project in either the specified zone or all zones.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(ListClustersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentClusters = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/clusters',
    tags: ['projects'],
    description:
      "Creates a cluster, consisting of the specified number and type of Google Compute Engine instances. By default, the cluster is created in the project's [default network](https://cloud.google.com/compute/docs/networks-and-firewalls#networks). One firewall is added for the cluster. After cluster creation, the Kubelet creates routes for each node to allow the containers on that node to communicate with all other instances in the cluster. Finally, an entry is added to the project's global metadata indicating which CIDR range the cluster is using.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      cluster: ClusterSchema.exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentJwks = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/jwks',
    tags: ['projects'],
    description: 'Gets the public component of the cluster signing keys in JSON Web Key format.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(GetJSONWebKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentLocations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/locations',
    tags: ['projects'],
    description: 'Fetches locations that offer Google Kubernetes Engine.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(ListLocationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentNodePools = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/nodePools',
    tags: ['projects'],
    description: 'Lists the node pools for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(ListNodePoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1beta1ParentNodePools = os
  .route({
    method: 'POST',
    path: '/v1beta1/{parent}/nodePools',
    tags: ['projects'],
    description: 'Creates a node pool for a cluster.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      clusterId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the cluster. This field has been deprecated and replaced by the parent field.',
          deprecated: true,
        })
        .exactOptional(),
      nodePool: NodePoolSchema.exactOptional(),
      projectId: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The Google Developers Console [project ID or project number](https://cloud.google.com/resource-manager/docs/creating-managing-projects). This field has been deprecated and replaced by the parent field.',
          deprecated: true,
        })
        .exactOptional(),
      zone: z
        .string()
        .meta({
          description:
            'Required. Deprecated. The name of the Google Compute Engine [zone](https://cloud.google.com/compute/docs/zones#available) in which the cluster resides. This field has been deprecated and replaced by the parent field.',
          deprecated: true,
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1beta1ParentOperations = os
  .route({
    method: 'GET',
    path: '/v1beta1/{parent}/operations',
    tags: ['projects'],
    description: 'Lists all operations in a project in the specified zone or all zones.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      projectId: z.string().exactOptional(),
      zone: z.string().exactOptional(),
    }),
  )
  .output(ListOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
