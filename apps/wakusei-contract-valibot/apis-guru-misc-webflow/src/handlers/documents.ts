import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocuments = os.getDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocuments = os.postDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocuments = os.deleteDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsDocumentId = os.getDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsDocumentId = os.deleteDocumentsDocumentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchDocumentsDocumentId = os.patchDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
