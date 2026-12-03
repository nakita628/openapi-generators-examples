import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUserAccount = os.getUserAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserCredits = os.getUserCredits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserEmail = os.getUserEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserEmail = os.putUserEmail.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserPassword = os.putUserPassword.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserProfile = os.getUserProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserProfile = os.patchUserProfile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserScheduledSends = os.getUserScheduledSends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUserScheduledSends = os.postUserScheduledSends.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserScheduledSendsBatchId = os.getUserScheduledSendsBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserScheduledSendsBatchId = os.deleteUserScheduledSendsBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserScheduledSendsBatchId = os.patchUserScheduledSendsBatchId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserSettingsEnforcedTls = os.getUserSettingsEnforcedTls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserSettingsEnforcedTls = os.patchUserSettingsEnforcedTls.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserUsername = os.getUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putUserUsername = os.putUserUsername.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserWebhooksEventSettings = os.getUserWebhooksEventSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserWebhooksEventSettings = os.patchUserWebhooksEventSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserWebhooksEventSettingsSigned = os.getUserWebhooksEventSettingsSigned.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUserWebhooksEventSettingsSigned = os.patchUserWebhooksEventSettingsSigned.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserWebhooksEventTest = os.postUserWebhooksEventTest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserWebhooksParseSettings = os.getUserWebhooksParseSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUserWebhooksParseSettings = os.postUserWebhooksParseSettings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUserWebhooksParseSettingsHostname = os.getUserWebhooksParseSettingsHostname.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUserWebhooksParseSettingsHostname =
  os.deleteUserWebhooksParseSettingsHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUserWebhooksParseSettingsHostname =
  os.patchUserWebhooksParseSettingsHostname.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUserWebhooksParseStats = os.getUserWebhooksParseStats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
