import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getNormJudgeSearch = os.getNormJudgeSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getNormJudgeSearchNormJudgeSearchId = os.getNormJudgeSearchNormJudgeSearchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
