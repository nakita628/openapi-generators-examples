import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Balances = os.getV2Balances.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BalancesBalanceId = os.getV2BalancesBalanceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BalancesPrimary = os.getV2BalancesPrimary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BalancesBalanceIdReport = os.getV2BalancesBalanceIdReport.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BalancesBalanceIdTransactions = os.getV2BalancesBalanceIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Reports = os.postV2Reports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ReportsReportId = os.getV2ReportsReportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Settlements = os.getV2Settlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SettlementsSettlementId = os.getV2SettlementsSettlementId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SettlementsOpen = os.getV2SettlementsOpen.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SettlementsNext = os.getV2SettlementsNext.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SettlementsSettlementIdPayments = os.getV2SettlementsSettlementIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SettlementsSettlementIdCaptures = os.getV2SettlementsSettlementIdCaptures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SettlementsSettlementIdRefunds = os.getV2SettlementsSettlementIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SettlementsSettlementIdChargebacks =
  os.getV2SettlementsSettlementIdChargebacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Invoices = os.getV2Invoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InvoicesInvoiceId = os.getV2InvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Permissions = os.getV2Permissions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PermissionsPermissionId = os.getV2PermissionsPermissionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OrganizationsOrganizationId = os.getV2OrganizationsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2OrganizationsMe = os.getV2OrganizationsMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OrganizationsMePartner = os.getV2OrganizationsMePartner.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Profiles = os.getV2Profiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Profiles = os.postV2Profiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProfilesProfileId = os.getV2ProfilesProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ProfilesProfileId = os.deleteV2ProfilesProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2ProfilesProfileId = os.patchV2ProfilesProfileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProfilesMe = os.getV2ProfilesMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OnboardingMe = os.getV2OnboardingMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OnboardingMe = os.postV2OnboardingMe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Capabilities = os.getV2Capabilities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Clients = os.getV2Clients.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ClientsOrganizationId = os.getV2ClientsOrganizationId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ClientLinks = os.postV2ClientLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Webhooks = os.getV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Webhooks = os.postV2Webhooks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2WebhooksWebhookId = os.getV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2WebhooksWebhookId = os.deleteV2WebhooksWebhookId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2WebhooksWebhookId = os.patchV2WebhooksWebhookId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WebhooksWebhookIdPing = os.postV2WebhooksWebhookIdPing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2EventsWebhookEventId = os.getV2EventsWebhookEventId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ConnectBalanceTransfers = os.getV2ConnectBalanceTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ConnectBalanceTransfers = os.postV2ConnectBalanceTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ConnectBalanceTransfersBalanceTransferId =
  os.getV2ConnectBalanceTransfersBalanceTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Payments = os.getV2Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Payments = os.postV2Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentId = os.getV2PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2PaymentsPaymentId = os.deleteV2PaymentsPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2PaymentsPaymentId = os.patchV2PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsPaymentIdReleaseAuthorization =
  os.postV2PaymentsPaymentIdReleaseAuthorization.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2UnmatchedCreditTransfers = os.getV2UnmatchedCreditTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2UnmatchedCreditTransfersUnmatchedCreditTransferId =
  os.getV2UnmatchedCreditTransfersUnmatchedCreditTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch =
  os.postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdMatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn =
  os.postV2UnmatchedCreditTransfersUnmatchedCreditTransferIdReturn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Sessions = os.postV2Sessions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SessionsSessionId = os.getV2SessionsSessionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Methods = os.getV2Methods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MethodsAll = os.getV2MethodsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MethodsMethodId = os.getV2MethodsMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProfilesProfileIdMethodsMethodId =
  os.postV2ProfilesProfileIdMethodsMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ProfilesProfileIdMethodsMethodId =
  os.deleteV2ProfilesProfileIdMethodsMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId =
  os.postV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId =
  os.deleteV2ProfilesProfileIdMethodsMethodIdIssuersIssuerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentIdRefunds = os.getV2PaymentsPaymentIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentsPaymentIdRefunds = os.postV2PaymentsPaymentIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentsPaymentIdRefundsRefundId =
  os.getV2PaymentsPaymentIdRefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2PaymentsPaymentIdRefundsRefundId =
  os.deleteV2PaymentsPaymentIdRefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Refunds = os.getV2Refunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentIdChargebacks = os.getV2PaymentsPaymentIdChargebacks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentsPaymentIdChargebacksChargebackId =
  os.getV2PaymentsPaymentIdChargebacksChargebackId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Chargebacks = os.getV2Chargebacks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentIdCaptures = os.getV2PaymentsPaymentIdCaptures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentsPaymentIdCaptures = os.postV2PaymentsPaymentIdCaptures.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentsPaymentIdCapturesCaptureId =
  os.getV2PaymentsPaymentIdCapturesCaptureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2WalletsApplepaySessions = os.postV2WalletsApplepaySessions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentLinks = os.getV2PaymentLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentLinks = os.postV2PaymentLinks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentLinksPaymentLinkId = os.getV2PaymentLinksPaymentLinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2PaymentLinksPaymentLinkId = os.deleteV2PaymentLinksPaymentLinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2PaymentLinksPaymentLinkId = os.patchV2PaymentLinksPaymentLinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentLinksPaymentLinkIdPayments =
  os.getV2PaymentLinksPaymentLinkIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Terminals = os.getV2Terminals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TerminalsTerminalId = os.getV2TerminalsTerminalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TerminalsPairingCodes = os.getV2TerminalsPairingCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TerminalsPairingCodes = os.postV2TerminalsPairingCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TerminalsPairingCodesPairingCodeId =
  os.getV2TerminalsPairingCodesPairingCodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2TerminalsPairingCodesPairingCodeId =
  os.deleteV2TerminalsPairingCodesPairingCodeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentIdDisputes = os.getV2PaymentsPaymentIdDisputes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Disputes = os.getV2Disputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DisputesDisputeId = os.getV2DisputesDisputeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DisputesDisputeIdDefenses = os.getV2DisputesDisputeIdDefenses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DisputesDisputeIdDefenses = os.postV2DisputesDisputeIdDefenses.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DisputesDisputeIdResolutions = os.postV2DisputesDisputeIdResolutions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DisputesDisputeIdDefensesDefenseId =
  os.getV2DisputesDisputeIdDefensesDefenseId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Files = os.getV2Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Files = os.postV2Files.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2FilesFileId = os.getV2FilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentIdRoutes = os.getV2PaymentsPaymentIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentsPaymentIdRoutes = os.postV2PaymentsPaymentIdRoutes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PaymentsPaymentIdRoutesRouteId = os.getV2PaymentsPaymentIdRoutesRouteId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Customers = os.getV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Customers = os.postV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerId = os.getV2CustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerId = os.deleteV2CustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2CustomersCustomerId = os.patchV2CustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerIdPayments = os.getV2CustomersCustomerIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CustomersCustomerIdPayments = os.postV2CustomersCustomerIdPayments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerIdMandates = os.getV2CustomersCustomerIdMandates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CustomersCustomerIdMandates = os.postV2CustomersCustomerIdMandates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerIdMandatesMandateId =
  os.getV2CustomersCustomerIdMandatesMandateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerIdMandatesMandateId =
  os.deleteV2CustomersCustomerIdMandatesMandateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerIdSubscriptions =
  os.getV2CustomersCustomerIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CustomersCustomerIdSubscriptions =
  os.postV2CustomersCustomerIdSubscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerIdSubscriptionsSubscriptionId =
  os.getV2CustomersCustomerIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerIdSubscriptionsSubscriptionId =
  os.deleteV2CustomersCustomerIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2CustomersCustomerIdSubscriptionsSubscriptionId =
  os.patchV2CustomersCustomerIdSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Subscriptions = os.getV2Subscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments =
  os.getV2CustomersCustomerIdSubscriptionsSubscriptionIdPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SalesInvoices = os.getV2SalesInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SalesInvoices = os.postV2SalesInvoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SalesInvoicesSalesInvoiceId = os.getV2SalesInvoicesSalesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2SalesInvoicesSalesInvoiceId = os.deleteV2SalesInvoicesSalesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2SalesInvoicesSalesInvoiceId = os.patchV2SalesInvoicesSalesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BusinessAccountsAccounts = os.getV2BusinessAccountsAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BusinessAccountsAccounts = os.postV2BusinessAccountsAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BusinessAccountsAccountsBusinessAccountId =
  os.getV2BusinessAccountsAccountsBusinessAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BusinessAccountsAccountsBusinessAccountIdTransactions =
  os.getV2BusinessAccountsAccountsBusinessAccountIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId =
  os.getV2BusinessAccountsAccountsBusinessAccountIdTransactionsTransactionId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV2BusinessAccountsTransfers = os.postV2BusinessAccountsTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BusinessAccountsTransfersBusinessAccountsTransferId =
  os.getV2BusinessAccountsTransfersBusinessAccountsTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BusinessAccountsPayeeVerifications =
  os.postV2BusinessAccountsPayeeVerifications.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BusinessAccountsDraftTransfers = os.getV2BusinessAccountsDraftTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2BusinessAccountsDraftTransfers = os.postV2BusinessAccountsDraftTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BusinessAccountsDraftTransfersDraftTransferId =
  os.getV2BusinessAccountsDraftTransfersDraftTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2BusinessAccountsDraftTransfersDraftTransferId =
  os.deleteV2BusinessAccountsDraftTransfersDraftTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Payouts = os.getV2Payouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Payouts = os.postV2Payouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PayoutsPayoutId = os.getV2PayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2PayoutsPayoutId = os.deleteV2PayoutsPayoutId.handler(async ({ input }) => { throw new Error('Not implemented') })
