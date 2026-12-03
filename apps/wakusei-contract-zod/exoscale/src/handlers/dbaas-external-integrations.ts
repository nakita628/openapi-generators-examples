import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasExternalIntegrationsServiceName =
  os.getDbaasExternalIntegrationsServiceName.handler(async ({ input }) => { throw new Error('Not implemented') })
