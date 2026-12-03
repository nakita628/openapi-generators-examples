import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStatusConfig = os.getStatusConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusRuntimeinfo = os.getStatusRuntimeinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusBuildinfo = os.getStatusBuildinfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusFlags = os.getStatusFlags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusTsdb = os.getStatusTsdb.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusTsdbBlocks = os.getStatusTsdbBlocks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusWalreplay = os.getStatusWalreplay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStatusSelfMetrics = os.getStatusSelfMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
