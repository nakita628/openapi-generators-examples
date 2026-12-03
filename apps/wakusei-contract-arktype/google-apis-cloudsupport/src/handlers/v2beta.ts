import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2betaCaseClassificationsSearch = os.getV2betaCaseClassificationsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2betaCasesSearch = os.getV2betaCasesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaName = os.getV2betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2betaName = os.patchV2betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameClose = os.postV2betaNameClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaNameDownload = os.getV2betaNameDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaNameEscalate = os.postV2betaNameEscalate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaParentAttachments = os.getV2betaParentAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2betaParentAttachments = os.postV2betaParentAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2betaParentCases = os.getV2betaParentCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaParentCases = os.postV2betaParentCases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2betaParentComments = os.getV2betaParentComments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2betaParentComments = os.postV2betaParentComments.handler(async ({ input }) => { throw new Error('Not implemented') })
