import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMatrix = os.getMatrix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMatrix = os.postMatrix.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMatrixCalculate = os.postMatrixCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getMatrixSolutionJobId = os.getMatrixSolutionJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
