import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDatapoints = os.getDatapoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatapoints = os.postDatapoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsAggregated = os.getDatapointsAggregated.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsAggregatedList = os.getDatapointsAggregatedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDatapointsBatch = os.postDatapointsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatapointsBatch = os.putDatapointsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatapointsBatch = os.deleteDatapointsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsCount = os.getDatapointsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsId = os.getDatapointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDatapointsId = os.postDatapointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDatapointsId = os.deleteDatapointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsIdAggregated = os.getDatapointsIdAggregated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDatapointsIdAggregatedList = os.getDatapointsIdAggregatedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDatapointsIdFavourite = os.putDatapointsIdFavourite.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDatapointsIdHits = os.getDatapointsIdHits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDatapointsIdNotes = os.putDatapointsIdNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
