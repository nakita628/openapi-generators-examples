import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDomesticVrps = os.postDomesticVrps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomesticVrpsDomesticVRPId = os.getDomesticVrpsDomesticVRPId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDomesticVrpsDomesticVRPIdPaymentDetails =
  os.getDomesticVrpsDomesticVRPIdPaymentDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
