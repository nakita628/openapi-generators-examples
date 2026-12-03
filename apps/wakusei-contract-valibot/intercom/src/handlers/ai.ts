import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAiContentImportSources = os.getAiContentImportSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAiContentImportSources = os.postAiContentImportSources.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAiContentImportSourcesSourceId = os.getAiContentImportSourcesSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putAiContentImportSourcesSourceId = os.putAiContentImportSourcesSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAiContentImportSourcesSourceId = os.deleteAiContentImportSourcesSourceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAiExternalPages = os.getAiExternalPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAiExternalPages = os.postAiExternalPages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAiExternalPagesPageId = os.getAiExternalPagesPageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAiExternalPagesPageId = os.putAiExternalPagesPageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiExternalPagesPageId = os.deleteAiExternalPagesPageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postAiExternalPagesExternalPageIdTags =
  os.postAiExternalPagesExternalPageIdTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteAiExternalPagesExternalPageIdTagsId =
  os.deleteAiExternalPagesExternalPageIdTagsId.handler(async ({ input }) => { throw new Error('Not implemented') })
