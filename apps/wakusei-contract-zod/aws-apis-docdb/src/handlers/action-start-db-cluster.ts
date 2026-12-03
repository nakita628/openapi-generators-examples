import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionStartDBCluster = os.getActionStartDBCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionStartDBCluster = os.postActionStartDBCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
