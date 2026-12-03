import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getOriginEndpoints = os.getOriginEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postOriginEndpoints = os.postOriginEndpoints.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getOriginEndpointsId = os.getOriginEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putOriginEndpointsId = os.putOriginEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteOriginEndpointsId = os.deleteOriginEndpointsId.handler(async ({ input }) => { throw new Error('Not implemented') })
