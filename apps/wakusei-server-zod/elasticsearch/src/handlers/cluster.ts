import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterAllocationExplainAllocationDecisionSchema,
  ClusterAllocationExplainClusterInfoSchema,
  ClusterAllocationExplainCurrentNodeSchema,
  ClusterAllocationExplainDecisionSchema,
  ClusterAllocationExplainNodeAllocationExplanationSchema,
  ClusterAllocationExplainUnassignedInformationSchema,
  ClusterHealthHealthResponseBodySchema,
  ClusterHealthWaitForNodesSchema,
  ClusterPendingTasksPendingTaskSchema,
  ClusterRerouteCommandSchema,
  ClusterRerouteRerouteExplanationSchema,
  ClusterStateClusterStateMetricsSchema,
  ClusterStatsStatsResponseBaseSchema,
  TypesDurationSchema,
  TypesDurationValueUnitMillisSchema,
  TypesExpandWildcardsSchema,
  TypesHealthStatusSchema,
  TypesIdsSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLevelSchema,
  TypesNamesSchema,
  TypesNodeIdSchema,
  TypesNodeIdsSchema,
  TypesVersionNumberSchema,
  TypesWaitForActiveShardsSchema,
  TypesWaitForEventsSchema,
} from '../components'

export const getClusterAllocationExplain = os
  .route({
    method: 'GET',
    path: '/_cluster/allocation/explain',
    tags: ['cluster'],
    summary: 'Explain the shard allocations',
    description:
      'Get explanations for shard allocations in the cluster.\nThis API accepts the current_node, index, primary and shard parameters in the request body or in query parameters, but not in both at the same time.\nFor unassigned shards, it provides an explanation for why the shard is unassigned.\nFor assigned shards, it provides an explanation for why the shard is remaining on its current node and has not moved or rebalanced to another node.\nThis API can be very useful when attempting to diagnose why a shard is unassigned or why a shard continues to remain on its current node when you might expect otherwise.\nRefer to the linked documentation for examples of how to troubleshoot allocation issues using this API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      index: TypesIndexNameSchema.exactOptional(),
      shard: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      primary: z.stringbool().exactOptional(),
      current_node: TypesNodeIdSchema.exactOptional(),
      include_disk_info: z.stringbool().default(false).exactOptional(),
      include_yes_decisions: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      allocate_explanation: z.string().exactOptional(),
      allocation_delay: TypesDurationSchema.exactOptional(),
      allocation_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_remain_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
      configured_delay: TypesDurationSchema.exactOptional(),
      configured_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
      current_state: z.string(),
      index: TypesIndexNameSchema,
      move_explanation: z.string().exactOptional(),
      node_allocation_decisions: z
        .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
        .exactOptional(),
      primary: z.boolean(),
      rebalance_explanation: z.string().exactOptional(),
      remaining_delay: TypesDurationSchema.exactOptional(),
      remaining_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      shard: z.number(),
      unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
      note: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterAllocationExplain = os
  .route({
    method: 'POST',
    path: '/_cluster/allocation/explain',
    tags: ['cluster'],
    summary: 'Explain the shard allocations',
    description:
      'Get explanations for shard allocations in the cluster.\nThis API accepts the current_node, index, primary and shard parameters in the request body or in query parameters, but not in both at the same time.\nFor unassigned shards, it provides an explanation for why the shard is unassigned.\nFor assigned shards, it provides an explanation for why the shard is remaining on its current node and has not moved or rebalanced to another node.\nThis API can be very useful when attempting to diagnose why a shard is unassigned or why a shard continues to remain on its current node when you might expect otherwise.\nRefer to the linked documentation for examples of how to troubleshoot allocation issues using this API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      index: TypesIndexNameSchema.exactOptional(),
      shard: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      primary: z.stringbool().exactOptional(),
      current_node: TypesNodeIdSchema.exactOptional(),
      include_disk_info: z.stringbool().default(false).exactOptional(),
      include_yes_decisions: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      allocate_explanation: z.string().exactOptional(),
      allocation_delay: TypesDurationSchema.exactOptional(),
      allocation_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      can_allocate: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_move_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_rebalance_cluster_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_rebalance_to_other_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      can_remain_decisions: z
        .array(ClusterAllocationExplainAllocationDecisionSchema)
        .exactOptional(),
      can_remain_on_current_node: ClusterAllocationExplainDecisionSchema.exactOptional(),
      cluster_info: ClusterAllocationExplainClusterInfoSchema.exactOptional(),
      configured_delay: TypesDurationSchema.exactOptional(),
      configured_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      current_node: ClusterAllocationExplainCurrentNodeSchema.exactOptional(),
      current_state: z.string(),
      index: TypesIndexNameSchema,
      move_explanation: z.string().exactOptional(),
      node_allocation_decisions: z
        .array(ClusterAllocationExplainNodeAllocationExplanationSchema)
        .exactOptional(),
      primary: z.boolean(),
      rebalance_explanation: z.string().exactOptional(),
      remaining_delay: TypesDurationSchema.exactOptional(),
      remaining_delay_in_millis: TypesDurationValueUnitMillisSchema.exactOptional(),
      shard: z.number(),
      unassigned_info: ClusterAllocationExplainUnassignedInformationSchema.exactOptional(),
      note: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterVotingConfigExclusions = os
  .route({
    method: 'POST',
    path: '/_cluster/voting_config_exclusions',
    tags: ['cluster'],
    summary: 'Update voting configuration exclusions',
    description:
      'Update the cluster voting config exclusions by node IDs or node names.\nBy default, if there are more than three master-eligible nodes in the cluster and you remove fewer than half of the master-eligible nodes in the cluster at once, the voting configuration automatically shrinks.\nIf you want to shrink the voting configuration to contain fewer than three nodes or to remove half or more of the master-eligible nodes in the cluster at once, use this API to remove departing nodes from the voting configuration manually.\nThe API adds an entry for each specified node to the cluster’s voting configuration exclusions list.\nIt then waits until the cluster has reconfigured its voting configuration to exclude the specified nodes.\n\nClusters should have no voting configuration exclusions in normal operation.\nOnce the excluded nodes have stopped, clear the voting configuration exclusions with `DELETE /_cluster/voting_config_exclusions`.\nThis API waits for the nodes to be fully removed from the cluster before it returns.\nIf your cluster has voting configuration exclusions for nodes that you no longer intend to remove, use `DELETE /_cluster/voting_config_exclusions?wait_for_removal=false` to clear the voting configuration exclusions without waiting for the nodes to leave the cluster.\n\nA response to `POST /_cluster/voting_config_exclusions` with an HTTP status code of 200 OK guarantees that the node has been removed from the voting configuration and will not be reinstated until the voting configuration exclusions are cleared by calling `DELETE /_cluster/voting_config_exclusions`.\nIf the call to `POST /_cluster/voting_config_exclusions` fails or returns a response with an HTTP status code other than 200 OK then the node may not have been removed from the voting configuration.\nIn that case, you may safely retry the call.\n\nNOTE: Voting exclusions are required only when you remove at least half of the master-eligible nodes from a cluster in a short time period.\nThey are not required when removing master-ineligible nodes or when removing fewer than half of the master-eligible nodes.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      node_names: TypesNamesSchema.exactOptional(),
      node_ids: TypesIdsSchema.exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClusterVotingConfigExclusions = os
  .route({
    method: 'DELETE',
    path: '/_cluster/voting_config_exclusions',
    tags: ['cluster'],
    summary: 'Clear cluster voting config exclusions',
    description:
      'Remove master-eligible nodes from the voting configuration exclusion list.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_removal: z.stringbool().default(true).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterSettings = os
  .route({
    method: 'GET',
    path: '/_cluster/settings',
    tags: ['cluster'],
    summary: 'Get cluster-wide settings',
    description:
      'By default, it returns only settings that have been explicitly defined.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      flat_settings: z.stringbool().default(false).exactOptional(),
      include_defaults: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(
    z.object({
      persistent: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The settings that persist after the cluster restarts.' }),
      transient: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The settings that do not persist after the cluster restarts.' }),
      defaults: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The default setting values.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClusterSettings = os
  .route({
    method: 'PUT',
    path: '/_cluster/settings',
    tags: ['cluster'],
    summary: 'Update the cluster settings',
    description:
      'Configure and update dynamic settings on a running cluster.\nYou can also configure dynamic settings locally on an unstarted or shut down node in `elasticsearch.yml`.\n\nUpdates made with this API can be persistent, which apply across cluster restarts, or transient, which reset after a cluster restart.\nYou can also reset transient or persistent settings by assigning them a null value.\n\nIf you configure the same setting using multiple methods, Elasticsearch applies the settings in following order of precedence: 1) Transient setting; 2) Persistent setting; 3) `elasticsearch.yml` setting; 4) Default setting value.\nFor example, you can apply a transient setting to override a persistent setting or `elasticsearch.yml` setting.\nHowever, a change to an `elasticsearch.yml` setting will not override a defined transient or persistent setting.\n\nTIP: In Elastic Cloud, use the user settings feature to configure all cluster settings. This method automatically rejects unsafe settings that could break your cluster.\nIf you run Elasticsearch on your own hardware, use this API to configure dynamic cluster settings.\nOnly use `elasticsearch.yml` for static cluster settings and node settings.\nThe API doesn’t require a restart and ensures a setting’s value is the same on all nodes.\n\nWARNING: Transient cluster settings are no longer recommended. Use persistent cluster settings instead.\nIf a cluster becomes unstable, transient settings can clear unexpectedly, resulting in a potentially undesired cluster configuration.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      flat_settings: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      persistent: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The settings that persist after the cluster restarts.' })
        .exactOptional(),
      transient: z
        .record(z.string(), z.object({}))
        .meta({ description: 'The settings that do not persist after the cluster restarts.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      acknowledged: z.boolean(),
      persistent: z.record(z.string(), z.object({})),
      transient: z.record(z.string(), z.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterHealth = os
  .route({
    method: 'GET',
    path: '/_cluster/health',
    tags: ['cluster'],
    summary: 'Get the cluster health status',
    description:
      'You can also use the API to get the health status of only specified data streams and indices.\nFor data streams, the API retrieves the health status of the stream’s backing indices.\n\nThe cluster health status is: green, yellow or red.\nOn the shard level, a red status indicates that the specific shard is not allocated in the cluster. Yellow means that the primary shard is allocated but replicas are not. Green means that all shards are allocated.\nThe index level status is controlled by the worst shard status.\n\nOne of the main benefits of the API is the ability to wait until the cluster reaches a certain high watermark health level.\nThe cluster status is controlled by the worst index status.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      level: TypesLevelSchema.default('cluster').exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_active_shards: TypesWaitForActiveShardsSchema.default('0').exactOptional(),
      wait_for_events: TypesWaitForEventsSchema.exactOptional(),
      wait_for_nodes: ClusterHealthWaitForNodesSchema.exactOptional(),
      wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
      wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
      wait_for_status: TypesHealthStatusSchema.exactOptional(),
    }),
  )
  .output(ClusterHealthHealthResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterHealthIndex = os
  .route({
    method: 'GET',
    path: '/_cluster/health/{index}',
    tags: ['cluster'],
    summary: 'Get the cluster health status',
    description:
      'You can also use the API to get the health status of only specified data streams and indices.\nFor data streams, the API retrieves the health status of the stream’s backing indices.\n\nThe cluster health status is: green, yellow or red.\nOn the shard level, a red status indicates that the specific shard is not allocated in the cluster. Yellow means that the primary shard is allocated but replicas are not. Green means that all shards are allocated.\nThe index level status is controlled by the worst shard status.\n\nOne of the main benefits of the API is the ability to wait until the cluster reaches a certain high watermark health level.\nThe cluster status is controlled by the worst index status.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      index: TypesIndicesSchema,
      expand_wildcards: TypesExpandWildcardsSchema.default('all').exactOptional(),
      level: TypesLevelSchema.default('cluster').exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_active_shards: TypesWaitForActiveShardsSchema.default('0').exactOptional(),
      wait_for_events: TypesWaitForEventsSchema.exactOptional(),
      wait_for_nodes: ClusterHealthWaitForNodesSchema.exactOptional(),
      wait_for_no_initializing_shards: z.stringbool().default(false).exactOptional(),
      wait_for_no_relocating_shards: z.stringbool().default(false).exactOptional(),
      wait_for_status: TypesHealthStatusSchema.exactOptional(),
    }),
  )
  .output(ClusterHealthHealthResponseBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterPendingTasks = os
  .route({
    method: 'GET',
    path: '/_cluster/pending_tasks',
    tags: ['cluster'],
    summary: 'Get the pending cluster tasks',
    description:
      'Get information about cluster-level changes (such as create index, update mapping, allocate or fail shard) that have not yet taken effect.\n\nNOTE: This API returns a list of any pending updates to the cluster state.\nThese are distinct from the tasks reported by the task management API which include periodic tasks and tasks initiated by the user, such as node stats, search queries, or create index requests.\nHowever, if a user-initiated task such as a create index command causes a cluster state update, the activity of this task might be reported by both task api and pending cluster tasks API.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({ tasks: z.array(ClusterPendingTasksPendingTaskSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClusterReroute = os
  .route({
    method: 'POST',
    path: '/_cluster/reroute',
    tags: ['cluster'],
    summary: 'Reroute the cluster',
    description:
      'Manually change the allocation of individual shards in the cluster.\nFor example, a shard can be moved from one node to another explicitly, an allocation can be canceled, and an unassigned shard can be explicitly allocated to a specific node.\n\nIt is important to note that after processing any reroute commands Elasticsearch will perform rebalancing as normal (respecting the values of settings such as `cluster.routing.rebalance.enable`) in order to remain in a balanced state.\nFor example, if the requested allocation includes moving a shard from node1 to node2 then this may cause a shard to be moved from node2 back to node1 to even things out.\n\nThe cluster can be set to disable allocations using the `cluster.routing.allocation.enable` setting.\nIf allocations are disabled then the only allocations that will be performed are explicit ones given using the reroute command, and consequent allocations due to rebalancing.\n\nThe cluster will attempt to allocate a shard a maximum of `index.allocation.max_retries` times in a row (defaults to `5`), before giving up and leaving the shard unallocated.\nThis scenario can be caused by structural problems such as having an analyzer which refers to a stopwords file which doesn’t exist on all nodes.\n\nOnce the problem has been corrected, allocation can be manually retried by calling the reroute API with the `?retry_failed` URI query parameter, which will attempt a single retry round for these shards.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(
    z.object({
      dry_run: z.stringbool().default(false).exactOptional(),
      explain: z.stringbool().default(false).exactOptional(),
      metric: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ])
        .exactOptional(),
      retry_failed: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      timeout: TypesDurationSchema.default('30s').exactOptional(),
      commands: z
        .array(ClusterRerouteCommandSchema)
        .meta({ description: 'Defines the commands to perform.' })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      acknowledged: z.boolean(),
      explanations: z.array(ClusterRerouteRerouteExplanationSchema).exactOptional(),
      state: z
        .object({})
        .meta({
          description:
            "There aren't any guarantees on the output/structure of the raw cluster state.\nHere you will find the internal representation of the cluster, which can\ndiffer from the external representation.",
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterState = os
  .route({
    method: 'GET',
    path: '/_cluster/state',
    tags: ['cluster'],
    summary: 'Get the cluster state',
    description:
      'Get comprehensive information about the state of the cluster.\n\nThe cluster state is an internal data structure which keeps track of a variety of information needed by every node, including the identity and attributes of the other nodes in the cluster; cluster-wide settings; index metadata, including the mapping and settings for each index; the location and status of every shard copy in the cluster.\n\nThe elected master node ensures that every node in the cluster has a copy of the same cluster state.\nThis API lets you retrieve a representation of this internal state for debugging or diagnostic purposes.\nYou may need to consult the Elasticsearch source code to determine the precise meaning of the response.\n\nBy default the API will route requests to the elected master node since this node is the authoritative source of cluster states.\nYou can also retrieve the cluster state held on the node handling the API request by adding the `?local=true` query parameter.\n\nElasticsearch may need to expend significant effort to compute a response to this API in larger clusters, and the response may comprise a very large quantity of data.\nIf you use this API repeatedly, your cluster may become unstable.\n\nWARNING: The response is a representation of an internal data structure.\nIts format is not subject to the same compatibility guarantees as other more stable APIs and may change from version to version.\nDo not query this API using external monitoring tools.\nInstead, obtain the information you require using other more stable cluster APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
      wait_for_timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetric = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}',
    tags: ['cluster'],
    summary: 'Get the cluster state',
    description:
      'Get comprehensive information about the state of the cluster.\n\nThe cluster state is an internal data structure which keeps track of a variety of information needed by every node, including the identity and attributes of the other nodes in the cluster; cluster-wide settings; index metadata, including the mapping and settings for each index; the location and status of every shard copy in the cluster.\n\nThe elected master node ensures that every node in the cluster has a copy of the same cluster state.\nThis API lets you retrieve a representation of this internal state for debugging or diagnostic purposes.\nYou may need to consult the Elasticsearch source code to determine the precise meaning of the response.\n\nBy default the API will route requests to the elected master node since this node is the authoritative source of cluster states.\nYou can also retrieve the cluster state held on the node handling the API request by adding the `?local=true` query parameter.\n\nElasticsearch may need to expend significant effort to compute a response to this API in larger clusters, and the response may comprise a very large quantity of data.\nIf you use this API repeatedly, your cluster may become unstable.\n\nWARNING: The response is a representation of an internal data structure.\nIts format is not subject to the same compatibility guarantees as other more stable APIs and may change from version to version.\nDo not query this API using external monitoring tools.\nInstead, obtain the information you require using other more stable cluster APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      metric: ClusterStateClusterStateMetricsSchema,
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
      wait_for_timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStateMetricIndex = os
  .route({
    method: 'GET',
    path: '/_cluster/state/{metric}/{index}',
    tags: ['cluster'],
    summary: 'Get the cluster state',
    description:
      'Get comprehensive information about the state of the cluster.\n\nThe cluster state is an internal data structure which keeps track of a variety of information needed by every node, including the identity and attributes of the other nodes in the cluster; cluster-wide settings; index metadata, including the mapping and settings for each index; the location and status of every shard copy in the cluster.\n\nThe elected master node ensures that every node in the cluster has a copy of the same cluster state.\nThis API lets you retrieve a representation of this internal state for debugging or diagnostic purposes.\nYou may need to consult the Elasticsearch source code to determine the precise meaning of the response.\n\nBy default the API will route requests to the elected master node since this node is the authoritative source of cluster states.\nYou can also retrieve the cluster state held on the node handling the API request by adding the `?local=true` query parameter.\n\nElasticsearch may need to expend significant effort to compute a response to this API in larger clusters, and the response may comprise a very large quantity of data.\nIf you use this API repeatedly, your cluster may become unstable.\n\nWARNING: The response is a representation of an internal data structure.\nIts format is not subject to the same compatibility guarantees as other more stable APIs and may change from version to version.\nDo not query this API using external monitoring tools.\nInstead, obtain the information you require using other more stable cluster APIs.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`manage`\n',
  })
  .input(
    z.object({
      metric: ClusterStateClusterStateMetricsSchema,
      index: TypesIndicesSchema,
      allow_no_indices: z.stringbool().default(true).exactOptional(),
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      flat_settings: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().default(false).exactOptional(),
      local: z.stringbool().default(false).exactOptional(),
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_metadata_version: TypesVersionNumberSchema.exactOptional(),
      wait_for_timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStats = os
  .route({
    method: 'GET',
    path: '/_cluster/stats',
    tags: ['cluster'],
    summary: 'Get cluster statistics',
    description:
      'Get basic index metrics (shard numbers, store size, memory usage) and information about the current nodes that form the cluster (number, roles, os, jvm versions, memory usage, cpu and installed plugins).\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      include_remotes: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(ClusterStatsStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClusterStatsNodesNodeId = os
  .route({
    method: 'GET',
    path: '/_cluster/stats/nodes/{node_id}',
    tags: ['cluster'],
    summary: 'Get cluster statistics',
    description:
      'Get basic index metrics (shard numbers, store size, memory usage) and information about the current nodes that form the cluster (number, roles, os, jvm versions, memory usage, cpu and installed plugins).\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
  })
  .input(
    z.object({
      node_id: TypesNodeIdsSchema,
      include_remotes: z.stringbool().default(false).exactOptional(),
      timeout: TypesDurationSchema.exactOptional(),
    }),
  )
  .output(ClusterStatsStatsResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
