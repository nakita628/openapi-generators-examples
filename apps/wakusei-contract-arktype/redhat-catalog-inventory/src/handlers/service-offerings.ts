import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceOfferings = os.getServiceOfferings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceOfferingsId = os.getServiceOfferingsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceOfferingsIdAppliedInventoriesTags =
  os.postServiceOfferingsIdAppliedInventoriesTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postServiceOfferingsIdOrder = os.postServiceOfferingsIdOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getServiceOfferingsIdServiceInstances =
  os.getServiceOfferingsIdServiceInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceOfferingsIdServiceOfferingNodes =
  os.getServiceOfferingsIdServiceOfferingNodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getServiceOfferingsIdServicePlans = os.getServiceOfferingsIdServicePlans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
