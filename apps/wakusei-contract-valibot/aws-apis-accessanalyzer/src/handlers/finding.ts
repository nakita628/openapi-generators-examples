import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFindingIdAnalyzerArn = os.getFindingIdAnalyzerArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFinding = os.postFinding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putFinding = os.putFinding.handler(async ({ input }) => { throw new Error('Not implemented') })
