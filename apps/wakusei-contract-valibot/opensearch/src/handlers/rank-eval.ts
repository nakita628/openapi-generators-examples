import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getRankEval = os.getRankEval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postRankEval = os.postRankEval.handler(async ({ input }) => { throw new Error('Not implemented') })
