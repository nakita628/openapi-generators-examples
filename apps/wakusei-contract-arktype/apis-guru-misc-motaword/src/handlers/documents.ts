import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocuments = os.getDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsSubjects = os.getDocumentsSubjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentId = os.getDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentIdProgress = os.getDocumentsDocumentIdProgress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsDocumentIdRegeneratePreview =
  os.postDocumentsDocumentIdRegeneratePreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentIdSimilars = os.getDocumentsDocumentIdSimilars.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsDocumentIdUseAsDraft = os.postDocumentsDocumentIdUseAsDraft.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDocumentsDocumentIdUseAsRegular = os.postDocumentsDocumentIdUseAsRegular.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
