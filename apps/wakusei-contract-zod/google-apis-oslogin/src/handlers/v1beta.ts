import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameLoginProfile = os.getV1betaNameLoginProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentSshPublicKeys = os.postV1betaParentSshPublicKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentImportSshPublicKey = os.postV1betaParentImportSshPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
