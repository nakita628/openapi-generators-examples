import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiLogs = os.getApiLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLogsRequestId = os.getApiLogsRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
