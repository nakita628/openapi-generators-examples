import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiChapterChapterNumber = os.getApiChapterChapterNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiIndexTermBrowse = os.getApiIndexTermBrowse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiIndexTermIndexTermId = os.getApiIndexTermIndexTermId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPart = os.getApiPart.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPartPartNumber = os.getApiPartPartNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSearchIndexTermSearchResultsSearchTerm =
  os.getApiSearchIndexTermSearchResultsSearchTerm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSearchParagraphReference = os.getApiSearchParagraphReference.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSearchParagraphSearchResultsSearchTerm =
  os.getApiSearchParagraphSearchResultsSearchTerm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSearchSectionSearchResultsSearchTerm =
  os.getApiSearchSectionSearchResultsSearchTerm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSectionSectionId = os.getApiSectionSectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSectionSectionIdStep = os.getApiSectionSectionIdStep.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
