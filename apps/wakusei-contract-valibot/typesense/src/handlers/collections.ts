import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCollections = os.getCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollections = os.postCollections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionName = os.getCollectionsCollectionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteCollectionsCollectionName = os.deleteCollectionsCollectionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchCollectionsCollectionName = os.patchCollectionsCollectionName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCollectionsCollectionNameDocuments =
  os.postCollectionsCollectionNameDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollectionNameDocuments =
  os.deleteCollectionsCollectionNameDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCollectionsCollectionNameDocuments =
  os.patchCollectionsCollectionNameDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionNameDocumentsSearch =
  os.getCollectionsCollectionNameDocumentsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionNameDocumentsExport =
  os.getCollectionsCollectionNameDocumentsExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCollectionsCollectionNameDocumentsImport =
  os.postCollectionsCollectionNameDocumentsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCollectionsCollectionNameDocumentsDocumentId =
  os.getCollectionsCollectionNameDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCollectionsCollectionNameDocumentsDocumentId =
  os.deleteCollectionsCollectionNameDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCollectionsCollectionNameDocumentsDocumentId =
  os.patchCollectionsCollectionNameDocumentsDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
