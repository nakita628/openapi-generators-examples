import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getVariationSet = os.getVariationSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVariationSet = os.postVariationSet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariationSetAnalyzeId = os.getVariationSetAnalyzeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVariationSetArchiveYearMonthDay = os.getVariationSetArchiveYearMonthDay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getVariationSetId = os.getVariationSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putVariationSetId = os.putVariationSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteVariationSetId = os.deleteVariationSetId.handler(async ({ input }) => { throw new Error('Not implemented') })
