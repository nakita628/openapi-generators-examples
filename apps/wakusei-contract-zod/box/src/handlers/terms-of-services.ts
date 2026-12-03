import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTermsOfServices = os.getTermsOfServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTermsOfServices = os.postTermsOfServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTermsOfServicesTermsOfServiceId = os.getTermsOfServicesTermsOfServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTermsOfServicesTermsOfServiceId = os.putTermsOfServicesTermsOfServiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
