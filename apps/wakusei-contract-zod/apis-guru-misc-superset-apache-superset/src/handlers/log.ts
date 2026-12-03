import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLog = os.getLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLog = os.postLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getLogPk = os.getLogPk.handler(async ({ input }) => { throw new Error('Not implemented') })
