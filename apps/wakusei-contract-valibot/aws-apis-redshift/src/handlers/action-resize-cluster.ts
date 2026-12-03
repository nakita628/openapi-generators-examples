import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionResizeCluster = os.getActionResizeCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionResizeCluster = os.postActionResizeCluster.handler(async ({ input }) => { throw new Error('Not implemented') })
