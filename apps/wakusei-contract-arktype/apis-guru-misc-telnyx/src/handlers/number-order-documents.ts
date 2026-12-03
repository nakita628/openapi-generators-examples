import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNumberOrderDocuments = os.getNumberOrderDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postNumberOrderDocuments = os.postNumberOrderDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNumberOrderDocumentsNumberOrderDocumentId =
  os.getNumberOrderDocumentsNumberOrderDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchNumberOrderDocumentsNumberOrderDocumentId =
  os.patchNumberOrderDocumentsNumberOrderDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
