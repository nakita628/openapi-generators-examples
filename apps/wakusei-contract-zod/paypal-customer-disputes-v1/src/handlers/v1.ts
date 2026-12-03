import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1CustomerDisputes = os.getV1CustomerDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CustomerDisputesId = os.getV1CustomerDisputesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1CustomerDisputesId = os.patchV1CustomerDisputesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdProvideEvidence =
  os.postV1CustomerDisputesIdProvideEvidence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomerDisputesIdAppeal = os.postV1CustomerDisputesIdAppeal.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdAcceptClaim = os.postV1CustomerDisputesIdAcceptClaim.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdAdjudicate = os.postV1CustomerDisputesIdAdjudicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdRequireEvidence =
  os.postV1CustomerDisputesIdRequireEvidence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomerDisputesIdEscalate = os.postV1CustomerDisputesIdEscalate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdSendMessage = os.postV1CustomerDisputesIdSendMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdMakeOffer = os.postV1CustomerDisputesIdMakeOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdAcceptOffer = os.postV1CustomerDisputesIdAcceptOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdDenyOffer = os.postV1CustomerDisputesIdDenyOffer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CustomerDisputesIdAcknowledgeReturnItem =
  os.postV1CustomerDisputesIdAcknowledgeReturnItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CustomerDisputesIdProvideSupportingInfo =
  os.postV1CustomerDisputesIdProvideSupportingInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
