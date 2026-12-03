import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppApi = os.getAppApi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCommit = os.getAppCommit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppCoseSignaturesConfig = os.getAppCoseSignaturesConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppCustomAuth = os.getAppCustomAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogBlockingPrivate = os.getAppLogBlockingPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogBlockingPrivate = os.postAppLogBlockingPrivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogBlockingPrivateReceipt = os.postAppLogBlockingPrivateReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogCoseSignedContent = os.postAppLogCoseSignedContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivate = os.getAppLogPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogPrivate = os.postAppLogPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppLogPrivate = os.deleteAppLogPrivate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogPrivateAdminOnly = os.postAppLogPrivateAdminOnly.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAppLogPrivateAll = os.deleteAppLogPrivateAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogPrivateAnonymous = os.postAppLogPrivateAnonymous.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogPrivateAnonymousV2 = os.postAppLogPrivateAnonymousV2.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivateBackup = os.getAppLogPrivateBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPrivateCommitted = os.getAppLogPrivateCommitted.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivateCount = os.getAppLogPrivateCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPrivateHistorical = os.getAppLogPrivateHistorical.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivateHistoricalHandle = os.getAppLogPrivateHistoricalHandle.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivateHistoricalSparse = os.getAppLogPrivateHistoricalSparse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPrivateHistoricalReceipt = os.getAppLogPrivateHistoricalReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogPrivateInstallCommittedIndex =
  os.postAppLogPrivateInstallCommittedIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogPrivateOptionalCommit = os.postAppLogPrivateOptionalCommit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogPrivatePrefixCert = os.postAppLogPrivatePrefixCert.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogPrivateRawTextId = os.postAppLogPrivateRawTextId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppLogPrivateUninstallCommittedIndex =
  os.postAppLogPrivateUninstallCommittedIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPublic = os.getAppLogPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogPublic = os.postAppLogPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppLogPublic = os.deleteAppLogPublic.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAppLogPublicAll = os.deleteAppLogPublicAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPublicBackup = os.getAppLogPublicBackup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPublicCoseEndorsements = os.getAppLogPublicCoseEndorsements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicCoseReceipt = os.getAppLogPublicCoseReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicCoseSignature = os.getAppLogPublicCoseSignature.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicCount = os.getAppLogPublicCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppLogPublicHistoricalRange = os.getAppLogPublicHistoricalRange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicHistoricalReceipt = os.getAppLogPublicHistoricalReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicTrustedKeys = os.getAppLogPublicTrustedKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogPublicVerifyCoseReceipt = os.getAppLogPublicVerifyCoseReceipt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogRequestQuery = os.getAppLogRequestQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppLogSignedStatement = os.postAppLogSignedStatement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAppLogTransparentStatement = os.getAppLogTransparentStatement.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAppMultiAuth = os.postAppMultiAuth.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppReceipt = os.getAppReceipt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppReceiptCose = os.getAppReceiptCose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAppTx = os.getAppTx.handler(async ({ input }) => { throw new Error('Not implemented') })
