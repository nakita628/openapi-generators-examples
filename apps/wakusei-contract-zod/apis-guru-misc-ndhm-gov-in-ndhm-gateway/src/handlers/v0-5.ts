import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV05WellKnownOpenidConfiguration = os.getV05WellKnownOpenidConfiguration.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05CareContextsDiscover = os.postV05CareContextsDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05CareContextsOnDiscover = os.postV05CareContextsOnDiscover.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV05Certs = os.getV05Certs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05ConsentRequestsInit = os.postV05ConsentRequestsInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentRequestsOnInit = os.postV05ConsentRequestsOnInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentRequestsOnStatus = os.postV05ConsentRequestsOnStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentRequestsStatus = os.postV05ConsentRequestsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentsFetch = os.postV05ConsentsFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05ConsentsHipNotify = os.postV05ConsentsHipNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05ConsentsHipOnNotify = os.postV05ConsentsHipOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentsHiuNotify = os.postV05ConsentsHiuNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05ConsentsHiuOnNotify = os.postV05ConsentsHiuOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05ConsentsOnFetch = os.postV05ConsentsOnFetch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05HealthInformationCmOnRequest = os.postV05HealthInformationCmOnRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationCmRequest = os.postV05HealthInformationCmRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationHipOnRequest = os.postV05HealthInformationHipOnRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationHipRequest = os.postV05HealthInformationHipRequest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05HealthInformationNotify = os.postV05HealthInformationNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV05Heartbeat = os.getV05Heartbeat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV05HiServicesServiceId = os.getV05HiServicesServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkAddContexts = os.postV05LinksLinkAddContexts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkConfirm = os.postV05LinksLinkConfirm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05LinksLinkInit = os.postV05LinksLinkInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05LinksLinkOnAddContexts = os.postV05LinksLinkOnAddContexts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkOnConfirm = os.postV05LinksLinkOnConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05LinksLinkOnInit = os.postV05LinksLinkOnInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsFind = os.postV05PatientsFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsOnFind = os.postV05PatientsOnFind.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsProfileOnShare = os.postV05PatientsProfileOnShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05PatientsProfileShare = os.postV05PatientsProfileShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05PatientsSmsNotify = os.postV05PatientsSmsNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05PatientsSmsOnNotify = os.postV05PatientsSmsOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05Sessions = os.postV05Sessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05SubscriptionRequestsCmInit = os.postV05SubscriptionRequestsCmInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionRequestsCmOnInit = os.postV05SubscriptionRequestsCmOnInit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionRequestsHiuNotify = os.postV05SubscriptionRequestsHiuNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionRequestsHiuOnNotify =
  os.postV05SubscriptionRequestsHiuOnNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05SubscriptionsHiuNotify = os.postV05SubscriptionsHiuNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05SubscriptionsHiuOnNotify = os.postV05SubscriptionsHiuOnNotify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthConfirm = os.postV05UsersAuthConfirm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthFetchModes = os.postV05UsersAuthFetchModes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthInit = os.postV05UsersAuthInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthNotify = os.postV05UsersAuthNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthOnConfirm = os.postV05UsersAuthOnConfirm.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthOnFetchModes = os.postV05UsersAuthOnFetchModes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV05UsersAuthOnInit = os.postV05UsersAuthOnInit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV05UsersAuthOnNotify = os.postV05UsersAuthOnNotify.handler(async ({ input }) => { throw new Error('Not implemented') })
