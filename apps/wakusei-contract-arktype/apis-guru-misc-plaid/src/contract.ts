import { oc } from '@orpc/contract'
import {
  AccountsBalanceGetRequestSchema,
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyRemoveRequestSchema,
  AssetReportAuditCopyRemoveResponseSchema,
  AssetReportCreateRequestSchema,
  AssetReportCreateResponseSchema,
  AssetReportFilterRequestSchema,
  AssetReportFilterResponseSchema,
  AssetReportFreddieGetRequestSchema,
  AssetReportFreddieGetResponseSchema,
  AssetReportGetRequestSchema,
  AssetReportGetResponseSchema,
  AssetReportPDFGetRequestSchema,
  AssetReportRefreshRequestSchema,
  AssetReportRefreshResponseSchema,
  AssetReportRemoveRequestSchema,
  AssetReportRemoveResponseSchema,
  AuthGetRequestSchema,
  AuthGetResponseSchema,
  BankTransferBalanceGetRequestSchema,
  BankTransferBalanceGetResponseSchema,
  BankTransferCancelRequestSchema,
  BankTransferCancelResponseSchema,
  BankTransferCreateRequestSchema,
  BankTransferCreateResponseSchema,
  BankTransferEventListRequestSchema,
  BankTransferEventListResponseSchema,
  BankTransferEventSyncRequestSchema,
  BankTransferEventSyncResponseSchema,
  BankTransferGetRequestSchema,
  BankTransferGetResponseSchema,
  BankTransferListRequestSchema,
  BankTransferListResponseSchema,
  BankTransferMigrateAccountRequestSchema,
  BankTransferMigrateAccountResponseSchema,
  BankTransferSweepGetRequestSchema,
  BankTransferSweepGetResponseSchema,
  BankTransferSweepListRequestSchema,
  BankTransferSweepListResponseSchema,
  CategoriesGetRequestSchema,
  CategoriesGetResponseSchema,
  CreditAuditCopyTokenCreateRequestSchema,
  CreditAuditCopyTokenCreateResponseSchema,
  CreditAuditCopyTokenRemoveRequestSchema,
  CreditAuditCopyTokenRemoveResponseSchema,
  CreditAuditCopyTokenUpdateRequestSchema,
  CreditAuditCopyTokenUpdateResponseSchema,
  CreditBankEmploymentGetRequestSchema,
  CreditBankEmploymentGetResponseSchema,
  CreditBankIncomeGetRequestSchema,
  CreditBankIncomeGetResponseSchema,
  CreditBankIncomePDFGetRequestSchema,
  CreditBankIncomeRefreshRequestSchema,
  CreditBankIncomeRefreshResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayRefreshRequestSchema,
  CreditRelayRefreshResponseSchema,
  CreditRelayRemoveRequestSchema,
  CreditRelayRemoveResponseSchema,
  CreditSessionsGetRequestSchema,
  CreditSessionsGetResponseSchema,
  DashboardUserGetRequestSchema,
  DashboardUserGetResponseSchema,
  DashboardUserListRequestSchema,
  DashboardUserListResponseSchema,
  DepositSwitchAltCreateRequestSchema,
  DepositSwitchAltCreateResponseSchema,
  DepositSwitchCreateRequestSchema,
  DepositSwitchCreateResponseSchema,
  DepositSwitchGetRequestSchema,
  DepositSwitchGetResponseSchema,
  DepositSwitchTokenCreateRequestSchema,
  DepositSwitchTokenCreateResponseSchema,
  EmployersSearchRequestSchema,
  EmployersSearchResponseSchema,
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
  FDXNotificationSchema,
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
  IdentityVerificationCreateRequestSchema,
  IdentityVerificationCreateResponseSchema,
  IdentityVerificationGetRequestSchema,
  IdentityVerificationGetResponseSchema,
  IdentityVerificationListRequestSchema,
  IdentityVerificationListResponseSchema,
  IdentityVerificationRetryRequestSchema,
  IdentityVerificationRetryResponseSchema,
  IncomeVerificationCreateRequestSchema,
  IncomeVerificationCreateResponseSchema,
  IncomeVerificationDocumentsDownloadRequestSchema,
  IncomeVerificationPaystubsGetRequestSchema,
  IncomeVerificationPaystubsGetResponseSchema,
  IncomeVerificationPrecheckRequestSchema,
  IncomeVerificationPrecheckResponseSchema,
  IncomeVerificationTaxformsGetRequestSchema,
  IncomeVerificationTaxformsGetResponseSchema,
  InstitutionsGetByIdRequestSchema,
  InstitutionsGetByIdResponseSchema,
  InstitutionsGetRequestSchema,
  InstitutionsGetResponseSchema,
  InstitutionsSearchRequestSchema,
  InstitutionsSearchResponseSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemPublicTokenCreateRequestSchema,
  ItemPublicTokenCreateResponseSchema,
  ItemPublicTokenExchangeRequestSchema,
  ItemPublicTokenExchangeResponseSchema,
  ItemRemoveRequestSchema,
  ItemRemoveResponseSchema,
  ItemWebhookUpdateRequestSchema,
  ItemWebhookUpdateResponseSchema,
  LiabilitiesGetRequestSchema,
  LiabilitiesGetResponseSchema,
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
  LinkOAuthCorrelationIdExchangeRequestSchema,
  LinkOAuthCorrelationIdExchangeResponseSchema,
  LinkTokenCreateRequestSchema,
  LinkTokenCreateResponseSchema,
  LinkTokenGetRequestSchema,
  LinkTokenGetResponseSchema,
  PartnerCustomerCreateRequestSchema,
  PartnerCustomerCreateResponseSchema,
  PartnerCustomerEnableRequestSchema,
  PartnerCustomerEnableResponseSchema,
  PartnerCustomerGetRequestSchema,
  PartnerCustomerGetResponseSchema,
  PartnerCustomerOAuthInstitutionsGetRequestSchema,
  PartnerCustomerOAuthInstitutionsGetResponseSchema,
  PartnerCustomerRemoveRequestSchema,
  PartnerCustomerRemoveResponseSchema,
  PaymentInitiationConsentCreateRequestSchema,
  PaymentInitiationConsentCreateResponseSchema,
  PaymentInitiationConsentGetRequestSchema,
  PaymentInitiationConsentGetResponseSchema,
  PaymentInitiationConsentPaymentExecuteRequestSchema,
  PaymentInitiationConsentPaymentExecuteResponseSchema,
  PaymentInitiationConsentRevokeRequestSchema,
  PaymentInitiationConsentRevokeResponseSchema,
  PaymentInitiationPaymentCreateRequestSchema,
  PaymentInitiationPaymentCreateResponseSchema,
  PaymentInitiationPaymentGetRequestSchema,
  PaymentInitiationPaymentGetResponseSchema,
  PaymentInitiationPaymentListRequestSchema,
  PaymentInitiationPaymentListResponseSchema,
  PaymentInitiationPaymentReverseRequestSchema,
  PaymentInitiationPaymentReverseResponseSchema,
  PaymentInitiationPaymentTokenCreateRequestSchema,
  PaymentInitiationPaymentTokenCreateResponseSchema,
  PaymentInitiationRecipientCreateRequestSchema,
  PaymentInitiationRecipientCreateResponseSchema,
  PaymentInitiationRecipientGetRequestSchema,
  PaymentInitiationRecipientGetResponseSchema,
  PaymentInitiationRecipientListRequestSchema,
  PaymentInitiationRecipientListResponseSchema,
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemFireWebhookRequestSchema,
  SandboxItemFireWebhookResponseSchema,
  SandboxItemResetLoginRequestSchema,
  SandboxItemResetLoginResponseSchema,
  SandboxItemSetVerificationStatusRequestSchema,
  SandboxItemSetVerificationStatusResponseSchema,
  SandboxOauthSelectAccountsRequestSchema,
  SandboxOauthSelectAccountsResponseSchema,
  SandboxPaymentProfileResetLoginRequestSchema,
  SandboxPaymentProfileResetLoginResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferRepaymentSimulateRequestSchema,
  SandboxTransferRepaymentSimulateResponseSchema,
  SandboxTransferSimulateRequestSchema,
  SandboxTransferSimulateResponseSchema,
  SandboxTransferSweepSimulateRequestSchema,
  SandboxTransferSweepSimulateResponseSchema,
  SandboxTransferTestClockAdvanceRequestSchema,
  SandboxTransferTestClockAdvanceResponseSchema,
  SandboxTransferTestClockCreateRequestSchema,
  SandboxTransferTestClockCreateResponseSchema,
  SandboxTransferTestClockGetRequestSchema,
  SandboxTransferTestClockGetResponseSchema,
  SandboxTransferTestClockListRequestSchema,
  SandboxTransferTestClockListResponseSchema,
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
  TransactionsEnhanceGetRequestSchema,
  TransactionsEnhanceGetResponseSchema,
  TransactionsEnrichGetRequestSchema,
  TransactionsEnrichGetResponseSchema,
  TransactionsGetRequestSchema,
  TransactionsGetResponseSchema,
  TransactionsRecurringGetRequestSchema,
  TransactionsRecurringGetResponseSchema,
  TransactionsRefreshRequestSchema,
  TransactionsRefreshResponseSchema,
  TransactionsRulesCreateRequestSchema,
  TransactionsRulesCreateResponseSchema,
  TransactionsRulesListRequestSchema,
  TransactionsRulesListResponseSchema,
  TransactionsRulesRemoveRequestSchema,
  TransactionsRulesRemoveResponseSchema,
  TransactionsSyncRequestSchema,
  TransactionsSyncResponseSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferEventListRequestSchema,
  TransferEventListResponseSchema,
  TransferEventSyncRequestSchema,
  TransferEventSyncResponseSchema,
  TransferGetRequestSchema,
  TransferGetResponseSchema,
  TransferIntentCreateRequestSchema,
  TransferIntentCreateResponseSchema,
  TransferIntentGetRequestSchema,
  TransferIntentGetResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferQuestionnaireCreateRequestSchema,
  TransferQuestionnaireCreateResponseSchema,
  TransferRecurringCancelRequestSchema,
  TransferRecurringCancelResponseSchema,
  TransferRecurringCreateRequestSchema,
  TransferRecurringCreateResponseSchema,
  TransferRecurringGetRequestSchema,
  TransferRecurringGetResponseSchema,
  TransferRecurringListRequestSchema,
  TransferRecurringListResponseSchema,
  TransferRefundCancelRequestSchema,
  TransferRefundCancelResponseSchema,
  TransferRefundCreateRequestSchema,
  TransferRefundCreateResponseSchema,
  TransferRefundGetRequestSchema,
  TransferRefundGetResponseSchema,
  TransferRepaymentListRequestSchema,
  TransferRepaymentListResponseSchema,
  TransferRepaymentReturnListRequestSchema,
  TransferRepaymentReturnListResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  WalletCreateRequestSchema,
  WalletCreateResponseSchema,
  WalletGetRequestSchema,
  WalletGetResponseSchema,
  WalletListRequestSchema,
  WalletListResponseSchema,
  WalletTransactionExecuteRequestSchema,
  WalletTransactionExecuteResponseSchema,
  WalletTransactionGetRequestSchema,
  WalletTransactionGetResponseSchema,
  WalletTransactionListRequestSchema,
  WalletTransactionListResponseSchema,
  WatchlistScreeningEntityCreateRequestSchema,
  WatchlistScreeningEntityCreateResponseSchema,
  WatchlistScreeningEntityGetRequestSchema,
  WatchlistScreeningEntityGetResponseSchema,
  WatchlistScreeningEntityHistoryListRequestSchema,
  WatchlistScreeningEntityHistoryListResponseSchema,
  WatchlistScreeningEntityHitListRequestSchema,
  WatchlistScreeningEntityHitListResponseSchema,
  WatchlistScreeningEntityListRequestSchema,
  WatchlistScreeningEntityListResponseSchema,
  WatchlistScreeningEntityProgramGetRequestSchema,
  WatchlistScreeningEntityProgramGetResponseSchema,
  WatchlistScreeningEntityProgramListRequestSchema,
  WatchlistScreeningEntityProgramListResponseSchema,
  WatchlistScreeningEntityReviewCreateRequestSchema,
  WatchlistScreeningEntityReviewCreateResponseSchema,
  WatchlistScreeningEntityReviewListRequestSchema,
  WatchlistScreeningEntityReviewListResponseSchema,
  WatchlistScreeningEntityUpdateRequestSchema,
  WatchlistScreeningEntityUpdateResponseSchema,
  WatchlistScreeningIndividualCreateRequestSchema,
  WatchlistScreeningIndividualCreateResponseSchema,
  WatchlistScreeningIndividualGetRequestSchema,
  WatchlistScreeningIndividualGetResponseSchema,
  WatchlistScreeningIndividualHistoryListRequestSchema,
  WatchlistScreeningIndividualHistoryListResponseSchema,
  WatchlistScreeningIndividualHitListRequestSchema,
  WatchlistScreeningIndividualHitListResponseSchema,
  WatchlistScreeningIndividualListRequestSchema,
  WatchlistScreeningIndividualListResponseSchema,
  WatchlistScreeningIndividualProgramGetRequestSchema,
  WatchlistScreeningIndividualProgramGetResponseSchema,
  WatchlistScreeningIndividualProgramListRequestSchema,
  WatchlistScreeningIndividualProgramListResponseSchema,
  WatchlistScreeningIndividualReviewCreateRequestSchema,
  WatchlistScreeningIndividualReviewCreateResponseSchema,
  WatchlistScreeningIndividualReviewListRequestSchema,
  WatchlistScreeningIndividualReviewListResponseSchema,
  WatchlistScreeningIndividualUpdateRequestSchema,
  WatchlistScreeningIndividualUpdateResponseSchema,
  WebhookVerificationKeyGetRequestSchema,
  WebhookVerificationKeyGetResponseSchema,
} from './components'

