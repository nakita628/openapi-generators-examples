import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiDailyreportsDailyreports = os.getApiDailyreportsDailyreports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWrittenquestionsQuestions = os.getApiWrittenquestionsQuestions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWrittenquestionsQuestionsDateUin =
  os.getApiWrittenquestionsQuestionsDateUin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWrittenquestionsQuestionsId = os.getApiWrittenquestionsQuestionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWrittenstatementsStatements = os.getApiWrittenstatementsStatements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWrittenstatementsStatementsDateUin =
  os.getApiWrittenstatementsStatementsDateUin.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWrittenstatementsStatementsId = os.getApiWrittenstatementsStatementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
