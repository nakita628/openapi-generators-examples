import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLogs = os.getLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogsLogId = os.getLogsLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
