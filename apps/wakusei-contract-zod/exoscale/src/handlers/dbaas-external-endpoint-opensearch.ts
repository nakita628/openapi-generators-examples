import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDbaasExternalEndpointOpensearchEndpointId =
  os.getDbaasExternalEndpointOpensearchEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDbaasExternalEndpointOpensearchEndpointId =
  os.putDbaasExternalEndpointOpensearchEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDbaasExternalEndpointOpensearchEndpointId =
  os.deleteDbaasExternalEndpointOpensearchEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDbaasExternalEndpointOpensearchName =
  os.postDbaasExternalEndpointOpensearchName.handler(async ({ input }) => { throw new Error('Not implemented') })
