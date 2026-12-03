import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postPropertiesBatchAggregates = os.postPropertiesBatchAggregates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPropertiesBatchLatest = os.postPropertiesBatchLatest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPropertiesBatchHistory = os.postPropertiesBatchHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProperties = os.postProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate =
  os.getPropertiesAggregatesAggregateTypesResolutionStartDateEndDate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getPropertiesLatest = os.getPropertiesLatest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPropertiesHistory = os.getPropertiesHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType =
  os.getPropertiesInterpolatedStartTimeInSecondsEndTimeInSecondsQualityIntervalInSecondsType.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
