import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateFlowLogs = os.getActionCreateFlowLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateFlowLogs = os.postActionCreateFlowLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
