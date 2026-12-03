import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getClusterAllocationExplain = os.getClusterAllocationExplain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClusterAllocationExplain = os.postClusterAllocationExplain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postClusterVotingConfigExclusions = os.postClusterVotingConfigExclusions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteClusterVotingConfigExclusions = os.deleteClusterVotingConfigExclusions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterSettings = os.getClusterSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putClusterSettings = os.putClusterSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterHealth = os.getClusterHealth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterHealthIndex = os.getClusterHealthIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterPendingTasks = os.getClusterPendingTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterReroute = os.postClusterReroute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterState = os.getClusterState.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterStateMetric = os.getClusterStateMetric.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterStateMetricIndex = os.getClusterStateMetricIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getClusterStats = os.getClusterStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterStatsNodesNodeId = os.getClusterStatsNodesNodeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
