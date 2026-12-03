import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getLoggingOptions = os.getLoggingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postLoggingOptions = os.postLoggingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
