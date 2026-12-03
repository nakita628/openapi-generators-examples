import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBalancePlatformsId = os.getBalancePlatformsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalancePlatformsIdAccountHolders = os.getBalancePlatformsIdAccountHolders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBalancePlatformsIdTransactionRules =
  os.getBalancePlatformsIdTransactionRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalancePlatformsBalancePlatformIdPayoutSchedules =
  os.getBalancePlatformsBalancePlatformIdPayoutSchedules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalancePlatformsBalancePlatformIdPayoutSchedulesId =
  os.getBalancePlatformsBalancePlatformIdPayoutSchedulesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings =
  os.getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings =
  os.postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId =
  os.getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId =
  os.deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId =
  os.patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getBalancePlatformsIdTransferLimits = os.getBalancePlatformsIdTransferLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBalancePlatformsIdTransferLimits = os.postBalancePlatformsIdTransferLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBalancePlatformsIdTransferLimitsTransferLimitId =
  os.getBalancePlatformsIdTransferLimitsTransferLimitId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBalancePlatformsIdTransferLimitsTransferLimitId =
  os.deleteBalancePlatformsIdTransferLimitsTransferLimitId.handler(async ({ input }) => { throw new Error('Not implemented') })
