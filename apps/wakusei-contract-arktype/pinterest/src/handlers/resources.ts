import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResourcesAdAccountCountries = os.getResourcesAdAccountCountries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResourcesDeliveryMetrics = os.getResourcesDeliveryMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResourcesLeadFormQuestions = os.getResourcesLeadFormQuestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResourcesMetricsReadyState = os.getResourcesMetricsReadyState.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getResourcesTargetingInterestsInterestId =
  os.getResourcesTargetingInterestsInterestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResourcesTargetingTargetingType = os.getResourcesTargetingTargetingType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
