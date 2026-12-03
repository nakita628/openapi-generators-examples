import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2LoggingLevel = os.getV2LoggingLevel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoggingLevel = os.postV2LoggingLevel.handler(async ({ input }) => { throw new Error('Not implemented') })
