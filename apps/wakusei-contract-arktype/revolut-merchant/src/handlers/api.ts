import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApiOrders = os.getApiOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrders = os.postApiOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiOrdersOrderId = os.getApiOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiOrdersOrderId = os.patchApiOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersOrderIdIncrementAuthorisation =
  os.postApiOrdersOrderIdIncrementAuthorisation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersOrderIdCapture = os.postApiOrdersOrderIdCapture.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiOrdersOrderIdCancel = os.postApiOrdersOrderIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiOrdersOrderIdRefund = os.postApiOrdersOrderIdRefund.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiOrdersOrderIdPayments = os.getApiOrdersOrderIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiOrdersOrderIdPayments = os.postApiOrdersOrderIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCustomers = os.getApiCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiCustomers = os.postApiCustomers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCustomersCustomerId = os.getApiCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiCustomersCustomerId = os.deleteApiCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiCustomersCustomerId = os.patchApiCustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiCustomersCustomerIdPaymentMethods =
  os.getApiCustomersCustomerIdPaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiCustomersCustomerIdPaymentMethodsPaymentMethodId =
  os.getApiCustomersCustomerIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId =
  os.deleteApiCustomersCustomerIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId =
  os.patchApiCustomersCustomerIdPaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDisputes = os.getApiDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiDisputesDisputeId = os.getApiDisputesDisputeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiDisputesDisputeIdAccept = os.postApiDisputesDisputeIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDisputesDisputeIdEvidences = os.postApiDisputesDisputeIdEvidences.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiDisputesDisputeIdChallenge = os.postApiDisputesDisputeIdChallenge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPaymentsPaymentId = os.getApiPaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionPlans = os.getApiSubscriptionPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSubscriptionPlans = os.postApiSubscriptionPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionPlansSubscriptionPlanId =
  os.getApiSubscriptionPlansSubscriptionPlanId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptions = os.getApiSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSubscriptions = os.postApiSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionsSubscriptionId = os.getApiSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiSubscriptionsSubscriptionId = os.patchApiSubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSubscriptionsSubscriptionIdCancel =
  os.postApiSubscriptionsSubscriptionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSubscriptionsSubscriptionIdChangePlan =
  os.postApiSubscriptionsSubscriptionIdChangePlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSubscriptionsSubscriptionIdChangeRenewalDate =
  os.postApiSubscriptionsSubscriptionIdChangeRenewalDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionsSubscriptionIdCycles =
  os.getApiSubscriptionsSubscriptionIdCycles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionsSubscriptionIdCyclesCycleId =
  os.getApiSubscriptionsSubscriptionIdCyclesCycleId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiSubscriptionUsages = os.getApiSubscriptionUsages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiSubscriptionUsages = os.postApiSubscriptionUsages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSubscriptionUsagesUsageId = os.getApiSubscriptionUsagesUsageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSubscriptionUsagesUsageId = os.deleteApiSubscriptionUsagesUsageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiSubscriptionUsagesUsageId = os.patchApiSubscriptionUsagesUsageId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPayouts = os.getApiPayouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiPayoutsPayoutId = os.getApiPayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiReportRuns = os.postApiReportRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiReportRunsReportRunId = os.getApiReportRunsReportRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiReportRunsReportRunIdFile = os.getApiReportRunsReportRunIdFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiWebhooks = os.getApiWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiWebhooks = os.postApiWebhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiWebhooksWebhookId = os.getApiWebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteApiWebhooksWebhookId = os.deleteApiWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiWebhooksWebhookId = os.patchApiWebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiWebhooksWebhookIdRotateSigningSecret =
  os.postApiWebhooksWebhookIdRotateSigningSecret.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiApplePayDomainsRegister = os.postApiApplePayDomainsRegister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiApplePayDomainsUnregister = os.postApiApplePayDomainsUnregister.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiSynchronousWebhooks = os.getApiSynchronousWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiSynchronousWebhooks = os.postApiSynchronousWebhooks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiSynchronousWebhooksSynchronousWebhookId =
  os.deleteApiSynchronousWebhooksSynchronousWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLocations = os.getApiLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiLocations = os.postApiLocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApiLocationsLocationId = os.getApiLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteApiLocationsLocationId = os.deleteApiLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchApiLocationsLocationId = os.patchApiLocationsLocationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiTerminals = os.getApiTerminals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApiOrdersOrderIdPaymentIntents = os.postApiOrdersOrderIdPaymentIntents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApiPaymentIntentsPaymentIntentId = os.getApiPaymentIntentsPaymentIntentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postApiPaymentIntentsPaymentIntentIdCancel =
  os.postApiPaymentIntentsPaymentIntentIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
