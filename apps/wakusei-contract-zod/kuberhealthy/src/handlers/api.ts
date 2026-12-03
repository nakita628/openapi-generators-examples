import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiEvents = os.getApiEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLogs = os.getApiLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLogsStream = os.getApiLogsStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiRun = os.postApiRun.handler(async ({ input }) => { throw new Error('Not implemented') })
