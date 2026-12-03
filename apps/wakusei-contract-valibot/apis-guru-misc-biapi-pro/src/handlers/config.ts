import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getConfig = os.getConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postConfig = os.postConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getConfigLogs = os.getConfigLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
