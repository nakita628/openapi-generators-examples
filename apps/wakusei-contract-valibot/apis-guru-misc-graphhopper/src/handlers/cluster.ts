import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCluster = os.postCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postClusterCalculate = os.postClusterCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getClusterSolutionJobId = os.getClusterSolutionJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
