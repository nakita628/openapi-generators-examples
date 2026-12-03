import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeviceInvitesDeviceInviteId = os.getDeviceInvitesDeviceInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDeviceInvitesDeviceInviteId = os.deleteDeviceInvitesDeviceInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDeviceInvitesDeviceInviteIdResend =
  os.postDeviceInvitesDeviceInviteIdResend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeviceInvitesAccept = os.postDeviceInvitesAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
