import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPaymentDisputePaymentDisputeId = os.getPaymentDisputePaymentDisputeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPaymentDisputePaymentDisputeIdAccept =
  os.postPaymentDisputePaymentDisputeIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentDisputePaymentDisputeIdActivity =
  os.getPaymentDisputePaymentDisputeIdActivity.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentDisputePaymentDisputeIdAddEvidence =
  os.postPaymentDisputePaymentDisputeIdAddEvidence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentDisputePaymentDisputeIdContest =
  os.postPaymentDisputePaymentDisputeIdContest.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPaymentDisputePaymentDisputeIdFetchEvidenceContent =
  os.getPaymentDisputePaymentDisputeIdFetchEvidenceContent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentDisputePaymentDisputeIdUpdateEvidence =
  os.postPaymentDisputePaymentDisputeIdUpdateEvidence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPaymentDisputePaymentDisputeIdUploadEvidenceFile =
  os.postPaymentDisputePaymentDisputeIdUploadEvidenceFile.handler(async ({ input }) => { throw new Error('Not implemented') })
