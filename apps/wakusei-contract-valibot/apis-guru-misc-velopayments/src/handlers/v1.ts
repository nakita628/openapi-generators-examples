import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1Authenticate = os.postV1Authenticate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DeltasFundings = os.getV1DeltasFundings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DeltasPayments = os.getV1DeltasPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FundingsFundingId = os.getV1FundingsFundingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Logout = os.postV1Logout.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PasswordReset = os.postV1PasswordReset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentChannelRules = os.getV1PaymentChannelRules.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentauditFundings = os.getV1PaymentauditFundings.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentauditPayoutStatistics = os.getV1PaymentauditPayoutStatistics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PaymentsPaymentIdWithdraw = os.postV1PaymentsPaymentIdWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PayorLinks = os.getV1PayorLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PayorLinks = os.postV1PayorLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PayorsPayorId = os.getV1PayorsPayorId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PayorsPayorIdApplications = os.postV1PayorsPayorIdApplications.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PayorsPayorIdApplicationsApplicationIdKeys =
  os.postV1PayorsPayorIdApplicationsApplicationIdKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PayorsPayorIdBranding = os.getV1PayorsPayorIdBranding.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PayorsPayorIdBrandingLogos = os.postV1PayorsPayorIdBrandingLogos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PayorsPayorIdReminderEmailsUpdate =
  os.postV1PayorsPayorIdReminderEmailsUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SourceAccountsSourceAccountIdNotifications =
  os.postV1SourceAccountsSourceAccountIdNotifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SupportedCountries = os.getV1SupportedCountries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Validate = os.postV1Validate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Webhooks = os.getV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Webhooks = os.postV1Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WebhooksWebhookId = os.getV1WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebhooksWebhookId = os.postV1WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1WebhooksWebhookIdPing = os.postV1WebhooksWebhookIdPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
