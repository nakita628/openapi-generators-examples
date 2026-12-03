import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSimCardGroups = os.getSimCardGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardGroups = os.postSimCardGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSimCardGroupsId = os.getSimCardGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSimCardGroupsId = os.deleteSimCardGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchSimCardGroupsId = os.patchSimCardGroupsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardGroupsIdActionsRemovePrivateWirelessGateway =
  os.postSimCardGroupsIdActionsRemovePrivateWirelessGateway.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSimCardGroupsIdActionsSetPrivateWirelessGateway =
  os.postSimCardGroupsIdActionsSetPrivateWirelessGateway.handler(async ({ input }) => { throw new Error('Not implemented') })
