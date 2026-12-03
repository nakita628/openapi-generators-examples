import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProviderJson = os.getProviderJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProviderServicesJson = os.getProviderServicesJson.handler(async ({ input }) => { throw new Error('Not implemented') })
