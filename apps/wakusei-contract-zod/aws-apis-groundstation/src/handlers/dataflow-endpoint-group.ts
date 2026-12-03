import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDataflowEndpointGroup = os.getDataflowEndpointGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDataflowEndpointGroup = os.postDataflowEndpointGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDataflowEndpointGroupDataflowEndpointGroupId =
  os.getDataflowEndpointGroupDataflowEndpointGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDataflowEndpointGroupDataflowEndpointGroupId =
  os.deleteDataflowEndpointGroupDataflowEndpointGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
