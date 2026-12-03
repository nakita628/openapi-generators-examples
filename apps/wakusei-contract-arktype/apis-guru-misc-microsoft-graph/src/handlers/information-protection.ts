import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInformationProtection = os.getInformationProtection.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchInformationProtection = os.patchInformationProtection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInformationProtectionBitlocker = os.getInformationProtectionBitlocker.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getInformationProtectionBitlockerRecoveryKeys =
  os.getInformationProtectionBitlockerRecoveryKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInformationProtectionBitlockerRecoveryKeysCount =
  os.getInformationProtectionBitlockerRecoveryKeysCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId =
  os.getInformationProtectionBitlockerRecoveryKeysBitlockerRecoveryKeyId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInformationProtectionThreatAssessmentRequests =
  os.getInformationProtectionThreatAssessmentRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInformationProtectionThreatAssessmentRequests =
  os.postInformationProtectionThreatAssessmentRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInformationProtectionThreatAssessmentRequestsCount =
  os.getInformationProtectionThreatAssessmentRequestsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId =
  os.getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId =
  os.deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId =
  os.patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults =
  os.getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults =
  os.postInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResults.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount =
  os.getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsCount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os.getInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os.deleteInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId =
  os.patchInformationProtectionThreatAssessmentRequestsThreatAssessmentRequestIdResultsThreatAssessmentResultId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
