import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getInvites = os.getInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvites = os.postInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postInvitesMultiuse = os.postInvitesMultiuse.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvitesInviteId = os.deleteInvitesInviteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteInvitesMultiuseInviteId = os.deleteInvitesMultiuseInviteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postInvitesInviteIdResend = os.postInvitesInviteIdResend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
