import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1AppExchangeAppAttestAssertion = os.postV1AppExchangeAppAttestAssertion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangeAppAttestAttestation =
  os.postV1AppExchangeAppAttestAttestation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppExchangeCustomToken = os.postV1AppExchangeCustomToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangeDebugToken = os.postV1AppExchangeDebugToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangeDeviceCheckToken = os.postV1AppExchangeDeviceCheckToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangePlayIntegrityToken = os.postV1AppExchangePlayIntegrityToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangeRecaptchaEnterpriseToken =
  os.postV1AppExchangeRecaptchaEnterpriseToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AppExchangeRecaptchaV3Token = os.postV1AppExchangeRecaptchaV3Token.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppExchangeSafetyNetToken = os.postV1AppExchangeSafetyNetToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppGenerateAppAttestChallenge = os.postV1AppGenerateAppAttestChallenge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AppGeneratePlayIntegrityChallenge =
  os.postV1AppGeneratePlayIntegrityChallenge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsAppAttestConfigBatchGet =
  os.getV1ParentAppsAppAttestConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsDeviceCheckConfigBatchGet =
  os.getV1ParentAppsDeviceCheckConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsPlayIntegrityConfigBatchGet =
  os.getV1ParentAppsPlayIntegrityConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsRecaptchaEnterpriseConfigBatchGet =
  os.getV1ParentAppsRecaptchaEnterpriseConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsRecaptchaV3ConfigBatchGet =
  os.getV1ParentAppsRecaptchaV3ConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentAppsSafetyNetConfigBatchGet =
  os.getV1ParentAppsSafetyNetConfigBatchGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDebugTokens = os.getV1ParentDebugTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDebugTokens = os.postV1ParentDebugTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentServices = os.getV1ParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentServicesBatchUpdate = os.postV1ParentServicesBatchUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
