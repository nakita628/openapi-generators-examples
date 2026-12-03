import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApis = os.getApis.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApisApiVersionRest = os.getApisApiVersionRest.handler(async ({ input }) => { throw new Error('Not implemented') })
