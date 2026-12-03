import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAvatarsBrowsersCode = os.getAvatarsBrowsersCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarsCreditCardsCode = os.getAvatarsCreditCardsCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAvatarsFavicon = os.getAvatarsFavicon.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarsFlagsCode = os.getAvatarsFlagsCode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarsImage = os.getAvatarsImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarsInitials = os.getAvatarsInitials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAvatarsQr = os.getAvatarsQr.handler(async ({ input }) => { throw new Error('Not implemented') })
