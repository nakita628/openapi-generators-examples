import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postFactors = os.postFactors.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFactorsFactorIdChallenge = os.postFactorsFactorIdChallenge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFactorsFactorIdVerify = os.postFactorsFactorIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteFactorsFactorId = os.deleteFactorsFactorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getFactorsRecoveryCodes = os.getFactorsRecoveryCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFactorsRecoveryCodes = os.postFactorsRecoveryCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteFactorsRecoveryCodes = os.deleteFactorsRecoveryCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFactorsRecoveryCodesVerify = os.postFactorsRecoveryCodesVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postFactorsRecoveryCodesRegenerate = os.postFactorsRecoveryCodesRegenerate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
