import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV05CareContextsOnDiscover = os.postV05CareContextsOnDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentRequestsInit = os.postV05ConsentRequestsInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentRequestsStatus = os.postV05ConsentRequestsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentsFetch = os.postV05ConsentsFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05ConsentsHipOnNotify = os.postV05ConsentsHipOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentsHiuOnNotify = os.postV05ConsentsHiuOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationNotify = os.postV05HealthInformationNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationOnRequest = os.postV05HealthInformationOnRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationRequest = os.postV05HealthInformationRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV05Heartbeat = os.getV05Heartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05LinksLinkAddContexts = os.postV05LinksLinkAddContexts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkOnConfirm = os.postV05LinksLinkOnConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkOnInit = os.postV05LinksLinkOnInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsFind = os.postV05PatientsFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsProfileOnShare = os.postV05PatientsProfileOnShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionRequestsCmInit = os.postV05SubscriptionRequestsCmInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionRequestsHiuOnNotify =
  os.postV05SubscriptionRequestsHiuOnNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05SubscriptionsHiuOnNotify = os.postV05SubscriptionsHiuOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthConfirm = os.postV05UsersAuthConfirm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthFetchModes = os.postV05UsersAuthFetchModes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthInit = os.postV05UsersAuthInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthOnNotify = os.postV05UsersAuthOnNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
