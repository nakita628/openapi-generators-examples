import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBusinessServices = os.getBusinessServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessServices = os.postBusinessServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessServicesId = os.getBusinessServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBusinessServicesId = os.putBusinessServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBusinessServicesId = os.deleteBusinessServicesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessServicesIdAccountSubscription =
  os.postBusinessServicesIdAccountSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBusinessServicesIdAccountSubscription =
  os.deleteBusinessServicesIdAccountSubscription.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBusinessServicesIdSubscribers = os.getBusinessServicesIdSubscribers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBusinessServicesIdSubscribers = os.postBusinessServicesIdSubscribers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessServicesIdSupportingServicesImpacts =
  os.getBusinessServicesIdSupportingServicesImpacts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBusinessServicesIdUnsubscribe = os.postBusinessServicesIdUnsubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessServicesImpactors = os.getBusinessServicesImpactors.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessServicesImpacts = os.getBusinessServicesImpacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBusinessServicesPriorityThresholds =
  os.getBusinessServicesPriorityThresholds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBusinessServicesPriorityThresholds =
  os.putBusinessServicesPriorityThresholds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBusinessServicesPriorityThresholds =
  os.deleteBusinessServicesPriorityThresholds.handler(async ({ input }) => { throw new Error('Not implemented') })
