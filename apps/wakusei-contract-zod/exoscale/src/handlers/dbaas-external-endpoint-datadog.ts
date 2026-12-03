import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postDbaasExternalEndpointDatadogName = os.postDbaasExternalEndpointDatadogName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDbaasExternalEndpointDatadogEndpointId =
  os.getDbaasExternalEndpointDatadogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasExternalEndpointDatadogEndpointId =
  os.putDbaasExternalEndpointDatadogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasExternalEndpointDatadogEndpointId =
  os.deleteDbaasExternalEndpointDatadogEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
