import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getKycDocuments = os.getKycDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKycDocuments = os.postKycDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getKycDocumentsId = os.getKycDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putKycDocumentsId = os.putKycDocumentsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postKycDocumentsIdAcceptance = os.postKycDocumentsIdAcceptance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKycDocumentsIdMatches = os.postKycDocumentsIdMatches.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKycDocumentsIdRejection = os.postKycDocumentsIdRejection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postKycDocumentsIdReview = os.postKycDocumentsIdReview.handler(async ({ input }) => { throw new Error('Not implemented') })
