import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1LocationInitialize = os.postV1LocationInitialize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameDelete = os.postV1NameDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameGet = os.postV1NameGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLock = os.postV1NameLock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDocumentLinks = os.postV1ParentDocumentLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentDocumentSchemas = os.getV1ParentDocumentSchemas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentDocumentSchemas = os.postV1ParentDocumentSchemas.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentDocuments = os.postV1ParentDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDocumentsSearch = os.postV1ParentDocumentsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentLinkedSources = os.postV1ParentLinkedSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ParentLinkedTargets = os.postV1ParentLinkedTargets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ParentRuleSets = os.getV1ParentRuleSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentRuleSets = os.postV1ParentRuleSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentSynonymSets = os.getV1ParentSynonymSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentSynonymSets = os.postV1ParentSynonymSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResourceFetchAcl = os.postV1ResourceFetchAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ResourceSetAcl = os.postV1ResourceSetAcl.handler(async ({ input }) => { throw new Error('Not implemented') })
