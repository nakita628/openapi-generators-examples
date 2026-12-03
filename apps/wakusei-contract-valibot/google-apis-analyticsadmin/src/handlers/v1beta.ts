import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaAccountSummaries = os.getV1betaAccountSummaries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaAccounts = os.getV1betaAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaAccountsProvisionAccountTicket =
  os.postV1betaAccountsProvisionAccountTicket.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaProperties = os.getV1betaProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaProperties = os.postV1betaProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaAccountSearchChangeHistoryEvents =
  os.postV1betaAccountSearchChangeHistoryEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaEntityRunAccessReport = os.postV1betaEntityRunAccessReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameArchive = os.postV1betaNameArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentConversionEvents = os.getV1betaParentConversionEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentConversionEvents = os.postV1betaParentConversionEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentCustomDimensions = os.getV1betaParentCustomDimensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentCustomDimensions = os.postV1betaParentCustomDimensions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentCustomMetrics = os.getV1betaParentCustomMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentCustomMetrics = os.postV1betaParentCustomMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentDataStreams = os.getV1betaParentDataStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentDataStreams = os.postV1betaParentDataStreams.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentFirebaseLinks = os.getV1betaParentFirebaseLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentFirebaseLinks = os.postV1betaParentFirebaseLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentGoogleAdsLinks = os.getV1betaParentGoogleAdsLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentGoogleAdsLinks = os.postV1betaParentGoogleAdsLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentMeasurementProtocolSecrets =
  os.getV1betaParentMeasurementProtocolSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentMeasurementProtocolSecrets =
  os.postV1betaParentMeasurementProtocolSecrets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaPropertyAcknowledgeUserDataCollection =
  os.postV1betaPropertyAcknowledgeUserDataCollection.handler(async ({ input }) => { throw new Error('Not implemented') })
