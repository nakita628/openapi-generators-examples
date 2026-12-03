import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postSearch = os.postSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchJobIdFeedback = os.postSearchJobIdFeedback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchResearchPapers = os.getSearchResearchPapers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchResearchPapersId = os.getSearchResearchPapersId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchResearchPapersIdSimilar = os.getSearchResearchPapersIdSimilar.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSearchDeveloper = os.getSearchDeveloper.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchDeveloper = os.postSearchDeveloper.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSearchGov = os.getSearchGov.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSearchGov = os.postSearchGov.handler(async ({ input }) => { throw new Error('Not implemented') })
