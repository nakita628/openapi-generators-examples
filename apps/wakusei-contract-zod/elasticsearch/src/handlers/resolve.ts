import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getResolveCluster = os.getResolveCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResolveClusterName = os.getResolveClusterName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getResolveIndexName = os.getResolveIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postResolveIndexName = os.postResolveIndexName.handler(async ({ input }) => { throw new Error('Not implemented') })
