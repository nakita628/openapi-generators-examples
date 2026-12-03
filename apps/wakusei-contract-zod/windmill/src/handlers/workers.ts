import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getWorkersCustomTags = os.getWorkersCustomTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersGetDefaultTags = os.getWorkersGetDefaultTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersIsDefaultTagsPerWorkspace = os.getWorkersIsDefaultTagsPerWorkspace.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkersDevWorkspaceIsolation = os.getWorkersDevWorkspaceIsolation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkersList = os.getWorkersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersExistsWorkersWithTags = os.getWorkersExistsWorkersWithTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkersQueueMetrics = os.getWorkersQueueMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersRunnableStats = os.getWorkersRunnableStats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersQueueMetricsSeries = os.getWorkersQueueMetricsSeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkersQueueStatus = os.getWorkersQueueStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersQueueCounts = os.getWorkersQueueCounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWorkersQueueRunningCounts = os.getWorkersQueueRunningCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getWorkersWorkspaceFairnessEvents = os.getWorkersWorkspaceFairnessEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
