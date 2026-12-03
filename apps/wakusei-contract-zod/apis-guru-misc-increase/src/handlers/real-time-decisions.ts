import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRealTimeDecisionsRealTimeDecisionId =
  os.getRealTimeDecisionsRealTimeDecisionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRealTimeDecisionsRealTimeDecisionIdAction =
  os.postRealTimeDecisionsRealTimeDecisionIdAction.handler(async ({ input }) => { throw new Error('Not implemented') })
