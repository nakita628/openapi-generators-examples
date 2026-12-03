import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOpenapi = os.getOpenapi.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOpenapiV3 = os.getOpenapiV3.handler(async ({ input }) => { throw new Error('Not implemented') })
