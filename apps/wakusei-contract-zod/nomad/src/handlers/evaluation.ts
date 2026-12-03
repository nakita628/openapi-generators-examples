import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEvaluationEvalID = os.getEvaluationEvalID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEvaluationEvalIDAllocations = os.getEvaluationEvalIDAllocations.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
