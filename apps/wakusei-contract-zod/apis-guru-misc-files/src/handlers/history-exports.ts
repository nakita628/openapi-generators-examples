import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postHistoryExports = os.postHistoryExports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getHistoryExportsId = os.getHistoryExportsId.handler(async ({ input }) => { throw new Error('Not implemented') })
