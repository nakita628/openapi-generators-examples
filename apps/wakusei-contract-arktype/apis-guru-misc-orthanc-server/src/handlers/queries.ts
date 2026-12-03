import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQueries = os.getQueries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesId = os.getQueriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteQueriesId = os.deleteQueriesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesIdAnswers = os.getQueriesIdAnswers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesIdAnswersIndex = os.getQueriesIdAnswersIndex.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesIdAnswersIndexContent = os.getQueriesIdAnswersIndexContent.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQueriesIdAnswersIndexQueryInstances =
  os.postQueriesIdAnswersIndexQueryInstances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueriesIdAnswersIndexQuerySeries = os.postQueriesIdAnswersIndexQuerySeries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQueriesIdAnswersIndexQueryStudies =
  os.postQueriesIdAnswersIndexQueryStudies.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueriesIdAnswersIndexRetrieve = os.postQueriesIdAnswersIndexRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQueriesIdLevel = os.getQueriesIdLevel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesIdModality = os.getQueriesIdModality.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQueriesIdQuery = os.getQueriesIdQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQueriesIdRetrieve = os.postQueriesIdRetrieve.handler(async ({ input }) => { throw new Error('Not implemented') })
