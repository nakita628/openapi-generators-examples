import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postModerationEnforcementsStatus = os.postModerationEnforcementsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModerationAutomodMessage = os.postModerationAutomodMessage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModerationAutomodSettings = os.getModerationAutomodSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putModerationAutomodSettings = os.putModerationAutomodSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModerationBanned = os.getModerationBanned.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationBans = os.postModerationBans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModerationBans = os.deleteModerationBans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModerationUnbanRequests = os.getModerationUnbanRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchModerationUnbanRequests = os.patchModerationUnbanRequests.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModerationBlockedTerms = os.getModerationBlockedTerms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postModerationBlockedTerms = os.postModerationBlockedTerms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModerationBlockedTerms = os.deleteModerationBlockedTerms.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModerationChat = os.deleteModerationChat.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModerationChannels = os.getModerationChannels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getModerationModerators = os.getModerationModerators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationModerators = os.postModerationModerators.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteModerationModerators = os.deleteModerationModerators.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getModerationShieldMode = os.getModerationShieldMode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putModerationShieldMode = os.putModerationShieldMode.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationWarnings = os.postModerationWarnings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postModerationSuspiciousUsers = os.postModerationSuspiciousUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteModerationSuspiciousUsers = os.deleteModerationSuspiciousUsers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
