import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSurveys = os.getSurveys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSurveysSurveyIdInterviews = os.getSurveysSurveyIdInterviews.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSurveysSurveyIdMetadata = os.getSurveysSurveyIdMetadata.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
