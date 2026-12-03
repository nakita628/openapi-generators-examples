import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1LocationGenerateRandomBytes = os.postV1LocationGenerateRandomBytes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocations = os.getV1NameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NamePublicKey = os.getV1NamePublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAsymmetricDecrypt = os.postV1NameAsymmetricDecrypt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1NameAsymmetricSign = os.postV1NameAsymmetricSign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDecrypt = os.postV1NameDecrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDestroy = os.postV1NameDestroy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameEncrypt = os.postV1NameEncrypt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameMacSign = os.postV1NameMacSign.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameMacVerify = os.postV1NameMacVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRestore = os.postV1NameRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameUpdatePrimaryVersion = os.postV1NameUpdatePrimaryVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NameVerifyConnectivity = os.getV1NameVerifyConnectivity.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCryptoKeyVersions = os.getV1ParentCryptoKeyVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentCryptoKeyVersions = os.postV1ParentCryptoKeyVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentCryptoKeyVersionsImport = os.postV1ParentCryptoKeyVersionsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentCryptoKeys = os.getV1ParentCryptoKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentCryptoKeys = os.postV1ParentCryptoKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentEkmConnections = os.getV1ParentEkmConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentEkmConnections = os.postV1ParentEkmConnections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentImportJobs = os.getV1ParentImportJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentImportJobs = os.postV1ParentImportJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentKeyRings = os.getV1ParentKeyRings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentKeyRings = os.postV1ParentKeyRings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ResourceGetIamPolicy = os.getV1ResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceSetIamPolicy = os.postV1ResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ResourceTestIamPermissions = os.postV1ResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
