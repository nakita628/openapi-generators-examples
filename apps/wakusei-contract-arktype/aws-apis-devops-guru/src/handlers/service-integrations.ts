import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getServiceIntegrations = os.getServiceIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putServiceIntegrations = os.putServiceIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
