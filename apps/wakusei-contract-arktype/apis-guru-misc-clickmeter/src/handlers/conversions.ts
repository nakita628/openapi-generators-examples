import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConversions = os.getConversions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConversions = os.postConversions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversionsAggregatedList = os.getConversionsAggregatedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversionsCount = os.getConversionsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversionsConversionId = os.getConversionsConversionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postConversionsConversionId = os.postConversionsConversionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteConversionsConversionId = os.deleteConversionsConversionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversionsConversionIdAggregated = os.getConversionsConversionIdAggregated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getConversionsConversionIdAggregatedList =
  os.getConversionsConversionIdAggregatedList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversionsConversionIdDatapoints = os.getConversionsConversionIdDatapoints.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversionsConversionIdDatapointsBatchPatch =
  os.putConversionsConversionIdDatapointsBatchPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversionsConversionIdDatapointsCount =
  os.getConversionsConversionIdDatapointsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putConversionsConversionIdDatapointsPatch =
  os.putConversionsConversionIdDatapointsPatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConversionsConversionIdHits = os.getConversionsConversionIdHits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putConversionsConversionIdNotes = os.putConversionsConversionIdNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
