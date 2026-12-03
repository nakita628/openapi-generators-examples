import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBroadcasts = os.getBroadcasts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcasts = os.postBroadcasts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBroadcastsId = os.getBroadcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBroadcastsId = os.deleteBroadcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchBroadcastsId = os.patchBroadcastsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastsIdSend = os.postBroadcastsIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastsIdCancel = os.postBroadcastsIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBroadcastsIdDuplicate = os.postBroadcastsIdDuplicate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBroadcastsIdRecipients = os.getBroadcastsIdRecipients.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBroadcastsIdClickedLinks = os.getBroadcastsIdClickedLinks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
