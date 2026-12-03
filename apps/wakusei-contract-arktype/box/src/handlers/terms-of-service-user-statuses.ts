import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTermsOfServiceUserStatuses = os.getTermsOfServiceUserStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTermsOfServiceUserStatuses = os.postTermsOfServiceUserStatuses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusId =
  os.putTermsOfServiceUserStatusesTermsOfServiceUserStatusId.handler(async ({ input }) => { throw new Error('Not implemented') })