export const contract = {
  postAccountsBalanceGet: oc
    .route({
      method: 'POST',
      path: '/accounts/balance/get',
      tags: ['plaid'],
      summary: 'Retrieve real-time balance data',
      description:
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid’s other products. This endpoint can be used as long as Link has been initialized with any other product, `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.",
    })
    .input(AccountsBalanceGetRequestSchema)
    .output(AccountsGetResponseSchema),
  postAccountsGet: oc
    .route({
      method: 'POST',
      path: '/accounts/get',
      tags: ['plaid'],
      summary: 'Retrieve accounts',
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts — that is, accounts that are not closed and are capable of carrying a balance.\nFor items that went through the updated account selection pane, this endpoint only returns accounts that were permissioned by the user when they initially created the Item. If a user creates a new account after the initial link, you can capture this event through the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, balances returned may not be up-to-date; for realtime balance information, use `/accounts/balance/get` instead. Note that some information is nullable.",
      successDescription: 'success',
    })
    .input(AccountsGetRequestSchema)
    .output(AccountsGetResponseSchema),
  postApplicationGet: oc
    .route({
      method: 'POST',
      path: '/application/get',
      tags: ['plaid'],
      summary: 'Retrieve information about a Plaid application',
      description:
        'Allows financial institutions to retrieve information about Plaid clients for the purpose of building control-tower experiences',
      successDescription: 'success',
    })
    .input(ApplicationGetRequestSchema)
    .output(ApplicationGetResponseSchema),
  postAssetReportAuditCopyCreate: oc
    .route({
      method: 'POST',
      path: '/asset_report/audit_copy/create',
      tags: ['plaid'],
      summary: 'Create Asset Report Audit Copy',
      description:
        'Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to Fannie Mae on your behalf if you participate in the Day 1 Certainty™ program. An Audit Copy contains the same underlying data as the Asset Report.\n\nTo grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You’ll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.',
    })
    .input(AssetReportAuditCopyCreateRequestSchema)
    .output(AssetReportAuditCopyCreateResponseSchema),
  postAssetReportAuditCopyGet: oc
    .route({
      method: 'POST',
      path: '/asset_report/audit_copy/get',
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report Audit Copy',
      description:
        '`/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/create`.',
    })
    .input(AssetReportAuditCopyGetRequestSchema)
    .output(AssetReportGetResponseSchema),
  postAssetReportAuditCopyRemove: oc
    .route({
      method: 'POST',
      path: '/asset_report/audit_copy/remove',
      tags: ['plaid'],
      summary: 'Remove Asset Report Audit Copy',
      description:
        'The `/asset_report/audit_copy/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Asset Report, the Asset Report itself and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
    })
    .input(AssetReportAuditCopyRemoveRequestSchema)
    .output(AssetReportAuditCopyRemoveResponseSchema),
  postAssetReportCreate: oc
    .route({
      method: 'POST',
      path: '/asset_report/create',
      tags: ['plaid'],
      summary: 'Create an Asset Report',
      description:
        'The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.\n\nThe Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).\n\nThe `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.',
    })
    .input(AssetReportCreateRequestSchema)
    .output(AssetReportCreateResponseSchema),
  postAssetReportFilter: oc
    .route({
      method: 'POST',
      path: '/asset_report/filter',
      tags: ['plaid'],
      summary: 'Filter Asset Report',
      description:
        "By default, an Asset Report will contain all of the accounts on a given Item. In some cases, you may not want the Asset Report to contain all accounts. For example, you might have the end user choose which accounts are relevant in Link using the Account Select view, which you can enable in the dashboard. Or, you might always exclude certain account types or subtypes, which you can identify by using the `/accounts/get` endpoint. To narrow an Asset Report to only a subset of accounts, use the `/asset_report/filter` endpoint.\n\nTo exclude certain Accounts from an Asset Report, first use the `/asset_report/create` endpoint to create the report, then send the `asset_report_token` along with a list of `account_ids` to exclude to the `/asset_report/filter` endpoint, to create a new Asset Report which contains only a subset of the original Asset Report's data.\n\nBecause Asset Reports are immutable, calling `/asset_report/filter` does not alter the original Asset Report in any way; rather, `/asset_report/filter` creates a new Asset Report with a new token and id. Asset Reports created via `/asset_report/filter` do not contain new Asset data, and are not billed.\n\nPlaid will fire a [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook once generation of the filtered Asset Report has completed.",
    })
    .input(AssetReportFilterRequestSchema)
    .output(AssetReportFilterResponseSchema),
  postAssetReportGet: oc
    .route({
      method: 'POST',
      path: '/asset_report/get',
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report',
      description:
        'The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nBy default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report.\n\nTo retrieve an Asset Report with Insights, call the `/asset_report/get` endpoint with `include_insights` set to `true`.',
    })
    .input(AssetReportGetRequestSchema)
    .output(AssetReportGetResponseSchema),
  postAssetReportPdfGet: oc
    .route({
      method: 'POST',
      path: '/asset_report/pdf/get',
      tags: ['plaid'],
      summary: 'Retrieve a PDF Asset Report',
      description:
        'The `/asset_report/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/asset_report/pdf/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/asset_report/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
      successDescription: 'A PDF of the Asset Report',
    })
    .input(AssetReportPDFGetRequestSchema),
  postAssetReportRefresh: oc
    .route({
      method: 'POST',
      path: '/asset_report/refresh',
      tags: ['plaid'],
      summary: 'Refresh an Asset Report',
      description:
        'An Asset Report is an immutable snapshot of a user\'s assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.\n\nThe new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.',
    })
    .input(AssetReportRefreshRequestSchema)
    .output(AssetReportRefreshResponseSchema),
  postAssetReportRemove: oc
    .route({
      method: 'POST',
      path: '/asset_report/remove',
      tags: ['plaid'],
      summary: 'Delete an Asset Report',
      description:
        'The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.\n\nThe `/asset_report/remove` endpoint allows you to remove an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.',
    })
    .input(AssetReportRemoveRequestSchema)
    .output(AssetReportRemoveResponseSchema),
  postAuthGet: oc
    .route({
      method: 'POST',
      path: '/auth/get',
      tags: ['plaid'],
      summary: 'Retrieve auth data',
      description:
        "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking and savings accounts, along with high-level account data and balances when available.\n\nNote: This request may take some time to complete if `auth` was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
      successDescription: 'success',
    })
    .input(AuthGetRequestSchema)
    .output(AuthGetResponseSchema),
  postBankTransferBalanceGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/balance/get',
      tags: ['plaid'],
      summary: 'Get balance of your Bank Transfer account',
      description:
        'Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.\n\nThe transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.\n\nNote that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.',
    })
    .input(BankTransferBalanceGetRequestSchema)
    .output(BankTransferBalanceGetResponseSchema),
  postBankTransferCancel: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/cancel',
      tags: ['plaid'],
      summary: 'Cancel a bank transfer',
      description:
        'Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.',
    })
    .input(BankTransferCancelRequestSchema)
    .output(BankTransferCancelResponseSchema),
  postBankTransferCreate: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/create',
      tags: ['plaid'],
      summary: 'Create a bank transfer',
      description: 'Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.',
    })
    .input(BankTransferCreateRequestSchema)
    .output(BankTransferCreateResponseSchema),
  postBankTransferEventList: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/event/list',
      tags: ['plaid'],
      summary: 'List bank transfer events',
      description:
        'Use the `/bank_transfer/event/list` endpoint to get a list of Plaid-initiated ACH or bank transfer events based on specified filter criteria. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
    })
    .input(BankTransferEventListRequestSchema)
    .output(BankTransferEventListResponseSchema),
  postBankTransferEventSync: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/event/sync',
      tags: ['plaid'],
      summary: 'Sync bank transfer events',
      description:
        '`/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://www.plaid.com/docs/auth/coverage/microdeposit-events/).',
    })
    .input(BankTransferEventSyncRequestSchema)
    .output(BankTransferEventSyncResponseSchema),
  postBankTransferGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/get',
      tags: ['plaid'],
      summary: 'Retrieve a bank transfer',
      description:
        'The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.',
    })
    .input(BankTransferGetRequestSchema)
    .output(BankTransferGetResponseSchema),
  postBankTransferList: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/list',
      tags: ['plaid'],
      summary: 'List bank transfers',
      description:
        'Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers.\n',
    })
    .input(BankTransferListRequestSchema)
    .output(BankTransferListResponseSchema),
  postBankTransferMigrateAccount: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/migrate_account',
      tags: ['plaid'],
      summary: 'Migrate account into Bank Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.',
    })
    .input(BankTransferMigrateAccountRequestSchema)
    .output(BankTransferMigrateAccountResponseSchema),
  postBankTransferSweepGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/sweep/get',
      tags: ['plaid'],
      summary: 'Retrieve a sweep',
      description:
        'The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.',
    })
    .input(BankTransferSweepGetRequestSchema)
    .output(BankTransferSweepGetResponseSchema),
  postBankTransferSweepList: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/sweep/list',
      tags: ['plaid'],
      summary: 'List sweeps',
      description:
        'The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.',
    })
    .input(BankTransferSweepListRequestSchema)
    .output(BankTransferSweepListResponseSchema),
  postBetaCreditV1BankEmploymentGet: oc
    .route({
      method: 'POST',
      path: '/beta/credit/v1/bank_employment/get',
      tags: ['plaid'],
      summary: 'Retrieve information from the bank accounts used for employment verification',
      description:
        '`/credit/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
    })
    .input(CreditBankEmploymentGetRequestSchema)
    .output(CreditBankEmploymentGetResponseSchema),
  postBetaTransactionsRulesV1Create: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/rules/v1/create',
      tags: ['plaid'],
      summary: 'Create transaction category rule',
      description:
        "The `/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
    })
    .input(TransactionsRulesCreateRequestSchema)
    .output(TransactionsRulesCreateResponseSchema),
  postBetaTransactionsRulesV1List: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/rules/v1/list',
      tags: ['plaid'],
      summary: 'Return a list of rules created for the Item associated with the access token.',
      description:
        'The `/transactions/rules/v1/list` returns a list of transaction rules created for the Item associated with the access token.',
    })
    .input(TransactionsRulesListRequestSchema)
    .output(TransactionsRulesListResponseSchema),
  postBetaTransactionsRulesV1Remove: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/rules/v1/remove',
      tags: ['plaid'],
      summary: 'Remove transaction rule',
      description:
        'The `/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
    })
    .input(TransactionsRulesRemoveRequestSchema)
    .output(TransactionsRulesRemoveResponseSchema),
  postBetaTransactionsV1Enhance: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/v1/enhance',
      tags: ['plaid'],
      summary: 'enhance locally-held transaction data',
      description:
        'The `/beta/transactions/v1/enhance` endpoint enriches raw transaction data provided directly by clients.\n\nThe product is currently in beta.',
    })
    .input(TransactionsEnhanceGetRequestSchema)
    .output(TransactionsEnhanceGetResponseSchema),
  postCategoriesGet: oc
    .route({
      method: 'POST',
      path: '/categories/get',
      tags: ['plaid'],
      summary: 'Get Categories',
      description:
        'Send a request to the `/categories/get` endpoint to get detailed information on categories returned by Plaid. This endpoint does not require authentication.',
      successDescription: 'success',
    })
    .input(CategoriesGetRequestSchema)
    .output(CategoriesGetResponseSchema),
  postCreditAssetReportFreddieMacGet: oc
    .route({
      method: 'POST',
      path: '/credit/asset_report/freddie_mac/get',
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format. Only Freddie Mac can use this endpoint.',
      description:
        "The `credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.",
    })
    .input(AssetReportFreddieGetRequestSchema)
    .output(AssetReportFreddieGetResponseSchema),
  postCreditAuditCopyTokenCreate: oc
    .route({
      method: 'POST',
      path: '/credit/audit_copy_token/create',
      tags: ['plaid'],
      summary: 'Create Asset or Income Report Audit Copy Token',
      description:
        'Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with participating Government Sponsored Entity (GSE). If you participate in the Day 1 Certainty™ program, Plaid can supply an Audit Copy token directly to Fannie Mae on your behalf. An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of /credit/payroll_income/get).\n\nUse the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.',
    })
    .input(CreditAuditCopyTokenCreateRequestSchema)
    .output(CreditAuditCopyTokenCreateResponseSchema),
  postCreditAuditCopyTokenRemove: oc
    .route({
      method: 'POST',
      path: '/credit/audit_copy_token/remove',
      tags: ['plaid'],
      summary: 'Remove an Audit Copy token',
      description:
        'The `/credit/audit_copy_token/remove` endpoint allows you to remove an Audit Copy. Removing an Audit Copy invalidates the `audit_copy_token` associated with it, meaning both you and any third parties holding the token will no longer be able to use it to access Report data. Items associated with the Report data and other Audit Copies of it are not affected and will remain accessible after removing the given Audit Copy.',
    })
    .input(CreditAuditCopyTokenRemoveRequestSchema)
    .output(CreditAuditCopyTokenRemoveResponseSchema),
  postCreditAuditCopyTokenUpdate: oc
    .route({
      method: 'POST',
      path: '/credit/audit_copy_token/update',
      tags: ['plaid'],
      summary: 'Update an Audit Copy Token',
      description:
        'The `/credit/audit_copy_token/update` endpoint updates the Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.',
    })
    .input(CreditAuditCopyTokenUpdateRequestSchema)
    .output(CreditAuditCopyTokenUpdateResponseSchema),
  postCreditBankIncomeGet: oc
    .route({
      method: 'POST',
      path: '/credit/bank_income/get',
      tags: ['plaid'],
      summary: 'Retrieve information from the bank accounts used for income verification',
      description:
        '`/credit/bank_income/get` returns the bank income report(s) for a specified user.',
    })
    .input(CreditBankIncomeGetRequestSchema)
    .output(CreditBankIncomeGetResponseSchema),
  postCreditBankIncomePdfGet: oc
    .route({
      method: 'POST',
      path: '/credit/bank_income/pdf/get',
      tags: ['plaid'],
      summary:
        'Retrieve information from the bank accounts used for income verification in PDF format',
      description:
        '`/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.',
      successDescription: 'A PDF of the Bank Income Report',
    })
    .input(CreditBankIncomePDFGetRequestSchema),
  postCreditBankIncomeRefresh: oc
    .route({
      method: 'POST',
      path: '/credit/bank_income/refresh',
      tags: ['plaid'],
      summary: "Refresh a user's bank income information",
      description:
        '`/credit/bank_income/refresh` refreshes the bank income report data for a specific user.',
    })
    .input(CreditBankIncomeRefreshRequestSchema)
    .output(CreditBankIncomeRefreshResponseSchema),
  postCreditEmploymentGet: oc
    .route({
      method: 'POST',
      path: '/credit/employment/get',
      tags: ['plaid'],
      summary: "Retrieve a summary of an individual's employment information",
      description:
        "`/credit/employment/get` returns a list of items with employment information from a user's payroll provider that was verified by an end user.",
    })
    .input(CreditEmploymentGetRequestSchema)
    .output(CreditEmploymentGetResponseSchema),
  postCreditFreddieMacReportsGet: oc
    .route({
      method: 'POST',
      path: '/credit/freddie_mac/reports/get',
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format (aka VOA - Verification Of Assets), and a Verification Of Employment (VOE) report if this one is available. Only Freddie Mac can use this endpoint.',
      description:
        'The `credit/asset_report/freddie_mac/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.',
    })
    .input(CreditFreddieMacReportsGetRequestSchema)
    .output(CreditFreddieMacReportsGetResponseSchema),
  postCreditPayrollIncomeGet: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/get',
      tags: ['plaid'],
      summary: "Retrieve a user's payroll information",
      description:
        'This endpoint gets payroll income information for a specific user, either as a result of the user connecting to their payroll provider or uploading a pay related document.',
    })
    .input(CreditPayrollIncomeGetRequestSchema)
    .output(CreditPayrollIncomeGetResponseSchema),
  postCreditPayrollIncomePrecheck: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/precheck',
      tags: ['plaid'],
      summary: 'Check income verification eligibility and optimize conversion',
      description:
        '`/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.\n\nWhen testing in Sandbox, you can control the results by providing special test values in the `employer` and `access_tokens` fields. `employer_good` and `employer_bad` will result in `HIGH` and `LOW` confidence values, respectively. `employer_multi` will result in a `HIGH` confidence with multiple payroll options. Likewise, `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other value for `employer` and `access_tokens` in Sandbox will result in `UNKNOWN` confidence.',
    })
    .input(CreditPayrollIncomePrecheckRequestSchema)
    .output(CreditPayrollIncomePrecheckResponseSchema),
  postCreditPayrollIncomeRefresh: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/refresh',
      tags: ['plaid'],
      summary: 'Refresh a digital payroll income verification',
      description:
        '`/credit/payroll_income/refresh` refreshes a given digital payroll income verification.',
      successDescription: 'success',
    })
    .input(CreditPayrollIncomeRefreshRequestSchema)
    .output(CreditPayrollIncomeRefreshResponseSchema),
  postCreditRelayCreate: oc
    .route({
      method: 'POST',
      path: '/credit/relay/create',
      tags: ['plaid'],
      summary: 'Create a relay token to share an Asset Report with a partner client (beta)',
      description:
        "Plaid can share an Asset Report directly with a participating third party on your behalf. The shared Asset Report is the exact same Asset Report originally created in `/asset_report/create`.\n\nTo grant a third party access to an Asset Report, use the `/credit/relay/create` endpoint to create a `relay_token` and then pass that token to your third party. Each third party has its own `secondary_client_id`; for example, `ce5bd328dcd34123456`. You'll need to create a separate `relay_token` for each third party that needs access to the report on your behalf.",
    })
    .input(CreditRelayCreateRequestSchema)
    .output(CreditRelayCreateResponseSchema),
  postCreditRelayGet: oc
    .route({
      method: 'POST',
      path: '/credit/relay/get',
      tags: ['plaid'],
      summary: 'Retrieve the reports associated with a relay token that was shared with you (beta)',
      description:
        '`/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.',
    })
    .input(CreditRelayGetRequestSchema)
    .output(AssetReportGetResponseSchema),
  postCreditRelayRefresh: oc
    .route({
      method: 'POST',
      path: '/credit/relay/refresh',
      tags: ['plaid'],
      summary: 'Refresh a report of a relay token (beta)',
      description:
        'The `/credit/relay/refresh` endpoint allows third parties to refresh a report that was relayed to them, using a `relay_token` that was created by the report owner. A new report will be created with the original report parameters, but with the most recent data available based on the `days_requested` value of the original report.',
    })
    .input(CreditRelayRefreshRequestSchema)
    .output(CreditRelayRefreshResponseSchema),
  postCreditRelayRemove: oc
    .route({
      method: 'POST',
      path: '/credit/relay/remove',
      tags: ['plaid'],
      summary: 'Remove relay token (beta)',
      description:
        'The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.',
    })
    .input(CreditRelayRemoveRequestSchema)
    .output(CreditRelayRemoveResponseSchema),
  postCreditSessionsGet: oc
    .route({
      method: 'POST',
      path: '/credit/sessions/get',
      tags: ['plaid'],
      summary: 'Retrieve Link sessions for your user',
      description:
        'This endpoint can be used for your end users after they complete the Link flow. This endpoint returns a list of Link sessions that your user completed, where each session includes the results from the Link flow.\n\nThese results include details about the Item that was created and some product related metadata (showing, for example, whether the user finished the bank income verification step).',
    })
    .input(CreditSessionsGetRequestSchema)
    .output(CreditSessionsGetResponseSchema),
  postDashboardUserGet: oc
    .route({
      method: 'POST',
      path: '/dashboard_user/get',
      tags: ['plaid'],
      summary: 'Retrieve a dashboard user',
      description: 'Retrieve information about a dashboard user.',
    })
    .input(DashboardUserGetRequestSchema)
    .output(DashboardUserGetResponseSchema),
  postDashboardUserList: oc
    .route({
      method: 'POST',
      path: '/dashboard_user/list',
      tags: ['plaid'],
      summary: 'List dashboard users',
      description: 'List all dashboard users associated with your account.',
    })
    .input(DashboardUserListRequestSchema)
    .output(DashboardUserListResponseSchema),
  postDepositSwitchAltCreate: oc
    .route({
      method: 'POST',
      path: '/deposit_switch/alt/create',
      tags: ['plaid'],
      summary: 'Create a deposit switch without using Plaid Exchange',
      description:
        'This endpoint provides an alternative to `/deposit_switch/create` for customers who have not yet fully integrated with Plaid Exchange. Like `/deposit_switch/create`, it creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
    })
    .input(DepositSwitchAltCreateRequestSchema)
    .output(DepositSwitchAltCreateResponseSchema),
  postDepositSwitchCreate: oc
    .route({
      method: 'POST',
      path: '/deposit_switch/create',
      tags: ['plaid'],
      summary: 'Create a deposit switch',
      description:
        'This endpoint creates a deposit switch entity that will be persisted throughout the lifecycle of the switch.',
    })
    .input(DepositSwitchCreateRequestSchema)
    .output(DepositSwitchCreateResponseSchema),
  postDepositSwitchGet: oc
    .route({
      method: 'POST',
      path: '/deposit_switch/get',
      tags: ['plaid'],
      summary: 'Retrieve a deposit switch',
      description:
        "This endpoint returns information related to how the user has configured their payroll allocation and the state of the switch. You can use this information to build logic related to the user's direct deposit allocation preferences.",
    })
    .input(DepositSwitchGetRequestSchema)
    .output(DepositSwitchGetResponseSchema),
  postDepositSwitchTokenCreate: oc
    .route({
      method: 'POST',
      path: '/deposit_switch/token/create',
      tags: ['plaid'],
      summary: 'Create a deposit switch token',
      description:
        'In order for the end user to take action, you will need to create a public token representing the deposit switch. This token is used to initialize Link. It can be used one time and expires after 30 minutes.\n',
    })
    .input(DepositSwitchTokenCreateRequestSchema)
    .output(DepositSwitchTokenCreateResponseSchema),
  postEmployersSearch: oc
    .route({
      method: 'POST',
      path: '/employers/search',
      tags: ['plaid'],
      summary: 'Search employer database',
      description:
        "`/employers/search` allows you the ability to search Plaid’s database of known employers, for use with Deposit Switch. You can use this endpoint to look up a user's employer in order to confirm that they are supported. Users with non-supported employers can then be routed out of the Deposit Switch flow.\n\nThe data in the employer database is currently limited. As the Deposit Switch and Income products progress through their respective beta periods, more employers are being regularly added. Because the employer database is frequently updated, we recommend that you do not cache or store data from this endpoint for more than a day.",
    })
    .input(EmployersSearchRequestSchema)
    .output(EmployersSearchResponseSchema),
  postEmploymentVerificationGet: oc
    .route({
      method: 'POST',
      path: '/employment/verification/get',
      tags: ['plaid'],
      summary: "(Deprecated) Retrieve a summary of an individual's employment information",
      description:
        '`/employment/verification/get` returns a list of employments through a user payroll that was verified by an end user.\n\nThis endpoint has been deprecated; new integrations should use `/credit/employment/get` instead.',
      deprecated: true,
    })
    .input(EmploymentVerificationGetRequestSchema)
    .output(EmploymentVerificationGetResponseSchema),
  postFdxNotifications: oc
    .route({
      method: 'POST',
      path: '/fdx/notifications',
      tags: ['plaid'],
      summary: 'Webhook receiver for fdx notifications',
      description: 'A generic webhook receiver endpoint for FDX Event Notifications',
    })
    .input(FDXNotificationSchema),
  postIdentityGet: oc
    .route({
      method: 'POST',
      path: '/identity/get',
      tags: ['plaid'],
      summary: 'Retrieve identity data',
      description:
        'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nThis request may take some time to complete if identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
    })
    .input(IdentityGetRequestSchema)
    .output(IdentityGetResponseSchema),
  postIdentityMatch: oc
    .route({
      method: 'POST',
      path: '/identity/match',
      tags: ['plaid'],
      summary: 'Retrieve identity match score',
      description:
        "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nThis request may take some time to complete if Identity was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.",
    })
    .input(IdentityMatchRequestSchema)
    .output(IdentityMatchResponseSchema),
  postIdentityVerificationCreate: oc
    .route({
      method: 'POST',
      path: '/identity_verification/create',
      tags: ['plaid'],
      summary: 'Create a new identity verification',
      description:
        'Create a new Identity Verification for the user specified by the `client_user_id` field. The requirements and behavior of the verification are determined by the `template_id` provided.\nIf you don\'t know whether the associated user already has an active Identity Verification, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and `template_id`. If an Identity Verification is found, it will be returned unmodified with an `200 OK` HTTP status code.\n',
    })
    .input(IdentityVerificationCreateRequestSchema)
    .output(IdentityVerificationCreateResponseSchema),
  postIdentityVerificationGet: oc
    .route({
      method: 'POST',
      path: '/identity_verification/get',
      tags: ['plaid'],
      summary: 'Retrieve Identity Verification',
      description: 'Retrieve a previously created identity verification.',
    })
    .input(IdentityVerificationGetRequestSchema)
    .output(IdentityVerificationGetResponseSchema),
  postIdentityVerificationList: oc
    .route({
      method: 'POST',
      path: '/identity_verification/list',
      tags: ['plaid'],
      summary: 'List Identity Verifications',
      description: 'Filter and list Identity Verifications created by your account',
    })
    .input(IdentityVerificationListRequestSchema)
    .output(IdentityVerificationListResponseSchema),
  postIdentityVerificationRetry: oc
    .route({
      method: 'POST',
      path: '/identity_verification/retry',
      tags: ['plaid'],
      summary: 'Retry an Identity Verification',
      description: 'Allow a customer to retry their identity verification',
    })
    .input(IdentityVerificationRetryRequestSchema)
    .output(IdentityVerificationRetryResponseSchema),
  postIncomeVerificationCreate: oc
    .route({
      method: 'POST',
      path: '/income/verification/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create an income verification instance',
      description:
        '`/income/verification/create` begins the income verification process by returning an `income_verification_id`. You can then provide the `income_verification_id` to `/link/token/create` under the `income_verification` parameter in order to create a Link instance that will prompt the user to go through the income verification flow. Plaid will fire an `INCOME` webhook once the user completes the Payroll Income flow, or when the uploaded documents in the Document Income flow have finished processing. ',
      deprecated: true,
    })
    .input(IncomeVerificationCreateRequestSchema)
    .output(IncomeVerificationCreateResponseSchema),
  postIncomeVerificationDocumentsDownload: oc
    .route({
      method: 'POST',
      path: '/income/verification/documents/download',
      tags: ['plaid'],
      summary: '(Deprecated) Download the original documents used for income verification',
      description:
        '`/income/verification/documents/download` provides the ability to download the source documents associated with the verification.\n\nIf Document Income was used, the documents will be those the user provided in Link. For Payroll Income, the most recent files available\nfor download from the payroll provider will be available from this endpoint.\n\nThe response to `/income/verification/documents/download` is a ZIP file in binary data. If a `document_id` is passed, a single document will be contained in this file.\nIf not, the response will contain all documents associated with the verification.\n\nThe `request_id` is returned in the `Plaid-Request-ID` header.',
      deprecated: true,
      successDescription:
        'A ZIP file containing source documents(s) used as the basis for income verification.',
    })
    .input(IncomeVerificationDocumentsDownloadRequestSchema),
  postIncomeVerificationPaystubsGet: oc
    .route({
      method: 'POST',
      path: '/income/verification/paystubs/get',
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve information from the paystubs used for income verification',
      description:
        "`/income/verification/paystubs/get` returns the information collected from the paystubs that were used to verify an end user's income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
      deprecated: true,
    })
    .input(IncomeVerificationPaystubsGetRequestSchema)
    .output(IncomeVerificationPaystubsGetResponseSchema),
  postIncomeVerificationPrecheck: oc
    .route({
      method: 'POST',
      path: '/income/verification/precheck',
      tags: ['plaid'],
      summary: '(Deprecated) Check digital income verification eligibility and optimize conversion',
      description:
        '`/income/verification/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification and returns a `precheck_id` that can be provided to `/link/token/create`. If the user is eligible for digital verification, providing the `precheck_id` in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the `precheck_id` can still be provided to `/link/token/create` and the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing either `employer` or `transactions_access_tokens` data will increase the chance of receiving a useful result.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/precheck` instead.',
      deprecated: true,
    })
    .input(IncomeVerificationPrecheckRequestSchema)
    .output(IncomeVerificationPrecheckResponseSchema),
  postIncomeVerificationTaxformsGet: oc
    .route({
      method: 'POST',
      path: '/income/verification/taxforms/get',
      tags: ['plaid'],
      summary:
        '(Deprecated) Retrieve information from the tax documents used for income verification',
      description:
        "`/income/verification/taxforms/get` returns the information collected from forms that were used to verify an end user''s income. It can be called once the status of the verification has been set to `VERIFICATION_STATUS_PROCESSING_COMPLETE`, as reported by the `INCOME: verification_status` webhook. Attempting to call the endpoint before verification has been completed will result in an error.\n\nThis endpoint has been deprecated; new integrations should use `/credit/payroll_income/get` instead.",
      deprecated: true,
    })
    .input(IncomeVerificationTaxformsGetRequestSchema)
    .output(IncomeVerificationTaxformsGetResponseSchema),
  postInstitutionsGet: oc
    .route({
      method: 'POST',
      path: '/institutions/get',
      tags: ['plaid'],
      summary: 'Get details of all supported institutions',
      description:
        'Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution’s enabled products and a client’s enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.',
    })
    .input(InstitutionsGetRequestSchema)
    .output(InstitutionsGetResponseSchema),
  postInstitutionsGetById: oc
    .route({
      method: 'POST',
      path: '/institutions/get_by_id',
      tags: ['plaid'],
      summary: 'Get details of an institution',
      description:
        'Returns a JSON response containing details on a specified financial institution currently supported by Plaid.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    })
    .input(InstitutionsGetByIdRequestSchema)
    .output(InstitutionsGetByIdResponseSchema),
  postInstitutionsSearch: oc
    .route({
      method: 'POST',
      path: '/institutions/search',
      tags: ['plaid'],
      summary: 'Search institutions',
      description:
        'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    })
    .input(InstitutionsSearchRequestSchema)
    .output(InstitutionsSearchResponseSchema),
  postInvestmentsHoldingsGet: oc
    .route({
      method: 'POST',
      path: '/investments/holdings/get',
      tags: ['plaid'],
      summary: 'Get Investment holdings',
      description:
        'The `/investments/holdings/get` endpoint allows developers to receive user-authorized stock position data for `investment`-type accounts.',
    })
    .input(InvestmentsHoldingsGetRequestSchema)
    .output(InvestmentsHoldingsGetResponseSchema),
  postInvestmentsTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/investments/transactions/get',
      tags: ['plaid'],
      summary: 'Get investment transactions',
      description:
        'The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded. Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.',
    })
    .input(InvestmentsTransactionsGetRequestSchema)
    .output(InvestmentsTransactionsGetResponseSchema),
  postItemAccessTokenInvalidate: oc
    .route({
      method: 'POST',
      path: '/item/access_token/invalidate',
      tags: ['plaid'],
      summary: 'Invalidate access_token',
      description:
        'By default, the `access_token` associated with an Item does not expire and should be stored in a persistent, secure manner.\n\nYou can use the `/item/access_token/invalidate` endpoint to rotate the `access_token` associated with an Item. The endpoint returns a new `access_token` and immediately invalidates the previous `access_token`.\n',
    })
    .input(ItemAccessTokenInvalidateRequestSchema)
    .output(ItemAccessTokenInvalidateResponseSchema),
  postItemActivityList: oc
    .route({
      method: 'POST',
      path: '/item/activity/list',
      tags: ['plaid'],
      summary: 'List a historical log of user consent events',
      description: 'List a historical log of user consent events',
    })
    .input(ItemActivityListRequestSchema)
    .output(ItemActivityListResponseSchema),
  postItemApplicationList: oc
    .route({
      method: 'POST',
      path: '/item/application/list',
      tags: ['plaid'],
      summary: 'List a user’s connected applications',
      description: 'List a user’s connected applications',
    })
    .input(ItemApplicationListRequestSchema)
    .output(ItemApplicationListResponseSchema),
  postItemApplicationScopesUpdate: oc
    .route({
      method: 'POST',
      path: '/item/application/scopes/update',
      tags: ['plaid'],
      summary: 'Update the scopes of access for a particular application',
      description:
        'Enable consumers to update product access on selected accounts for an application.',
      successDescription: 'success',
    })
    .input(ItemApplicationScopesUpdateRequestSchema)
    .output(ItemApplicationScopesUpdateResponseSchema),
  postItemGet: oc
    .route({
      method: 'POST',
      path: '/item/get',
      tags: ['plaid'],
      summary: 'Retrieve an Item',
      description: 'Returns information about the status of an Item.',
      successDescription: 'success',
    })
    .input(ItemGetRequestSchema)
    .output(ItemGetResponseSchema),
  postItemImport: oc
    .route({
      method: 'POST',
      path: '/item/import',
      tags: ['plaid'],
      summary: 'Import Item',
      description:
        '`/item/import` creates an Item via your Plaid Exchange Integration and returns an `access_token`. As part of an `/item/import` request, you will include a User ID (`user_auth.user_id`) and Authentication Token (`user_auth.auth_token`) that enable data aggregation through your Plaid Exchange API endpoints. These authentication principals are to be chosen by you.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the Plaid Exchange infrastructure you have already integrated. This will automatically generate the Plaid native account ID for the account the user will switch their direct deposit to (`target_account_id`).',
    })
    .input(ItemImportRequestSchema)
    .output(ItemImportResponseSchema),
  postItemPublicTokenCreate: oc
    .route({
      method: 'POST',
      path: '/item/public_token/create',
      tags: ['plaid'],
      summary: 'Create public token',
      description:
        'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
    })
    .input(ItemPublicTokenCreateRequestSchema)
    .output(ItemPublicTokenCreateResponseSchema),
  postItemPublicTokenExchange: oc
    .route({
      method: 'POST',
      path: '/item/public_token/exchange',
      tags: ['plaid'],
      summary: 'Exchange public token for an access token',
      description:
        'Exchange a Link `public_token` for an API `access_token`. Link hands off the `public_token` client-side via the `onSuccess` callback once a user has successfully created an Item. The `public_token` is ephemeral and expires after 30 minutes. An `access_token` does not expire, but can be revoked by calling `/item/remove`.\n\nThe response also includes an `item_id` that should be stored with the `access_token`. The `item_id` is used to identify an Item in a webhook. The `item_id` can also be retrieved by making an `/item/get` request.',
    })
    .input(ItemPublicTokenExchangeRequestSchema)
    .output(ItemPublicTokenExchangeResponseSchema),
  postItemRemove: oc
    .route({
      method: 'POST',
      path: '/item/remove',
      tags: ['plaid'],
      summary: 'Remove an Item',
      description:
        "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nNote that in the Development environment, issuing an `/item/remove`  request will not decrement your live credential count. To increase your credential account in Development, contact Support.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
      successDescription: 'success',
    })
    .input(ItemRemoveRequestSchema)
    .output(ItemRemoveResponseSchema),
  postItemWebhookUpdate: oc
    .route({
      method: 'POST',
      path: '/item/webhook/update',
      tags: ['plaid'],
      summary: 'Update Webhook URL',
      description:
        'The POST `/item/webhook/update` allows you to update the webhook URL associated with an Item. This request triggers a [`WEBHOOK_UPDATE_ACKNOWLEDGED`](https://plaid.com/docs/api/items/#webhook_update_acknowledged) webhook to the newly specified webhook URL.',
    })
    .input(ItemWebhookUpdateRequestSchema)
    .output(ItemWebhookUpdateResponseSchema),
  postLiabilitiesGet: oc
    .route({
      method: 'POST',
      path: '/liabilities/get',
      tags: ['plaid'],
      summary: 'Retrieve Liabilities data',
      description:
        'The `/liabilities/get` endpoint returns various details about an Item with loan or credit accounts. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`. To limit accounts listed in Link to types and subtypes supported by Liabilities, you can use the `account_filters` parameter when [creating a Link token](https://plaid.com/docs/api/tokens/#linktokencreate).\n\nThe types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/liabilities/get`.\n\nNote: This request may take some time to complete if `liabilities` was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the additional data.',
    })
    .input(LiabilitiesGetRequestSchema)
    .output(LiabilitiesGetResponseSchema),
  postLinkOauthCorrelationIdExchange: oc
    .route({
      method: 'POST',
      path: '/link/oauth/correlation_id/exchange',
      tags: ['plaid'],
      summary: 'Exchange the Link Correlation Id for a Link Token',
      description:
        "Exchange an OAuth `link_correlation_id` for the corresponding `link_token`. The `link_correlation_id` is only available for 'payment_initiation' products and is provided to the client via the OAuth `redirect_uri` as a query parameter.\nThe `link_correlation_id` is ephemeral and expires in a brief period, after which it can no longer be exchanged for the 'link_token'.",
    })
    .input(LinkOAuthCorrelationIdExchangeRequestSchema)
    .output(LinkOAuthCorrelationIdExchangeResponseSchema),
  postLinkTokenCreate: oc
    .route({
      method: 'POST',
      path: '/link/token/create',
      tags: ['plaid'],
      summary: 'Create Link Token',
      description:
        'The `/link/token/create` endpoint creates a `link_token`, which is required as a parameter when initializing Link. Once Link has been initialized, it returns a `public_token`, which can then be exchanged for an `access_token` via `/item/public_token/exchange` as part of the main Link flow.\n\nA `link_token` generated by `/link/token/create` is also used to initialize other Link flows, such as the update mode flow for tokens with expired credentials, or the Payment Initiation (Europe) flow.',
    })
    .input(LinkTokenCreateRequestSchema)
    .output(LinkTokenCreateResponseSchema),
  postLinkTokenGet: oc
    .route({
      method: 'POST',
      path: '/link/token/get',
      tags: ['plaid'],
      summary: 'Get Link Token',
      description:
        'The `/link/token/get` endpoint gets information about a previously-created `link_token` using the\n`/link/token/create` endpoint. It can be useful for debugging purposes.',
    })
    .input(LinkTokenGetRequestSchema)
    .output(LinkTokenGetResponseSchema),
  postLinkDeliveryCreate: oc
    .route({
      method: 'POST',
      path: '/link_delivery/create',
      tags: ['plaid'],
      summary: 'Create Link Delivery session',
      description: 'Use the `/link_delivery/create` endpoint to create a Link Delivery session.',
    })
    .input(LinkDeliveryCreateRequestSchema)
    .output(LinkDeliveryCreateResponseSchema),
  postLinkDeliveryGet: oc
    .route({
      method: 'POST',
      path: '/link_delivery/get',
      tags: ['plaid'],
      summary: 'Get Link Delivery session',
      description:
        'Use the `/link_delivery/get` endpoint to get the status of a Link Delivery session.',
    })
    .input(LinkDeliveryGetRequestSchema)
    .output(LinkDeliveryGetResponseSchema),
  postPartnerCustomerCreate: oc
    .route({
      method: 'POST',
      path: '/partner/customer/create',
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      description:
        'The `/partner/customer/create` endpoint is used by reseller partners to create end customers.',
    })
    .input(PartnerCustomerCreateRequestSchema)
    .output(PartnerCustomerCreateResponseSchema),
  postPartnerCustomerEnable: oc
    .route({
      method: 'POST',
      path: '/partner/customer/enable',
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      description:
        'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the Production environment.',
    })
    .input(PartnerCustomerEnableRequestSchema)
    .output(PartnerCustomerEnableResponseSchema),
  postPartnerCustomerGet: oc
    .route({
      method: 'POST',
      path: '/partner/customer/get',
      tags: ['plaid'],
      summary: "Returns a Plaid reseller's end customer.",
      description:
        'The `/partner/customer/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
    })
    .input(PartnerCustomerGetRequestSchema)
    .output(PartnerCustomerGetResponseSchema),
  postPartnerCustomerOauthInstitutionsGet: oc
    .route({
      method: 'POST',
      path: '/partner/customer/oauth_institutions/get',
      tags: ['plaid'],
      summary: 'Returns OAuth-institution registration information for a given end customer.',
      description:
        'The `/partner/customer/oauth_institutions/get` endpoint is used by reseller partners to retrieve OAuth-institution registration information about a single end customer. To learn how to set up a webhook to listen to status update events, visit the [reseller documentation](https://plaid.com/docs/account/resellers/#enabling-end-customers).',
    })
    .input(PartnerCustomerOAuthInstitutionsGetRequestSchema)
    .output(PartnerCustomerOAuthInstitutionsGetResponseSchema),
  postPartnerCustomerRemove: oc
    .route({
      method: 'POST',
      path: '/partner/customer/remove',
      tags: ['plaid'],
      summary: "Removes a Plaid reseller's end customer.",
      description:
        'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in Production.',
    })
    .input(PartnerCustomerRemoveRequestSchema)
    .output(PartnerCustomerRemoveResponseSchema),
  postPaymentInitiationConsentCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/consent/create',
      tags: ['plaid'],
      summary: 'Create payment consent',
      description:
        'The `/payment_initiation/consent/create` endpoint is used to create a payment consent, which can be used to initiate payments on behalf of the user. Payment consents are created with `UNAUTHORISED` status by default and must be authorised by the user before payments can be initiated.\n\nConsents can be limited in time and scope, and have constraints that describe limitations for payments.',
    })
    .input(PaymentInitiationConsentCreateRequestSchema)
    .output(PaymentInitiationConsentCreateResponseSchema),
  postPaymentInitiationConsentGet: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/consent/get',
      tags: ['plaid'],
      summary: 'Get payment consent',
      description:
        'The `/payment_initiation/consent/get` endpoint can be used to check the status of a payment consent, as well as to receive basic information such as recipient and constraints.',
    })
    .input(PaymentInitiationConsentGetRequestSchema)
    .output(PaymentInitiationConsentGetResponseSchema),
  postPaymentInitiationConsentPaymentExecute: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/consent/payment/execute',
      tags: ['plaid'],
      summary: 'Execute a single payment using consent',
      description:
        'The `/payment_initiation/consent/payment/execute` endpoint can be used to execute payments using payment consent.',
    })
    .input(PaymentInitiationConsentPaymentExecuteRequestSchema)
    .output(PaymentInitiationConsentPaymentExecuteResponseSchema),
  postPaymentInitiationConsentRevoke: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/consent/revoke',
      tags: ['plaid'],
      summary: 'Revoke payment consent',
      description:
        'The `/payment_initiation/consent/revoke` endpoint can be used to revoke the payment consent. Once the consent is revoked, it is not possible to initiate payments using it.',
    })
    .input(PaymentInitiationConsentRevokeRequestSchema)
    .output(PaymentInitiationConsentRevokeResponseSchema),
  postPaymentInitiationPaymentCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/create',
      tags: ['plaid'],
      summary: 'Create a payment',
      description:
        'After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in either EUR, GBP or other chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with BACS numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.\n\nStanding orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient’s account, although at least 90% of standing order payments are sent by 6am.\n\nIn the Development environment, payments must be below 5 GBP or other chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency). For details on any payment limits in Production, contact your Plaid Account Manager.',
    })
    .input(PaymentInitiationPaymentCreateRequestSchema)
    .output(PaymentInitiationPaymentCreateResponseSchema),
  postPaymentInitiationPaymentGet: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/get',
      tags: ['plaid'],
      summary: 'Get payment details',
      description:
        'The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.',
    })
    .input(PaymentInitiationPaymentGetRequestSchema)
    .output(PaymentInitiationPaymentGetResponseSchema),
  postPaymentInitiationPaymentList: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/list',
      tags: ['plaid'],
      summary: 'List payments',
      description:
        'The `/payment_initiation/payment/list` endpoint can be used to retrieve all created payments. By default, the 10 most recent payments are returned. You can request more payments and paginate through the results using the optional `count` and `cursor` parameters.',
    })
    .input(PaymentInitiationPaymentListRequestSchema)
    .output(PaymentInitiationPaymentListResponseSchema),
  postPaymentInitiationPaymentReverse: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/reverse',
      tags: ['plaid'],
      summary: 'Reverse an existing payment',
      description:
        'Reverse a settled payment from a Plaid virtual account.\n\nThe original payment must be in a settled state to be refunded.\nTo refund partially, specify the amount as part of the request.\nIf the amount is not specified, the refund amount will be equal to all\nof the remaining payment amount that has not been refunded yet.\nIf the remaining amount is less than one unit of currency\n(e.g. 1 GBP or 1 EUR), the refund will fail.\n\nThe refund will go back to the source account that initiated the payment.\nThe original payment must have been initiated to a Plaid virtual account\nso that this account can be used to initiate the refund.\n',
    })
    .input(PaymentInitiationPaymentReverseRequestSchema)
    .output(PaymentInitiationPaymentReverseResponseSchema),
  postPaymentInitiationPaymentTokenCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/token/create',
      tags: ['plaid'],
      summary: 'Create payment token',
      description:
        'The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.\n\nThe `/payment_initiation/payment/token/create` is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.',
      deprecated: true,
    })
    .input(PaymentInitiationPaymentTokenCreateRequestSchema)
    .output(PaymentInitiationPaymentTokenCreateResponseSchema),
  postPaymentInitiationRecipientCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/recipient/create',
      tags: ['plaid'],
      summary: 'Create payment recipient',
      description:
        'Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payment Area (SEPA) or a non-Eurozone country [supported](https://plaid.com/global) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.\n\nIt is recommended to use `bacs` in the UK and `iban` in EU.\n\nThe endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`.\n',
    })
    .input(PaymentInitiationRecipientCreateRequestSchema)
    .output(PaymentInitiationRecipientCreateResponseSchema),
  postPaymentInitiationRecipientGet: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/recipient/get',
      tags: ['plaid'],
      summary: 'Get payment recipient',
      description: 'Get details about a payment recipient you have previously created.',
    })
    .input(PaymentInitiationRecipientGetRequestSchema)
    .output(PaymentInitiationRecipientGetResponseSchema),
  postPaymentInitiationRecipientList: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/recipient/list',
      tags: ['plaid'],
      summary: 'List payment recipients',
      description:
        'The `/payment_initiation/recipient/list` endpoint list the payment recipients that you have previously created.',
    })
    .input(PaymentInitiationRecipientListRequestSchema)
    .output(PaymentInitiationRecipientListResponseSchema),
  postPaymentProfileCreate: oc
    .route({
      method: 'POST',
      path: '/payment_profile/create',
      tags: ['plaid'],
      summary: 'Create payment profile',
      description:
        'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
    })
    .input(PaymentProfileCreateRequestSchema)
    .output(PaymentProfileCreateResponseSchema),
  postPaymentProfileGet: oc
    .route({
      method: 'POST',
      path: '/payment_profile/get',
      tags: ['plaid'],
      summary: 'Get payment profile',
      description:
        'Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.',
    })
    .input(PaymentProfileGetRequestSchema)
    .output(PaymentProfileGetResponseSchema),
  postPaymentProfileRemove: oc
    .route({
      method: 'POST',
      path: '/payment_profile/remove',
      tags: ['plaid'],
      summary: 'Remove payment profile',
      description:
        'Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it’s removed, it can no longer be used to create transfers.',
    })
    .input(PaymentProfileRemoveRequestSchema)
    .output(PaymentProfileRemoveResponseSchema),
  postProcessorApexProcessorTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/apex/processor_token/create',
      tags: ['plaid'],
      summary: 'Create Apex bank account token',
      description:
        'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
    })
    .input(ProcessorApexProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema),
  postProcessorAuthGet: oc
    .route({
      method: 'POST',
      path: '/processor/auth/get',
      tags: ['plaid'],
      summary: 'Retrieve Auth data',
      description:
        "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking or savings account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
      successDescription: 'success',
    })
    .input(ProcessorAuthGetRequestSchema)
    .output(ProcessorAuthGetResponseSchema),
  postProcessorBalanceGet: oc
    .route({
      method: 'POST',
      path: '/processor/balance/get',
      tags: ['plaid'],
      summary: 'Retrieve Balance data',
      description:
        "The `/processor/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ",
    })
    .input(ProcessorBalanceGetRequestSchema)
    .output(ProcessorBalanceGetResponseSchema),
  postProcessorBankTransferCreate: oc
    .route({
      method: 'POST',
      path: '/processor/bank_transfer/create',
      tags: ['plaid'],
      summary: 'Create a bank transfer as a processor',
      description:
        'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
    })
    .input(ProcessorBankTransferCreateRequestSchema)
    .output(ProcessorBankTransferCreateResponseSchema),
  postProcessorIdentityGet: oc
    .route({
      method: 'POST',
      path: '/processor/identity/get',
      tags: ['plaid'],
      summary: 'Retrieve Identity data',
      description:
        'The `/processor/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses.',
    })
    .input(ProcessorIdentityGetRequestSchema)
    .output(ProcessorIdentityGetResponseSchema),
  postProcessorSignalDecisionReport: oc
    .route({
      method: 'POST',
      path: '/processor/signal/decision/report',
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      description:
        'After calling `/processor/signal/evaluate`, call `/processor/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
    })
    .input(ProcessorSignalDecisionReportRequestSchema)
    .output(ProcessorSignalDecisionReportResponseSchema),
  postProcessorSignalEvaluate: oc
    .route({
      method: 'POST',
      path: '/processor/signal/evaluate',
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      description:
        'Use `/processor/signal/evaluate` to evaluate a planned ACH transaction as a processor to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/processor/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to our error documentation on [item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
    })
    .input(ProcessorSignalEvaluateRequestSchema)
    .output(ProcessorSignalEvaluateResponseSchema),
  postProcessorSignalReturnReport: oc
    .route({
      method: 'POST',
      path: '/processor/signal/return/report',
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      description:
        'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
    })
    .input(ProcessorSignalReturnReportRequestSchema)
    .output(ProcessorSignalReturnReportResponseSchema),
  postProcessorStripeBankAccountTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/stripe/bank_account_token/create',
      tags: ['plaid'],
      summary: 'Create Stripe bank account token',
      description:
        "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nBank account tokens can also be revoked, using `/item/remove`.'",
    })
    .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
    .output(ProcessorStripeBankAccountTokenCreateResponseSchema),
  postProcessorTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/token/create',
      tags: ['plaid'],
      summary: 'Create processor token',
      description:
        "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. Note that Stripe partnerships use bank account tokens instead; see `/processor/stripe/bank_account_token/create` for creating tokens for use with Stripe integrations. Once created, a processor token for a given Item cannot be modified or updated. If the account must be linked to a new or different partner resource, create a new Item by having the user go through the Link flow again; a new processor token can then be created from the new `access_token`. Processor tokens can also be revoked, using `/item/remove`.",
    })
    .input(ProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema),
  postSandboxBankTransferFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/bank_transfer/fire_webhook',
      tags: ['plaid'],
      summary: 'Manually fire a Bank Transfer webhook',
      description:
        'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
    })
    .input(SandboxBankTransferFireWebhookRequestSchema)
    .output(SandboxBankTransferFireWebhookResponseSchema),
  postSandboxBankTransferSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/bank_transfer/simulate',
      tags: ['plaid'],
      summary: 'Simulate a bank transfer event in Sandbox',
      description:
        'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    })
    .input(SandboxBankTransferSimulateRequestSchema)
    .output(SandboxBankTransferSimulateResponseSchema),
  postSandboxIncomeFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/income/fire_webhook',
      tags: ['plaid'],
      summary: 'Manually fire an Income webhook',
      description:
        'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger an Income webhook in the Sandbox environment.',
    })
    .input(SandboxIncomeFireWebhookRequestSchema)
    .output(SandboxIncomeFireWebhookResponseSchema),
  postSandboxItemFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/fire_webhook',
      tags: ['plaid'],
      summary: 'Fire a test webhook',
      description:
        'The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Transactions update webhook to be fired for a given Sandbox Item. If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Webhook to be fired for a given Sandbox Item created with Account Select v2.\n\n`AUTH_DATA_UPDATE`: Webhook to be fired for a given Sandbox Item created with Auth as an enabled product.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If the Item does not support Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If the Item does not support Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production or Development.',
      successDescription: 'success',
    })
    .input(SandboxItemFireWebhookRequestSchema)
    .output(SandboxItemFireWebhookResponseSchema),
  postSandboxItemResetLogin: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/reset_login',
      tags: ['plaid'],
      summary: 'Force a Sandbox Item into an error state',
      description:
        "`/sandbox/item/reset_login/` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, You can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\n\n\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
    })
    .input(SandboxItemResetLoginRequestSchema)
    .output(SandboxItemResetLoginResponseSchema),
  postSandboxItemSetVerificationStatus: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/set_verification_status',
      tags: ['plaid'],
      summary: 'Set verification status for Sandbox account',
      description:
        'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nNote that not all Plaid developer accounts are enabled for micro-deposit based verification by default. Your account must be enabled for this feature in order to test it in Sandbox. To enable this features or check your status, contact your account manager or [submit a product access Support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
    })
    .input(SandboxItemSetVerificationStatusRequestSchema)
    .output(SandboxItemSetVerificationStatusResponseSchema),
  postSandboxOauthSelectAccounts: oc
    .route({
      method: 'POST',
      path: '/sandbox/oauth/select_accounts',
      tags: ['plaid'],
      summary: 'Save the selected accounts when connecting to the Platypus Oauth institution',
      description: 'Save the selected accounts when connecting to the Platypus Oauth institution',
    })
    .input(SandboxOauthSelectAccountsRequestSchema)
    .output(SandboxOauthSelectAccountsResponseSchema),
  postSandboxPaymentProfileResetLogin: oc
    .route({
      method: 'POST',
      path: '/sandbox/payment_profile/reset_login',
      tags: ['plaid'],
      summary: 'Reset the login of a Payment Profile',
      description:
        '`/sandbox/payment_profile/reset_login/` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
    })
    .input(SandboxPaymentProfileResetLoginRequestSchema)
    .output(SandboxPaymentProfileResetLoginResponseSchema),
  postSandboxProcessorTokenCreate: oc
    .route({
      method: 'POST',
      path: '/sandbox/processor_token/create',
      tags: ['plaid'],
      summary: 'Create a test Item and processor token',
      description:
        'Use the `/sandbox/processor_token/create` endpoint to create a valid `processor_token` for an arbitrary institution ID and test credentials. The created `processor_token` corresponds to a new Sandbox Item. You can then use this `processor_token` with the `/processor/` API endpoints in Sandbox. You can also use `/sandbox/processor_token/create` with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data.',
    })
    .input(SandboxProcessorTokenCreateRequestSchema)
    .output(SandboxProcessorTokenCreateResponseSchema),
  postSandboxPublicTokenCreate: oc
    .route({
      method: 'POST',
      path: '/sandbox/public_token/create',
      tags: ['plaid'],
      summary: 'Create a test Item',
      description:
        'Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data. `/sandbox/public_token/create` cannot be used with OAuth institutions.',
      successDescription: 'success',
    })
    .input(SandboxPublicTokenCreateRequestSchema)
    .output(SandboxPublicTokenCreateResponseSchema),
  postSandboxTransferFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/fire_webhook',
      tags: ['plaid'],
      summary: 'Manually fire a Transfer webhook',
      description:
        'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a Transfer webhook in the Sandbox environment.',
    })
    .input(SandboxTransferFireWebhookRequestSchema)
    .output(SandboxTransferFireWebhookResponseSchema),
  postSandboxTransferRepaymentSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/repayment/simulate',
      tags: ['plaid'],
      summary: 'Trigger the creation of a repayment',
      description:
        'Use the `/sandbox/transfer/repayment/simulate` endpoint to trigger the creation of a repayment. As a side effect of calling this route, a repayment is created that includes all unreimbursed returns of guaranteed transfers. If there are no such returns, an 400 error is returned.',
    })
    .input(SandboxTransferRepaymentSimulateRequestSchema)
    .output(SandboxTransferRepaymentSimulateResponseSchema),
  postSandboxTransferSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/simulate',
      tags: ['plaid'],
      summary: 'Simulate a transfer event in Sandbox',
      description:
        'Use the `/sandbox/transfer/simulate` endpoint to simulate a transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    })
    .input(SandboxTransferSimulateRequestSchema)
    .output(SandboxTransferSimulateResponseSchema),
  postSandboxTransferSweepSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/sweep/simulate',
      tags: ['plaid'],
      summary: 'Simulate creating a sweep',
      description:
        'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
    })
    .input(SandboxTransferSweepSimulateRequestSchema)
    .output(SandboxTransferSweepSimulateResponseSchema),
  postSandboxTransferTestClockAdvance: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/test_clock/advance',
      tags: ['plaid'],
      summary: 'Advance a test clock',
      description:
        'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\nFor instance, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\nFor instance, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
    })
    .input(SandboxTransferTestClockAdvanceRequestSchema)
    .output(SandboxTransferTestClockAdvanceResponseSchema),
  postSandboxTransferTestClockCreate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/test_clock/create',
      tags: ['plaid'],
      summary: 'Create a test clock',
      description:
        'Use the `/sandbox/transfer/test_clock/create` endpoint to create a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. Test clocks are used for testing recurring transfers in Sandbox.\n\nA test clock can be associated with up to 5 recurring transfers.',
    })
    .input(SandboxTransferTestClockCreateRequestSchema)
    .output(SandboxTransferTestClockCreateResponseSchema),
  postSandboxTransferTestClockGet: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/test_clock/get',
      tags: ['plaid'],
      summary: 'Get a test clock',
      description:
        'Use the `/sandbox/transfer/test_clock/get` endpoint to get a `test_clock` in the Sandbox environment.',
    })
    .input(SandboxTransferTestClockGetRequestSchema)
    .output(SandboxTransferTestClockGetResponseSchema),
  postSandboxTransferTestClockList: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/test_clock/list',
      tags: ['plaid'],
      summary: 'List test clocks',
      description:
        'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by ascending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
    })
    .input(SandboxTransferTestClockListRequestSchema)
    .output(SandboxTransferTestClockListResponseSchema),
  postSignalDecisionReport: oc
    .route({
      method: 'POST',
      path: '/signal/decision/report',
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      description:
        'After calling `/signal/evaluate`, call `/signal/decision/report` to report whether the transaction was initiated. This endpoint will return an [`INVALID_FIELD`](/docs/errors/invalid-request/#invalid_field) error if called a second time with a different value for `initiated`.',
    })
    .input(SignalDecisionReportRequestSchema)
    .output(SignalDecisionReportResponseSchema),
  postSignalEvaluate: oc
    .route({
      method: 'POST',
      path: '/signal/evaluate',
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      description:
        'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment (such as a risk score and risk tier) and additional risk signals.\n\nIn order to obtain a valid score for an ACH transaction, Plaid must have an access token for the account, and the Item must be healthy (receiving product updates) or have recently been in a healthy state. If the transaction does not meet eligibility requirements, an error will be returned corresponding to the underlying cause. If `/signal/evaluate` is called on the same transaction multiple times within a 24-hour period, cached results may be returned. For more information please refer to the error documentation on [Item errors](/docs/errors/item/) and [Link in Update Mode](/docs/link/update-mode/).\n\nNote: This request may take some time to complete if Signal is being added to an existing Item. This is because Plaid must communicate directly with the institution when retrieving the data for the first time.',
    })
    .input(SignalEvaluateRequestSchema)
    .output(SignalEvaluateResponseSchema),
  postSignalPrepare: oc
    .route({
      method: 'POST',
      path: '/signal/prepare',
      tags: ['plaid'],
      summary: 'Opt-in an Item to Signal',
      description:
        'When Link is not initialized with Signal, call `/signal/prepare` to opt-in that Item to the Signal data collection process, developing a Signal score.\n\nIf you are using other Plaid products after Link, e.g. Identity or Assets, call `/signal/prepare` after those product calls are complete.\n\nExample flow: Link is initialized with Auth, call `/auth/get` for the account and routing number, call `/identity/get` to retrieve bank ownership details, then call `/signal/prepare` to begin Signal data collection. Later, once you have obtained details about the proposed transaction from the user, call `/signal/evaluate` for a Signal score. For more information please see [Recommendations for initializing Link with specific product combinations](https://www.plaid.com/docs/link/initializing-products/#recommendations-for-initializing-link-with-specific-product-combinations).',
    })
    .input(SignalPrepareRequestSchema)
    .output(SignalPrepareResponseSchema),
  postSignalReturnReport: oc
    .route({
      method: 'POST',
      path: '/signal/return/report',
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      description:
        'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.',
    })
    .input(SignalReturnReportRequestSchema)
    .output(SignalReturnReportResponseSchema),
  postTransactionsEnrich: oc
    .route({
      method: 'POST',
      path: '/transactions/enrich',
      tags: ['plaid'],
      summary: 'Enrich locally-held transaction data',
      description:
        'The `/transactions/enrich` endpoint enriches raw transaction data generated by your own banking products or retrieved from other non-Plaid sources.\n\nThe product is currently in beta. To request access, contact enrich-feedback@plaid.com',
    })
    .input(TransactionsEnrichGetRequestSchema)
    .output(TransactionsEnrichGetResponseSchema),
  postTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/transactions/get',
      tags: ['plaid'],
      summary: 'Get transaction data',
      description:
        "The `/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and some loan-type accounts (only those with account subtype `student`; coverage may be limited). For transaction history from investments accounts, use the [Investments endpoint](https://plaid.com/docs/api/products/investments/) instead. Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\n\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.\n\nData returned by `/transactions/get` will be the data available for the Item as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. An Item's `status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, you can use the `/transactions/refresh` endpoint.\n\nNote that data may not be immediately available to `/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/transactions/get`, if it wasn't. To be alerted when transaction data is ready to be fetched, listen for the [`INITIAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#initial_update) and [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhooks. If no transaction history is ready when `/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.",
    })
    .input(TransactionsGetRequestSchema)
    .output(TransactionsGetResponseSchema),
  postTransactionsRecurringGet: oc
    .route({
      method: 'POST',
      path: '/transactions/recurring/get',
      tags: ['plaid'],
      summary: 'Fetch recurring transaction streams',
      description:
        'The `/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user’s checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.\n\nThis endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.\n\nThis endpoint can only be called on an Item that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/transactions/get`). After the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook has fired, call `/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook.\n\nAfter the initial call, you can call `/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.',
    })
    .input(TransactionsRecurringGetRequestSchema)
    .output(TransactionsRecurringGetResponseSchema),
  postTransactionsRefresh: oc
    .route({
      method: 'POST',
      path: '/transactions/refresh',
      tags: ['plaid'],
      summary: 'Refresh transaction data',
      description:
        '`/transactions/refresh` is an optional endpoint for users of the Transactions product. It initiates an on-demand extraction to fetch the newest transactions for an Item. This on-demand extraction takes place in addition to the periodic extractions that automatically occur multiple times a day for any Transactions-enabled Item. If changes to transactions are discovered after calling `/transactions/refresh`, Plaid will fire a webhook: for `/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/transactions/sync` and `/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/transactions/get` or `/transactions/sync`. Note that the `/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) and will result in a `PRODUCT_NOT_SUPPORTED` error if called on an Item from that institution. \n\n`/transactions/refresh` is offered as an add-on to Transactions and has a separate [fee model](/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    })
    .input(TransactionsRefreshRequestSchema)
    .output(TransactionsRefreshResponseSchema),
  postTransactionsSync: oc
    .route({
      method: 'POST',
      path: '/transactions/sync',
      tags: ['plaid'],
      summary: 'Get incremental transaction updates on an Item',
      description:
        'This endpoint replaces `/transactions/get` and its associated webhooks for most common use-cases.\n\nThe `/transactions/sync` endpoint allows developers to subscribe to all transactions associated with an Item and get updates synchronously in a stream-like manner, using a cursor to track which updates have already been seen. `/transactions/sync` provides the same functionality as `/transactions/get` and can be used instead of `/transactions/get` to simplify the process of tracking transactions updates.\n\nThis endpoint provides user-authorized transaction data for `credit`, `depository`, and some loan-type accounts (only those with account subtype `student`; coverage may be limited). For transaction history from `investments` accounts, use `/investments/transactions/get` instead.\n\nReturned transactions data is grouped into three types of update, indicating whether the transaction was added, removed, or modified since the last call to the API.\n\nIn the first call to `/transactions/sync` for an Item, the endpoint will return all historical transactions data associated with that Item up until the time of the API call (as "adds"), which then generates a `next_cursor` for that Item. In subsequent calls, send the `next_cursor` to receive only the changes that have occurred since the previous call.\n\nDue to the potentially large number of transactions associated with an Item, results are paginated. The `has_more` field specifies if additional calls are necessary to fetch all available transaction updates. Call `/transactions/sync` with the new cursor, pulling all updates, until `has_more` is `false`.\n\nWhen retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/transactions/sync` fails when retrieving a paginated update, the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.\n\nWhenever new or updated transaction data becomes available, `/transactions/sync` will provide these updates. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. An Item\'s `status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/transactions/refresh` endpoint.\n\nNote that for newly created Items, data may not be immediately available to `/transactions/sync`. Plaid begins preparing transactions data when the Item is created, but the process can take anywhere from a few seconds to several minutes to complete, depending on the number of transactions available.\n\nTo be alerted when new data is available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.',
    })
    .input(TransactionsSyncRequestSchema)
    .output(TransactionsSyncResponseSchema),
  postTransferAuthorizationCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/authorization/create',
      tags: ['plaid'],
      summary: 'Create a transfer authorization',
      description:
        "Use the `/transfer/authorization/create` endpoint to determine transfer failure risk.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with null rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To approve a transfer with the rationale code `ITEM_LOGIN_REQUIRED`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n`device.ip_address`, `device.user_agent` are required fields.\n\nFor [Guarantee](https://www.plaid.com/docs//transfer/guarantee/), the following fields are required : `idempotency_key`, `user.phone_number` (optional if `email_address` provided), `user.email_address` (optional if `phone_number` provided), `device.ip_address`, `device.user_agent`, and `user_present`.",
    })
    .input(TransferAuthorizationCreateRequestSchema)
    .output(TransferAuthorizationCreateResponseSchema),
  postTransferCancel: oc
    .route({
      method: 'POST',
      path: '/transfer/cancel',
      tags: ['plaid'],
      summary: 'Cancel a transfer',
      description:
        'Use the `/transfer/cancel` endpoint to cancel a transfer.  A transfer is eligible for cancellation if the `cancellable` property returned by `/transfer/get` is `true`.',
    })
    .input(TransferCancelRequestSchema)
    .output(TransferCancelResponseSchema),
  postTransferCapabilitiesGet: oc
    .route({
      method: 'POST',
      path: '/transfer/capabilities/get',
      tags: ['plaid'],
      summary: 'Get RTP eligibility information of a transfer',
      description:
        'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of a transfer.',
    })
    .input(TransferCapabilitiesGetRequestSchema)
    .output(TransferCapabilitiesGetResponseSchema),
  postTransferCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/create',
      tags: ['plaid'],
      summary: 'Create a transfer',
      description: 'Use the `/transfer/create` endpoint to initiate a new transfer.',
    })
    .input(TransferCreateRequestSchema)
    .output(TransferCreateResponseSchema),
  postTransferEventList: oc
    .route({
      method: 'POST',
      path: '/transfer/event/list',
      tags: ['plaid'],
      summary: 'List transfer events',
      description:
        'Use the `/transfer/event/list` endpoint to get a list of transfer events based on specified filter criteria.',
    })
    .input(TransferEventListRequestSchema)
    .output(TransferEventListResponseSchema),
  postTransferEventSync: oc
    .route({
      method: 'POST',
      path: '/transfer/event/sync',
      tags: ['plaid'],
      summary: 'Sync transfer events',
      description:
        '`/transfer/event/sync` allows you to request up to the next 25 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://www.plaid.com/docs/auth/coverage/microdeposit-events/).',
    })
    .input(TransferEventSyncRequestSchema)
    .output(TransferEventSyncResponseSchema),
  postTransferGet: oc
    .route({
      method: 'POST',
      path: '/transfer/get',
      tags: ['plaid'],
      summary: 'Retrieve a transfer',
      description:
        'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id`.',
    })
    .input(TransferGetRequestSchema)
    .output(TransferGetResponseSchema),
  postTransferIntentCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/intent/create',
      tags: ['plaid'],
      summary: 'Create a transfer intent object to invoke the Transfer UI',
      description:
        'Use the `/transfer/intent/create` endpoint to generate a transfer intent object and invoke the Transfer UI.',
    })
    .input(TransferIntentCreateRequestSchema)
    .output(TransferIntentCreateResponseSchema),
  postTransferIntentGet: oc
    .route({
      method: 'POST',
      path: '/transfer/intent/get',
      tags: ['plaid'],
      summary: 'Retrieve more information about a transfer intent',
      description:
        'Use the `/transfer/intent/get` endpoint to retrieve more information about a transfer intent.',
    })
    .input(TransferIntentGetRequestSchema)
    .output(TransferIntentGetResponseSchema),
  postTransferList: oc
    .route({
      method: 'POST',
      path: '/transfer/list',
      tags: ['plaid'],
      summary: 'List transfers',
      description:
        'Use the `/transfer/list` endpoint to see a list of all your transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired transfers.\n',
    })
    .input(TransferListRequestSchema)
    .output(TransferListResponseSchema),
  postTransferMigrateAccount: oc
    .route({
      method: 'POST',
      path: '/transfer/migrate_account',
      tags: ['plaid'],
      summary: 'Migrate account into Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid Account Manager.',
    })
    .input(TransferMigrateAccountRequestSchema)
    .output(TransferMigrateAccountResponseSchema),
  postTransferOriginatorCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/originator/create',
      tags: ['plaid'],
      summary: 'Create a new originator',
      description:
        'Use the `/transfer/originator/create` endpoint to create a new originator and return an `originator_client_id`.',
    })
    .input(TransferOriginatorCreateRequestSchema)
    .output(TransferOriginatorCreateResponseSchema),
  postTransferOriginatorGet: oc
    .route({
      method: 'POST',
      path: '/transfer/originator/get',
      tags: ['plaid'],
      summary: "Get status of an originator's onboarding",
      description:
        "The `/transfer/originator/get` endpoint gets status updates for an originator's onboarding process. This information is also available via the Transfer page on the Plaid dashboard.",
    })
    .input(TransferOriginatorGetRequestSchema)
    .output(TransferOriginatorGetResponseSchema),
  postTransferOriginatorList: oc
    .route({
      method: 'POST',
      path: '/transfer/originator/list',
      tags: ['plaid'],
      summary: "Get status of all originators' onboarding",
      description:
        "The `/transfer/originator/list` endpoint gets status updates for all of your originators' onboarding. This information is also available via the Plaid dashboard.",
    })
    .input(TransferOriginatorListRequestSchema)
    .output(TransferOriginatorListResponseSchema),
  postTransferQuestionnaireCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/questionnaire/create',
      tags: ['plaid'],
      summary: 'Generate a Plaid-hosted onboarding UI URL.',
      description:
        'The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid’s terms for ACH money movement.',
    })
    .input(TransferQuestionnaireCreateRequestSchema)
    .output(TransferQuestionnaireCreateResponseSchema),
  postTransferRecurringCancel: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/cancel',
      tags: ['plaid'],
      summary: 'Cancel a recurring transfer.',
      description:
        "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  Scheduled transfer that hasn't been submitted to bank will be cancelled.",
    })
    .input(TransferRecurringCancelRequestSchema)
    .output(TransferRecurringCancelResponseSchema),
  postTransferRecurringCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/create',
      tags: ['plaid'],
      summary: 'Create a recurring transfer',
      description:
        'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer.',
    })
    .input(TransferRecurringCreateRequestSchema)
    .output(TransferRecurringCreateResponseSchema),
  postTransferRecurringGet: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/get',
      tags: ['plaid'],
      summary: 'Retrieve a recurring transfer',
      description:
        'The `/transfer/recurring/get` fetches information about the recurring transfer corresponding to the given `recurring_transfer_id`.',
    })
    .input(TransferRecurringGetRequestSchema)
    .output(TransferRecurringGetResponseSchema),
  postTransferRecurringList: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/list',
      tags: ['plaid'],
      summary: 'List recurring transfers',
      description:
        'Use the `/transfer/recurring/list` endpoint to see a list of all your recurring transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired recurring transfers.\n',
    })
    .input(TransferRecurringListRequestSchema)
    .output(TransferRecurringListResponseSchema),
  postTransferRefundCancel: oc
    .route({
      method: 'POST',
      path: '/transfer/refund/cancel',
      tags: ['plaid'],
      summary: 'Cancel a refund',
      description:
        'Use the `/transfer/refund/cancel` endpoint to cancel a refund.  A refund is eligible for cancellation if it has not yet been submitted to the payment network.',
    })
    .input(TransferRefundCancelRequestSchema)
    .output(TransferRefundCancelResponseSchema),
  postTransferRefundCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/refund/create',
      tags: ['plaid'],
      summary: 'Create a refund',
      description:
        "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nProcessing of the refund will not occur until at least 3 business days following the transfer's settlement date, plus any hold/settlement delays. This 3-day window helps better protect your business from regular ACH returns. Consumer initiated returns (unauthorized returns) could still happen for about 60 days from the settlement date. If the original transfer is canceled, returned or failed, all pending refunds will automatically be canceled. Processed refunds cannot be revoked.",
    })
    .input(TransferRefundCreateRequestSchema)
    .output(TransferRefundCreateResponseSchema),
  postTransferRefundGet: oc
    .route({
      method: 'POST',
      path: '/transfer/refund/get',
      tags: ['plaid'],
      summary: 'Retrieve a refund',
      description:
        'The `/transfer/refund/get` endpoint fetches information about the refund corresponding to the given `refund_id`.',
    })
    .input(TransferRefundGetRequestSchema)
    .output(TransferRefundGetResponseSchema),
  postTransferRepaymentList: oc
    .route({
      method: 'POST',
      path: '/transfer/repayment/list',
      tags: ['plaid'],
      summary: 'Lists historical repayments',
      description:
        'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_time`.',
    })
    .input(TransferRepaymentListRequestSchema)
    .output(TransferRepaymentListResponseSchema),
  postTransferRepaymentReturnList: oc
    .route({
      method: 'POST',
      path: '/transfer/repayment/return/list',
      tags: ['plaid'],
      summary: 'List the returns included in a repayment',
      description:
        'The `/transfer/repayment/return/list` endpoint retrieves the set of returns that were batched together into the specified repayment. The sum of amounts of returns retrieved by this request equals the amount of the repayment.',
    })
    .input(TransferRepaymentReturnListRequestSchema)
    .output(TransferRepaymentReturnListResponseSchema),
  postTransferSweepGet: oc
    .route({
      method: 'POST',
      path: '/transfer/sweep/get',
      tags: ['plaid'],
      summary: 'Retrieve a sweep',
      description:
        'The `/transfer/sweep/get` endpoint fetches a sweep corresponding to the given `sweep_id`.',
    })
    .input(TransferSweepGetRequestSchema)
    .output(TransferSweepGetResponseSchema),
  postTransferSweepList: oc
    .route({
      method: 'POST',
      path: '/transfer/sweep/list',
      tags: ['plaid'],
      summary: 'List sweeps',
      description: 'The `/transfer/sweep/list` endpoint fetches sweeps matching the given filters.',
    })
    .input(TransferSweepListRequestSchema)
    .output(TransferSweepListResponseSchema),
  postUserCreate: oc
    .route({
      method: 'POST',
      path: '/user/create',
      tags: ['plaid'],
      summary: 'Create user',
      description:
        "This endpoint should be called for each of your end users before they begin a Plaid income flow. This provides you a single token to access all income data associated with the user. You should only create one per end user.\n\nIf you call the endpoint multiple times with the same `client_user_id`, the first creation call will succeed and the rest will fail with an error message indicating that the user has been created for the given `client_user_id`.\n\nEnsure that you store the `user_token` along with your user's identifier in your database, as it is not possible to retrieve a previously created `user_token`.",
    })
    .input(UserCreateRequestSchema)
    .output(UserCreateResponseSchema),
  postWalletCreate: oc
    .route({
      method: 'POST',
      path: '/wallet/create',
      tags: ['plaid'],
      summary: 'Create an e-wallet',
      description: 'Create an e-wallet. The response is the newly created e-wallet object.',
    })
    .input(WalletCreateRequestSchema)
    .output(WalletCreateResponseSchema),
  postWalletGet: oc
    .route({
      method: 'POST',
      path: '/wallet/get',
      tags: ['plaid'],
      summary: 'Fetch an e-wallet',
      description: 'Fetch an e-wallet. The response includes the current balance.',
    })
    .input(WalletGetRequestSchema)
    .output(WalletGetResponseSchema),
  postWalletList: oc
    .route({
      method: 'POST',
      path: '/wallet/list',
      tags: ['plaid'],
      summary: 'Fetch a list of e-wallets',
      description: 'This endpoint lists all e-wallets in descending order of creation.',
    })
    .input(WalletListRequestSchema)
    .output(WalletListResponseSchema),
  postWalletTransactionExecute: oc
    .route({
      method: 'POST',
      path: '/wallet/transaction/execute',
      tags: ['plaid'],
      summary: 'Execute a transaction using an e-wallet',
      description:
        'Execute a transaction using the specified e-wallet.\nSpecify the e-wallet to debit from, the counterparty to credit to, the idempotency key to prevent duplicate transactions, the amount and reference for the transaction.\nTransactions will settle in seconds to several days, depending on the underlying payment rail.',
    })
    .input(WalletTransactionExecuteRequestSchema)
    .output(WalletTransactionExecuteResponseSchema),
  postWalletTransactionGet: oc
    .route({
      method: 'POST',
      path: '/wallet/transaction/get',
      tags: ['plaid'],
      summary: 'Fetch an e-wallet transaction',
      description: 'Fetch a specific e-wallet transaction',
    })
    .input(WalletTransactionGetRequestSchema)
    .output(WalletTransactionGetResponseSchema),
  postWalletTransactionList: oc
    .route({
      method: 'POST',
      path: '/wallet/transaction/list',
      tags: ['plaid'],
      summary: 'List e-wallet transactions',
      description:
        'This endpoint lists the latest transactions of the specified e-wallet. Transactions are returned in descending order by the `created_at` time.',
    })
    .input(WalletTransactionListRequestSchema)
    .output(WalletTransactionListResponseSchema),
  postWatchlistScreeningEntityCreate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/create',
      tags: ['plaid'],
      summary: 'Create a watchlist screening for an entity',
      description:
        'Create a new entity watchlist screening to check your customer against watchlists defined in the associated entity watchlist program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
    })
    .input(WatchlistScreeningEntityCreateRequestSchema)
    .output(WatchlistScreeningEntityCreateResponseSchema),
  postWatchlistScreeningEntityGet: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/get',
      tags: ['plaid'],
      summary: 'Get an entity screening',
      description: 'Retrieve an entity watchlist screening.',
    })
    .input(WatchlistScreeningEntityGetRequestSchema)
    .output(WatchlistScreeningEntityGetResponseSchema),
  postWatchlistScreeningEntityHistoryList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/history/list',
      tags: ['plaid'],
      summary: 'List history for entity watchlist screenings',
      description:
        'List all changes to the entity watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
    })
    .input(WatchlistScreeningEntityHistoryListRequestSchema)
    .output(WatchlistScreeningEntityHistoryListResponseSchema),
  postWatchlistScreeningEntityHitList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/hit/list',
      tags: ['plaid'],
      summary: 'List hits for entity watchlist screenings',
      description: 'List all hits for the entity watchlist screening.',
    })
    .input(WatchlistScreeningEntityHitListRequestSchema)
    .output(WatchlistScreeningEntityHitListResponseSchema),
  postWatchlistScreeningEntityList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/list',
      tags: ['plaid'],
      summary: 'List entity watchlist screenings',
      description: 'List all entity screenings.',
    })
    .input(WatchlistScreeningEntityListRequestSchema)
    .output(WatchlistScreeningEntityListResponseSchema),
  postWatchlistScreeningEntityProgramGet: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/program/get',
      tags: ['plaid'],
      summary: 'Get entity watchlist screening program',
      description: 'Get an entity watchlist screening program',
    })
    .input(WatchlistScreeningEntityProgramGetRequestSchema)
    .output(WatchlistScreeningEntityProgramGetResponseSchema),
  postWatchlistScreeningEntityProgramList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/program/list',
      tags: ['plaid'],
      summary: 'List entity watchlist screening programs',
      description: 'List all entity watchlist screening programs',
    })
    .input(WatchlistScreeningEntityProgramListRequestSchema)
    .output(WatchlistScreeningEntityProgramListResponseSchema),
  postWatchlistScreeningEntityReviewCreate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/review/create',
      tags: ['plaid'],
      summary: 'Create a review for an entity watchlist screening',
      description:
        'Create a review for an entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
    })
    .input(WatchlistScreeningEntityReviewCreateRequestSchema)
    .output(WatchlistScreeningEntityReviewCreateResponseSchema),
  postWatchlistScreeningEntityReviewList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/review/list',
      tags: ['plaid'],
      summary: 'List reviews for entity watchlist screenings',
      description:
        'List all reviews for a particular entity watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
    })
    .input(WatchlistScreeningEntityReviewListRequestSchema)
    .output(WatchlistScreeningEntityReviewListResponseSchema),
  postWatchlistScreeningEntityUpdate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/entity/update',
      tags: ['plaid'],
      summary: 'Update an entity screening',
      description: 'Update an entity watchlist screening.',
    })
    .input(WatchlistScreeningEntityUpdateRequestSchema)
    .output(WatchlistScreeningEntityUpdateResponseSchema),
  postWatchlistScreeningIndividualCreate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/create',
      tags: ['plaid'],
      summary: 'Create a watchlist screening for a person',
      description:
        'Create a new Watchlist Screening to check your customer against watchlists defined in the associated Watchlist Program. If your associated program has ongoing screening enabled, this is the profile information that will be used to monitor your customer over time.',
    })
    .input(WatchlistScreeningIndividualCreateRequestSchema)
    .output(WatchlistScreeningIndividualCreateResponseSchema),
  postWatchlistScreeningIndividualGet: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/get',
      tags: ['plaid'],
      summary: 'Retrieve an individual watchlist screening',
      description: 'Retrieve a previously created individual watchlist screening',
    })
    .input(WatchlistScreeningIndividualGetRequestSchema)
    .output(WatchlistScreeningIndividualGetResponseSchema),
  postWatchlistScreeningIndividualHistoryList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/history/list',
      tags: ['plaid'],
      summary: 'List history for individual watchlist screenings',
      description:
        'List all changes to the individual watchlist screening in reverse-chronological order. If the watchlist screening has not been edited, no history will be returned.',
    })
    .input(WatchlistScreeningIndividualHistoryListRequestSchema)
    .output(WatchlistScreeningIndividualHistoryListResponseSchema),
  postWatchlistScreeningIndividualHitList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/hit/list',
      tags: ['plaid'],
      summary: 'List hits for individual watchlist screening',
      description: 'List all hits found by Plaid for a particular individual watchlist screening.',
    })
    .input(WatchlistScreeningIndividualHitListRequestSchema)
    .output(WatchlistScreeningIndividualHitListResponseSchema),
  postWatchlistScreeningIndividualList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/list',
      tags: ['plaid'],
      summary: 'List Individual Watchlist Screenings',
      description: 'List previously created watchlist screenings for individuals',
    })
    .input(WatchlistScreeningIndividualListRequestSchema)
    .output(WatchlistScreeningIndividualListResponseSchema),
  postWatchlistScreeningIndividualProgramGet: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/program/get',
      tags: ['plaid'],
      summary: 'Get individual watchlist screening program',
      description: 'Get an individual watchlist screening program',
    })
    .input(WatchlistScreeningIndividualProgramGetRequestSchema)
    .output(WatchlistScreeningIndividualProgramGetResponseSchema),
  postWatchlistScreeningIndividualProgramList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/program/list',
      tags: ['plaid'],
      summary: 'List individual watchlist screening programs',
      description: 'List all individual watchlist screening programs',
    })
    .input(WatchlistScreeningIndividualProgramListRequestSchema)
    .output(WatchlistScreeningIndividualProgramListResponseSchema),
  postWatchlistScreeningIndividualReviewCreate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/review/create',
      tags: ['plaid'],
      summary: 'Create a review for an individual watchlist screening',
      description:
        'Create a review for the individual watchlist screening. Reviews are compliance reports created by users in your organization regarding the relevance of potential hits found by Plaid.',
    })
    .input(WatchlistScreeningIndividualReviewCreateRequestSchema)
    .output(WatchlistScreeningIndividualReviewCreateResponseSchema),
  postWatchlistScreeningIndividualReviewList: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/review/list',
      tags: ['plaid'],
      summary: 'List reviews for individual watchlist screenings',
      description: 'List all reviews for the individual watchlist screening.',
    })
    .input(WatchlistScreeningIndividualReviewListRequestSchema)
    .output(WatchlistScreeningIndividualReviewListResponseSchema),
  postWatchlistScreeningIndividualUpdate: oc
    .route({
      method: 'POST',
      path: '/watchlist_screening/individual/update',
      tags: ['plaid'],
      summary: 'Update individual watchlist screening',
      description:
        'Update a specific individual watchlist screening. This endpoint can be used to add additional customer information, correct outdated information, add a reference id, assign the individual to a reviewer, and update which program it is associated with. Please note that you may not update `search_terms` and `status` at the same time since editing `search_terms` may trigger an automatic `status` change.',
    })
    .input(WatchlistScreeningIndividualUpdateRequestSchema)
    .output(WatchlistScreeningIndividualUpdateResponseSchema),
  postWebhookVerificationKeyGet: oc
    .route({
      method: 'POST',
      path: '/webhook_verification_key/get',
      tags: ['plaid'],
      summary: 'Get webhook verification key',
      description:
        'Plaid signs all outgoing webhooks and provides JSON Web Tokens (JWTs) so that you can verify the authenticity of any incoming webhooks to your application. A message signature is included in the `Plaid-Verification` header.\n\nThe `/webhook_verification_key/get` endpoint provides a JSON Web Key (JWK) that can be used to verify a JWT.',
    })
    .input(WebhookVerificationKeyGetRequestSchema)
    .output(WebhookVerificationKeyGetResponseSchema),
}
