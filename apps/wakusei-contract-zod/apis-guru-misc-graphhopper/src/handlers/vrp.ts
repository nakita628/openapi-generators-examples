import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVrp = os.postVrp.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postVrpOptimize = os.postVrpOptimize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVrpSolutionJobId = os.getVrpSolutionJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
