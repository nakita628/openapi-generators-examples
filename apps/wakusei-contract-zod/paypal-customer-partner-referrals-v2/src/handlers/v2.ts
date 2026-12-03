import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2CustomerPartnerReferrals = os.postV2CustomerPartnerReferrals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomerPartnerReferralsPartnerReferralId =
  os.getV2CustomerPartnerReferralsPartnerReferralId.handler(async ({ input }) => { throw new Error('Not implemented') })
