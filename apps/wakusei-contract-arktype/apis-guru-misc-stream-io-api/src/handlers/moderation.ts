import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postModerationBan = os.postModerationBan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModerationBan = os.deleteModerationBan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationFlag = os.postModerationFlag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModerationFlagsMessage = os.getModerationFlagsMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModerationMute = os.postModerationMute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationMuteChannel = os.postModerationMuteChannel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModerationUnflag = os.postModerationUnflag.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationUnmute = os.postModerationUnmute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationUnmuteChannel = os.postModerationUnmuteChannel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
