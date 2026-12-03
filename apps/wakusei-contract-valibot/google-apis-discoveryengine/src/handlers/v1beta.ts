import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1betaName = os.deleteV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1betaName = os.patchV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaNameOperations = os.getV1betaNameOperations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentDocuments = os.getV1betaParentDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1betaParentDocuments = os.postV1betaParentDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentDocumentsImport = os.postV1betaParentDocumentsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaParentUserEventsCollect = os.getV1betaParentUserEventsCollect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentUserEventsImport = os.postV1betaParentUserEventsImport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaParentUserEventsWrite = os.postV1betaParentUserEventsWrite.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaServingConfigRecommend = os.postV1betaServingConfigRecommend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
