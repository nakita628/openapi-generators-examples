import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2LoggingOptions = os.getV2LoggingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoggingOptions = os.postV2LoggingOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
