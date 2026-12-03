import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateDomainEndpointOptions = os.getActionUpdateDomainEndpointOptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionUpdateDomainEndpointOptions =
  os.postActionUpdateDomainEndpointOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
