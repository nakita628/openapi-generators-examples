import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postLogsStderr = os.postLogsStderr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLogsStream = os.postLogsStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteLogsStream = os.deleteLogsStream.handler(async ({ input }) => { throw new Error('Not implemented') })
