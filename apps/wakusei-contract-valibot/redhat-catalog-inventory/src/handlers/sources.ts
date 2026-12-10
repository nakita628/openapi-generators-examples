import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSources = os.getSources.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourcesId = os.getSourcesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSourcesIdRefresh = os.patchSourcesIdRefresh.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSourcesIdIncrementalRefresh = os.patchSourcesIdIncrementalRefresh.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesIdServiceInstances = os.getSourcesIdServiceInstances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesIdServiceInventories = os.getSourcesIdServiceInventories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesIdServiceOfferingNodes = os.getSourcesIdServiceOfferingNodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesIdServiceOfferings = os.getSourcesIdServiceOfferings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSourcesIdServicePlans = os.getSourcesIdServicePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSourcesIdTasks = os.getSourcesIdTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
