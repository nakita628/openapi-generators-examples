import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameOperations = os.getV1NameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentCertificateIssuanceConfigs =
  os.getV1ParentCertificateIssuanceConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCertificateIssuanceConfigs =
  os.postV1ParentCertificateIssuanceConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentCertificateMapEntries = os.getV1ParentCertificateMapEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentCertificateMapEntries = os.postV1ParentCertificateMapEntries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCertificateMaps = os.getV1ParentCertificateMaps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentCertificateMaps = os.postV1ParentCertificateMaps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCertificates = os.getV1ParentCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCertificates = os.postV1ParentCertificates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDnsAuthorizations = os.getV1ParentDnsAuthorizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentDnsAuthorizations = os.postV1ParentDnsAuthorizations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentTrustConfigs = os.getV1ParentTrustConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentTrustConfigs = os.postV1ParentTrustConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
