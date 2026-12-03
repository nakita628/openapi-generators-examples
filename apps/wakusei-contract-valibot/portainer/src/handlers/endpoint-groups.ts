import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEndpointGroups = os.getEndpointGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEndpointGroups = os.postEndpointGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEndpointGroupsId = os.getEndpointGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointGroupsId = os.putEndpointGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEndpointGroupsId = os.deleteEndpointGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEndpointGroupsIdEndpointsEndpointId =
  os.putEndpointGroupsIdEndpointsEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteEndpointGroupsIdEndpointsEndpointId =
  os.deleteEndpointGroupsIdEndpointsEndpointId.handler(async ({ input }) => { throw new Error('Not implemented') })
