import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getGuestStarChannelSettings = os.getGuestStarChannelSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putGuestStarChannelSettings = os.putGuestStarChannelSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getGuestStarSession = os.getGuestStarSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGuestStarSession = os.postGuestStarSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGuestStarSession = os.deleteGuestStarSession.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getGuestStarInvites = os.getGuestStarInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGuestStarInvites = os.postGuestStarInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGuestStarInvites = os.deleteGuestStarInvites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGuestStarSlot = os.postGuestStarSlot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteGuestStarSlot = os.deleteGuestStarSlot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGuestStarSlot = os.patchGuestStarSlot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchGuestStarSlotSettings = os.patchGuestStarSlotSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
