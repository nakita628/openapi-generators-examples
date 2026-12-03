import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGroups = os.getGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroups = os.postGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsAggregated = os.getGroupsAggregated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsAggregatedList = os.getGroupsAggregatedList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsCount = os.getGroupsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsId = os.getGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsId = os.postGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGroupsId = os.deleteGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIdAggregated = os.getGroupsIdAggregated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIdAggregatedList = os.getGroupsIdAggregatedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsIdAggregatedSummary = os.getGroupsIdAggregatedSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGroupsIdDatapoints = os.getGroupsIdDatapoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGroupsIdDatapoints = os.postGroupsIdDatapoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIdDatapointsCount = os.getGroupsIdDatapointsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGroupsIdFavourite = os.putGroupsIdFavourite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGroupsIdHits = os.getGroupsIdHits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putGroupsIdNotes = os.putGroupsIdNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
