import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameLocations = os.getV1betaNameLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameOperations = os.getV1betaNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaNameCancel = os.postV1betaNameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentBackups = os.getV1betaParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentBackups = os.postV1betaParentBackups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentFederations = os.getV1betaParentFederations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentFederations = os.postV1betaParentFederations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentMetadataImports = os.getV1betaParentMetadataImports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentMetadataImports = os.postV1betaParentMetadataImports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentServices = os.getV1betaParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentServices = os.postV1betaParentServices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaResourceGetIamPolicy = os.getV1betaResourceGetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaResourceRemoveIamPolicy = os.postV1betaResourceRemoveIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaResourceSetIamPolicy = os.postV1betaResourceSetIamPolicy.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaResourceTestIamPermissions = os.postV1betaResourceTestIamPermissions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServiceAlterLocation = os.postV1betaServiceAlterLocation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServiceExportMetadata = os.postV1betaServiceExportMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServiceMoveTableToDatabase = os.postV1betaServiceMoveTableToDatabase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServiceQueryMetadata = os.postV1betaServiceQueryMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServiceRestore = os.postV1betaServiceRestore.handler(async ({ input }) => { throw new Error('Not implemented') })
