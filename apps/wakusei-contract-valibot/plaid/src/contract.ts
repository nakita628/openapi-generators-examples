import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountsBalanceGetRequestSchema,
  AccountsGetRequestSchema,
  AccountsGetResponseSchema,
  ApplicationGetRequestSchema,
  ApplicationGetResponseSchema,
  AssetReportAuditCopyCreateRequestSchema,
  AssetReportAuditCopyCreateResponseSchema,
  AssetReportAuditCopyGetRequestSchema,
  AssetReportAuditCopyPdfGetRequestSchema,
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
  AuthVerifyRequestSchema,
  AuthVerifyResponseSchema,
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
  BeaconAccountRiskEvaluateRequestSchema,
  BeaconAccountRiskEvaluateResponseSchema,
  BeaconDuplicateGetRequestSchema,
  BeaconDuplicateGetResponseSchema,
  BeaconReportCreateRequestSchema,
  BeaconReportCreateResponseSchema,
  BeaconReportGetRequestSchema,
  BeaconReportGetResponseSchema,
  BeaconReportListRequestSchema,
  BeaconReportListResponseSchema,
  BeaconReportSyndicationGetRequestSchema,
  BeaconReportSyndicationGetResponseSchema,
  BeaconReportSyndicationListRequestSchema,
  BeaconReportSyndicationListResponseSchema,
  BeaconUserAccountInsightsGetRequestSchema,
  BeaconUserAccountInsightsGetResponseSchema,
  BeaconUserCreateRequestSchema,
  BeaconUserCreateResponseSchema,
  BeaconUserGetRequestSchema,
  BeaconUserGetResponseSchema,
  BeaconUserHistoryListRequestSchema,
  BeaconUserHistoryListResponseSchema,
  BeaconUserReviewRequestSchema,
  BeaconUserUpdateRequestSchema,
  BeaconUserUpdateResponseSchema,
  BetaCashAdvanceIncomeInsightsV1GetRequestSchema,
  BetaCashAdvanceIncomeInsightsV1GetResponseSchema,
  BetaEwaReportV1GetRequestSchema,
  BetaEwaReportV1GetResponseSchema,
  BetaIssuesV1GetRequestSchema,
  BetaIssuesV1GetResponseSchema,
  BetaIssuesV1ListRequestSchema,
  BetaIssuesV1ListResponseSchema,
  BetaIssuesV1MatchRequestSchema,
  BetaIssuesV1MatchResponseSchema,
  BetaIssuesV1SubscribeRequestSchema,
  BetaIssuesV1SubscribeResponseSchema,
  BetaIssuesV1UnsubscribeRequestSchema,
  BetaIssuesV1UnsubscribeResponseSchema,
  BetaPartnerCustomerV1CreateRequestSchema,
  BetaPartnerCustomerV1CreateResponseSchema,
  BetaPartnerCustomerV1EnableRequestSchema,
  BetaPartnerCustomerV1EnableResponseSchema,
  BetaPartnerCustomerV1GetRequestSchema,
  BetaPartnerCustomerV1GetResponseSchema,
  BetaPartnerCustomerV1UpdateRequestSchema,
  BetaPartnerCustomerV1UpdateResponseSchema,
  BetaWebhookEventsListRequestSchema,
  BetaWebhookEventsListResponseSchema,
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationCreateResponseSchema,
  BusinessVerificationGetRequestSchema,
  BusinessVerificationGetResponseSchema,
  CRALoansRegisterRequestSchema,
  CashflowReportGetRequestSchema,
  CashflowReportGetResponseSchema,
  CashflowReportInsightsGetRequestSchema,
  CashflowReportInsightsGetResponseSchema,
  CashflowReportRefreshRequestSchema,
  CashflowReportRefreshResponseSchema,
  CashflowReportTransactionsGetRequestSchema,
  CashflowReportTransactionsGetResponseSchema,
  CategoriesGetRequestSchema,
  CategoriesGetResponseSchema,
  ConsentEventsGetRequestSchema,
  ConsentEventsGetResponseSchema,
  ConsumerReportPDFGetRequestSchema,
  CraCheckReportBaseReportGetRequestSchema,
  CraCheckReportBaseReportGetResponseSchema,
  CraCheckReportCashflowInsightsGetRequestSchema,
  CraCheckReportCashflowInsightsGetResponseSchema,
  CraCheckReportCreateRequestSchema,
  CraCheckReportCreateResponseSchema,
  CraCheckReportIncomeInsightsGetRequestSchema,
  CraCheckReportIncomeInsightsGetResponseSchema,
  CraCheckReportLendScoreGetRequestSchema,
  CraCheckReportLendScoreGetResponseSchema,
  CraCheckReportNetworkInsightsGetRequestSchema,
  CraCheckReportNetworkInsightsGetResponseSchema,
  CraCheckReportPDFGetRequestSchema,
  CraCheckReportPartnerInsightsGetRequestSchema,
  CraCheckReportPartnerInsightsGetResponseSchema,
  CraCheckReportVerificationGetRequestSchema,
  CraCheckReportVerificationGetResponseSchema,
  CraCheckReportVerificationPdfGetRequestSchema,
  CraCreditProfileReportGetRequestSchema,
  CraCreditProfileReportGetResponseSchema,
  CraLoanUnregisterResponseSchema,
  CraLoansApplicationsRegisterRequestSchema,
  CraLoansApplicationsRegisterResponseSchema,
  CraLoansRegisterResponseSchema,
  CraLoansUnregisterRequestSchema,
  CraLoansUpdateRequestSchema,
  CraLoansUpdateResponseSchema,
  CraMonitoringInsightsGetRequestSchema,
  CraMonitoringInsightsGetResponseSchema,
  CraMonitoringInsightsSubscribeRequestSchema,
  CraMonitoringInsightsSubscribeResponseSchema,
  CraMonitoringInsightsUnsubscribeRequestSchema,
  CraMonitoringInsightsUnsubscribeResponseSchema,
  CraPartnerInsightsGetRequestSchema,
  CraPartnerInsightsGetResponseSchema,
  CraReportCreateRequestSchema,
  CraReportCreateResponseSchema,
  CraReportGetRequestSchema,
  CraReportGetResponseSchema,
  CraServicingSubscriptionCreateRequestSchema,
  CraServicingSubscriptionCreateResponseSchema,
  CraServicingSubscriptionDeleteRequestSchema,
  CraServicingSubscriptionDeleteResponseSchema,
  CraServicingSubscriptionGetRequestSchema,
  CraServicingSubscriptionGetResponseSchema,
  CraServicingSubscriptionListRequestSchema,
  CraServicingSubscriptionListResponseSchema,
  CraServicingSubscriptionUpdateRequestSchema,
  CraServicingSubscriptionUpdateResponseSchema,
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
  CreditBankIncomeWebhookUpdateRequestSchema,
  CreditBankIncomeWebhookUpdateResponseSchema,
  CreditBankStatementsUploadsGetRequestSchema,
  CreditBankStatementsUploadsGetResponseSchema,
  CreditEmploymentGetRequestSchema,
  CreditEmploymentGetResponseSchema,
  CreditFreddieMacReportsGetRequestSchema,
  CreditFreddieMacReportsGetResponseSchema,
  CreditPayrollIncomeGetRequestSchema,
  CreditPayrollIncomeGetResponseSchema,
  CreditPayrollIncomeParsingConfigUpdateRequestSchema,
  CreditPayrollIncomeParsingConfigUpdateResponseSchema,
  CreditPayrollIncomePrecheckRequestSchema,
  CreditPayrollIncomePrecheckResponseSchema,
  CreditPayrollIncomeRefreshRequestSchema,
  CreditPayrollIncomeRefreshResponseSchema,
  CreditPayrollIncomeRiskSignalsGetRequestSchema,
  CreditPayrollIncomeRiskSignalsGetResponseSchema,
  CreditRelayCreateRequestSchema,
  CreditRelayCreateResponseSchema,
  CreditRelayGetRequestSchema,
  CreditRelayPDFGetRequestSchema,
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
  EmployersSearchRequestSchema,
  EmployersSearchResponseSchema,
  EmploymentVerificationGetRequestSchema,
  EmploymentVerificationGetResponseSchema,
  FDXConsentGrantSchema,
  FDXConsentGrantStatusSchema,
  FDXConsentRevocationsSchema,
  FDXNotificationSchema,
  FDXPartyTypeSchema,
  FDXUpdateReasonSchema,
  GetConsentsResponseSchema,
  GetRecipientResponseSchema,
  GetRecipientsResponseSchema,
  IdentityDocumentsUploadsGetRequestSchema,
  IdentityDocumentsUploadsGetResponseSchema,
  IdentityGetRequestSchema,
  IdentityGetResponseSchema,
  IdentityMatchListRequestSchema,
  IdentityMatchListResponseSchema,
  IdentityMatchRequestSchema,
  IdentityMatchResponseSchema,
  IdentityRefreshRequestSchema,
  IdentityRefreshResponseSchema,
  IdentityVerificationAutofillCreateRequestSchema,
  IdentityVerificationAutofillCreateResponseSchema,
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
  InvestmentsAuthGetRequestSchema,
  InvestmentsAuthGetResponseSchema,
  InvestmentsHoldingsGetRequestSchema,
  InvestmentsHoldingsGetResponseSchema,
  InvestmentsRefreshRequestSchema,
  InvestmentsRefreshResponseSchema,
  InvestmentsTransactionsGetRequestSchema,
  InvestmentsTransactionsGetResponseSchema,
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
  ItemAccessTokenInvalidateRequestSchema,
  ItemAccessTokenInvalidateResponseSchema,
  ItemActivityListRequestSchema,
  ItemActivityListResponseSchema,
  ItemApplicationListRequestSchema,
  ItemApplicationListResponseSchema,
  ItemApplicationScopesUpdateRequestSchema,
  ItemApplicationScopesUpdateResponseSchema,
  ItemApplicationUnlinkRequestSchema,
  ItemApplicationUnlinkResponseSchema,
  ItemGetRequestSchema,
  ItemGetResponseSchema,
  ItemImportRequestSchema,
  ItemImportResponseSchema,
  ItemProductsTerminateRequestSchema,
  ItemProductsTerminateResponseSchema,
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
  LinkOAuthCorrelationIdExchangeRequestSchema,
  LinkOAuthCorrelationIdExchangeResponseSchema,
  LinkTokenCreateRequestSchema,
  LinkTokenCreateResponseSchema,
  LinkTokenGetRequestSchema,
  LinkTokenGetResponseSchema,
  NetworkStatusGetRequestSchema,
  NetworkStatusGetResponseSchema,
  OAuthIntrospectRequestSchema,
  OAuthIntrospectResponseSchema,
  OAuthRevokeRequestSchema,
  OAuthRevokeResponseSchema,
  OAuthTokenRequestSchema,
  OAuthTokenResponseSchema,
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
  ProcessorAccountGetRequestSchema,
  ProcessorAccountGetResponseSchema,
  ProcessorApexProcessorTokenCreateRequestSchema,
  ProcessorAuthGetRequestSchema,
  ProcessorAuthGetResponseSchema,
  ProcessorBalanceGetRequestSchema,
  ProcessorBalanceGetResponseSchema,
  ProcessorBankTransferCreateRequestSchema,
  ProcessorBankTransferCreateResponseSchema,
  ProcessorIdentityGetRequestSchema,
  ProcessorIdentityGetResponseSchema,
  ProcessorIdentityMatchRequestSchema,
  ProcessorIdentityMatchResponseSchema,
  ProcessorInvestmentsAuthGetRequestSchema,
  ProcessorInvestmentsAuthGetResponseSchema,
  ProcessorInvestmentsHoldingsGetRequestSchema,
  ProcessorInvestmentsHoldingsGetResponseSchema,
  ProcessorInvestmentsTransactionsGetRequestSchema,
  ProcessorInvestmentsTransactionsGetResponseSchema,
  ProcessorLiabilitiesGetRequestSchema,
  ProcessorLiabilitiesGetResponseSchema,
  ProcessorSignalDecisionReportRequestSchema,
  ProcessorSignalDecisionReportResponseSchema,
  ProcessorSignalEvaluateRequestSchema,
  ProcessorSignalEvaluateResponseSchema,
  ProcessorSignalPrepareRequestSchema,
  ProcessorSignalPrepareResponseSchema,
  ProcessorSignalReturnReportRequestSchema,
  ProcessorSignalReturnReportResponseSchema,
  ProcessorStripeBankAccountTokenCreateRequestSchema,
  ProcessorStripeBankAccountTokenCreateResponseSchema,
  ProcessorTokenCreateRequestSchema,
  ProcessorTokenCreateResponseSchema,
  ProcessorTokenPermissionsGetRequestSchema,
  ProcessorTokenPermissionsGetResponseSchema,
  ProcessorTokenPermissionsSetRequestSchema,
  ProcessorTokenPermissionsSetResponseSchema,
  ProcessorTokenWebhookUpdateRequestSchema,
  ProcessorTokenWebhookUpdateResponseSchema,
  ProcessorTransactionsGetRequestSchema,
  ProcessorTransactionsGetResponseSchema,
  ProcessorTransactionsRecurringGetRequestSchema,
  ProcessorTransactionsRecurringGetResponseSchema,
  ProcessorTransactionsRefreshRequestSchema,
  ProcessorTransactionsRefreshResponseSchema,
  ProcessorTransactionsSyncRequestSchema,
  ProcessorTransactionsSyncResponseSchema,
  ProfileNetworkStatusGetRequestSchema,
  ProfileNetworkStatusGetResponseSchema,
  ProtectCashAdvanceDecisionCreateRequestSchema,
  ProtectCashAdvanceDecisionCreateResponseSchema,
  ProtectCashAdvanceFeedbackUploadRequestSchema,
  ProtectCashAdvanceFeedbackUploadResponseSchema,
  ProtectCashAdvanceRepaymentCreateRequestSchema,
  ProtectCashAdvanceRepaymentCreateResponseSchema,
  ProtectComputeRequestSchema,
  ProtectComputeResponseSchema,
  ProtectEventGetRequestSchema,
  ProtectEventGetResponseSchema,
  ProtectEventSendRequestSchema,
  ProtectEventSendResponseSchema,
  ProtectReportCreateRequestSchema,
  ProtectReportCreateResponseSchema,
  ProtectUserInsightsGetRequestSchema,
  ProtectUserInsightsGetResponseSchema,
  SandboxBankIncomeFireWebhookRequestSchema,
  SandboxBankIncomeFireWebhookResponseSchema,
  SandboxBankTransferFireWebhookRequestSchema,
  SandboxBankTransferFireWebhookResponseSchema,
  SandboxBankTransferSimulateRequestSchema,
  SandboxBankTransferSimulateResponseSchema,
  SandboxCraCashflowUpdatesUpdateRequestSchema,
  SandboxCraCashflowUpdatesUpdateResponseSchema,
  SandboxCraServicingSimulateRequestSchema,
  SandboxCraServicingSimulateResponseSchema,
  SandboxFdxConsentSeedRequestSchema,
  SandboxFdxConsentSeedResponseSchema,
  SandboxIncomeFireWebhookRequestSchema,
  SandboxIncomeFireWebhookResponseSchema,
  SandboxItemApplicationSeedRequestSchema,
  SandboxItemApplicationSeedResponseSchema,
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
  SandboxPaymentSimulateRequestSchema,
  SandboxPaymentSimulateResponseSchema,
  SandboxProcessorTokenCreateRequestSchema,
  SandboxProcessorTokenCreateResponseSchema,
  SandboxPublicTokenCreateRequestSchema,
  SandboxPublicTokenCreateResponseSchema,
  SandboxTransactionsCreateRequestSchema,
  SandboxTransactionsCreateResponseSchema,
  SandboxTransferFireWebhookRequestSchema,
  SandboxTransferFireWebhookResponseSchema,
  SandboxTransferLedgerDepositSimulateRequestSchema,
  SandboxTransferLedgerDepositSimulateResponseSchema,
  SandboxTransferLedgerSimulateAvailableRequestSchema,
  SandboxTransferLedgerSimulateAvailableResponseSchema,
  SandboxTransferLedgerWithdrawSimulateRequestSchema,
  SandboxTransferLedgerWithdrawSimulateResponseSchema,
  SandboxTransferRefundSimulateRequestSchema,
  SandboxTransferRefundSimulateResponseSchema,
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
  SandboxUserFireWebhookRequestSchema,
  SandboxUserFireWebhookResponseSchema,
  SandboxUserResetLoginRequestSchema,
  SandboxUserResetLoginResponseSchema,
  SessionTokenCreateRequestSchema,
  SessionTokenCreateResponseSchema,
  SignalDecisionReportRequestSchema,
  SignalDecisionReportResponseSchema,
  SignalEvaluateRequestSchema,
  SignalEvaluateResponseSchema,
  SignalPrepareRequestSchema,
  SignalPrepareResponseSchema,
  SignalReturnReportRequestSchema,
  SignalReturnReportResponseSchema,
  SignalScheduleRequestSchema,
  SignalScheduleResponseSchema,
  StatementsDownloadRequestSchema,
  StatementsListRequestSchema,
  StatementsListResponseSchema,
  StatementsRefreshRequestSchema,
  StatementsRefreshResponseSchema,
  TransactionsEnrichRequestSchema,
  TransactionsEnrichResponseSchema,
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
  TransactionsUserInsightsGetRequestSchema,
  TransactionsUserInsightsGetResponseSchema,
  TransferAuthorizationCancelRequestSchema,
  TransferAuthorizationCancelResponseSchema,
  TransferAuthorizationCreateRequestSchema,
  TransferAuthorizationCreateResponseSchema,
  TransferBalanceGetRequestSchema,
  TransferBalanceGetResponseSchema,
  TransferCancelRequestSchema,
  TransferCancelResponseSchema,
  TransferCapabilitiesGetRequestSchema,
  TransferCapabilitiesGetResponseSchema,
  TransferConfigurationGetRequestSchema,
  TransferConfigurationGetResponseSchema,
  TransferCreateRequestSchema,
  TransferCreateResponseSchema,
  TransferDiligenceDocumentUploadRequestSchema,
  TransferDiligenceDocumentUploadResponseSchema,
  TransferDiligenceSubmitRequestSchema,
  TransferDiligenceSubmitResponseSchema,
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
  TransferLedgerDepositRequestSchema,
  TransferLedgerDepositResponseSchema,
  TransferLedgerDistributeRequestSchema,
  TransferLedgerDistributeResponseSchema,
  TransferLedgerEventListRequestSchema,
  TransferLedgerEventListResponseSchema,
  TransferLedgerGetRequestSchema,
  TransferLedgerGetResponseSchema,
  TransferLedgerWithdrawRequestSchema,
  TransferLedgerWithdrawResponseSchema,
  TransferListRequestSchema,
  TransferListResponseSchema,
  TransferMetricsGetRequestSchema,
  TransferMetricsGetResponseSchema,
  TransferMigrateAccountRequestSchema,
  TransferMigrateAccountResponseSchema,
  TransferOriginatorCreateRequestSchema,
  TransferOriginatorCreateResponseSchema,
  TransferOriginatorFundingAccountCreateRequestSchema,
  TransferOriginatorFundingAccountCreateResponseSchema,
  TransferOriginatorFundingAccountUpdateRequestSchema,
  TransferOriginatorFundingAccountUpdateResponseSchema,
  TransferOriginatorGetRequestSchema,
  TransferOriginatorGetResponseSchema,
  TransferOriginatorListRequestSchema,
  TransferOriginatorListResponseSchema,
  TransferPlatformOriginatorCreateRequestSchema,
  TransferPlatformOriginatorCreateResponseSchema,
  TransferPlatformPersonCreateRequestSchema,
  TransferPlatformPersonCreateResponseSchema,
  TransferPlatformRequirementSubmitRequestSchema,
  TransferPlatformRequirementSubmitResponseSchema,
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
  TransferReturnRecoverRequestSchema,
  TransferReturnRecoverResponseSchema,
  TransferSweepGetRequestSchema,
  TransferSweepGetResponseSchema,
  TransferSweepListRequestSchema,
  TransferSweepListResponseSchema,
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
  UserCreateRequestSchema,
  UserCreateResponseSchema,
  UserFinancialDataRefreshRequestSchema,
  UserFinancialDataRefreshResponseSchema,
  UserGetRequestSchema,
  UserGetResponseSchema,
  UserIdentityRemoveRequestSchema,
  UserIdentityRemoveResponseSchema,
  UserItemsAssociateRequestSchema,
  UserItemsAssociateResponseSchema,
  UserItemsGetRequestSchema,
  UserItemsGetResponseSchema,
  UserItemsRemoveRequestSchema,
  UserItemsRemoveResponseSchema,
  UserProductsTerminateRequestSchema,
  UserProductsTerminateResponseSchema,
  UserRemoveRequestSchema,
  UserRemoveResponseSchema,
  UserThirdPartyTokenCreateRequestSchema,
  UserThirdPartyTokenCreateResponseSchema,
  UserThirdPartyTokenRemoveRequestSchema,
  UserThirdPartyTokenRemoveResponseSchema,
  UserTransactionsRefreshRequestSchema,
  UserTransactionsRefreshResponseSchema,
  UserTransferLimitsGetRequestSchema,
  UserTransferLimitsGetResponseSchema,
  UserUpdateRequestSchema,
  UserUpdateResponseSchema,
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
  postAssetReportCreate: oc
    .route({
      method: 'POST',
      path: '/asset_report/create',
      tags: ['plaid'],
      summary: 'Create an Asset Report',
      description:
        'The `/asset_report/create` endpoint initiates the process of creating an Asset Report, which can then be retrieved by passing the `asset_report_token` return value to the `/asset_report/get` or `/asset_report/pdf/get` endpoints.\n\nThe Asset Report takes some time to be created and is not available immediately after calling `/asset_report/create`. The exact amount of time to create the report will vary depending on how many days of history are requested and will typically range from a few seconds to about one minute. When the Asset Report is ready to be retrieved using `/asset_report/get` or `/asset_report/pdf/get`, Plaid will fire a `PRODUCT_READY` webhook. For full details of the webhook schema, see [Asset Report webhooks](https://plaid.com/docs/api/products/assets/#webhooks).\n\nThe `/asset_report/create` endpoint creates an Asset Report at a moment in time. Asset Reports are immutable. To get an updated Asset Report, use the `/asset_report/refresh` endpoint.',
    })
    .input(AssetReportCreateRequestSchema)
    .output(AssetReportCreateResponseSchema),
  postAssetReportGet: oc
    .route({
      method: 'POST',
      path: '/asset_report/get',
      tags: ['plaid'],
      summary: 'Retrieve an Asset Report',
      description:
        'The `/asset_report/get` endpoint retrieves the Asset Report in JSON format. Before calling `/asset_report/get`, you must first create the Asset Report using `/asset_report/create` (or filter an Asset Report using `/asset_report/filter`) and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nBy default, an Asset Report includes transaction descriptions as returned by the bank, as opposed to parsed and categorized by Plaid. You can also receive cleaned and categorized transactions, as well as additional insights like merchant name or location information. We call this an Asset Report with Insights. An Asset Report with Insights provides transaction category, location, and merchant information in addition to the transaction strings provided in a standard Asset Report. To retrieve an Asset Report with Insights, call the `/asset_report/get` endpoint with `include_insights` set to `true`.\n\nFor latency-sensitive applications, you can optionally call `/asset_report/create` with `options.add_ons` set to `["fast_assets"]`. This will cause Plaid to create two versions of the Asset Report: one with only current and available balance and identity information, and then later on the complete Asset Report. You will receive separate webhooks for each version of the Asset Report.',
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
        'An Asset Report is an immutable snapshot of a user\'s assets. In order to "refresh" an Asset Report you created previously, you can use the `/asset_report/refresh` endpoint to create a new Asset Report based on the old one, but with the most recent data available.\n\nThe new Asset Report will contain the same Items as the original Report, as well as the same filters applied by any call to `/asset_report/filter`. By default, the new Asset Report will also use the same parameters you submitted with your original `/asset_report/create` request, but the original `days_requested` value and the values of any parameters in the `options` object can be overridden with new values. To change these arguments, simply supply new values for them in your request to `/asset_report/refresh`. Submit an empty string ("") for any previously-populated fields you would like set as empty.\n\nNote: Asset Report refresh is not supported in Canada.',
    })
    .input(AssetReportRefreshRequestSchema)
    .output(AssetReportRefreshResponseSchema),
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
  postAssetReportRemove: oc
    .route({
      method: 'POST',
      path: '/asset_report/remove',
      tags: ['plaid'],
      summary: 'Delete an Asset Report',
      description:
        'The `/item/remove` endpoint allows you to invalidate an `access_token`, meaning you will not be able to create new Asset Reports with it. Removing an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove them specifically.\n\nThe `/asset_report/remove` endpoint allows you to remove access to an Asset Report. Removing an Asset Report invalidates its `asset_report_token`, meaning you will no longer be able to use it to access Report data or create new Audit Copies. Removing an Asset Report does not affect the underlying Items, but does invalidate any `audit_copy_tokens` associated with the Asset Report.',
    })
    .input(AssetReportRemoveRequestSchema)
    .output(AssetReportRemoveResponseSchema),
  postAssetReportAuditCopyCreate: oc
    .route({
      method: 'POST',
      path: '/asset_report/audit_copy/create',
      tags: ['plaid'],
      summary: 'Create Asset Report Audit Copy',
      description:
        "Plaid can provide an Audit Copy of any Asset Report directly to a participating third party on your behalf. For example, Plaid can supply an Audit Copy directly to the GSEs on your behalf if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac's Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy contains the same underlying data as the Asset Report.\n\nTo grant access to an Audit Copy, use the `/asset_report/audit_copy/create` endpoint to create an `audit_copy_token` and then pass that token to the third party who needs access. Each third party has its own `auditor_id`, for example `fannie_mae`. You'll need to create a separate Audit Copy for each third party to whom you want to grant access to the Report.",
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
        '`/asset_report/audit_copy/get` allows auditors to get a copy of an Asset Report that was previously shared via the `/asset_report/audit_copy/create` endpoint.  The caller of `/asset_report/audit_copy/create` must provide the `audit_copy_token` to the auditor.  This token can then be used to call `/asset_report/audit_copy/get`.',
    })
    .input(AssetReportAuditCopyGetRequestSchema)
    .output(AssetReportGetResponseSchema),
  postAssetReportAuditCopyPdfGet: oc
    .route({
      method: 'POST',
      path: '/asset_report/audit_copy/pdf/get',
      tags: ['plaid'],
      summary: 'Retrieve a PDF Asset Report Audit Copy',
      description:
        'The `/asset_report/audit_copy/pdf/get` endpoint retrieves an Asset Report Audit Copy in PDF format. The caller must provide the `audit_copy_token` that was shared via the `/asset_report/audit_copy/create` endpoint.\n\nThe response to `/asset_report/audit_copy/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
      successDescription: 'A PDF of the Asset Report Audit Copy',
    })
    .input(AssetReportAuditCopyPdfGetRequestSchema),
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
  postCraMonitoringInsightsSubscribe: oc
    .route({
      method: 'POST',
      path: '/cra/monitoring_insights/subscribe',
      tags: ['plaid'],
      summary: '(Legacy) Subscribe to Cash Flow Updates',
      description:
        "This endpoint allows you to subscribe to insights for a user's linked CRA Item, which are updated between one and four times per day (best-effort). Only one Item per user may be subscribed. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it; other integrations should use `/cra/servicing/subscription/create` instead.",
      deprecated: true,
    })
    .input(CraMonitoringInsightsSubscribeRequestSchema)
    .output(CraMonitoringInsightsSubscribeResponseSchema),
  postCraMonitoringInsightsUnsubscribe: oc
    .route({
      method: 'POST',
      path: '/cra/monitoring_insights/unsubscribe',
      tags: ['plaid'],
      summary: '(Legacy) Unsubscribe from Cash Flow Updates',
      description:
        'This endpoint allows you to remove a subscription created by `/cra/monitoring_insights/subscribe`. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it; other integrations should use `/cra/servicing/subscription/delete` instead.',
      deprecated: true,
    })
    .input(CraMonitoringInsightsUnsubscribeRequestSchema)
    .output(CraMonitoringInsightsUnsubscribeResponseSchema),
  postCraMonitoringInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/monitoring_insights/get',
      tags: ['plaid'],
      summary: '(Legacy) Retrieve a Cash Flow Updates report',
      description:
        'This endpoint allows you to retrieve a Cash Flow Updates report by passing in the `user_id` referred to in the webhook you received. This endpoint is part of the legacy Cash Flow Updates product and is available only to integrations already using it. CRA Servicing has no direct equivalent; other integrations should handle the `CRA_REPORT_UPDATED` webhook and pass its `report_id` to the relevant product `/get` endpoint, such as `/cra/check_report/base_report/get`.',
      deprecated: true,
    })
    .input(CraMonitoringInsightsGetRequestSchema)
    .output(CraMonitoringInsightsGetResponseSchema),
  postCreditAuditCopyTokenUpdate: oc
    .route({
      method: 'POST',
      path: '/credit/audit_copy_token/update',
      tags: ['plaid'],
      summary: 'Update an Audit Copy Token',
      description:
        'The `/credit/audit_copy_token/update` endpoint updates an existing Audit Copy Token by adding the report tokens in the `report_tokens` field to the `audit_copy_token`. If the Audit Copy Token already contains a report of a certain type, it will be replaced with the token provided in the `report_tokens` field.',
    })
    .input(CreditAuditCopyTokenUpdateRequestSchema)
    .output(CreditAuditCopyTokenUpdateResponseSchema),
  postCraPartnerInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/partner_insights/get',
      tags: ['plaid'],
      summary: 'Retrieve cash flow insights from the bank accounts used for income verification',
      description: '`/cra/partner_insights/get` returns cash flow insights for a specified user.',
    })
    .input(CraPartnerInsightsGetRequestSchema)
    .output(CraPartnerInsightsGetResponseSchema),
  postCraCheckReportIncomeInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/income_insights/get',
      tags: ['plaid'],
      summary: "Retrieve income insights from your user's banks",
      description:
        'This endpoint allows you to retrieve the Income Insights report for your user. You should call this endpoint after you\'ve received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn\'t have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.\n\nNOTE: The following schema was updated in April 2026 to reflect the response when the provided version is "II2". Please see [this document](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#heading=h.rudamzinus2i) for guidance on migrating to II2 if you are currently using the II1 version, and [this section](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.0#bookmark=id.tdcc2wpk0h60) for an example II1 response along with its [documentation](https://docs.google.com/document/d/1kQkQ7FOgFaC4n-sUGUk74hoXZNY_L_nJeCuMe7Keip4/edit?tab=t.36c85n2ircqk#heading=h.79dwr5c1iszl).',
    })
    .input(CraCheckReportIncomeInsightsGetRequestSchema)
    .output(CraCheckReportIncomeInsightsGetResponseSchema),
  postCraCheckReportBaseReportGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/base_report/get',
      tags: ['plaid'],
      summary: 'Retrieve a Base Report',
      description:
        "This endpoint allows you to retrieve the Base Report for your user, allowing you to receive comprehensive bank account and cash flow data. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the base report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportBaseReportGetRequestSchema)
    .output(CraCheckReportBaseReportGetResponseSchema),
  postCraCheckReportPdfGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/pdf/get',
      tags: ['plaid'],
      summary: 'Retrieve a Consumer Report as a PDF',
      description:
        '`/cra/check_report/pdf/get` retrieves the most recent Consumer Report in PDF format. The most recent Base Report for the user is always included. Use the `add_ons` field to also include the most recent Income Insights, Partner Insights or LendScore report in the PDF.',
    })
    .input(CraCheckReportPDFGetRequestSchema),
  postCraCheckReportCreate: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/create',
      tags: ['plaid'],
      summary: 'Refresh or create a Consumer Report',
      description:
        'Use `/cra/check_report/create` to refresh data in an existing report. A Consumer Report will last for 24 hours before expiring; you should call any `/get` endpoints on the report before it expires. If a report expires, you can call `/cra/check_report/create` again to re-generate it and refresh the data in the report. The report is generated from all Items associated with the user, excluding [duplicate Items](https://plaid.com/docs/check/add-to-app/#duplicate-items) and Items that cannot supply data.\n\nEach call to `/cra/check_report/create` creates a new, independent report. `/get` endpoints will retrieve the most recently created report for the requested user.',
    })
    .input(CraCheckReportCreateRequestSchema)
    .output(CraCheckReportCreateResponseSchema),
  postCraCheckReportPartnerInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/partner_insights/get',
      tags: ['plaid'],
      summary: 'Retrieve cash flow insights from partners',
      description:
        "This endpoint allows you to retrieve the Partner Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportPartnerInsightsGetRequestSchema)
    .output(CraCheckReportPartnerInsightsGetResponseSchema),
  postCraCheckReportCashflowInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/cashflow_insights/get',
      tags: ['plaid'],
      summary: "Retrieve cash flow insights from your user's banking data",
      description:
        "This endpoint allows you to retrieve the Cashflow Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportCashflowInsightsGetRequestSchema)
    .output(CraCheckReportCashflowInsightsGetResponseSchema),
  postCraCheckReportLendScoreGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/lend_score/get',
      tags: ['plaid'],
      summary: "Retrieve the LendScore from your user's banking data",
      description:
        "This endpoint allows you to retrieve the LendScore report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportLendScoreGetRequestSchema)
    .output(CraCheckReportLendScoreGetResponseSchema),
  postCraCheckReportNetworkInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/network_insights/get',
      tags: ['plaid'],
      summary: 'Retrieve network attributes for the user',
      description:
        "This endpoint allows you to retrieve the Network Insights report for your user. You should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`. If the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportNetworkInsightsGetRequestSchema)
    .output(CraCheckReportNetworkInsightsGetResponseSchema),
  postCraCheckReportVerificationGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/verification/get',
      tags: ['plaid'],
      summary: 'Retrieve various home lending reports for a user',
      description:
        "This endpoint allows you to retrieve home lending reports for a user. To obtain a VoA or Employment Refresh report, you need to make sure that `cra_base_report` is included in the `products` parameter when calling `/link/token/create` or `/cra/check_report/create`.\n\nYou should call this endpoint after you've received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook, either after the Link session for the user or after calling `/cra/check_report/create`.\n\nIf the most recent consumer report for the user doesn't have sufficient data to generate the report, or the consumer report has expired, you will receive an error indicating that you should create a new consumer report by calling `/cra/check_report/create`.",
    })
    .input(CraCheckReportVerificationGetRequestSchema)
    .output(CraCheckReportVerificationGetResponseSchema),
  postCraCheckReportVerificationPdfGet: oc
    .route({
      method: 'POST',
      path: '/cra/check_report/verification/pdf/get',
      tags: ['plaid'],
      summary: 'Retrieve a Consumer Report as a Verification PDF',
      description:
        "The `/cra/check_report/verification/pdf/get` endpoint retrieves the most recent Consumer Report in PDF format, specifically formatted for Home Lending verification use cases. Before calling this endpoint, ensure that you've created a VOA report through Link or the `/cra/check_report/create` endpoint, and have received a `CHECK_REPORT_READY` or a `USER_CHECK_REPORT_READY` webhook.\n\nThe response to `/cra/check_report/verification/pdf/get` is the PDF binary data. The `request_id`  is returned in the `Plaid-Request-ID` header.",
    })
    .input(CraCheckReportVerificationPdfGetRequestSchema),
  postCraLoansApplicationsRegister: oc
    .route({
      method: 'POST',
      path: '/cra/loans/applications/register',
      tags: ['plaid'],
      summary: 'Register loan applications and decisions',
      description: '`/cra/loans/applications/register` registers loan applications and decisions.',
    })
    .input(CraLoansApplicationsRegisterRequestSchema)
    .output(CraLoansApplicationsRegisterResponseSchema),
  postCraLoansRegister: oc
    .route({
      method: 'POST',
      path: '/cra/loans/register',
      tags: ['plaid'],
      summary: 'Register a list of loans to their applicants',
      description: '`/cra/loans/register` registers a list of loans to their applicants.',
    })
    .input(CRALoansRegisterRequestSchema)
    .output(CraLoansRegisterResponseSchema),
  postCraLoansUpdate: oc
    .route({
      method: 'POST',
      path: '/cra/loans/update',
      tags: ['plaid'],
      summary: 'Update loan data',
      description:
        '`/cra/loans/update` updates loan information such as the status and payment history.',
    })
    .input(CraLoansUpdateRequestSchema)
    .output(CraLoansUpdateResponseSchema),
  postCraLoansUnregister: oc
    .route({
      method: 'POST',
      path: '/cra/loans/unregister',
      tags: ['plaid'],
      summary: 'Unregister a list of loans',
      description:
        '`/cra/loans/unregister` indicates the loans have reached a final status and no further updates are expected.',
    })
    .input(CraLoansUnregisterRequestSchema)
    .output(CraLoanUnregisterResponseSchema),
  postCraServicingSubscriptionCreate: oc
    .route({
      method: 'POST',
      path: '/cra/servicing/subscription/create',
      tags: ['plaid'],
      summary: 'Create a CRA servicing subscription',
      description:
        '`/cra/servicing/subscription/create` subscribes a user to CRA report-update webhooks for a given scope.',
    })
    .input(CraServicingSubscriptionCreateRequestSchema)
    .output(CraServicingSubscriptionCreateResponseSchema),
  postCraServicingSubscriptionDelete: oc
    .route({
      method: 'POST',
      path: '/cra/servicing/subscription/delete',
      tags: ['plaid'],
      summary: 'Delete a CRA servicing subscription',
      description:
        '`/cra/servicing/subscription/delete` removes the CRA servicing subscription identified by `subscription_id`.',
    })
    .input(CraServicingSubscriptionDeleteRequestSchema)
    .output(CraServicingSubscriptionDeleteResponseSchema),
  postCraServicingSubscriptionGet: oc
    .route({
      method: 'POST',
      path: '/cra/servicing/subscription/get',
      tags: ['plaid'],
      summary: 'Get a CRA servicing subscription',
      description:
        '`/cra/servicing/subscription/get` returns the CRA servicing subscription identified by `subscription_id`.',
    })
    .input(CraServicingSubscriptionGetRequestSchema)
    .output(CraServicingSubscriptionGetResponseSchema),
  postCraServicingSubscriptionList: oc
    .route({
      method: 'POST',
      path: '/cra/servicing/subscription/list',
      tags: ['plaid'],
      summary: "List a user's CRA servicing subscriptions",
      description:
        '`/cra/servicing/subscription/list` returns all CRA servicing subscriptions for a user, across scopes.',
    })
    .input(CraServicingSubscriptionListRequestSchema)
    .output(CraServicingSubscriptionListResponseSchema),
  postCraServicingSubscriptionUpdate: oc
    .route({
      method: 'POST',
      path: '/cra/servicing/subscription/update',
      tags: ['plaid'],
      summary: 'Update a CRA servicing subscription',
      description:
        '`/cra/servicing/subscription/update` modifies an existing CRA servicing subscription. Fields left blank are unchanged; provided fields overwrite the current value. Use `reset_fields` to clear fields.',
    })
    .input(CraServicingSubscriptionUpdateRequestSchema)
    .output(CraServicingSubscriptionUpdateResponseSchema),
  postCraReportCreate: oc
    .route({
      method: 'POST',
      path: '/cra/report/create',
      tags: ['plaid'],
      summary: 'Generate an updated Consumer Report for your user',
      description:
        "`/cra/report/create` generates a Consumer Report for a user. With `scope` set to `PLAID_NETWORK`, the report is generated from the Plaid Network view of the user's profile. With `CLIENT_USER`, the report is generated from only the Items the user linked to your client.\n\nEach requested product is generated asynchronously. Use the returned `report_id` to retrieve the report once its products are ready.",
    })
    .input(CraReportCreateRequestSchema)
    .output(CraReportCreateResponseSchema),
  postCraReportGet: oc
    .route({
      method: 'POST',
      path: '/cra/report/get',
      tags: ['plaid'],
      summary: 'Retrieve a Consumer Report for your user',
      description: '`/cra/report/get` retrieves a Consumer Report for a user.',
    })
    .input(CraReportGetRequestSchema)
    .output(CraReportGetResponseSchema),
  postCraCreditProfileReportGet: oc
    .route({
      method: 'POST',
      path: '/cra/credit_profile/report/get',
      tags: ['plaid'],
      summary: 'Retrieve the credit profile report for a user',
      description: '`/cra/credit_profile/report/get` retrieves a credit profile report for a user.',
    })
    .input(CraCreditProfileReportGetRequestSchema)
    .output(CraCreditProfileReportGetResponseSchema),
  postConsumerReportPdfGet: oc
    .route({
      method: 'POST',
      path: '/consumer_report/pdf/get',
      tags: ['plaid'],
      summary: 'Retrieve PDF Reports',
      description:
        'Retrieves all existing CRB Bank Income and Base reports for the consumer in PDF format.\n\nResponse is PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.',
    })
    .input(ConsumerReportPDFGetRequestSchema),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      tags: ['plaid'],
      summary: 'Create or refresh an OAuth access token',
      description:
        '`/oauth/token` issues an access token and refresh token depending on the `grant_type` provided. This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
    })
    .input(OAuthTokenRequestSchema)
    .output(OAuthTokenResponseSchema),
  postOauthIntrospect: oc
    .route({
      method: 'POST',
      path: '/oauth/introspect',
      tags: ['plaid'],
      summary: 'Get metadata about an OAuth token',
      description:
        '`/oauth/introspect` returns metadata about an access token or refresh token.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
    })
    .input(OAuthIntrospectRequestSchema)
    .output(OAuthIntrospectResponseSchema),
  postOauthRevoke: oc
    .route({
      method: 'POST',
      path: '/oauth/revoke',
      tags: ['plaid'],
      summary: 'Revoke an OAuth token',
      description:
        '`/oauth/revoke` revokes an access or refresh token, preventing any further use. If a refresh token is revoked, all access and refresh tokens derived from it are also revoked, including exchanged tokens.\n\nNote: This endpoint supports `Content-Type: application/x-www-form-urlencoded` as well as JSON. The fields for the form are equivalent to the fields for JSON and conform to the OAuth 2.0 specification.',
    })
    .input(OAuthRevokeRequestSchema)
    .output(OAuthRevokeResponseSchema),
  postStatementsList: oc
    .route({
      method: 'POST',
      path: '/statements/list',
      tags: ['plaid'],
      summary: 'Retrieve a list of all statements associated with an Item.',
      description:
        'The `/statements/list` endpoint retrieves a list of all statements associated with an Item.',
    })
    .input(StatementsListRequestSchema)
    .output(StatementsListResponseSchema),
  postStatementsDownload: oc
    .route({
      method: 'POST',
      path: '/statements/download',
      tags: ['plaid'],
      summary: 'Retrieve a single statement.',
      description:
        'The `/statements/download` endpoint retrieves a single statement PDF in binary format.  The response will contain a `Plaid-Content-Hash` header containing a SHA 256 checksum of the statement. This can be used to verify that the file being sent by Plaid is the same file that was downloaded to your system.',
    })
    .input(StatementsDownloadRequestSchema),
  postStatementsRefresh: oc
    .route({
      method: 'POST',
      path: '/statements/refresh',
      tags: ['plaid'],
      summary: 'Refresh statements data.',
      description:
        '`/statements/refresh` initiates an on-demand extraction to fetch the statements for the provided dates.',
    })
    .input(StatementsRefreshRequestSchema)
    .output(StatementsRefreshResponseSchema),
  postConsentEventsGet: oc
    .route({
      method: 'POST',
      path: '/consent/events/get',
      tags: ['plaid'],
      summary: 'List a historical log of item consent events',
      description:
        'List a historical log of Item consent events. Consent logs are only available for events occurring on or after November 7, 2024. Extremely recent events (occurring within the past 12 hours) may not be available via this endpoint. Up to three years of consent logs will be available via the endpoint.',
    })
    .input(ConsentEventsGetRequestSchema)
    .output(ConsentEventsGetResponseSchema),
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
      summary: "List a user's connected applications",
      description: "List a user's connected applications",
    })
    .input(ItemApplicationListRequestSchema)
    .output(ItemApplicationListResponseSchema),
  postItemApplicationUnlink: oc
    .route({
      method: 'POST',
      path: '/item/application/unlink',
      tags: ['plaid'],
      summary: "Unlink a user's connected application",
      description:
        "Unlink a user's connected application. On an unlink request, Plaid will immediately revoke the Application's access to the User's data.  The User will have to redo the OAuth authentication process in order to restore functionality.\n\nThis endpoint only removes ongoing data access permissions, therefore the User will need to reach out to the Application itself in order to disable and delete their account and delete any data that the Application already received (if the Application does not do so by default).\n\nThis endpoint should be called in real time as the User is unlinking an Application, and should not be batched in order to ensure that the change is reflected as soon as possible.",
    })
    .input(ItemApplicationUnlinkRequestSchema)
    .output(ItemApplicationUnlinkResponseSchema),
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
  postUserAccountSessionGet: oc
    .route({
      method: 'POST',
      path: '/user_account/session/get',
      tags: ['plaid'],
      summary: 'Retrieve User Account',
      description:
        'This endpoint returns user permissioned account data, including identity and Item access tokens, for use with [Plaid Layer](https://plaid.com/docs/layer). Note that end users are permitted to edit the prefilled identity data in the Link flow before sharing it with you; you should treat any identity data returned by this endpoint as user-submitted, unverified data. For a verification layer, you can add [Identity Verification](https://plaid.com/docs/identity-verification/) to your flow, or check the submitted identity data against bank account data from linked accounts using [Identity Match](https://plaid.com/docs/identity/#identity-match).',
      successDescription: 'success',
    })
    .input(UserAccountSessionGetRequestSchema)
    .output(UserAccountSessionGetResponseSchema),
  postUserAccountSessionEventSend: oc
    .route({
      method: 'POST',
      path: '/user_account/session/event/send',
      tags: ['plaid'],
      summary: 'Send User Account Session Event',
      description:
        'This endpoint allows sending client-specific events related to Layer sessions for analytics and tracking purposes.',
      successDescription: 'success',
    })
    .input(UserAccountSessionEventSendRequestSchema)
    .output(UserAccountSessionEventSendResponseSchema),
  postProfileNetworkStatusGet: oc
    .route({
      method: 'POST',
      path: '/profile/network_status/get',
      tags: ['plaid'],
      summary: "Check a user's Plaid Network status",
      description:
        'The `/profile/network_status/get` endpoint can be used to check whether Plaid has a matching profile for the user.',
      successDescription: 'success',
    })
    .input(ProfileNetworkStatusGetRequestSchema)
    .output(ProfileNetworkStatusGetResponseSchema),
  postNetworkStatusGet: oc
    .route({
      method: 'POST',
      path: '/network/status/get',
      tags: ['plaid'],
      summary: "Check a user's Plaid Network status",
      description:
        'The `/network/status/get` endpoint can be used to check whether Plaid has a matching profile for the user.\nThis is useful for determining if a user is eligible for a streamlined experience, such as Layer. To access this endpoint, contact your Plaid account manager.\n\nNote: it is strongly recommended to check for Layer eligibility in the frontend. `/network/status/get` should only be used for checking Layer eligibility if a frontend check is not possible for your use case.\nFor instructions on performing a frontend eligibility check, see the [Layer documentation](https://plaid.com/docs/layer/#integration-overview).',
      successDescription: 'success',
    })
    .input(NetworkStatusGetRequestSchema)
    .output(NetworkStatusGetResponseSchema),
  postAuthGet: oc
    .route({
      method: 'POST',
      path: '/auth/get',
      tags: ['plaid'],
      summary: 'Retrieve auth data',
      description:
        "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking, savings, and cash management accounts, along with high-level account data and balances when available.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
      successDescription: 'success',
    })
    .input(AuthGetRequestSchema)
    .output(AuthGetResponseSchema),
  postAuthVerify: oc
    .route({
      method: 'POST',
      path: '/auth/verify',
      tags: ['plaid'],
      summary: 'Verify auth data',
      description:
        "The `/auth/verify` endpoint verifies bank account and routing numbers and (optionally) account owner names against Plaid's database via [Database Auth](https://plaid.com/docs/auth/coverage/database-auth/). It can be used to verify account numbers that were not collected via the Plaid Link flow.\n\nThis endpoint is currently in Early Availability; contact sales or your Plaid account manager to request access.",
      successDescription: 'success',
    })
    .input(AuthVerifyRequestSchema)
    .output(AuthVerifyResponseSchema),
  postTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/transactions/get',
      tags: ['plaid'],
      summary: 'Get transaction data',
      description:
        "Note: All new implementations are encouraged to use `/transactions/sync` rather than `/transactions/get`. `/transactions/sync` provides the same functionality as `/transactions/get` and improves developer ease-of-use for handling transactions updates.\nThe `/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and loan-type accounts (coverage may be limited). For transaction history from investment accounts, use the [Investments endpoint](https://plaid.com/docs/api/products/investments/) instead. Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.\nData returned by `/transactions/get` will be the data available for the Item as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To find out when the Item was last updated, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, you can use the `/transactions/refresh` endpoint.\n\n\nNote that data may not be immediately available to `/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/transactions/get`, if it wasn't. To be alerted when transaction data is ready to be fetched, listen for the [`INITIAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#initial_update) and [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhooks. If no transaction history is ready when `/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.",
    })
    .input(TransactionsGetRequestSchema)
    .output(TransactionsGetResponseSchema),
  postTransactionsRefresh: oc
    .route({
      method: 'POST',
      path: '/transactions/refresh',
      tags: ['plaid'],
      summary: 'Refresh transaction data',
      description:
        '`/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for an Item. The on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled Item. The Item must already have Transactions added as a product in order to call `/transactions/refresh`.\n\nIf changes to transactions are discovered after calling `/transactions/refresh`, Plaid will fire a webhook: for `/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/transactions/sync` and `/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/transactions/get` or `/transactions/sync`.\n\nNote that the `/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/transactions/refresh` is offered as an optional add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    })
    .input(TransactionsRefreshRequestSchema)
    .output(TransactionsRefreshResponseSchema),
  postSandboxTransactionsCreate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transactions/create',
      tags: ['plaid'],
      summary: 'Create sandbox transactions',
      description:
        "Use the `/sandbox/transactions/create` endpoint to create new transactions for an existing Item. This endpoint can be used to add up to 10 transactions to any Item at a time.\n\nThis endpoint can be used with any Item created in the Sandbox environment. Added transactions persist across subsequent calls to `/transactions/get` and `/transactions/sync`.\n\nEach transaction is added to the account named by its `account_id`. When `account_id` is omitted, the transaction is added to the Item's checking account, or, for a custom Sandbox user, to the first depository account listed in its `override_accounts`, or its first account if it has no depository account.",
    })
    .input(SandboxTransactionsCreateRequestSchema)
    .output(SandboxTransactionsCreateResponseSchema),
  postCashflowReportRefresh: oc
    .route({
      method: 'POST',
      path: '/cashflow_report/refresh',
      tags: ['plaid'],
      summary: 'Refresh transaction data in `cashflow_report`',
      description:
        '`/cashflow_report/refresh` is an endpoint that initiates an on-demand extraction to fetch the newest transactions for an Item (given an `item_id`). The Item must already have Cashflow Report added as a product in order to call `/cashflow_report/refresh`.\n\nAfter calling `/cashflow_report/refresh`, Plaid will fire a webhook `CASHFLOW_REPORT_READY` alerting clients that new transactions data can then be ingested via `/cashflow_report/get` or the webhook will contain an error code informing there was an error in refreshing transactions data.\n\nNote that the `/cashflow_report/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but up to 30 seconds or more). If you encounter errors, you may find it necessary to adjust your timeout period for requests.',
    })
    .input(CashflowReportRefreshRequestSchema)
    .output(CashflowReportRefreshResponseSchema),
  postCashflowReportGet: oc
    .route({
      method: 'POST',
      path: '/cashflow_report/get',
      tags: ['plaid'],
      summary: 'Gets transaction data in `cashflow_report`',
      description:
        "The `/cashflow_report/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
    })
    .input(CashflowReportGetRequestSchema)
    .output(CashflowReportGetResponseSchema),
  postCashflowReportTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/cashflow_report/transactions/get',
      tags: ['plaid'],
      summary: 'Gets transaction data in `cashflow_report`',
      description:
        "The `/cashflow_report/transactions/get` endpoint retrieves transactions data associated with an Item. Transactions data is standardized across financial institutions.\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift. Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/cashflow_report/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\nDue to the potentially large number of transactions associated with an Item, results are paginated. Manipulate the `count` and `cursor` parameters in conjunction with the `has_more` response body field to fetch all available transactions.\nNote that data isn't likely to be immediately available to `/cashflow_report/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `cashflow_report`, or if it wasn't, upon the first call to `/cashflow_report/refresh`. To be alerted when transaction data is ready to be fetched, listen for the `CASHFLOW_REPORT_READY` webhook.",
    })
    .input(CashflowReportTransactionsGetRequestSchema)
    .output(CashflowReportTransactionsGetResponseSchema),
  postCashflowReportInsightsGet: oc
    .route({
      method: 'POST',
      path: '/cashflow_report/insights/get',
      tags: ['plaid'],
      summary: 'Gets insights data in Cashflow Report',
      description:
        'The `/cashflow_report/insights/get` endpoint retrieves insights data associated with an Item. Insights are only calculated on credit and depository accounts.',
    })
    .input(CashflowReportInsightsGetRequestSchema)
    .output(CashflowReportInsightsGetResponseSchema),
  postTransactionsRecurringGet: oc
    .route({
      method: 'POST',
      path: '/transactions/recurring/get',
      tags: ['plaid'],
      summary: 'Fetch recurring transaction streams',
      description:
        "The `/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user's checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.\n\nThis endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.\n\nThis endpoint can only be called on an Item that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/transactions/get` or `/transactions/sync`).\n\nWhen using Recurring Transactions, for best results, make sure to use the [`days_requested`](https://plaid.com/docs/api/link/#link-token-create-request-transactions-days-requested) parameter to request at least 180 days of history when initializing Items with Transactions. Once all historical transactions have been fetched, call `/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.\n\nAfter the initial call, you can call the `/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.",
    })
    .input(TransactionsRecurringGetRequestSchema)
    .output(TransactionsRecurringGetResponseSchema),
  postTransactionsSync: oc
    .route({
      method: 'POST',
      path: '/transactions/sync',
      tags: ['plaid'],
      summary: 'Get incremental transaction updates on an Item',
      description:
        'The `/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.\n\nFor important instructions on integrating with `/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).\n\nThis endpoint supports `credit`, `depository`, and `loan`-type accounts. For `investments` accounts, use `/investments/transactions/get` instead.\n\nWhen retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/transactions/sync` fails when retrieving a paginated update (e.g. due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.\n\nIf transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/transactions/sync` was called within a few seconds of Item creation, `/transactions/sync` will return empty transactions arrays.\n\nPlaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/transactions/refresh` endpoint.\n\nTo be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.',
    })
    .input(TransactionsSyncRequestSchema)
    .output(TransactionsSyncResponseSchema),
  postTransactionsEnrich: oc
    .route({
      method: 'POST',
      path: '/transactions/enrich',
      tags: ['plaid'],
      summary: 'Enrich locally-held transaction data',
      description:
        'The `/transactions/enrich` endpoint enriches raw transaction data generated by your own banking products or retrieved from other non-Plaid sources.',
    })
    .input(TransactionsEnrichRequestSchema)
    .output(TransactionsEnrichResponseSchema),
  postUserTransactionsRefresh: oc
    .route({
      method: 'POST',
      path: '/user/transactions/refresh',
      tags: ['plaid'],
      summary: 'Refresh user items for Transactions bundle',
      description:
        '`/user/transactions/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Transactions bundle.\nThis bundle refreshes only the Transactions product data.\nThis endpoint is for clients who use the Transactions Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/transactions/refresh` to target all Items for a user instead.',
    })
    .input(UserTransactionsRefreshRequestSchema)
    .output(UserTransactionsRefreshResponseSchema),
  postUserFinancialDataRefresh: oc
    .route({
      method: 'POST',
      path: '/user/financial_data/refresh',
      tags: ['plaid'],
      summary: 'Refresh user items for Financial-Insights bundle',
      description:
        '`/user/financial_data/refresh` is an optional endpoint that initiates an on-demand extraction to fetch the newest transactions for a User using the Financial Insights bundle.\nThis bundle refreshes the Transactions and Investments product data.\nThis endpoint is for clients who use the Financial Insights bundle and want to proactively update all linked Items under a user.\nThe refresh may succeed or fail on a per-Item basis. Use the `results` array in the response to understand the outcome for each Item.\n\nThis endpoint is distinct from `/transactions/refresh`, which triggers a refresh for a single Item. Use `/user/financial_data/refresh` to target all Items for a user instead.',
    })
    .input(UserFinancialDataRefreshRequestSchema)
    .output(UserFinancialDataRefreshResponseSchema),
  postInstitutionsGet: oc
    .route({
      method: 'POST',
      path: '/institutions/get',
      tags: ['plaid'],
      summary: 'Get details of all supported institutions',
      description:
        "Returns a JSON response containing details on all financial institutions currently supported by Plaid. Because Plaid supports thousands of institutions, results are paginated.\n\nIf there is no overlap between an institution's enabled products and a client's enabled products, then the institution will be filtered out from the response. As a result, the number of institutions returned may not match the count specified in the call.",
    })
    .input(InstitutionsGetRequestSchema)
    .output(InstitutionsGetResponseSchema),
  postInstitutionsSearch: oc
    .route({
      method: 'POST',
      path: '/institutions/search',
      tags: ['plaid'],
      summary: 'Search institutions',
      description:
        'Returns a JSON response containing details for institutions that match the query parameters, up to a maximum of ten institutions per query. Institutions that Plaid does not support for new connections are not included in search results, but can still be retrieved by ID with `/institutions/get_by_id`.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` parameters to authenticate to this endpoint. The `public_key` parameter has since been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    })
    .input(InstitutionsSearchRequestSchema)
    .output(InstitutionsSearchResponseSchema),
  postInstitutionsGetById: oc
    .route({
      method: 'POST',
      path: '/institutions/get_by_id',
      tags: ['plaid'],
      summary: 'Get details of an institution',
      description:
        'Returns a JSON response containing details on a specified financial institution.\n\nInstitutions that Plaid does not support for new connections are still returned by this endpoint, so that an `institution_id` stored on an existing Item can still be looked up. These institutions are not returned by `/institutions/get` or `/institutions/search`, and attempting to create a new Item for one of them returns an `INSTITUTION_NO_LONGER_SUPPORTED` error. Use `connection_availability` to tell the two cases apart.\n\nVersioning note: API versions 2019-05-29 and earlier allow use of the `public_key` parameter instead of the `client_id` and `secret` to authenticate to this endpoint. The `public_key` has been deprecated; all customers are encouraged to use `client_id` and `secret` instead.\n',
    })
    .input(InstitutionsGetByIdRequestSchema)
    .output(InstitutionsGetByIdResponseSchema),
  postItemRemove: oc
    .route({
      method: 'POST',
      path: '/item/remove',
      tags: ['plaid'],
      summary: 'Remove an Item',
      description:
        "The `/item/remove` endpoint allows you to remove an Item. Once removed, the `access_token`, as well as any processor tokens or bank account tokens associated with the Item, is no longer valid and cannot be used to access any data that was associated with the Item.\n\nCalling `/item/remove` is a recommended best practice when offboarding users or if a user chooses to disconnect an account linked via Plaid. For subscription products, such as Transactions, Liabilities, and Investments, calling `/item/remove` is required to end subscription billing for the Item, unless the end user revoked permission (e.g. via [https://my.plaid.com/](https://my.plaid.com/)). For more details, see [Subscription fee model](https://plaid.com/docs/account/billing/#subscription-fee).\n\nOn a Trial plan, calling `/item/remove` does not impact the number of remaining Trial Items (bank connections) you have available.\n\nRemoving an Item does not affect any Asset Reports or Audit Copies you have already created, which will remain accessible until you remove access to them specifically using the `/asset_report/remove` endpoint.\n\nAlso note that for certain OAuth-based institutions, an Item removed via `/item/remove` may still show as an active connection in the institution's OAuth permission manager.\n\nAPI versions 2019-05-29 and earlier return a `removed` boolean as part of the response.",
      successDescription: 'success',
    })
    .input(ItemRemoveRequestSchema)
    .output(ItemRemoveResponseSchema),
  postItemProductsTerminate: oc
    .route({
      method: 'POST',
      path: '/item/products/terminate',
      tags: ['plaid'],
      summary: 'Terminate products for an Item',
      description:
        "The `/item/products/terminate` endpoint allows you to terminate an Item. Once terminated, the `access_token` associated with the Item is no longer valid, billing for the Item's products is ended, and relevant webhooks are fired.\n\n`/item/products/terminate` is the recommended way to offboard users or disconnect accounts linked via Plaid.",
      successDescription: 'success',
    })
    .input(ItemProductsTerminateRequestSchema)
    .output(ItemProductsTerminateResponseSchema),
  postAccountsGet: oc
    .route({
      method: 'POST',
      path: '/accounts/get',
      tags: ['plaid'],
      summary: 'Retrieve accounts',
      description:
        "The `/accounts/get` endpoint can be used to retrieve a list of accounts associated with any linked Item. Plaid will only return active bank accounts -- that is, accounts that are not closed and are capable of carrying a balance.\nTo return new accounts that were created after the user linked their Item, you can listen for the [`NEW_ACCOUNTS_AVAILABLE`](https://plaid.com/docs/api/items/#new_accounts_available) webhook and then use Link's [update mode](https://plaid.com/docs/link/update-mode/) to request that the user share this new account with you.\n\n`/accounts/get` is free to use and retrieves cached information, rather than extracting fresh information from the institution. The balance returned will reflect the balance at the time of the last successful Item update. If the Item is enabled for a regularly updating product, such as Transactions, Investments, or Liabilities, the balance will typically update about once a day, as long as the Item is healthy. If the Item is enabled only for products that do not frequently update, such as Auth or Identity, balance data may be much older.\n\nFor real-time balance information, use the paid endpoints `/accounts/balance/get` or `/signal/evaluate` instead.",
      successDescription: 'success',
    })
    .input(AccountsGetRequestSchema)
    .output(AccountsGetResponseSchema),
  postCategoriesGet: oc
    .route({
      method: 'POST',
      path: '/categories/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get legacy categories',
      description:
        'Send a request to the `/categories/get` endpoint to get detailed information on legacy categories returned by Plaid. This endpoint does not require authentication.\n\nAll implementations are recommended to [use the newer `personal_finance_category` taxonomy](https://plaid.com/docs/transactions/pfc-migration/) instead of the legacy `category` taxonomy supported by this endpoint.',
      deprecated: true,
      successDescription: 'success',
    })
    .input(CategoriesGetRequestSchema)
    .output(CategoriesGetResponseSchema),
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
        "Use the `/sandbox/public_token/create` endpoint to create a valid `public_token`  for an arbitrary institution ID, initial products, and test credentials. The created `public_token` maps to a new Sandbox Item. You can then call `/item/public_token/exchange` to exchange the `public_token` for an `access_token` and perform all API actions. `/sandbox/public_token/create` can also be used with the [`user_custom` test username](https://plaid.com/docs/sandbox/user-custom) to generate a test account with custom data, or with Plaid's [pre-populated Sandbox test accounts](https://plaid.com/docs/sandbox/test-credentials/).",
      successDescription: 'success',
    })
    .input(SandboxPublicTokenCreateRequestSchema)
    .output(SandboxPublicTokenCreateResponseSchema),
  postSandboxItemFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/fire_webhook',
      tags: ['plaid'],
      summary: 'Fire a test webhook',
      description:
        "The `/sandbox/item/fire_webhook` endpoint is used to test that code correctly handles webhooks. This endpoint can trigger the following webhooks:\n\n`DEFAULT_UPDATE`: Webhook to be fired for a given Sandbox Item simulating a default update event for the respective product as specified with the `webhook_type` in the request body. Valid Sandbox `DEFAULT_UPDATE` webhook types include: `AUTH`, `IDENTITY`, `TRANSACTIONS`, `INVESTMENTS_TRANSACTIONS`, `LIABILITIES`, `HOLDINGS`. If the Item does not support the product, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`NEW_ACCOUNTS_AVAILABLE`: Fired to indicate that a new account is available on the Item and you can launch update mode to request access to it.\n\n`SMS_MICRODEPOSITS_VERIFICATION`: Fired when a given Same-Day Micro-deposit Item is verified via SMS verification.\n\n`LOGIN_REPAIRED`: Fired when an Item recovers from the `ITEM_LOGIN_REQUIRED` without the user going through update mode in your app.\n\n`PENDING_DISCONNECT`: Fired when an Item will stop working in the near future (e.g. due to a planned bank migration) and must be sent through update mode to continue working.\n\n`CONSENT_UPDATED`: Fired when the user changes the consent duration at their institution and the Item's `consent_expiration_time` changes. Sandbox Items have no stored consent expiration, so the payload's `consent_expiration_time` is one year from the time the webhook is fired.\n\n`RECURRING_TRANSACTIONS_UPDATE`: Recurring Transactions webhook to be fired for a given Sandbox Item. If your client is not enabled for Recurring Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`SYNC_UPDATES_AVAILABLE`: Transactions webhook to be fired for a given Sandbox Item.  If your client is not enabled for Transactions, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`PRODUCT_READY`: Assets webhook to be fired when a given asset report has been successfully generated. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`ERROR`: Assets webhook to be fired when asset report generation has failed. If the Item does not support Assets, a `SANDBOX_PRODUCT_NOT_ENABLED` error will result.\n\n`USER_PERMISSION_REVOKED`: Indicates an end user has revoked the permission that they previously granted to access an Item. May not always fire upon revocation, as some institutions' consent portals do not trigger this webhook. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\n`USER_ACCOUNT_REVOKED`: Fired when an end user has revoked access to their account on the Data Provider's portal. This webhook is currently sent only for Chase, PNC, and Truist Items, but may be sent in the future for other financial institutions. Upon receiving this webhook, it is recommended to delete any stored data from Plaid associated with the account or Item.\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production (except for webhooks of type `TRANSFER`).",
      successDescription: 'success',
    })
    .input(SandboxItemFireWebhookRequestSchema)
    .output(SandboxItemFireWebhookResponseSchema),
  postSandboxUserFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/user/fire_webhook',
      tags: ['plaid'],
      summary: 'Fire a test user webhook',
      description:
        '`/sandbox/user/fire_webhook` functions the same as `/sandbox/item/fire_webhook`, but fires webhooks associated with a user rather than an Item. This endpoint can trigger the following webhooks:\n\n`USER_CHECK_REPORT_READY`: Fired when a Check Report is ready to be retrieved.\n\n`USER_CHECK_REPORT_FAILED`: Fired when a Check Report has failed to generate.\n\n`CHECK_REPORT_READY` / `CHECK_REPORT_FAILED`: The equivalents of the above for integrations that predate the [New User APIs](https://plaid.com/docs/api/users/user-apis).\n\nNote that this endpoint is provided for developer ease-of-use and is not required for testing webhooks; webhooks will also fire in Sandbox under the same conditions that they would in Production.',
      successDescription: 'success',
    })
    .input(SandboxUserFireWebhookRequestSchema)
    .output(SandboxUserFireWebhookResponseSchema),
  postAccountsBalanceGet: oc
    .route({
      method: 'POST',
      path: '/accounts/balance/get',
      tags: ['plaid'],
      summary: 'Retrieve real-time balance data',
      description:
        "The `/accounts/balance/get` endpoint returns the real-time balance for each of an Item's accounts. While other endpoints, such as `/accounts/get`, return a balance object,  `/accounts/balance/get` forces the available and current balance fields to be refreshed rather than cached. This endpoint can be used for existing Items that were added via any of Plaid's other products. This endpoint can be used as long as Link has been initialized with any other product; `balance` itself is not a product that can be used to initialize Link. As this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\nNote: If you are getting real-time balance for the purpose of assessing the return risk of a proposed ACH transaction, it is recommended to use `/signal/evaluate` instead of `/accounts/balance/get`. `/signal/evaluate` returns the same real-time balance information and also provides access to Signal Rules, which provides no-code transaction business logic configuration, backtesting and recommendations for tuning your transaction acceptance logic, and the ability to easily switch between Balance and Signal Transaction Scores as needed for ultra-low-latency, ML-powered risk assessments. For more details, see the [Balance documentation](https://plaid.com/docs/balance/#balance-integration-options).",
    })
    .input(AccountsBalanceGetRequestSchema)
    .output(AccountsGetResponseSchema),
  postIdentityGet: oc
    .route({
      method: 'POST',
      path: '/identity/get',
      tags: ['plaid'],
      summary: 'Retrieve identity data',
      description:
        'The `/identity/get` endpoint allows you to retrieve various account holder information on file with the financial institution, including names, emails, phone numbers, and addresses. Only name data is guaranteed to be returned; other fields will be empty arrays if not provided by the institution.\n\nNote: In API versions 2018-05-22 and earlier, the `owners` object is not returned, and instead identity information is returned in the top level `identity` object. For more details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2019-05-29).',
    })
    .input(IdentityGetRequestSchema)
    .output(IdentityGetResponseSchema),
  postIdentityDocumentsUploadsGet: oc
    .route({
      method: 'POST',
      path: '/identity/documents/uploads/get',
      tags: ['plaid'],
      summary: 'Returns uploaded document identity',
      description:
        'Use `/identity/documents/uploads/get` to retrieve identity details when using [Identity Document Upload](https://plaid.com/docs/identity/identity-document-upload/).',
    })
    .input(IdentityDocumentsUploadsGetRequestSchema)
    .output(IdentityDocumentsUploadsGetResponseSchema),
  postIdentityMatch: oc
    .route({
      method: 'POST',
      path: '/identity/match',
      tags: ['plaid'],
      summary: 'Retrieve identity match score',
      description:
        "The `/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/identity/match`. Instead, use the free `/accounts/get` endpoint to request balance cached data, or `/accounts/balance/get` or `/signal/evaluate` for real-time data.",
    })
    .input(IdentityMatchRequestSchema)
    .output(IdentityMatchResponseSchema),
  postIdentityMatchList: oc
    .route({
      method: 'POST',
      path: '/identity/match/list',
      tags: ['plaid'],
      summary: 'List Link Identity Match attempts',
      description:
        'Returns a chronological history of Link-originated Identity Match attempts for a client, ordered by creation time with the oldest attempt first.\n\nThis endpoint requires separate enablement in addition to access to Identity Match. To request endpoint access, contact your account manager or [submit a product access support ticket](https://dashboard.plaid.com/support/new/product-and-development/product-troubleshooting/request-product-access).\n\nResults are retained for up to one year. Attempts marked as deleted are omitted.',
    })
    .input(IdentityMatchListRequestSchema)
    .output(IdentityMatchListResponseSchema),
  postIdentityRefresh: oc
    .route({
      method: 'POST',
      path: '/identity/refresh',
      tags: ['plaid'],
      summary: 'Refresh identity data',
      description:
        '`/identity/refresh` is an optional endpoint for users of the Identity product. It initiates an on-demand extraction to fetch the most up to date Identity information from the Financial Institution. This on-demand extraction takes place in addition to the periodic extractions that automatically occur for any Identity-enabled Item. If changes to Identity are discovered after calling `/identity/refresh`, Plaid will fire a webhook [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/identity/#default_update).\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/identity/refresh` is offered as an add-on to Identity and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    })
    .input(IdentityRefreshRequestSchema)
    .output(IdentityRefreshResponseSchema),
  postDashboardUserGet: oc
    .route({
      method: 'POST',
      path: '/dashboard_user/get',
      tags: ['plaid'],
      summary: 'Retrieve a Dashboard user',
      description:
        'The `/dashboard_user/get` endpoint provides details (such as email address) about a specific Dashboard user based on the `dashboard_user_id` field, which is returned in the `audit_trail` object of certain Monitor and Beacon endpoints. This can be used to identify the specific reviewer who performed a Dashboard action.',
    })
    .input(DashboardUserGetRequestSchema)
    .output(DashboardUserGetResponseSchema),
  postDashboardUserList: oc
    .route({
      method: 'POST',
      path: '/dashboard_user/list',
      tags: ['plaid'],
      summary: 'List Dashboard users',
      description:
        'The `/dashboard_user/list` endpoint provides details (such as email address) about all Dashboard users associated with your account. This can be used to audit or track the list of reviewers for Monitor, Beacon, and Identity Verification products.',
    })
    .input(DashboardUserListRequestSchema)
    .output(DashboardUserListResponseSchema),
  postIdentityVerificationCreate: oc
    .route({
      method: 'POST',
      path: '/identity_verification/create',
      tags: ['plaid'],
      summary: 'Create a new Identity Verification',
      description:
        'Create a new Identity Verification for the user specified by the `client_user_id` and/or `user_id` field. At least one of these two fields must be provided. The requirements and behavior of the verification are determined by the `template_id` provided. If `user_id` is provided, there must be an associated user; otherwise, an error will be returned.\n\n\nIf you don\'t know whether an active Identity Verification exists for a given `client_user_id` and/or `user_id`, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and/or `user_id`, and `template_id`. If an Identity Verification is found, it will be returned unmodified with a `200 OK` HTTP status code.\n\n\nIf `user_id` is not provided, you can also use this endpoint to supply information you already have collected about the user; if any of these fields are specified, the screens prompting the user to enter them will be skipped during the Link flow. If `user_id` is provided, user information can not be included in the request body. Please use the `/user/update` endpoint to update user data instead.\n',
    })
    .input(IdentityVerificationCreateRequestSchema)
    .output(IdentityVerificationCreateResponseSchema),
  postIdentityVerificationGet: oc
    .route({
      method: 'POST',
      path: '/identity_verification/get',
      tags: ['plaid'],
      summary: 'Retrieve Identity Verification',
      description: 'Retrieve a previously created Identity Verification.',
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
      description: 'Allow a customer to retry their Identity Verification',
    })
    .input(IdentityVerificationRetryRequestSchema)
    .output(IdentityVerificationRetryResponseSchema),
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
  postBeaconAccountRiskV1Evaluate: oc
    .route({
      method: 'POST',
      path: '/beacon/account_risk/v1/evaluate',
      tags: ['plaid'],
      summary: '(Deprecated) Evaluate risk of a bank account',
      description:
        'Use `/beacon/account_risk/v1/evaluate` to get risk insights for a linked account.',
      deprecated: true,
    })
    .input(BeaconAccountRiskEvaluateRequestSchema)
    .output(BeaconAccountRiskEvaluateResponseSchema),
  postBeaconUserCreate: oc
    .route({
      method: 'POST',
      path: '/beacon/user/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create a Beacon User',
      description:
        "Create and scan a Beacon User against your Beacon Program, according to your program's settings.\n\nWhen you submit a new user to `/beacon/user/create`, several checks are performed immediately:\n\n  - The user's PII (provided within the `user` object) is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.",
      deprecated: true,
    })
    .input(BeaconUserCreateRequestSchema)
    .output(BeaconUserCreateResponseSchema),
  postBeaconUserGet: oc
    .route({
      method: 'POST',
      path: '/beacon/user/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get a Beacon User',
      description:
        'Fetch a Beacon User.\n\nThe Beacon User is returned with all of their associated information and a `status` based on the Beacon Network duplicate record and fraud checks.\n',
      deprecated: true,
    })
    .input(BeaconUserGetRequestSchema)
    .output(BeaconUserGetResponseSchema),
  postBeaconUserReview: oc
    .route({
      method: 'POST',
      path: '/beacon/user/review',
      tags: ['plaid'],
      summary: '(Deprecated) Review a Beacon User',
      description:
        "Update the status of a Beacon User.\n\nWhen updating a Beacon User's status via this endpoint, Plaid validates that the status change is consistent with the related state for this Beacon User. Specifically, we will check:\n\n1. Whether there are any associated Beacon Reports connected to the Beacon User, and\n2. Whether there are any confirmed Beacon Report Syndications connected to the Beacon User.\n\nWhen updating a Beacon User's status to `rejected`, we enforce that either a Beacon Report has been created for the Beacon User or a Beacon Report Syndication has been confirmed.\nWhen updating a Beacon User's status to `cleared`, we enforce that there are no active Beacon Reports or confirmed Beacon Report Syndications associated with the user. If you previously created a Beacon Report for this user, you must delete it before updating the Beacon User's status to `cleared`.\nThere are no restrictions on updating a Beacon User's status to `pending_review`.\n\nIf these conditions are not met, the request will be rejected with an error explaining the issue.",
      deprecated: true,
    })
    .input(BeaconUserReviewRequestSchema)
    .output(BeaconUserGetResponseSchema),
  postBeaconReportCreate: oc
    .route({
      method: 'POST',
      path: '/beacon/report/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create a Beacon Report',
      description: 'Create a fraud report for a given Beacon User.',
      deprecated: true,
    })
    .input(BeaconReportCreateRequestSchema)
    .output(BeaconReportCreateResponseSchema),
  postBeaconReportList: oc
    .route({
      method: 'POST',
      path: '/beacon/report/list',
      tags: ['plaid'],
      summary: '(Deprecated) List Beacon Reports for a Beacon User',
      description:
        'Use the `/beacon/report/list` endpoint to view all Beacon Reports you created for a specific Beacon User. The reports returned by this endpoint are exclusively reports you created for a specific user. A Beacon User can only have one active report at a time, but a new report can be created if a previous report has been deleted. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
      deprecated: true,
    })
    .input(BeaconReportListRequestSchema)
    .output(BeaconReportListResponseSchema),
  postBeaconReportSyndicationList: oc
    .route({
      method: 'POST',
      path: '/beacon/report_syndication/list',
      tags: ['plaid'],
      summary: '(Deprecated) List Beacon Report Syndications for a Beacon User',
      description:
        'Use the `/beacon/report_syndication/list` endpoint to view all Beacon Reports that have been syndicated to a specific Beacon User. This endpoint returns Beacon Report Syndications which are references to Beacon Reports created either by you, or another Beacon customer, that matched the specified Beacon User. A Beacon User can have multiple active Beacon Report Syndications at once. The results from this endpoint are paginated; the `next_cursor` field will be populated if there is another page of results that can be retrieved. To fetch the next page, pass the `next_cursor` value as the `cursor` parameter in the next request.',
      deprecated: true,
    })
    .input(BeaconReportSyndicationListRequestSchema)
    .output(BeaconReportSyndicationListResponseSchema),
  postBeaconReportGet: oc
    .route({
      method: 'POST',
      path: '/beacon/report/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get a Beacon Report',
      description: 'Returns a Beacon Report for a given Beacon Report ID.',
      deprecated: true,
    })
    .input(BeaconReportGetRequestSchema)
    .output(BeaconReportGetResponseSchema),
  postBeaconReportSyndicationGet: oc
    .route({
      method: 'POST',
      path: '/beacon/report_syndication/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get a Beacon Report Syndication',
      description: 'Returns a Beacon Report Syndication for a given Beacon Report Syndication id.',
      deprecated: true,
    })
    .input(BeaconReportSyndicationGetRequestSchema)
    .output(BeaconReportSyndicationGetResponseSchema),
  postBeaconUserUpdate: oc
    .route({
      method: 'POST',
      path: '/beacon/user/update',
      tags: ['plaid'],
      summary: '(Deprecated) Update the identity data of a Beacon User',
      description:
        "Update the identity data for a Beacon User in your Beacon Program or add new accounts to the Beacon User.\n\nSimilar to `/beacon/user/create`, several checks are performed immediately when you submit an identity data change to `/beacon/user/update`:\n\n  - The user's updated PII is searched against all other users within the Beacon Program you specified. If a match is found that violates your program's \"Duplicate Information Filtering\" settings, the user will be returned with a status of `pending_review`.\n\n  - The user's updated PII is also searched against all fraud reports created by your organization across all of your Beacon Programs. If the user's data matches a fraud report that your team created, the user will be returned with a status of `rejected`.\n\n  - Finally, the user's PII is searched against all fraud reports shared with the Beacon Network by other companies. If a matching fraud report is found, the user will be returned with a `pending_review` status if your program has enabled automatic flagging based on network fraud.\n\nPlaid maintains a version history for each Beacon User, so the Beacon User's identity data before and after the update is retained as separate versions.",
      deprecated: true,
    })
    .input(BeaconUserUpdateRequestSchema)
    .output(BeaconUserUpdateResponseSchema),
  postBeaconDuplicateGet: oc
    .route({
      method: 'POST',
      path: '/beacon/duplicate/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get a Beacon Duplicate',
      description:
        'Returns a Beacon Duplicate for a given Beacon Duplicate id.\n\nA Beacon Duplicate represents a pair of similar Beacon Users within your organization.\n\nTwo Beacon User revisions are returned for each Duplicate record in either the `beacon_user1` or `beacon_user2` response fields.\n\nThe `analysis` field in the response indicates which fields matched between `beacon_user1` and `beacon_user2`.\n',
      deprecated: true,
    })
    .input(BeaconDuplicateGetRequestSchema)
    .output(BeaconDuplicateGetResponseSchema),
  postIdentityVerificationAutofillCreate: oc
    .route({
      method: 'POST',
      path: '/identity_verification/autofill/create',
      tags: ['plaid'],
      summary: 'Create autofill for an Identity Verification',
      description:
        'Try to autofill an Identity Verification based on the provided phone number, date of birth and country of residence.',
    })
    .input(IdentityVerificationAutofillCreateRequestSchema)
    .output(IdentityVerificationAutofillCreateResponseSchema),
  postBeaconUserHistoryList: oc
    .route({
      method: 'POST',
      path: '/beacon/user/history/list',
      tags: ['plaid'],
      summary: "(Deprecated) List a Beacon User's history",
      description: 'List all changes to the Beacon User in reverse-chronological order.',
      deprecated: true,
    })
    .input(BeaconUserHistoryListRequestSchema)
    .output(BeaconUserHistoryListResponseSchema),
  postBeaconUserAccountInsightsGet: oc
    .route({
      method: 'POST',
      path: '/beacon/user/account_insights/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get Account Insights for a Beacon User',
      description:
        'Get Account Insights for all Accounts linked to this Beacon User. The insights for each account are computed based on the information that was last retrieved from the financial institution.',
      deprecated: true,
    })
    .input(BeaconUserAccountInsightsGetRequestSchema)
    .output(BeaconUserAccountInsightsGetResponseSchema),
  postProtectUserInsightsGet: oc
    .route({
      method: 'POST',
      path: '/protect/user/insights/get',
      tags: ['plaid'],
      summary: 'Get Protect user insights',
      description:
        'Use this endpoint to get basic information about a user as it relates to their fraud profile with Protect.',
    })
    .input(ProtectUserInsightsGetRequestSchema)
    .output(ProtectUserInsightsGetResponseSchema),
  postProtectReportCreate: oc
    .route({
      method: 'POST',
      path: '/protect/report/create',
      tags: ['plaid'],
      summary: 'Create a Protect report',
      description:
        'Use this endpoint to create a Protect report to document fraud incidents, investigation outcomes, or other risk events. This endpoint allows you to report various types of incidents including account takeovers, identity fraud, unauthorized transactions, and other security events. The reported data helps improve fraud detection models and provides valuable feedback to enhance the overall security of the Plaid network.\n\nReports can be created for confirmed incidents that have been fully investigated, or for suspected incidents that require further review. You can associate reports with specific users, sessions, or transactions to provide comprehensive context about the incident. Each report must include `user_id`, `client_user_id`, or an `incident_event` with at least one supported identifier: `link_session_id`, `idv_session_id`, `protect_event_id`, `signal_client_transaction_id`, or `access_token`. Context fields such as `internal_reference`, `time`, `amount`, and `bank_account` do not satisfy this identifier requirement.',
    })
    .input(ProtectReportCreateRequestSchema)
    .output(ProtectReportCreateResponseSchema),
  postProtectCashAdvanceDecisionCreate: oc
    .route({
      method: 'POST',
      path: '/protect/cash_advance/decision/create',
      tags: ['plaid'],
      summary: 'Record a cash advance decision',
      description:
        "Use this endpoint to record a cash-advance decision as feedback. A decision is a determination of whether to approve a user's requested advance and on what terms.",
    })
    .input(ProtectCashAdvanceDecisionCreateRequestSchema)
    .output(ProtectCashAdvanceDecisionCreateResponseSchema),
  postProtectCashAdvanceRepaymentCreate: oc
    .route({
      method: 'POST',
      path: '/protect/cash_advance/repayment/create',
      tags: ['plaid'],
      summary: 'Record a cash advance repayment',
      description:
        'Use this endpoint to record a cash-advance repayment as feedback. A repayment is a record paying back all or some of a previously-taken cash-advance.',
    })
    .input(ProtectCashAdvanceRepaymentCreateRequestSchema)
    .output(ProtectCashAdvanceRepaymentCreateResponseSchema),
  postProtectCashAdvanceFeedbackUpload: oc
    .route({
      method: 'POST',
      path: '/protect/cash_advance/feedback/upload',
      tags: ['plaid'],
      summary: 'Upload a file of cash advance feedback',
      description:
        'Upload a CSV file of cash advance decision or repayment feedback. Each row is equivalent to one call to `/protect/cash_advance/decision/create` or `/protect/cash_advance/repayment/create`. Send the request as `multipart/form-data` with `client_id` and `secret` in the `PLAID-CLIENT-ID` and `PLAID-SECRET` headers. The file is accepted for asynchronous processing; the response contains a `request_id` and an `upload_id` that identifies the upload.',
    })
    .input(ProtectCashAdvanceFeedbackUploadRequestSchema)
    .output(ProtectCashAdvanceFeedbackUploadResponseSchema),
  postProtectCompute: oc
    .route({
      method: 'POST',
      path: '/protect/compute',
      tags: ['plaid'],
      summary: 'Compute Protect Trust Index scores and subscores',
      description:
        'Compute a Protect Trust Index score for a user. The model selected determines what is scored and what additional fields the response contains. For example, `ti-link-session-3-<client>` scores a completed Link session for fraud risk; `cash-advance-ongoing-<client>-1.0` scores repayment risk for a cash advance, additionally populating per-amount-bucket subscores. Cash-advance models require that the user have a Plaid Item with Transactions enabled, or an Assets Report, before scoring.\n\nThe endpoint returns HTTP 400 with `error_type` = `INVALID_REQUEST` and `error_code` = `FAILED_PRECONDITION` when a required precondition is not met: for link-session models, when the Link session has not completed; for cash-advance models, when the user has not successfully linked any Item. For device-session models, the endpoint may return retryable `error_code` = `SESSION_NOT_READY` until the Protect SDK has delivered device data for the session.',
    })
    .input(ProtectComputeRequestSchema)
    .output(ProtectComputeResponseSchema),
  postProtectEventSend: oc
    .route({
      method: 'POST',
      path: '/protect/event/send',
      tags: ['plaid'],
      summary: 'Send a new event to enrich user data',
      description:
        'Send a new event to enrich user data and optionally get a Trust Index score for the event.',
      deprecated: true,
    })
    .input(ProtectEventSendRequestSchema)
    .output(ProtectEventSendResponseSchema),
  postProtectEventGet: oc
    .route({
      method: 'POST',
      path: '/protect/event/get',
      tags: ['plaid'],
      summary: 'Get information about a user event',
      description:
        'Get information about a user event including Trust Index score and fraud attributes.',
      deprecated: true,
    })
    .input(ProtectEventGetRequestSchema)
    .output(ProtectEventGetResponseSchema),
  postBusinessVerificationGet: oc
    .route({
      method: 'POST',
      path: '/business_verification/get',
      tags: ['plaid'],
      summary: 'Get a Business Verification',
      description: 'Retrieve the current state of a specific business verification.',
    })
    .input(BusinessVerificationGetRequestSchema)
    .output(BusinessVerificationGetResponseSchema),
  postBusinessVerificationCreate: oc
    .route({
      method: 'POST',
      path: '/business_verification/create',
      tags: ['plaid'],
      summary: 'Create a Business Verification',
      description:
        "Create a new business verification to check a business's identity and risk profile.",
    })
    .input(BusinessVerificationCreateRequestSchema)
    .output(BusinessVerificationCreateResponseSchema),
  postProcessorAuthGet: oc
    .route({
      method: 'POST',
      path: '/processor/auth/get',
      tags: ['plaid'],
      summary: 'Retrieve Auth data',
      description:
        "The `/processor/auth/get` endpoint returns the bank account and bank identification number (such as the routing number, for US accounts), for a checking, savings, or cash management account that''s associated with a given `processor_token`. The endpoint also returns high-level account data and balances when available.\n\nVersioning note: API versions 2019-05-29 and earlier use a different schema for the `numbers` object returned by this endpoint. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2020-09-14).\n",
      successDescription: 'success',
    })
    .input(ProcessorAuthGetRequestSchema)
    .output(ProcessorAuthGetResponseSchema),
  postProcessorAccountGet: oc
    .route({
      method: 'POST',
      path: '/processor/account/get',
      tags: ['plaid'],
      summary: 'Retrieve the account associated with a processor token',
      description:
        'This endpoint returns the account associated with a given processor token.\n\nThis endpoint retrieves cached information, rather than extracting fresh information from the institution. As a result, the account balance returned may not be up-to-date; for real-time balance information, use `/processor/balance/get` instead. Note that some information is nullable.\n',
    })
    .input(ProcessorAccountGetRequestSchema)
    .output(ProcessorAccountGetResponseSchema),
  postProcessorInvestmentsHoldingsGet: oc
    .route({
      method: 'POST',
      path: '/processor/investments/holdings/get',
      tags: ['plaid'],
      summary: 'Retrieve Investment Holdings',
      description:
        'This endpoint returns the stock position data of the account associated with a given processor token.\n',
    })
    .input(ProcessorInvestmentsHoldingsGetRequestSchema)
    .output(ProcessorInvestmentsHoldingsGetResponseSchema),
  postProcessorInvestmentsAuthGet: oc
    .route({
      method: 'POST',
      path: '/processor/investments/auth/get',
      tags: ['plaid'],
      summary: 'Get investment account authentication data',
      description:
        'The `/processor/investments/auth/get` endpoint allows you to retrieve information about the account\nauthorized by a processor token, including account numbers, account owners, holdings, and data provenance information.\n\nTo receive Investments Auth webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.\n',
      successDescription: 'success',
    })
    .input(ProcessorInvestmentsAuthGetRequestSchema)
    .output(ProcessorInvestmentsAuthGetResponseSchema),
  postProcessorInvestmentsTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/processor/investments/transactions/get',
      tags: ['plaid'],
      summary: 'Get investment transactions data',
      description:
        'The `/processor/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for the investment account associated with the processor token.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with the account, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/processor/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/processor/investments/transactions/get` immediately after Link may take up to one to two minutes to return.\n\nData returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/processor/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/processor/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Investments Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
    })
    .input(ProcessorInvestmentsTransactionsGetRequestSchema)
    .output(ProcessorInvestmentsTransactionsGetResponseSchema),
  postProcessorTransactionsGet: oc
    .route({
      method: 'POST',
      path: '/processor/transactions/get',
      tags: ['plaid'],
      summary: 'Get transaction data',
      description:
        "The `/processor/transactions/get` endpoint allows developers to receive user-authorized transaction data for credit, depository, and loan-type accounts (coverage may be limited). Transaction data is standardized across financial institutions, and in many cases transactions are linked to a clean name, entity type, location, and category. Similarly, account data is standardized and returned with a clean name, number, balance, and other meta information where available.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.  Transactions are not immutable and can also be removed altogether by the institution; a removed transaction will no longer appear in `/processor/transactions/get`.  For more details, see [Pending and posted transactions](https://plaid.com/docs/transactions/transactions-data/#pending-and-posted-transactions).\n\nDue to the potentially large number of transactions associated with a processor token, results are paginated. Manipulate the `count` and `offset` parameters in conjunction with the `total_transactions` response body field to fetch all available transactions.\n\nData returned by `/processor/transactions/get` will be the data available for the processor token as of the most recent successful check for new transactions. Plaid typically checks for new data multiple times a day, but these checks may occur less frequently, such as once a day, depending on the institution. To force Plaid to check for new transactions, you can use the `/processor/transactions/refresh` endpoint.\n\nNote that data may not be immediately available to `/processor/transactions/get`. Plaid will begin to prepare transactions data upon Item link, if Link was initialized with `transactions`, or upon the first call to `/processor/transactions/get`, if it wasn't. If no transaction history is ready when `/processor/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
    })
    .input(ProcessorTransactionsGetRequestSchema)
    .output(ProcessorTransactionsGetResponseSchema),
  postProcessorTransactionsSync: oc
    .route({
      method: 'POST',
      path: '/processor/transactions/sync',
      tags: ['plaid'],
      summary: 'Get incremental transaction updates on a processor token',
      description:
        '\nThe `/processor/transactions/sync` endpoint retrieves transactions associated with an Item and can fetch updates using a cursor to track which updates have already been seen.\n\nFor important instructions on integrating with `/processor/transactions/sync`, see the [Transactions integration overview](https://plaid.com/docs/transactions/#integration-overview). If you are migrating from an existing integration using `/processor/transactions/get`, see the [Transactions Sync migration guide](https://plaid.com/docs/transactions/sync-migration/).\n\nThis endpoint supports `credit`, `depository`, and `loan`-type accounts. For `investments` accounts, use `/processor/investments/transactions/get` instead.\n\nWhen retrieving paginated updates, track both the `next_cursor` from the latest response and the original cursor from the first call in which `has_more` was `true`; if a call to `/processor/transactions/sync` fails when retrieving a paginated update (e.g. due to the [`TRANSACTIONS_SYNC_MUTATION_DURING_PAGINATION`](https://plaid.com/docs/errors/transactions/#transactions_sync_mutation_during_pagination) error), the entire pagination request loop must be restarted beginning with the cursor for the first page of the update, rather than retrying only the single request that failed.\n\nIf transactions data is not yet available for the Item, which can happen if the Item was not initialized with transactions during the `/link/token/create` call or if `/processor/transactions/sync` was called within a few seconds of Item creation, `/processor/transactions/sync` will return empty transactions arrays.\n\nPlaid typically checks for new transactions data between one and four times per day, depending on the institution. To find out when transactions were last updated for an Item, use the [Item Debugger](https://plaid.com/docs/account/activity/#troubleshooting-with-item-debugger) or call `/item/get`; the `item.status.transactions.last_successful_update` field will show the timestamp of the most recent successful update. To force Plaid to check for new transactions, use the `/processor/transactions/refresh` endpoint.\n\nTo be alerted when new transactions are available, listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) webhook.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.',
    })
    .input(ProcessorTransactionsSyncRequestSchema)
    .output(ProcessorTransactionsSyncResponseSchema),
  postProcessorTransactionsRefresh: oc
    .route({
      method: 'POST',
      path: '/processor/transactions/refresh',
      tags: ['plaid'],
      summary: 'Refresh transaction data',
      description:
        '`/processor/transactions/refresh` is an optional endpoint for users of the Transactions product. It initiates an on-demand extraction to fetch the newest transactions for a processor token. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Transactions-enabled processor token. If changes to transactions are discovered after calling `/processor/transactions/refresh`, Plaid will fire a webhook: for `/processor/transactions/sync` users, [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#sync_updates_available) will be fired if there are any transactions updated, added, or removed. For users of both `/processor/transactions/sync` and `/processor/transactions/get`, [`TRANSACTIONS_REMOVED`](https://plaid.com/docs/api/products/transactions/#transactions_removed) will be fired if any removed transactions are detected, and [`DEFAULT_UPDATE`](https://plaid.com/docs/api/products/transactions/#default_update) will be fired if any new transactions are detected. New transactions can be fetched by calling `/processor/transactions/get` or `/processor/transactions/sync`. Note that the `/processor/transactions/refresh` endpoint is not supported for Capital One (`ins_128026`) non-depository accounts and will result in a `PRODUCTS_NOT_SUPPORTED` error if called on an Item that contains only non-depository accounts from that institution.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/processor/transactions/refresh` is offered as an add-on to Transactions and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    })
    .input(ProcessorTransactionsRefreshRequestSchema)
    .output(ProcessorTransactionsRefreshResponseSchema),
  postProcessorTransactionsRecurringGet: oc
    .route({
      method: 'POST',
      path: '/processor/transactions/recurring/get',
      tags: ['plaid'],
      summary: 'Fetch recurring transaction streams',
      description:
        "The `/processor/transactions/recurring/get` endpoint allows developers to receive a summary of the recurring outflow and inflow streams (expenses and deposits) from a user's checking, savings or credit card accounts. Additionally, Plaid provides key insights about each recurring stream including the category, merchant, last amount, and more. Developers can use these insights to build tools and experiences that help their users better manage cash flow, monitor subscriptions, reduce spend, and stay on track with bill payments.\n\nThis endpoint is offered as an add-on to Transactions. To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.\n\nThis endpoint can only be called on a processor token that has already been initialized with Transactions (either during Link, by specifying it in `/link/token/create`; or after Link, by calling `/processor/transactions/get` or `/processor/transactions/sync`). Once all historical transactions have been fetched, call `/processor/transactions/recurring/get` to receive the Recurring Transactions streams and subscribe to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook. To know when historical transactions have been fetched, if you are using `/processor/transactions/sync` listen for the [`SYNC_UPDATES_AVAILABLE`](https://plaid.com/docs/api/products/transactions/#SyncUpdatesAvailableWebhook-historical-update-complete) webhook and check that the `historical_update_complete` field in the payload is `true`. If using `/processor/transactions/get`, listen for the [`HISTORICAL_UPDATE`](https://plaid.com/docs/api/products/transactions/#historical_update) webhook.\n\nAfter the initial call, you can call the `/processor/transactions/recurring/get` endpoint at any point in the future to retrieve the latest summary of recurring streams. Listen to the [`RECURRING_TRANSACTIONS_UPDATE`](https://plaid.com/docs/api/products/transactions/#recurring_transactions_update) webhook to be notified when new updates are available.\n\nTo receive Transactions webhooks for a processor token, set its webhook URL via the [`/processor/token/webhook/update`](https://plaid.com/docs/api/processor-partners/#processortokenwebhookupdate) endpoint.",
    })
    .input(ProcessorTransactionsRecurringGetRequestSchema)
    .output(ProcessorTransactionsRecurringGetResponseSchema),
  postProcessorSignalEvaluate: oc
    .route({
      method: 'POST',
      path: '/processor/signal/evaluate',
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      description:
        "Use `/processor/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\n`/processor/signal/evaluate` uses Rulesets that are configured on the end customer's Dashboard and can be used with either the Signal Transaction Scores product or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. Note that only customer-configured rulesets work with this endpoint; as a processor partner, you cannot create or configure your own rulesets. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency if Signal Transaction Scores is being added to an existing Item for the first time, or when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data.",
    })
    .input(ProcessorSignalEvaluateRequestSchema)
    .output(ProcessorSignalEvaluateResponseSchema),
  postProcessorSignalDecisionReport: oc
    .route({
      method: 'POST',
      path: '/processor/signal/decision/report',
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      description:
        "After you call `/processor/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/processor/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/processor/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/processor/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/processor/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
    })
    .input(ProcessorSignalDecisionReportRequestSchema)
    .output(ProcessorSignalDecisionReportResponseSchema),
  postProcessorSignalReturnReport: oc
    .route({
      method: 'POST',
      path: '/processor/signal/return/report',
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      description:
        'Call the `/processor/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/processor/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trend in your portfolio.\n\nIf you are using the [Plaid Transfer product](https://plaid.com/docs/transfer) to create transfers, it is not necessary to use this endpoint, as Plaid already knows whether the transfer was returned.',
    })
    .input(ProcessorSignalReturnReportRequestSchema)
    .output(ProcessorSignalReturnReportResponseSchema),
  postProcessorSignalPrepare: oc
    .route({
      method: 'POST',
      path: '/processor/signal/prepare',
      tags: ['plaid'],
      summary: 'Opt-in a processor token to Signal',
      description:
        'When a processor token is not initialized with `signal`, call `/processor/signal/prepare` to opt-in that processor token to the data collection process, which will improve the accuracy of the Signal Transaction Score.\n\nIf this endpoint is called with a processor token that is already initialized with `signal`, it will return a 200 response and will not modify the processor token.',
    })
    .input(ProcessorSignalPrepareRequestSchema)
    .output(ProcessorSignalPrepareResponseSchema),
  postProcessorBankTransferCreate: oc
    .route({
      method: 'POST',
      path: '/processor/bank_transfer/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create a bank transfer as a processor',
      description:
        'Use the `/processor/bank_transfer/create` endpoint to initiate a new bank transfer as a processor',
      deprecated: true,
    })
    .input(ProcessorBankTransferCreateRequestSchema)
    .output(ProcessorBankTransferCreateResponseSchema),
  postProcessorLiabilitiesGet: oc
    .route({
      method: 'POST',
      path: '/processor/liabilities/get',
      tags: ['plaid'],
      summary: 'Retrieve Liabilities data',
      description:
        'The `/processor/liabilities/get` endpoint returns various details about a loan or credit account. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Currently supported account types are account type `credit` with account subtype `credit card` or `paypal`, and account type `loan` with account subtype `student` or `mortgage`.\n\nThe types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/processor/liabilities/get`.\n\nNote: This request may take some time to complete if `liabilities` was not specified as an initial product when creating the processor token. This is because Plaid must communicate directly with the institution to retrieve the additional data.',
    })
    .input(ProcessorLiabilitiesGetRequestSchema)
    .output(ProcessorLiabilitiesGetResponseSchema),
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
  postProcessorIdentityMatch: oc
    .route({
      method: 'POST',
      path: '/processor/identity/match',
      tags: ['plaid'],
      summary: 'Retrieve identity match score',
      description:
        "The `/processor/identity/match` endpoint generates a match score, which indicates how well the provided identity data matches the identity information on file with the account holder's financial institution.\n\nFields within the `balances` object will always be null when retrieved by `/processor/identity/match`. Instead, use the `/processor/balance/get` endpoint to retrieve balance data.",
    })
    .input(ProcessorIdentityMatchRequestSchema)
    .output(ProcessorIdentityMatchResponseSchema),
  postProcessorBalanceGet: oc
    .route({
      method: 'POST',
      path: '/processor/balance/get',
      tags: ['plaid'],
      summary: 'Retrieve Balance data',
      description:
        'The `/processor/balance/get` endpoint returns the real-time balance for the account associated with the processor token. While other endpoints may return a balance object, only `/processor/balance/get` forces the available and current balance fields to be refreshed rather than cached. ',
    })
    .input(ProcessorBalanceGetRequestSchema)
    .output(ProcessorBalanceGetResponseSchema),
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
  postBetaWebhookEventsList: oc
    .route({
      method: 'POST',
      path: '/beta/webhook_events/list',
      tags: ['plaid'],
      summary: 'List webhook events',
      description:
        "`/beta/webhook_events/list` returns the webhooks Plaid sent to your account in the last 7 days, including webhooks that weren't delivered. Use it to recover webhooks your endpoint missed. Events are returned oldest first.\n\n`TRANSACTIONS` webhooks are not included. To recover Transactions updates, use [`/transactions/sync`](https://plaid.com/docs/api/products/transactions/#transactionssync).\n\nTo page through events, omit `cursor` on your first request, then pass the previous response's `next_cursor` on each later request. Store `next_cursor` even when `has_more` is `false`, so your next poll returns only newer events.\n\nFilters are optional. An event matches a filter if it matches any of the filter's values, and must match every filter you provide.\n\nEvents older than 7 days are not retained. If your cursor or `start_time` is older than that, the request fails with `WEBHOOK_EVENTS_CURSOR_EXPIRED` or `WEBHOOK_EVENTS_START_TIME_OUT_OF_RANGE`.\n\nThis endpoint is in beta and may change in backwards-incompatible ways. Send feedback to building@plaid.com.",
    })
    .input(BetaWebhookEventsListRequestSchema)
    .output(BetaWebhookEventsListResponseSchema),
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
  postLiabilitiesGet: oc
    .route({
      method: 'POST',
      path: '/liabilities/get',
      tags: ['plaid'],
      summary: 'Retrieve Liabilities data',
      description:
        'The `/liabilities/get` endpoint returns various details about an Item with loan or credit accounts. Liabilities data is available primarily for US financial institutions, with some limited coverage of Canadian institutions. Supported account types are account type `credit` with account subtype `credit card` or `paypal`; and account type `loan` with account subtype `auto`, `commercial`, `commercial line of credit`, `consumer`, `home equity`, `home equity loan`, `line of credit`, `loan`, `mortgage`, or `student`. To limit accounts listed in Link to types and subtypes supported by Liabilities, you can use the `account_filters` parameter when [creating a Link token](https://plaid.com/docs/api/link/#linktokencreate).\n\nTo receive the expanded loan subtype values, use plaid-go 10.1.0 or later, plaid-java 44.0.0 or later, plaid-python 8.3.0 or later, or plaid-ruby 14.4.0 or later. Earlier client library versions may receive `loan` instead of `home equity loan` and `line of credit` instead of `commercial line of credit`.\n\nThe types of information returned by Liabilities can include balances and due dates, loan terms, and account details such as original loan amount and guarantor. Data is refreshed approximately once per day; the latest data can be retrieved by calling `/liabilities/get`.',
    })
    .input(LiabilitiesGetRequestSchema)
    .output(LiabilitiesGetResponseSchema),
  postPaymentInitiationRecipientCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/recipient/create',
      tags: ['plaid'],
      summary: 'Create payment recipient',
      description:
        'Create a payment recipient for payment initiation.  The recipient must be in Europe, within a country that is a member of the Single Euro Payments Area (SEPA) or a non-Eurozone country [supported](https://support.plaid.com/hc/en-us/articles/27895826947735-What-Plaid-products-are-supported-in-each-country-and-region) by Plaid. For a standing order (recurring) payment, the recipient must be in the UK.\n\nIt is recommended to use `bacs` in the UK and `iban` in EU.\n\nThe endpoint is idempotent: if a developer has already made a request with the same payment details, Plaid will return the same `recipient_id`.\n',
    })
    .input(PaymentInitiationRecipientCreateRequestSchema)
    .output(PaymentInitiationRecipientCreateResponseSchema),
  postPaymentInitiationPaymentReverse: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/reverse',
      tags: ['plaid'],
      summary: 'Reverse an existing payment',
      description:
        'Reverse a settled payment from a Plaid virtual account.\n\nThe original payment must be in a settled state to be refunded.\nTo refund partially, specify the amount as part of the request.\nIf the amount is not specified, the refund amount will be equal to all\nof the remaining payment amount that has not been refunded yet.\n\nThe refund will go back to the source account that initiated the payment.\nThe original payment must have been initiated to a Plaid virtual account\nso that this account can be used to initiate the refund.\n\nProviding counterparty information such as date of birth and address increases\nthe likelihood of refund being successful without human intervention.\n',
    })
    .input(PaymentInitiationPaymentReverseRequestSchema)
    .output(PaymentInitiationPaymentReverseResponseSchema),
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
        'The `/payment_initiation/recipient/list` endpoint lists the payment recipients that you have previously created.',
    })
    .input(PaymentInitiationRecipientListRequestSchema)
    .output(PaymentInitiationRecipientListResponseSchema),
  postPaymentInitiationPaymentCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/create',
      tags: ['plaid'],
      summary: 'Create a payment',
      description:
        "After creating a payment recipient, you can use the `/payment_initiation/payment/create` endpoint to create a payment to that recipient.  Payments can be one-time or standing order (recurring) and can be denominated in EUR, GBP, or another chosen [currency](https://plaid.com/docs/api/products/payment-initiation/#payment_initiation-payment-create-request-amount-currency).  If making domestic GBP-denominated payments, your recipient must have been created with Bacs numbers. In general, EUR-denominated payments will be sent via SEPA Credit Transfer, GBP-denominated payments will be sent via the Faster Payments network and for non-Eurozone markets typically via the local payment scheme, but the payment network used will be determined by the institution. Payments sent via Faster Payments will typically arrive immediately, while payments sent via SEPA Credit Transfer or other local payment schemes will typically arrive in one business day.\n\nStanding orders (recurring payments) must be denominated in GBP and can only be sent to recipients in the UK. Once created, standing order payments cannot be modified or canceled via the API. An end user can cancel or modify a standing order directly on their banking application or website, or by contacting the bank. Standing orders will follow the payment rules of the underlying rails (Faster Payments in UK). Payments can be sent Monday to Friday, excluding bank holidays. If the pre-arranged date falls on a weekend or bank holiday, the payment is made on the next working day. It is not possible to guarantee the exact time the payment will reach the recipient's account, although at least 90% of standing order payments are sent by 6am.",
    })
    .input(PaymentInitiationPaymentCreateRequestSchema)
    .output(PaymentInitiationPaymentCreateResponseSchema),
  postPaymentInitiationPaymentTokenCreate: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/token/create',
      tags: ['plaid'],
      summary: 'Create payment token',
      description:
        'The `/payment_initiation/payment/token/create` endpoint has been deprecated. New Plaid customers will be unable to use this endpoint, and existing customers are encouraged to migrate to the newer, `link_token`-based flow. The recommended flow is to provide the `payment_id` to `/link/token/create`, which returns a `link_token` used to initialize Link.\n\nThe `/payment_initiation/payment/token/create` endpoint is used to create a `payment_token`, which can then be used in Link initialization to enter a payment initiation flow. You can only use a `payment_token` once. If this attempt fails, the end user aborts the flow, or the token expires, you will need to create a new payment token. Creating a new payment token does not require end user input.',
      deprecated: true,
    })
    .input(PaymentInitiationPaymentTokenCreateRequestSchema)
    .output(PaymentInitiationPaymentTokenCreateResponseSchema),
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
  postSandboxItemResetLogin: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/reset_login',
      tags: ['plaid'],
      summary: 'Force a Sandbox Item into an error state',
      description:
        "`/sandbox/item/reset_login` forces an Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/item/reset_login`, you can then use Plaid Link update mode to restore the Item to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
    })
    .input(SandboxItemResetLoginRequestSchema)
    .output(SandboxItemResetLoginResponseSchema),
  postSandboxItemApplicationSeed: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/application/seed',
      tags: ['plaid'],
      summary: 'Seed a connected application for a Permissions Manager sandbox item',
      description:
        "`/sandbox/item/application/seed` creates a test connected application on an existing Permissions Manager Item's login. The seeded application will appear in subsequent calls to `/item/application/list`.\n\nThe `access_token` must belong to a Permissions Manager Item created via `/item/import` in Sandbox. The `application_id` identifies the application to seed as a connected app. To disconnect a seeded application, use `/item/application/unlink`.",
    })
    .input(SandboxItemApplicationSeedRequestSchema)
    .output(SandboxItemApplicationSeedResponseSchema),
  postSandboxFdxConsentSeed: oc
    .route({
      method: 'POST',
      path: '/sandbox/fdx/consent/seed',
      tags: ['plaid'],
      summary: 'Seed an FDX consent grant for a sandbox data partner',
      description:
        "`/sandbox/fdx/consent/seed` creates a test FDX consent grant (and a backing Item) for a data provider's customer in Sandbox, so the FDX Consent API endpoints can be exercised end-to-end without a live data provider connection.\n\n`customer_id` is the data provider's identifier for the end user and `application_id` identifies the data recipient application the consent is granted to; both are required. Optionally provide `consent_id` (a UUIDv4) to control the seeded grant's identifier; one is generated when omitted. The seeded grant is returned by `/fdx/consents` and `/fdx/consents/{consentId}`, and can be revoked via `/fdx/consents/{consentId}/revocation`.",
    })
    .input(SandboxFdxConsentSeedRequestSchema)
    .output(SandboxFdxConsentSeedResponseSchema),
  postSandboxItemSetVerificationStatus: oc
    .route({
      method: 'POST',
      path: '/sandbox/item/set_verification_status',
      tags: ['plaid'],
      summary: 'Set verification status for Sandbox account',
      description:
        'The `/sandbox/item/set_verification_status` endpoint can be used to change the verification status of an Item in the Sandbox in order to simulate the Automated Micro-deposit flow.\n\nFor more information on testing Automated Micro-deposits in Sandbox, see [Auth full coverage testing](https://plaid.com/docs/auth/coverage/testing#).',
    })
    .input(SandboxItemSetVerificationStatusRequestSchema)
    .output(SandboxItemSetVerificationStatusResponseSchema),
  postSandboxUserResetLogin: oc
    .route({
      method: 'POST',
      path: '/sandbox/user/reset_login',
      tags: ['plaid'],
      summary: 'Force item(s) for a Sandbox User into an error state',
      description:
        "`/sandbox/user/reset_login` functions the same as `/sandbox/item/reset_login`, but will modify Items related to a User. This endpoint forces each Item into an `ITEM_LOGIN_REQUIRED` state in order to simulate an Item whose login is no longer valid. This makes it easy to test Link's [update mode](https://plaid.com/docs/link/update-mode) flow in the Sandbox environment.  After calling `/sandbox/user/reset_login`, you can then use Plaid Link update mode to restore Items associated with the User to a good state. An `ITEM_LOGIN_REQUIRED` webhook will also be fired after a call to this endpoint, if one is associated with the Item.\nIn the Sandbox, Items will transition to an `ITEM_LOGIN_REQUIRED` error state automatically after 30 days, even if this endpoint is not called.",
    })
    .input(SandboxUserResetLoginRequestSchema)
    .output(SandboxUserResetLoginResponseSchema),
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
  postItemPublicTokenCreate: oc
    .route({
      method: 'POST',
      path: '/item/public_token/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create public token',
      description:
        'Note: As of July 2020, the `/item/public_token/create` endpoint is deprecated. Instead, use `/link/token/create` with an `access_token` to create a Link token for use with [update mode](https://plaid.com/docs/link/update-mode).\n\nIf you need your user to take action to restore or resolve an error associated with an Item, generate a public token with the `/item/public_token/create` endpoint and then initialize Link with that `public_token`.\n\nA `public_token` is one-time use and expires after 30 minutes. You use a `public_token` to initialize Link in [update mode](https://plaid.com/docs/link/update-mode) for a particular Item. You can generate a `public_token` for an Item even if you did not use Link to create the Item originally.\n\nThe `/item/public_token/create` endpoint is **not** used to create your initial `public_token`. If you have not already received an `access_token` for a specific Item, use Link to obtain your `public_token` instead. See the [Quickstart](https://plaid.com/docs/quickstart) for more information.',
      deprecated: true,
    })
    .input(ItemPublicTokenCreateRequestSchema)
    .output(ItemPublicTokenCreateResponseSchema),
  postUserCreate: oc
    .route({
      method: 'POST',
      path: '/user/create',
      tags: ['plaid'],
      summary: 'Create user',
      description:
        "For Plaid products and flows that use the user object, `/user/create` provides you a single token to access all data associated with the user. You must call this endpoint before calling `/link/token/create` if you are using any of the following: Plaid Check, Income Verification, Multi-Item Link, or Plaid Protect (Identity). If you are using Plaid Protect Link session scoring, you do not need to call `/user/create` first; Plaid will resolve or create the user when `user.client_user_id` is provided in `/link/token/create`.\nFor customers who began using this endpoint on or after December 10, 2025, this endpoint takes a `client_user_id` and an `identity` object and will return a `user_id`. For customers who began using it before that date, the endpoint takes a `client_user_id` and a `consumer_report_user_identity` object and will return a `user_token` and `user_id`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).\nIn order to create a Plaid Check Consumer Report for a user, or to use Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` (new) or `consumer_report_user_identity` (legacy) object must be present. If it is not provided during the `/user/create` call, it can be added later by calling `/user/update`.\n\n\nWhen using Payment Initiation, Variable Recurring Payments, or Virtual Accounts, the `identity` object must contain a `name` and either an email address or a phone number.\n\n\nIn order to generate a Plaid Check Consumer Report, the following `identity` fields, at minimum, are required and must be non-empty: `name`, `date_of_birth`, `emails`, `phone_numbers`, and `addresses` (with at least one email, phone number, and address designated as `primary`). Plaid Check Consumer Reports can only be created for US-based users; the user's address country must be `US`. If creating a report for sharing with a GSE such as Fannie or Freddie, the user's full SSN must be provided via the `id_numbers` field. Providing at least a partial SSN is also strongly recommended for all use cases, since it improves the accuracy of matching user records during compliance processes such as file disclosure, dispute, or security freeze requests.\n\n\nWhen using Plaid Protect, it is highly recommended that you provide an `identity` object to better identify and block fraud across your Link sessions.\n\n\nPlaid will normalize identity fields before storing them and utilize the same identity across different user-based products.",
    })
    .input(UserCreateRequestSchema)
    .output(UserCreateResponseSchema),
  postUserGet: oc
    .route({
      method: 'POST',
      path: '/user/get',
      tags: ['plaid'],
      summary: 'Retrieve user identity and information',
      description:
        'Get user details using a `user_id`. This endpoint only supports users that were created on the new user API flow, without a `user_token`. For more details, see [New User APIs](https://plaid.com/docs/api/users/user-apis).',
    })
    .input(UserGetRequestSchema)
    .output(UserGetResponseSchema),
  postUserIdentityRemove: oc
    .route({
      method: 'POST',
      path: '/user/identity/remove',
      tags: ['plaid'],
      summary: 'Remove user identity data',
      description:
        'This endpoint allows customers to explicitly purge identity/PII data provided to Plaid for a given user. This is not exposed to customers by default, as it is meant for special scenarios or requests, but Plaid is obligated to enable customers to delete PII provided to us.',
    })
    .input(UserIdentityRemoveRequestSchema)
    .output(UserIdentityRemoveResponseSchema),
  postUserUpdate: oc
    .route({
      method: 'POST',
      path: '/user/update',
      tags: ['plaid'],
      summary: 'Update user information',
      description:
        'This endpoint updates user information for an existing `user_id` or `user_token`. If an existing `user_id` or `user_token` is missing fields required for a given use case (e.g. creating a Consumer Report) use `/user/update` to add values for those fields.\n\nIdentity updates use merge semantics: provided fields overwrite existing ones; omitted fields remain unchanged.',
    })
    .input(UserUpdateRequestSchema)
    .output(UserUpdateResponseSchema),
  postUserRemove: oc
    .route({
      method: 'POST',
      path: '/user/remove',
      tags: ['plaid'],
      summary: 'Remove user',
      description:
        '`/user/remove` deletes a `user_id` or `user_token` and associated information, including any Items associated with the user.',
    })
    .input(UserRemoveRequestSchema)
    .output(UserRemoveResponseSchema),
  postUserProductsTerminate: oc
    .route({
      method: 'POST',
      path: '/user/products/terminate',
      tags: ['plaid'],
      summary: 'Terminate products for a user',
      description:
        'Terminates Financial Management, Plaid Protect, and Servicing products associated with a `user_id`. Use this endpoint when offboarding a user or ending their subscriptions. Item access tokens are not required.\n\nFor Financial Management products, including Transactions, Liabilities, and Investments, this endpoint removes each associated Item that contains one of these products. Removal makes the Item inaccessible, initiates deletion of its product data, and terminates its per-Item subscription billing. The entire Item is removed, including access to any other products on that Item. To connect the accounts again, the user must complete Link to create a new Item.\n\nIf the user has at least one associated Item and every associated Item contains a Financial Management product, this endpoint also removes the associated Plaid user. The removed `user_id` can no longer be used to access the user.\n\nFor Plaid Protect, this endpoint terminates Protect products. For Servicing, it cancels the subscription and preserves CRA Items and historical data for future report requests.\n\nTo learn how terminating products affects billing, see [Billing](https://plaid.com/docs/account/billing/#subscription-fee).',
    })
    .input(UserProductsTerminateRequestSchema)
    .output(UserProductsTerminateResponseSchema),
  postUserTransferLimitsGet: oc
    .route({
      method: 'POST',
      path: '/user/transfer/limits/get',
      tags: ['plaid'],
      summary: "Retrieve a user's transfer limits",
      description:
        "Retrieve the user's current Guaranteed ACH per-transaction limit and configured daily, weekly, and monthly ceilings. Amounts are returned as decimal strings in dollars with two decimal places and an ISO currency code. Access to this endpoint must be enabled for your client.",
    })
    .input(UserTransferLimitsGetRequestSchema)
    .output(UserTransferLimitsGetResponseSchema),
  postUserItemsGet: oc
    .route({
      method: 'POST',
      path: '/user/items/get',
      tags: ['plaid'],
      summary: 'Get Items associated with a User',
      description:
        'Returns Items associated with a `user_id`, along with their corresponding statuses. Plaid associates an Item with a User when it has been successfully connected within a Link session initialized with that `user_id`.',
    })
    .input(UserItemsGetRequestSchema)
    .output(UserItemsGetResponseSchema),
  postUserItemsAssociate: oc
    .route({
      method: 'POST',
      path: '/user/items/associate',
      tags: ['plaid'],
      summary: 'Associate Items to a User',
      description:
        'Associates Items with a `user_id`. If an Item is already associated with a different `user_id`, calling this endpoint will disassociate it from that User and reassociate it with the target User instead. A single request can associate up to 100 Items.',
    })
    .input(UserItemsAssociateRequestSchema)
    .output(UserItemsAssociateResponseSchema),
  postUserItemsRemove: oc
    .route({
      method: 'POST',
      path: '/user/items/remove',
      tags: ['plaid'],
      summary: 'Remove Items from a User',
      description:
        "Removes specific Items associated with a user. It is equivalent to calling `/item/remove` on each Item individually, but supports use cases (such as Plaid Check) where access tokens are not available. All specified Items must belong to the user or the entire operation fails. Similar to `/item/remove`, this deletes Item product data and terminates billing on the Item's products. Once removed, Items cannot be reconnected without going through Link again.\nThis endpoint is not intended to remove all data for a user, as it will only remove Items and no other data for the user. If the user has any user-based recurring subscription products (Financial Management, Plaid Protect, or CRA Servicing) and is deleting their account with your product, also call `/user/products/terminate` to end those subscriptions; per-Item billing is already terminated by this endpoint. For a user initiated data deletion request, see the [Consumer Service Center](https://plaid.com/check/consumer-service-center/) to revoke access to data.",
    })
    .input(UserItemsRemoveRequestSchema)
    .output(UserItemsRemoveResponseSchema),
  postUserThirdPartyTokenCreate: oc
    .route({
      method: 'POST',
      path: '/user/third_party_token/create',
      tags: ['plaid'],
      summary: 'Create a third-party user token',
      description:
        'This endpoint is used to create a third-party user token. This token can be shared with and used by a specified third-party client to access data associated with the user through supported endpoints.\n\nEnsure you store the `third_party_user_token` along with the `user_token` and `third_party_client_id`, as it is not possible to retrieve a previously created `third_party_user_token`.',
    })
    .input(UserThirdPartyTokenCreateRequestSchema)
    .output(UserThirdPartyTokenCreateResponseSchema),
  postUserThirdPartyTokenRemove: oc
    .route({
      method: 'POST',
      path: '/user/third_party_token/remove',
      tags: ['plaid'],
      summary: 'Remove a third-party user token',
      description:
        'This endpoint is used to delete a third-party user token. Once removed, the token can no longer be used to access data associated with the user.\n\nAny subsequent calls to retrieve information using the same third-party user token will result in an error stating the third-party user token does not exist.',
    })
    .input(UserThirdPartyTokenRemoveRequestSchema)
    .output(UserThirdPartyTokenRemoveResponseSchema),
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
  postPaymentInitiationPaymentGet: oc
    .route({
      method: 'POST',
      path: '/payment_initiation/payment/get',
      tags: ['plaid'],
      summary: 'Get payment details',
      description:
        "The `/payment_initiation/payment/get` endpoint can be used to check the status of a payment, as well as to receive basic information such as recipient and payment amount. In the case of standing orders, the `/payment_initiation/payment/get` endpoint will provide information about the status of the overall standing order itself; the API cannot be used to retrieve payment status for individual payments within a standing order.\n\nPolling for status updates in Production is highly discouraged. Repeatedly calling `/payment_initiation/payment/get` to check a payment's status is unreliable and may trigger API rate limits. Only the `PAYMENT_STATUS_UPDATE` webhook should be used to receive real-time status updates in Production.",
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
        'The `/investments/transactions/get` endpoint allows developers to retrieve up to 24 months of user-authorized transaction data for investment accounts.\n\nTransactions are returned in reverse-chronological order, and the sequence of transaction ordering is stable and will not shift.\n\nDue to the potentially large number of investment transactions associated with an Item, results are paginated. Manipulate the count and offset parameters in conjunction with the `total_investment_transactions` response body field to fetch all available investment transactions.\n\nNote that Investments does not have a webhook to indicate when initial transaction data has loaded (unless you use the `async_update` option). Instead, if transactions data is not ready when `/investments/transactions/get` is first called, Plaid will wait for the data. For this reason, calling `/investments/transactions/get` immediately after Link may take up to one to two minutes to return.\n\nData returned by the asynchronous investments extraction flow (when `async_update` is set to true) may not be immediately available to `/investments/transactions/get`. To be alerted when the data is ready to be fetched, listen for the `HISTORICAL_UPDATE` webhook. If no investments history is ready when `/investments/transactions/get` is called, it will return a `PRODUCT_NOT_READY` error.',
    })
    .input(InvestmentsTransactionsGetRequestSchema)
    .output(InvestmentsTransactionsGetResponseSchema),
  postInvestmentsRefresh: oc
    .route({
      method: 'POST',
      path: '/investments/refresh',
      tags: ['plaid'],
      summary: 'Refresh investment data',
      description:
        '`/investments/refresh` is an optional endpoint for users of the Investments product. It initiates an on-demand extraction to fetch the newest investment holdings and transactions for an Item. This on-demand extraction takes place in addition to the periodic extractions that automatically occur one or more times per day for any Investments-enabled Item. If changes to investments are discovered after calling `/investments/refresh`, Plaid will fire webhooks: [`HOLDINGS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#holdings-default_update) if any new holdings are detected, and [`INVESTMENTS_TRANSACTIONS: DEFAULT_UPDATE`](https://plaid.com/docs/api/products/investments/#investments_transactions-default_update) if any new investment transactions are detected. This webhook will typically not fire in the Sandbox environment, due to the lack of dynamic investment transactions and holdings data. To test this webhook in Sandbox, call `/sandbox/item/fire_webhook`. Updated holdings and investment transactions can be fetched by calling `/investments/holdings/get` and `/investments/transactions/get`. Note that the `/investments/refresh` endpoint is not supported by all institutions. If called on an Item from an institution that does not support this functionality, it will return a `PRODUCTS_NOT_SUPPORTED` error.\n\nAs this endpoint triggers a synchronous request for fresh data, latency may be higher than for other Plaid endpoints (typically less than 10 seconds, but occasionally up to 30 seconds or more); if you encounter errors, you may find it necessary to adjust your timeout period when making requests.\n\n`/investments/refresh` is offered as an add-on to Investments and has a separate [fee model](https://plaid.com/docs/account/billing/#per-request-flat-fee). To request access to this endpoint, submit a [product access request](https://dashboard.plaid.com/team/products) or contact your Plaid account manager.',
    })
    .input(InvestmentsRefreshRequestSchema)
    .output(InvestmentsRefreshResponseSchema),
  postInvestmentsAuthGet: oc
    .route({
      method: 'POST',
      path: '/investments/auth/get',
      tags: ['plaid'],
      summary: 'Get data needed to authorize an investments transfer',
      description:
        'The `/investments/auth/get` endpoint allows developers to receive user-authorized data to facilitate the transfer of holdings',
    })
    .input(InvestmentsAuthGetRequestSchema)
    .output(InvestmentsAuthGetResponseSchema),
  postProcessorTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/token/create',
      tags: ['plaid'],
      summary: 'Create processor token',
      description:
        "Used to create a token suitable for sending to one of Plaid's partners to enable integrations. To create a Stripe bank account token (`btok_...`), use `/processor/stripe/bank_account_token/create`. If using multiple processors, multiple different processor tokens can be created for a single access token. Once created, a processor token for a given Item can be modified by calling `/processor/token/permissions/set`. To revoke the processor's access, the entire Item must be deleted by calling `/item/remove`.",
    })
    .input(ProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema),
  postProcessorTokenPermissionsSet: oc
    .route({
      method: 'POST',
      path: '/processor/token/permissions/set',
      tags: ['plaid'],
      summary: "Control a processor's access to products",
      description:
        "Used to control a processor's access to products on the given processor token. By default, a processor will have access to all available products on the corresponding item. To restrict access to a particular set of products, call this endpoint with the desired products. To restore access to all available products, call this endpoint with an empty list. This endpoint can be called multiple times as your needs and your processor's needs change.",
    })
    .input(ProcessorTokenPermissionsSetRequestSchema)
    .output(ProcessorTokenPermissionsSetResponseSchema),
  postProcessorTokenPermissionsGet: oc
    .route({
      method: 'POST',
      path: '/processor/token/permissions/get',
      tags: ['plaid'],
      summary: "Get a processor token's product permissions",
      description:
        "Used to get a processor token's product permissions. The `products` field will be an empty list if the processor can access all available products.",
    })
    .input(ProcessorTokenPermissionsGetRequestSchema)
    .output(ProcessorTokenPermissionsGetResponseSchema),
  postProcessorTokenWebhookUpdate: oc
    .route({
      method: 'POST',
      path: '/processor/token/webhook/update',
      tags: ['plaid'],
      summary: "Update a processor token's webhook URL",
      description:
        'This endpoint allows you, the processor, to update the webhook URL associated with a processor token. This request triggers a `WEBHOOK_UPDATE_ACKNOWLEDGED` webhook to the newly specified webhook URL.',
    })
    .input(ProcessorTokenWebhookUpdateRequestSchema)
    .output(ProcessorTokenWebhookUpdateResponseSchema),
  postProcessorStripeBankAccountTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/stripe/bank_account_token/create',
      tags: ['plaid'],
      summary: 'Create Stripe bank account token',
      description:
        "\nUsed to create a token suitable for sending to Stripe to enable Plaid-Stripe integrations. For a detailed guide on integrating Stripe, see [Add Stripe to your app](https://plaid.com/docs/auth/partnerships/stripe/).\n\nNote that the Stripe bank account token is a one-time use token. To store bank account information for later use, you can use a Stripe customer object and create an associated bank account from the token, or you can use a Stripe Custom account and create an associated external bank account from the token. This bank account information should work indefinitely, unless the user's bank account information changes or they revoke Plaid's permissions to access their account. Stripe bank account information cannot be modified once the bank account token has been created. If you ever need to change the bank account details used by Stripe for a specific customer, have the user go through Link again and create a new bank account token from the new `access_token`.\n\nTo revoke a bank account token, the entire underlying access token must be revoked using `/item/remove`.",
    })
    .input(ProcessorStripeBankAccountTokenCreateRequestSchema)
    .output(ProcessorStripeBankAccountTokenCreateResponseSchema),
  postProcessorApexProcessorTokenCreate: oc
    .route({
      method: 'POST',
      path: '/processor/apex/processor_token/create',
      tags: ['plaid'],
      summary: 'Create Apex processor token',
      description:
        'Used to create a token suitable for sending to Apex to enable Plaid-Apex integrations.',
    })
    .input(ProcessorApexProcessorTokenCreateRequestSchema)
    .output(ProcessorTokenCreateResponseSchema),
  postItemImport: oc
    .route({
      method: 'POST',
      path: '/item/import',
      tags: ['plaid'],
      summary: 'Import Item',
      description:
        '`/item/import` creates an Item for one of your customers and returns an `access_token`, which the other Permissions Manager endpoints take in place of a customer identifier. You supply your own identifier for the customer as `user_auth.user_id`.\n\nThe endpoint is idempotent and the `access_token` it returns is long-lived: repeated calls for the same `user_auth.user_id` return the same token.\n\nUpon creating an Item via `/item/import`, Plaid will automatically begin an extraction of that Item through the data provider API endpoints you have already integrated.',
    })
    .input(ItemImportRequestSchema)
    .output(ItemImportResponseSchema),
  postLinkTokenCreate: oc
    .route({
      method: 'POST',
      path: '/link/token/create',
      tags: ['plaid'],
      summary: 'Create Link Token',
      description:
        'The `/link/token/create` endpoint creates a `link_token`, which is required as a parameter when initializing Link. Once Link has been initialized, it returns a `public_token`. For most Plaid products, the `public_token` is saved and exchanged for an `access_token` via `/item/public_token/exchange` as part of the main Link flow. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).\n\nA `link_token` generated by `/link/token/create` is also used to initialize other Link flows, such as the [update mode](https://plaid.com/docs/link/update-mode) flow for tokens with expired credentials, or the Identity Verification flow.',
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
        "The `/link/token/get` endpoint gets information about a Link session, including all callbacks fired during the session along with their metadata, including the public token. This endpoint is used with Link flows that don't provide a public token via frontend callbacks, such as the [Hosted Link flow](https://plaid.com/docs/link/hosted-link/) and the [Multi-Item Link flow](https://plaid.com/docs/link/multi-item-link/). It also can be useful for debugging purposes.\n\nBy default, this endpoint will only return complete event data for Hosted Link sessions. To use `/link/token/get` to retrieve event data for non-Hosted-Link sessions, contact your account manager to request that your account be enabled for Link events. If you do not have an account manager, you can submit this request via a support ticket. Enablement for Link events will also cause you to receive additional webhooks related to Link events, such as the `SESSION_FINISHED` and `EVENTS` webhook.\n\nWhen called with a delegated OAuth access token, this endpoint returns a reduced view of the session for the delegate. Only `link_token`, `created_at`, `expiration`, and each session's `link_session_id`, `started_at`, `finished_at`, and `results.item_add_results[].public_token` are populated; `public_token` holds the delegate's own `delegated-public-` token, never the customer's public token. All other fields are withheld and carry no information about the session: arrays such as `metadata.initial_products` and `item_add_results[].accounts` are empty, fields such as `metadata.webhook` and `item_add_results[].institution` are `null`, and `user_id`, `events`, `on_success`, `on_exit`, and `exit` are omitted. A delegated public token can be retrieved for 30 minutes after it is created. Item adds whose delegated public token is no longer available are omitted from `item_add_results`, and if none remain the request fails with `INVALID_LINK_TOKEN`; start a new Link session to continue.",
    })
    .input(LinkTokenGetRequestSchema)
    .output(LinkTokenGetResponseSchema),
  postLinkOauthCorrelationIdExchange: oc
    .route({
      method: 'POST',
      path: '/link/oauth/correlation_id/exchange',
      tags: ['plaid'],
      summary: 'Exchange the Link Correlation ID for a Link Token',
      description:
        'Exchange an OAuth `link_correlation_id` for the corresponding `link_token`. The `link_correlation_id` is only available for `payment_initiation` products and is provided to the client via the OAuth `redirect_uri` as a query parameter.\nThe `link_correlation_id` is ephemeral and expires in a brief period, after which it can no longer be exchanged for the `link_token`.',
    })
    .input(LinkOAuthCorrelationIdExchangeRequestSchema)
    .output(LinkOAuthCorrelationIdExchangeResponseSchema),
  postSessionTokenCreate: oc
    .route({
      method: 'POST',
      path: '/session/token/create',
      tags: ['plaid'],
      summary: 'Create a Link token for Layer',
      description:
        '`/session/token/create` is used to create a Link token for Layer. The returned Link token is used as a parameter when initializing the Link SDK. For more details, see the [Link flow overview](https://plaid.com/docs/link/#link-flow-overview).',
    })
    .input(SessionTokenCreateRequestSchema)
    .output(SessionTokenCreateResponseSchema),
  postTransferGet: oc
    .route({
      method: 'POST',
      path: '/transfer/get',
      tags: ['plaid'],
      summary: 'Retrieve a transfer',
      description:
        'The `/transfer/get` endpoint fetches information about the transfer corresponding to the given `transfer_id` or `authorization_id`. One of `transfer_id` or `authorization_id` must be populated but not both.',
    })
    .input(TransferGetRequestSchema)
    .output(TransferGetResponseSchema),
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
  postBankTransferGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/get',
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve a bank transfer',
      description:
        'The `/bank_transfer/get` fetches information about the bank transfer corresponding to the given `bank_transfer_id`.',
      deprecated: true,
    })
    .input(BankTransferGetRequestSchema)
    .output(BankTransferGetResponseSchema),
  postTransferAuthorizationCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/authorization/create',
      tags: ['plaid'],
      summary: 'Create a transfer authorization',
      description:
        "Use the `/transfer/authorization/create` endpoint to authorize a transfer. This endpoint must be called prior to calling `/transfer/create`. The transfer authorization will expire if not used after one hour. (You can contact your account manager to change the default authorization lifetime.)\n\nThere are four possible outcomes to calling this endpoint:\n\n  - If the `authorization.decision` in the response is `declined`, the proposed transfer has failed the risk check and you cannot proceed with the transfer.\n\n  - If the `authorization.decision` is `user_action_required`, additional user input is needed, usually to fix a broken bank connection, before Plaid can properly assess the risk. You need to launch Link in update mode to complete the required user action. When calling `/link/token/create` to get a new Link token, instead of providing `access_token` in the request, you should set [`transfer.authorization_id`](https://plaid.com/docs/api/link/#link-token-create-request-transfer-authorization-id) as the `authorization.id`. After the Link flow is completed, you may re-attempt the authorization.\n\n  - If the `authorization.decision` is `approved`, and the `authorization.decision_rationale.code` is `null`, the transfer has passed the risk check and you can proceed to call `/transfer/create`.\n\n  - If the `authorization.decision` is `approved` and the `authorization.decision_rationale.code` is non-`null`, the risk check could not be run: you may proceed with the transfer, but should perform your own risk evaluation. For more details, see the response schema.\n\nIn Plaid's Sandbox environment the decisions will be returned as follows:\n\n  - To approve a transfer with `null` rationale code, make an authorization request with an `amount` less than the available balance in the account.\n\n  - To approve a transfer with the rationale code `MANUALLY_VERIFIED_ITEM`, create an Item in Link through the [Same-Day Micro-deposits flow](https://plaid.com/docs/auth/coverage/testing/#testing-same-day-micro-deposits).\n\n  - To get an authorization decision of `user_action_required`, [reset the login for an Item](https://plaid.com/docs/sandbox/#item_login_required).\n\n  - To decline a transfer with the rationale code `NSF`, the available balance on the account must be less than the authorization `amount`. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.\n\n  - To decline a transfer with the rationale code `RISK`, the available balance on the account must be exactly $0. See [Create Sandbox test data](https://plaid.com/docs/sandbox/user-custom/) for details on how to customize data in Sandbox.",
    })
    .input(TransferAuthorizationCreateRequestSchema)
    .output(TransferAuthorizationCreateResponseSchema),
  postTransferAuthorizationCancel: oc
    .route({
      method: 'POST',
      path: '/transfer/authorization/cancel',
      tags: ['plaid'],
      summary: 'Cancel a transfer authorization',
      description:
        'Use the `/transfer/authorization/cancel` endpoint to cancel a transfer authorization. A transfer authorization is eligible for cancellation if it has not yet been used to create a transfer.',
    })
    .input(TransferAuthorizationCancelRequestSchema)
    .output(TransferAuthorizationCancelResponseSchema),
  postTransferBalanceGet: oc
    .route({
      method: 'POST',
      path: '/transfer/balance/get',
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve a balance held with Plaid',
      description:
        '(Deprecated) Use the `/transfer/ledger/get` endpoint to view a balance held with Plaid.',
      deprecated: true,
    })
    .input(TransferBalanceGetRequestSchema)
    .output(TransferBalanceGetResponseSchema),
  postTransferCapabilitiesGet: oc
    .route({
      method: 'POST',
      path: '/transfer/capabilities/get',
      tags: ['plaid'],
      summary: 'Get RTP eligibility information of a transfer',
      description:
        'Use the `/transfer/capabilities/get` endpoint to determine the RTP eligibility information of an account to be used with Transfer. This endpoint works on all Transfer-capable Items, including those created by `/transfer/migrate_account`.',
    })
    .input(TransferCapabilitiesGetRequestSchema)
    .output(TransferCapabilitiesGetResponseSchema),
  postTransferConfigurationGet: oc
    .route({
      method: 'POST',
      path: '/transfer/configuration/get',
      tags: ['plaid'],
      summary: 'Get transfer product configuration',
      description:
        'Use the `/transfer/configuration/get` endpoint to view your transfer product configurations.',
    })
    .input(TransferConfigurationGetRequestSchema)
    .output(TransferConfigurationGetResponseSchema),
  postTransferLedgerGet: oc
    .route({
      method: 'POST',
      path: '/transfer/ledger/get',
      tags: ['plaid'],
      summary: 'Retrieve Plaid Ledger balance',
      description:
        'Use the `/transfer/ledger/get` endpoint to view a balance on the ledger held with Plaid.',
    })
    .input(TransferLedgerGetRequestSchema)
    .output(TransferLedgerGetResponseSchema),
  postTransferLedgerDistribute: oc
    .route({
      method: 'POST',
      path: '/transfer/ledger/distribute',
      tags: ['plaid'],
      summary: 'Move available balance between ledgers',
      description:
        "Use the `/transfer/ledger/distribute` endpoint to move available balance between ledgers, if you have multiple. If you're a platform, you can move funds between one of your ledgers and one of your customer's ledgers.",
    })
    .input(TransferLedgerDistributeRequestSchema)
    .output(TransferLedgerDistributeResponseSchema),
  postTransferLedgerDeposit: oc
    .route({
      method: 'POST',
      path: '/transfer/ledger/deposit',
      tags: ['plaid'],
      summary: 'Deposit funds into a Plaid Ledger balance',
      description:
        'Use the `/transfer/ledger/deposit` endpoint to deposit funds into Plaid Ledger.',
    })
    .input(TransferLedgerDepositRequestSchema)
    .output(TransferLedgerDepositResponseSchema),
  postTransferLedgerWithdraw: oc
    .route({
      method: 'POST',
      path: '/transfer/ledger/withdraw',
      tags: ['plaid'],
      summary: 'Withdraw funds from a Plaid Ledger balance',
      description:
        'Use the `/transfer/ledger/withdraw` endpoint to withdraw funds from a Plaid Ledger balance.',
    })
    .input(TransferLedgerWithdrawRequestSchema)
    .output(TransferLedgerWithdrawResponseSchema),
  postTransferOriginatorFundingAccountUpdate: oc
    .route({
      method: 'POST',
      path: '/transfer/originator/funding_account/update',
      tags: ['plaid'],
      summary: 'Update the funding account associated with the originator',
      description:
        'Use the `/transfer/originator/funding_account/update` endpoint to update the funding account associated with the originator.',
    })
    .input(TransferOriginatorFundingAccountUpdateRequestSchema)
    .output(TransferOriginatorFundingAccountUpdateResponseSchema),
  postTransferOriginatorFundingAccountCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/originator/funding_account/create',
      tags: ['plaid'],
      summary: 'Create a new funding account for an originator',
      description:
        'Use the `/transfer/originator/funding_account/create` endpoint to create a new funding account for the originator.',
    })
    .input(TransferOriginatorFundingAccountCreateRequestSchema)
    .output(TransferOriginatorFundingAccountCreateResponseSchema),
  postTransferMetricsGet: oc
    .route({
      method: 'POST',
      path: '/transfer/metrics/get',
      tags: ['plaid'],
      summary: 'Get transfer product usage metrics',
      description:
        'Use the `/transfer/metrics/get` endpoint to view your transfer product usage metrics.\n\nIn the Sandbox environment, this endpoint returns static placeholder values rather than metrics computed from your Sandbox transfer activity.',
    })
    .input(TransferMetricsGetRequestSchema)
    .output(TransferMetricsGetResponseSchema),
  postTransferCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/create',
      tags: ['plaid'],
      summary: 'Create a transfer',
      description:
        'Use the `/transfer/create` endpoint to initiate a new transfer. This endpoint is retryable and idempotent; if a transfer with the provided `authorization_id` has already been created, it will return the transfer details without creating a new transfer. A transfer may still be created if a 500 error is returned; to detect this scenario, use [Transfer events](https://plaid.com/docs/transfer/reconciling-transfers/).',
    })
    .input(TransferCreateRequestSchema)
    .output(TransferCreateResponseSchema),
  postTransferRecurringCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/create',
      tags: ['plaid'],
      summary: 'Create a recurring transfer',
      description:
        'Use the `/transfer/recurring/create` endpoint to initiate a new recurring transfer. This capability is not currently supported for Transfer UI or Transfer for Platforms (beta) customers.',
    })
    .input(TransferRecurringCreateRequestSchema)
    .output(TransferRecurringCreateResponseSchema),
  postBankTransferCreate: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/create',
      tags: ['plaid'],
      summary: '(Deprecated) Create a bank transfer',
      description: 'Use the `/bank_transfer/create` endpoint to initiate a new bank transfer.',
      deprecated: true,
    })
    .input(BankTransferCreateRequestSchema)
    .output(BankTransferCreateResponseSchema),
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
  postBankTransferList: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/list',
      tags: ['plaid'],
      summary: '(Deprecated) List bank transfers',
      description:
        'Use the `/bank_transfer/list` endpoint to see a list of all your bank transfers and their statuses. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired bank transfers.\n',
      deprecated: true,
    })
    .input(BankTransferListRequestSchema)
    .output(BankTransferListResponseSchema),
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
  postTransferRecurringCancel: oc
    .route({
      method: 'POST',
      path: '/transfer/recurring/cancel',
      tags: ['plaid'],
      summary: 'Cancel a recurring transfer.',
      description:
        "Use the `/transfer/recurring/cancel` endpoint to cancel a recurring transfer.  A scheduled transfer that hasn't been submitted to the bank will be cancelled.",
    })
    .input(TransferRecurringCancelRequestSchema)
    .output(TransferRecurringCancelResponseSchema),
  postBankTransferCancel: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/cancel',
      tags: ['plaid'],
      summary: '(Deprecated) Cancel a bank transfer',
      description:
        'Use the `/bank_transfer/cancel` endpoint to cancel a bank transfer.  A transfer is eligible for cancelation if the `cancellable` property returned by `/bank_transfer/get` is `true`.',
      deprecated: true,
    })
    .input(BankTransferCancelRequestSchema)
    .output(BankTransferCancelResponseSchema),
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
  postTransferLedgerEventList: oc
    .route({
      method: 'POST',
      path: '/transfer/ledger/event/list',
      tags: ['plaid'],
      summary: 'List transfer ledger events',
      description:
        'Use the `/transfer/ledger/event/list` endpoint to get a list of ledger events for a specific ledger based on specified filter criteria.',
    })
    .input(TransferLedgerEventListRequestSchema)
    .output(TransferLedgerEventListResponseSchema),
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
  postTransferEventSync: oc
    .route({
      method: 'POST',
      path: '/transfer/event/sync',
      tags: ['plaid'],
      summary: 'Sync transfer events',
      description:
        '`/transfer/event/sync` allows you to request up to the next 500 transfer events that happened after a specific `event_id`. Use the `/transfer/event/sync` endpoint to guarantee you have seen all transfer events.',
    })
    .input(TransferEventSyncRequestSchema)
    .output(TransferEventSyncResponseSchema),
  postBankTransferEventSync: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/event/sync',
      tags: ['plaid'],
      summary: 'Sync bank transfer events',
      description:
        '`/bank_transfer/event/sync` allows you to request up to the next 25 Plaid-initiated bank transfer events that happened after a specific `event_id`. When using Auth with micro-deposit verification enabled, this endpoint can be used to fetch status updates on ACH micro-deposits. For more details, see [micro-deposit events](https://plaid.com/docs/auth/coverage/microdeposit-events/).',
    })
    .input(BankTransferEventSyncRequestSchema)
    .output(BankTransferEventSyncResponseSchema),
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
  postBankTransferSweepGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/sweep/get',
      tags: ['plaid'],
      summary: '(Deprecated) Retrieve a sweep',
      description:
        'The `/bank_transfer/sweep/get` endpoint fetches information about the sweep corresponding to the given `sweep_id`.',
      deprecated: true,
    })
    .input(BankTransferSweepGetRequestSchema)
    .output(BankTransferSweepGetResponseSchema),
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
  postBankTransferSweepList: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/sweep/list',
      tags: ['plaid'],
      summary: '(Deprecated) List sweeps',
      description:
        'The `/bank_transfer/sweep/list` endpoint fetches information about the sweeps matching the given filters.',
      deprecated: true,
    })
    .input(BankTransferSweepListRequestSchema)
    .output(BankTransferSweepListResponseSchema),
  postBankTransferBalanceGet: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/balance/get',
      tags: ['plaid'],
      summary: '(Deprecated) Get balance of your Bank Transfer account',
      description:
        'Use the `/bank_transfer/balance/get` endpoint to see the available balance in your bank transfer account. Debit transfers increase this balance once their status is posted. Credit transfers decrease this balance when they are created.\n\nThe transactable balance shows the amount in your account that you are able to use for transfers, and is essentially your available balance minus your minimum balance.\n\nNote that this endpoint can only be used with FBO accounts, when using Bank Transfers in the Full Service configuration. It cannot be used on your own account when using Bank Transfers in the BTS Platform configuration.',
      deprecated: true,
    })
    .input(BankTransferBalanceGetRequestSchema)
    .output(BankTransferBalanceGetResponseSchema),
  postBankTransferMigrateAccount: oc
    .route({
      method: 'POST',
      path: '/bank_transfer/migrate_account',
      tags: ['plaid'],
      summary: '(Deprecated) Migrate account into Bank Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/bank_transfer/migrate_account` endpoint to migrate known account and routing numbers to Plaid Items.  Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Bank Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/bank_transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager.',
      deprecated: true,
    })
    .input(BankTransferMigrateAccountRequestSchema)
    .output(BankTransferMigrateAccountResponseSchema),
  postTransferMigrateAccount: oc
    .route({
      method: 'POST',
      path: '/transfer/migrate_account',
      tags: ['plaid'],
      summary: 'Migrate account into Transfers',
      description:
        'As an alternative to adding Items via Link, you can also use the `/transfer/migrate_account` endpoint to migrate previously-verified account and routing numbers to Plaid Items. This endpoint is also required when adding an Item for use with wire transfers; if you intend to create wire transfers on this account, you must provide `wire_routing_number`. Note that Items created in this way are not compatible with endpoints for other products, such as `/accounts/balance/get`, and can only be used with Transfer endpoints.  If you require access to other endpoints, create the Item through Link instead.  Access to `/transfer/migrate_account` is not enabled by default; to obtain access, contact your Plaid account manager or [support](https://dashboard.plaid.com/support).',
    })
    .input(TransferMigrateAccountRequestSchema)
    .output(TransferMigrateAccountResponseSchema),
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
  postTransferRepaymentList: oc
    .route({
      method: 'POST',
      path: '/transfer/repayment/list',
      tags: ['plaid'],
      summary: 'Lists historical repayments',
      description:
        'The `/transfer/repayment/list` endpoint fetches repayments matching the given filters. Repayments are returned in reverse-chronological order (most recent first) starting at the given `start_date`.',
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
  postTransferPlatformRequirementSubmit: oc
    .route({
      method: 'POST',
      path: '/transfer/platform/requirement/submit',
      tags: ['plaid'],
      summary: 'Submit additional onboarding information on behalf of an originator',
      description:
        'Use the `/transfer/platform/requirement/submit` endpoint to submit additional onboarding information that is needed by Plaid to approve or decline the originator. See [Requirement type schema documentation](https://docs.google.com/document/d/1NEQkTD0sVK50iAQi6xHigrexDUxZ4QxXqSEfV_FFTiU/) for a list of requirement types and possible values.',
    })
    .input(TransferPlatformRequirementSubmitRequestSchema)
    .output(TransferPlatformRequirementSubmitResponseSchema),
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
  postTransferQuestionnaireCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/questionnaire/create',
      tags: ['plaid'],
      summary: 'Generate a Plaid-hosted onboarding UI URL.',
      description:
        "The `/transfer/questionnaire/create` endpoint generates a Plaid-hosted onboarding UI URL. Redirect the originator to this URL to provide their due diligence information and agree to Plaid's terms for ACH money movement.",
    })
    .input(TransferQuestionnaireCreateRequestSchema)
    .output(TransferQuestionnaireCreateResponseSchema),
  postTransferDiligenceSubmit: oc
    .route({
      method: 'POST',
      path: '/transfer/diligence/submit',
      tags: ['plaid'],
      summary: 'Submit transfer diligence on behalf of the originator',
      description:
        'Use the `/transfer/diligence/submit` endpoint to submit transfer diligence on behalf of the originator (i.e., the end customer).',
    })
    .input(TransferDiligenceSubmitRequestSchema)
    .output(TransferDiligenceSubmitResponseSchema),
  postTransferDiligenceDocumentUpload: oc
    .route({
      method: 'POST',
      path: '/transfer/diligence/document/upload',
      tags: ['plaid'],
      summary: 'Upload transfer diligence document on behalf of the originator',
      description:
        "Third-party sender customers can use the `/transfer/diligence/document/upload` endpoint to upload a document on behalf of their end customer (i.e. originator) to Plaid. You'll need to send a request of type `multipart/form-data`.\nYou must provide the `client_id` in the `PLAID-CLIENT-ID` header and `secret` in the `PLAID-SECRET` header.",
    })
    .input(TransferDiligenceDocumentUploadRequestSchema)
    .output(TransferDiligenceDocumentUploadResponseSchema),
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
  postTransferRefundCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/refund/create',
      tags: ['plaid'],
      summary: 'Create a refund',
      description:
        "Use the `/transfer/refund/create` endpoint to create a refund for a transfer. A transfer can be refunded if the transfer was initiated in the past 180 days.\n\nRefunds come out of the available balance of the ledger used for the original debit transfer. If there are not enough funds in the available balance to cover the refund amount, the refund will be rejected. Plaid does not impose a hold time before a refund can be created; you do not need to wait for the original transfer to settle.\n\nA refund can still be issued even if the Item's `access_token` is no longer valid (e.g. if the user revoked OAuth consent or the Item was deleted via `/item/remove`), as long as the account and routing number pair used to make the original transaction is still valid. A refund cannot be issued if the Item has an [invalidated TAN](https://plaid.com/docs/auth/#tokenized-account-numbers), which can occur at Chase or PNC.",
    })
    .input(TransferRefundCreateRequestSchema)
    .output(TransferRefundCreateResponseSchema),
  postTransferReturnRecover: oc
    .route({
      method: 'POST',
      path: '/transfer/return/recover',
      tags: ['plaid'],
      summary: 'Report a return recovery',
      description:
        'Use the `/transfer/return/recover` endpoint to notify Plaid that you have recovered some or all of the loss on a returned guaranteed transfer.\n\nRecovery can be reported in full or in parts; the sum of recovered amounts across calls cannot exceed the guaranteed amount of the original transfer.',
    })
    .input(TransferReturnRecoverRequestSchema)
    .output(TransferReturnRecoverResponseSchema),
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
  postTransferPlatformOriginatorCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/platform/originator/create',
      tags: ['plaid'],
      summary: 'Create an originator for Transfer for Platforms customers',
      description:
        "Use the `/transfer/platform/originator/create` endpoint to submit information about the originator you are onboarding, including the originator's agreement to the required legal terms.",
    })
    .input(TransferPlatformOriginatorCreateRequestSchema)
    .output(TransferPlatformOriginatorCreateResponseSchema),
  postTransferPlatformPersonCreate: oc
    .route({
      method: 'POST',
      path: '/transfer/platform/person/create',
      tags: ['plaid'],
      summary: 'Create a person associated with an originator',
      description:
        'Use the `/transfer/platform/person/create` endpoint to create a person associated with an originator (e.g. beneficial owner or control person) and optionally submit personal identification information for them.',
    })
    .input(TransferPlatformPersonCreateRequestSchema)
    .output(TransferPlatformPersonCreateResponseSchema),
  postSandboxBankTransferSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/bank_transfer/simulate',
      tags: ['plaid'],
      summary: '(Deprecated) Simulate a bank transfer event in Sandbox',
      description:
        'Use the `/sandbox/bank_transfer/simulate` endpoint to simulate a bank transfer event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/bank_transfer/event/sync` or `/bank_transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
      deprecated: true,
    })
    .input(SandboxBankTransferSimulateRequestSchema)
    .output(SandboxBankTransferSimulateResponseSchema),
  postSandboxTransferSweepSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/sweep/simulate',
      tags: ['plaid'],
      summary: 'Simulate creating a sweep',
      description:
        'Use the `/sandbox/transfer/sweep/simulate` endpoint to create a sweep and associated events in the Sandbox environment. Upon calling this endpoint, all transfers with a sweep status of `swept` will become `swept_settled`, all `posted` or `pending` transfers with a sweep status of `unswept` will become `swept`, and all `returned` transfers with a sweep status of `swept` will become `return_swept`.',
    })
    .input(SandboxTransferSweepSimulateRequestSchema)
    .output(SandboxTransferSweepSimulateResponseSchema),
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
  postSandboxTransferRefundSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/refund/simulate',
      tags: ['plaid'],
      summary: 'Simulate a refund event in Sandbox',
      description:
        'Use the `/sandbox/transfer/refund/simulate` endpoint to simulate a refund event in the Sandbox environment.  Note that while an event will be simulated and will appear when using endpoints such as `/transfer/event/sync` or `/transfer/event/list`, no transactions will actually take place and funds will not move between accounts, even within the Sandbox.',
    })
    .input(SandboxTransferRefundSimulateRequestSchema)
    .output(SandboxTransferRefundSimulateResponseSchema),
  postSandboxTransferLedgerSimulateAvailable: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/ledger/simulate_available',
      tags: ['plaid'],
      summary: 'Simulate converting pending balance to available balance',
      description:
        'Use the `/sandbox/transfer/ledger/simulate_available` endpoint to simulate converting pending balance to available balance for all originators in the Sandbox environment.',
    })
    .input(SandboxTransferLedgerSimulateAvailableRequestSchema)
    .output(SandboxTransferLedgerSimulateAvailableResponseSchema),
  postSandboxTransferLedgerDepositSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/ledger/deposit/simulate',
      tags: ['plaid'],
      summary: 'Simulate a ledger deposit event in Sandbox',
      description:
        'Use the `/sandbox/transfer/ledger/deposit/simulate` endpoint to simulate a ledger deposit event in the Sandbox environment.',
    })
    .input(SandboxTransferLedgerDepositSimulateRequestSchema)
    .output(SandboxTransferLedgerDepositSimulateResponseSchema),
  postSandboxTransferLedgerWithdrawSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/ledger/withdraw/simulate',
      tags: ['plaid'],
      summary: 'Simulate a ledger withdraw event in Sandbox',
      description:
        'Use the `/sandbox/transfer/ledger/withdraw/simulate` endpoint to simulate a ledger withdraw event in the Sandbox environment.',
    })
    .input(SandboxTransferLedgerWithdrawSimulateRequestSchema)
    .output(SandboxTransferLedgerWithdrawSimulateResponseSchema),
  postSandboxTransferFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/fire_webhook',
      tags: ['plaid'],
      summary: 'Manually fire a Transfer webhook',
      description:
        'Use the `/sandbox/transfer/fire_webhook` endpoint to manually trigger a `TRANSFER_EVENTS_UPDATE` webhook in the Sandbox environment.',
    })
    .input(SandboxTransferFireWebhookRequestSchema)
    .output(SandboxTransferFireWebhookResponseSchema),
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
  postSandboxTransferTestClockAdvance: oc
    .route({
      method: 'POST',
      path: '/sandbox/transfer/test_clock/advance',
      tags: ['plaid'],
      summary: 'Advance a test clock',
      description:
        'Use the `/sandbox/transfer/test_clock/advance` endpoint to advance a `test_clock` in the Sandbox environment.\n\nA test clock object represents an independent timeline and has a `virtual_time` field indicating the current timestamp of the timeline. A test clock can be advanced by incrementing `virtual_time`, but may never go back to a lower `virtual_time`.\n\nIf a test clock is advanced, we will simulate the changes that ought to occur during the time that elapsed.\n\nFor example, a client creates a weekly recurring transfer with a test clock set at t. When the client advances the test clock by setting `virtual_time` = t + 15 days, 2 new originations should be created, along with the webhook events.\n\nThe advancement of the test clock from its current `virtual_time` should be limited such that there are no more than 20 originations resulting from the advance operation on each `recurring_transfer` associated with the `test_clock`.\n\nFor example, if the recurring transfer associated with this test clock originates once every 4 weeks, you can advance the `virtual_time` up to 80 weeks on each API call.',
    })
    .input(SandboxTransferTestClockAdvanceRequestSchema)
    .output(SandboxTransferTestClockAdvanceResponseSchema),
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
        'Use the `/sandbox/transfer/test_clock/list` endpoint to see a list of all your test clocks in the Sandbox environment, by descending `virtual_time`. Results are paginated; use the `count` and `offset` query parameters to retrieve the desired test clocks.',
    })
    .input(SandboxTransferTestClockListRequestSchema)
    .output(SandboxTransferTestClockListResponseSchema),
  postSandboxPaymentProfileResetLogin: oc
    .route({
      method: 'POST',
      path: '/sandbox/payment_profile/reset_login',
      tags: ['plaid'],
      summary: 'Reset the login of a Payment Profile',
      description:
        '`/sandbox/payment_profile/reset_login` forces a Payment Profile into a state where the login is no longer valid. This makes it easy to test update mode for Payment Profile in the Sandbox environment.\n\n After calling `/sandbox/payment_profile/reset_login`, calls to the `/transfer/authorization/create` with the Payment Profile will result in a `decision_rationale` `PAYMENT_PROFILE_LOGIN_REQUIRED`. You can then use update mode for Payment Profile to restore it into a good state.\n\n In order to invoke this endpoint, you must first [create a Payment Profile](https://plaid.com/docs/transfer/add-to-app/#create-a-payment-profile-optional) and [go through the Link flow](https://plaid.com/docs/transfer/add-to-app/#create-a-link-token).',
      deprecated: true,
    })
    .input(SandboxPaymentProfileResetLoginRequestSchema)
    .output(SandboxPaymentProfileResetLoginResponseSchema),
  postSandboxPaymentSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/payment/simulate',
      tags: ['plaid'],
      summary: 'Simulate a payment event in Sandbox',
      description:
        'Use the `/sandbox/payment/simulate` endpoint to simulate various payment events in the Sandbox environment. This endpoint will trigger the corresponding payment status webhook.',
    })
    .input(SandboxPaymentSimulateRequestSchema)
    .output(SandboxPaymentSimulateResponseSchema),
  postEmployersSearch: oc
    .route({
      method: 'POST',
      path: '/employers/search',
      tags: ['plaid'],
      summary: '(Deprecated) Search employer database',
      description:
        "`/employers/search` allows you the ability to search Plaid's database of known employers, for use with Deposit Switch. You can use this endpoint to look up a user's employer in order to confirm that they are supported. Users with non-supported employers can then be routed out of the Deposit Switch flow.\n\nThe data in the employer database is currently limited. As the Deposit Switch and Income products progress through their respective beta periods, more employers are being regularly added. Because the employer database is frequently updated, we recommend that you do not cache or store data from this endpoint for more than a day.",
      deprecated: true,
    })
    .input(EmployersSearchRequestSchema)
    .output(EmployersSearchResponseSchema),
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
  postIncomeVerificationDocumentsDownload: oc
    .route({
      method: 'POST',
      path: '/income/verification/documents/download',
      tags: ['plaid'],
      summary: '(Deprecated) Download the original documents used for income verification',
      description:
        '`/income/verification/documents/download` provides the ability to download the source documents associated with the verification.\n\nIf Document Income was used, the documents will be those the user provided in Link. For Payroll Income, the most recent files available for download from the payroll provider will be available from this endpoint.\n\nThe response to `/income/verification/documents/download` is a ZIP file in binary data. If a `document_id` is passed, a single document will be contained in this file.\nIf not, the response will contain all documents associated with the verification.\n\nThe `request_id` is returned in the `Plaid-Request-ID` header.',
      deprecated: true,
      successDescription:
        'A ZIP file containing source documents(s) used as the basis for income verification.',
    })
    .input(IncomeVerificationDocumentsDownloadRequestSchema),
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
  postCreditAuditCopyTokenCreate: oc
    .route({
      method: 'POST',
      path: '/credit/audit_copy_token/create',
      tags: ['plaid'],
      summary: 'Create Asset or Income Report Audit Copy Token',
      description:
        "Plaid can create an Audit Copy token of an Asset Report and/or Income Report to share with a participating Government-Sponsored Enterprise (GSE) if you participate in Fannie Mae's Day 1 Certainty™ program or utilize Freddie Mac's Loan Product Advisor® (LPA®) Asset and Income Modeler (AIM). An Audit Copy token contains the same underlying data as the Asset Report and/or Income Report (result of `/credit/payroll_income/get`).\n\nUse the `/credit/audit_copy_token/create` endpoint to create an `audit_copy_token` and then pass that token to the GSE who needs access.",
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
  postCreditAssetReportFreddieMacGet: oc
    .route({
      method: 'POST',
      path: '/credit/asset_report/freddie_mac/get',
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format. Only Freddie Mac can use this endpoint.',
      description:
        "The `/credit/asset_report/freddie_mac/get` endpoint retrieves the Asset Report in Freddie Mac's JSON format.",
    })
    .input(AssetReportFreddieGetRequestSchema)
    .output(AssetReportFreddieGetResponseSchema),
  postCreditFreddieMacReportsGet: oc
    .route({
      method: 'POST',
      path: '/credit/freddie_mac/reports/get',
      tags: ['plaid'],
      summary:
        'Retrieve an Asset Report with Freddie Mac format (aka VOA - Verification Of Assets), and a Verification Of Employment (VOE) report if this one is available. Only Freddie Mac can use this endpoint.',
      description:
        'The `/credit/freddie_mac/reports/get` endpoint retrieves the Verification of Assets and Verification of Employment reports.',
    })
    .input(CreditFreddieMacReportsGetRequestSchema)
    .output(CreditFreddieMacReportsGetResponseSchema),
  postBetaCreditV1BankEmploymentGet: oc
    .route({
      method: 'POST',
      path: '/beta/credit/v1/bank_employment/get',
      tags: ['plaid'],
      summary: 'Retrieve information from the bank accounts used for employment verification',
      description:
        '`/beta/credit/v1/bank_employment/get` returns the employment report(s) derived from bank transaction data for a specified user.',
    })
    .input(CreditBankEmploymentGetRequestSchema)
    .output(CreditBankEmploymentGetResponseSchema),
  postCreditBankIncomeGet: oc
    .route({
      method: 'POST',
      path: '/credit/bank_income/get',
      tags: ['plaid'],
      summary: 'Retrieve information from the bank accounts used for income verification',
      description:
        '`/credit/bank_income/get` returns the bank income report(s) for a specified user. A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link). To return older reports, use the `options.count` field.',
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
        '`/credit/bank_income/pdf/get` returns the most recent bank income report for a specified user in PDF format.  A single report corresponds to all institutions linked in a single Link session. To include multiple institutions in a single report, use [Multi-Item Link](https://plaid.com/docs/link/multi-item-link).',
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
        "`/credit/bank_income/refresh` is deprecated. The backend implementation was removed (returns an `Unimplemented` error at runtime), and the endpoint is no longer part of the documented API surface. To refresh Bank Income data for an existing user, send the user through Link's update mode so they can confirm their income sources. For a fully backend refresh, migrate to CRA Income Insights and call `/cra/check_report/create`.",
      deprecated: true,
    })
    .input(CreditBankIncomeRefreshRequestSchema)
    .output(CreditBankIncomeRefreshResponseSchema),
  postCreditBankIncomeWebhookUpdate: oc
    .route({
      method: 'POST',
      path: '/credit/bank_income/webhook/update',
      tags: ['plaid'],
      summary: "Subscribe and unsubscribe to proactive notifications for a user's income profile",
      description:
        '`/credit/bank_income/webhook/update` is deprecated and no longer available; requests return an `INVALID_REQUEST` error with code `NOT_FOUND`.',
      deprecated: true,
    })
    .input(CreditBankIncomeWebhookUpdateRequestSchema)
    .output(CreditBankIncomeWebhookUpdateResponseSchema),
  postCreditPayrollIncomeParsingConfigUpdate: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/parsing_config/update',
      tags: ['plaid'],
      summary: 'Update the parsing configuration for a document income verification',
      description:
        '`/credit/payroll_income/parsing_config/update` updates the parsing configuration for a document income verification.',
    })
    .input(CreditPayrollIncomeParsingConfigUpdateRequestSchema)
    .output(CreditPayrollIncomeParsingConfigUpdateResponseSchema),
  postCreditBankStatementsUploadsGet: oc
    .route({
      method: 'POST',
      path: '/credit/bank_statements/uploads/get',
      tags: ['plaid'],
      summary: "Retrieve data for a user's uploaded bank statements",
      description:
        '`/credit/bank_statements/uploads/get` returns parsed data from bank statements uploaded by users as part of the Document Income flow. If your account is not enabled for Document Parsing, contact your account manager to request access.',
    })
    .input(CreditBankStatementsUploadsGetRequestSchema)
    .output(CreditBankStatementsUploadsGetResponseSchema),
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
  postCreditPayrollIncomeRiskSignalsGet: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/risk_signals/get',
      tags: ['plaid'],
      summary: "Retrieve fraud insights for a user's manually uploaded document(s).",
      description:
        '`/credit/payroll_income/risk_signals/get` can be used as part of the Document Income flow to assess a user-uploaded document for signs of potential fraud or tampering. It returns a risk score for each uploaded document that indicates the likelihood of the document being fraudulent, in addition to details on the individual risk signals contributing to the score.\n\nTo trigger risk signal generation for an Item, call `/link/token/create` with `parsing_config` set to include `risk_signals`, or call `/credit/payroll_income/parsing_config/update`. Once risk signal generation has been triggered, `/credit/payroll_income/risk_signals/get` can be called at any time after the `INCOME_VERIFICATION_RISK_SIGNALS` webhook has been fired.\n\n`/credit/payroll_income/risk_signals/get` is offered as an add-on to Document Income and is billed separately. To request access to this endpoint, submit a product access request or contact your Plaid account manager.',
    })
    .input(CreditPayrollIncomeRiskSignalsGetRequestSchema)
    .output(CreditPayrollIncomeRiskSignalsGetResponseSchema),
  postCreditPayrollIncomePrecheck: oc
    .route({
      method: 'POST',
      path: '/credit/payroll_income/precheck',
      tags: ['plaid'],
      summary: 'Check income verification eligibility and optimize conversion',
      description:
        '`/credit/payroll_income/precheck` is an optional endpoint that can be called before initializing a Link session for income verification. It evaluates whether a given user is supportable by digital income verification. If the user is eligible for digital verification, that information will be associated with the user token, and in this way will generate a Link UI optimized for the end user and their specific employer. If the user cannot be confirmed as eligible, the user can still use the income verification flow, but they may be required to manually upload a paystub to verify their income.\n\nWhile all request fields are optional, providing `employer` data will increase the chance of receiving a useful result.\n\nWhen testing in Sandbox, you can control the results by providing special test values in the `access_tokens` field. `access_good` and `access_bad` will result in `HIGH` and `LOW` confidence values, respectively. Any other valid Sandbox access token will result in `UNKNOWN` confidence; other strings return an `INVALID_ACCESS_TOKEN` error.',
      deprecated: true,
    })
    .input(CreditPayrollIncomePrecheckRequestSchema)
    .output(CreditPayrollIncomePrecheckResponseSchema),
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
      summary: 'Create a relay token to share an Asset Report with a partner client',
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
      summary: 'Retrieve the reports associated with a relay token that was shared with you',
      description:
        '`/credit/relay/get` allows third parties to receive a report that was shared with them, using a `relay_token` that was created by the report owner.',
    })
    .input(CreditRelayGetRequestSchema)
    .output(AssetReportGetResponseSchema),
  postCreditRelayPdfGet: oc
    .route({
      method: 'POST',
      path: '/credit/relay/pdf/get',
      tags: ['plaid'],
      summary:
        'Retrieve the PDF reports associated with a relay token that was shared with you (beta)',
      description:
        '`/credit/relay/pdf/get` allows third parties to receive a PDF report that was shared with them, using a `relay_token` that was created by the report owner.\n\nThe `/credit/relay/pdf/get` endpoint retrieves the Asset Report in PDF format. Before calling `/credit/relay/pdf/get`, you must first create the Asset Report using `/credit/relay/create` and then wait for the [`PRODUCT_READY`](https://plaid.com/docs/api/products/assets/#product_ready) webhook to fire, indicating that the Report is ready to be retrieved.\n\nThe response to `/credit/relay/pdf/get` is the PDF binary data. The `request_id` is returned in the `Plaid-Request-ID` header.\n\n[View a sample PDF Asset Report](https://plaid.com/documents/sample-asset-report.pdf).',
      successDescription: 'A PDF of the Asset Report',
    })
    .input(CreditRelayPDFGetRequestSchema),
  postCreditRelayRefresh: oc
    .route({
      method: 'POST',
      path: '/credit/relay/refresh',
      tags: ['plaid'],
      summary: 'Refresh a report of a relay token',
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
      summary: 'Remove relay token',
      description:
        'The `/credit/relay/remove` endpoint allows you to invalidate a `relay_token`. The third party holding the token will no longer be able to access or refresh the reports which the `relay_token` gives access to. The original report, associated Items, and other relay tokens that provide access to the same report are not affected and will remain accessible after removing the given `relay_token`.',
    })
    .input(CreditRelayRemoveRequestSchema)
    .output(CreditRelayRemoveResponseSchema),
  postSandboxBankTransferFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/bank_transfer/fire_webhook',
      tags: ['plaid'],
      summary: '(Deprecated) Manually fire a Bank Transfer webhook',
      description:
        'Use the `/sandbox/bank_transfer/fire_webhook` endpoint to manually trigger a Bank Transfers webhook in the Sandbox environment.',
      deprecated: true,
    })
    .input(SandboxBankTransferFireWebhookRequestSchema)
    .output(SandboxBankTransferFireWebhookResponseSchema),
  postSandboxIncomeFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/income/fire_webhook',
      tags: ['plaid'],
      summary: 'Manually fire an Income webhook',
      description:
        'Use the `/sandbox/income/fire_webhook` endpoint to manually trigger a Payroll or Document Income webhook in the Sandbox environment.',
    })
    .input(SandboxIncomeFireWebhookRequestSchema)
    .output(SandboxIncomeFireWebhookResponseSchema),
  postSandboxBankIncomeFireWebhook: oc
    .route({
      method: 'POST',
      path: '/sandbox/bank_income/fire_webhook',
      tags: ['plaid'],
      summary: '(Deprecated) Manually fire a Bank Income webhook in Sandbox',
      description:
        'Use the `/sandbox/bank_income/fire_webhook` endpoint to manually trigger a Bank Income webhook in the Sandbox environment.',
      deprecated: true,
    })
    .input(SandboxBankIncomeFireWebhookRequestSchema)
    .output(SandboxBankIncomeFireWebhookResponseSchema),
  postSandboxCraCashflowUpdatesUpdate: oc
    .route({
      method: 'POST',
      path: '/sandbox/cra/cashflow_updates/update',
      tags: ['plaid'],
      summary: 'Trigger an update for Cash Flow Updates',
      description:
        'Use the `/sandbox/cra/cashflow_updates/update` endpoint to manually trigger an update for the legacy Cash Flow Updates product in the Sandbox environment. To simulate a report generation for a CRA Servicing subscription, use `/sandbox/cra/servicing/simulate`.',
    })
    .input(SandboxCraCashflowUpdatesUpdateRequestSchema)
    .output(SandboxCraCashflowUpdatesUpdateResponseSchema),
  postSandboxCraServicingSimulate: oc
    .route({
      method: 'POST',
      path: '/sandbox/cra/servicing/simulate',
      tags: ['plaid'],
      summary: 'Simulate a CRA Servicing report',
      description:
        'Use the `/sandbox/cra/servicing/simulate` endpoint to synchronously seed a CRA Servicing report in the Sandbox environment and return a `report_id` that can be fetched via `/cra/check_report/base_report/get` or `/cra/check_report/income_insights/get`. This endpoint also fires a `CRA_REPORT_UPDATED` webhook, mirroring the notification a live subscription would emit.',
    })
    .input(SandboxCraServicingSimulateRequestSchema)
    .output(SandboxCraServicingSimulateResponseSchema),
  postSandboxOauthSelectAccounts: oc
    .route({
      method: 'POST',
      path: '/sandbox/oauth/select_accounts',
      tags: ['plaid'],
      summary: 'Save the selected accounts when connecting to the Platypus OAuth institution',
      description: 'Save the selected accounts when connecting to the Platypus OAuth institution',
    })
    .input(SandboxOauthSelectAccountsRequestSchema)
    .output(SandboxOauthSelectAccountsResponseSchema),
  postSignalEvaluate: oc
    .route({
      method: 'POST',
      path: '/signal/evaluate',
      tags: ['plaid'],
      summary: 'Evaluate a planned ACH transaction',
      description:
        'Use `/signal/evaluate` to evaluate a planned ACH transaction to get a return risk assessment and additional risk signals.\n\nBefore using `/signal/evaluate`, you must first [create a ruleset](https://plaid.com/docs/signal/signal-rules/) in the Dashboard under [**Signal->Rules**](https://dashboard.plaid.com/signal/risk-profiles).\n\n`/signal/evaluate` can be used with either Signal Transaction Scores or the Balance product. Which product is used will be determined by the `ruleset_key` that you provide. For more details, see [Signal Rules](https://plaid.com/docs/signal/signal-rules/).\n\nNote: This request may have higher latency when using a Balance-only ruleset. This is because Plaid must communicate directly with the institution to request data. Balance-only rulesets may have latency of up to 30 seconds or more; if you encounter errors, you may find it necessary to adjust your timeout period when making requests.',
    })
    .input(SignalEvaluateRequestSchema)
    .output(SignalEvaluateResponseSchema),
  postSignalSchedule: oc
    .route({
      method: 'POST',
      path: '/signal/schedule',
      tags: ['plaid'],
      summary: 'Schedule a planned ACH transaction',
      description: 'Use `/signal/schedule` to schedule a planned ACH transaction.',
    })
    .input(SignalScheduleRequestSchema)
    .output(SignalScheduleResponseSchema),
  postSignalDecisionReport: oc
    .route({
      method: 'POST',
      path: '/signal/decision/report',
      tags: ['plaid'],
      summary: 'Report whether you initiated an ACH transaction',
      description:
        "After you call `/signal/evaluate`, Plaid will normally infer the outcome from your Signal Rules. However, if you are not using Signal Rules, if the Signal Rules outcome was `REVIEW`, or if you take a different action than the one determined by the Signal Rules, you will need to call `/signal/decision/report`. This helps improve Signal Transaction Score accuracy for your account and is necessary for proper functioning of the rule performance and rule tuning capabilities in the Dashboard. If your effective decision changes after calling `/signal/decision/report` (for example, you indicated that you accepted a transaction, but later on, your payment processor rejected it, so it was never initiated), call `/signal/decision/report` again for the transaction to correct Plaid's records.\n\nIf you are using Plaid Transfer as your payment processor, you also do not need to call `/signal/decision/report`, as Plaid can infer outcomes from your Transfer activity.\n\nIf using a Balance-only ruleset, this endpoint will not impact scores (Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.",
    })
    .input(SignalDecisionReportRequestSchema)
    .output(SignalDecisionReportResponseSchema),
  postSignalReturnReport: oc
    .route({
      method: 'POST',
      path: '/signal/return/report',
      tags: ['plaid'],
      summary: 'Report a return for an ACH transaction',
      description:
        'Call the `/signal/return/report` endpoint to report a returned transaction that was previously sent to the `/signal/evaluate` endpoint. Your feedback will be used by the model to incorporate the latest risk trends into your scores and tune rule logic. If using a Balance-only ruleset, this endpoint will not impact scores (as Balance does not use scores), but is necessary to view accurate transaction outcomes and tune rule logic in the Dashboard.',
    })
    .input(SignalReturnReportRequestSchema)
    .output(SignalReturnReportResponseSchema),
  postSignalPrepare: oc
    .route({
      method: 'POST',
      path: '/signal/prepare',
      tags: ['plaid'],
      summary: 'Opt-in an Item to Signal Transaction Scores',
      description:
        'When an Item is not initialized with `signal`, call `/signal/prepare` to opt-in that Item to the data collection process used to develop a Signal Transaction Score. This should be done on Items where `signal` was added in the `additional_consented_products` array but not in the `products`, `optional_products`, or `required_if_supported_products` array. If `/signal/prepare` is skipped on an Item that is not initialized with `signal`, the initial call to `/signal/evaluate` on that Item will be less accurate, because Plaid will have access to less data for computing the Signal Transaction Score.\n\nIf your integration is purely Balance-only, this endpoint will have no effect, as Balance-only rulesets do not calculate a Signal Transaction Score.\n\nIf run on an Item that is already initialized with `signal`, this endpoint will return a 200 response and will not modify the Item.',
    })
    .input(SignalPrepareRequestSchema)
    .output(SignalPrepareResponseSchema),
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
  postBetaTransactionsRulesV1Create: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/rules/v1/create',
      tags: ['plaid'],
      summary: 'Create transaction category rule',
      description:
        "The `/beta/transactions/rules/v1/create` endpoint creates transaction categorization rules.\n\nRules will be applied on the Item's transactions returned in `/transactions/get` response.\n\nThe product is currently in beta. To request access, contact transactions-feedback@plaid.com.",
    })
    .input(TransactionsRulesCreateRequestSchema)
    .output(TransactionsRulesCreateResponseSchema),
  postBetaTransactionsRulesV1List: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/rules/v1/list',
      tags: ['plaid'],
      summary: 'Return a list of rules created for the end user.',
      description:
        'The `/beta/transactions/rules/v1/list` returns a list of transaction rules created for the end user specified by `client_user_id`.',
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
        'The `/beta/transactions/rules/v1/remove` endpoint is used to remove a transaction rule.',
    })
    .input(TransactionsRulesRemoveRequestSchema)
    .output(TransactionsRulesRemoveResponseSchema),
  postBetaTransactionsUserInsightsV1Get: oc
    .route({
      method: 'POST',
      path: '/beta/transactions/user_insights/v1/get',
      tags: ['plaid'],
      summary: 'Obtain user insights based on transactions sent through /transactions/enrich',
      description:
        'The `/beta/transactions/user_insights/v1/get` gets user insights for clients who have enriched data with `/transactions/enrich`.\n\nThe product is currently in beta.',
    })
    .input(TransactionsUserInsightsGetRequestSchema)
    .output(TransactionsUserInsightsGetResponseSchema),
  postBetaEwaReportV1Get: oc
    .route({
      method: 'POST',
      path: '/beta/ewa_report/v1/get',
      tags: ['plaid'],
      summary: 'Get EWA Score Report',
      description:
        'The `/beta/ewa_report/v1/get` endpoint provides an Earned Wage Access (EWA) score that quantifies the delinquency risk associated with a given item. The score is derived from a combination of cashflow patterns and network-based behavioral features.\n\nThe response returns a list of EWA scores, where each score corresponds to a potential advance amount range. These scores estimate the likelihood of repayment for advances within that range.\n\nScore range: 1-99\n\nInterpretation: Higher scores indicate a greater likelihood of repayment.\n\nThis endpoint enables clients to assess repayment risk and make data-driven decisions when determining eligibility or limits for earned wage advances.',
    })
    .input(BetaEwaReportV1GetRequestSchema)
    .output(BetaEwaReportV1GetResponseSchema),
  postBetaCashAdvanceIncomeInsightsV1Get: oc
    .route({
      method: 'POST',
      path: '/beta/cash_advance/income_insights/v1/get',
      tags: ['plaid'],
      summary: 'Get Cash Advance income insights',
      description:
        "The `/beta/cash_advance/income_insights/v1/get` endpoint returns a user's top income streams across all of the user's active Items, ranked by historical net monthly income and capped at three, along with the next payment date and amount of the highest-ranked stream.\n\nOnly USD income streams are returned. If some, but not all, of the user's Items could not be evaluated, the response is based on the remaining Items.",
    })
    .input(BetaCashAdvanceIncomeInsightsV1GetRequestSchema)
    .output(BetaCashAdvanceIncomeInsightsV1GetResponseSchema),
  postBetaIssuesV1Get: oc
    .route({
      method: 'POST',
      path: '/beta/issues/v1/get',
      tags: ['plaid'],
      summary: 'Get an issue',
      description: 'Retrieve the latest public details for a specific institution issue.',
    })
    .input(BetaIssuesV1GetRequestSchema)
    .output(BetaIssuesV1GetResponseSchema),
  postBetaIssuesV1List: oc
    .route({
      method: 'POST',
      path: '/beta/issues/v1/list',
      tags: ['plaid'],
      summary: 'List institution issues',
      description: 'Retrieve high-severity issues for an institution.',
    })
    .input(BetaIssuesV1ListRequestSchema)
    .output(BetaIssuesV1ListResponseSchema),
  postBetaIssuesV1Match: oc
    .route({
      method: 'POST',
      path: '/beta/issues/v1/match',
      tags: ['plaid'],
      summary: 'Match an Item to issues',
      description: 'Match a Plaid identifier to institution issues that affect it.',
    })
    .input(BetaIssuesV1MatchRequestSchema)
    .output(BetaIssuesV1MatchResponseSchema),
  postBetaIssuesV1Subscribe: oc
    .route({
      method: 'POST',
      path: '/beta/issues/v1/subscribe',
      tags: ['plaid'],
      summary: 'Subscribe to an issue',
      description:
        'Subscribe a webhook URL to resolution notifications for an institution issue. A client has a single subscription per issue, so subscribing again for the same issue overwrites the previously registered webhook URL.',
    })
    .input(BetaIssuesV1SubscribeRequestSchema)
    .output(BetaIssuesV1SubscribeResponseSchema),
  postBetaIssuesV1Unsubscribe: oc
    .route({
      method: 'POST',
      path: '/beta/issues/v1/unsubscribe',
      tags: ['plaid'],
      summary: 'Unsubscribe from an issue',
      description:
        "Remove the client's subscription to resolution notifications for an institution issue. This removes the client's single subscription for that issue, identified by the issue alone.",
    })
    .input(BetaIssuesV1UnsubscribeRequestSchema)
    .output(BetaIssuesV1UnsubscribeResponseSchema),
  postIssuesSearch: oc
    .route({
      method: 'POST',
      path: '/issues/search',
      tags: ['plaid'],
      summary: 'Search for an Issue',
      description:
        'Search for an issue associated with one of the following identifiers:  `item_id`, `link_session_id` or Link session `request_id`. This endpoint returns a list containing at most one issue. If no issues are associated with the provided identifier, `issues` is omitted. At least one of the identifiers must be provided to perform the search.',
    })
    .input(IssuesSearchRequestSchema)
    .output(IssuesSearchResponseSchema),
  postIssuesGet: oc
    .route({
      method: 'POST',
      path: '/issues/get',
      tags: ['plaid'],
      summary: 'Get an Issue',
      description:
        'Retrieve detailed information about a specific `Issue`. This endpoint returns a single `Issue` object.',
    })
    .input(IssuesGetRequestSchema)
    .output(IssuesGetResponseSchema),
  postIssuesSubscribe: oc
    .route({
      method: 'POST',
      path: '/issues/subscribe',
      tags: ['plaid'],
      summary: 'Subscribe to an Issue',
      description:
        'Allows a user to subscribe to updates on a specific `Issue` using a POST method. Subscribers will receive webhook notifications when the issue status changes, particularly when resolved.',
      successDescription: 'Subscription was successful',
    })
    .input(IssuesSubscribeRequestSchema)
    .output(IssuesSubscribeResponseSchema),
  postPaymentProfileCreate: oc
    .route({
      method: 'POST',
      path: '/payment_profile/create',
      tags: ['plaid'],
      summary: 'Create payment profile',
      description:
        'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
      deprecated: true,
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
      deprecated: true,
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
        "Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it's removed, it can no longer be used to create transfers.",
      deprecated: true,
    })
    .input(PaymentProfileRemoveRequestSchema)
    .output(PaymentProfileRemoveResponseSchema),
  postPartnerCustomerCreate: oc
    .route({
      method: 'POST',
      path: '/partner/customer/create',
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      description:
        'The `/partner/customer/create` endpoint is used by reseller partners to create end customers. To create end customers, it should be called in the Production environment only, even when creating Sandbox API keys. If called in the Sandbox environment, it will return a sample response, but no customer will be created and the API keys will not be valid.',
    })
    .input(PartnerCustomerCreateRequestSchema)
    .output(PartnerCustomerCreateResponseSchema),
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
  postPartnerCustomerEnable: oc
    .route({
      method: 'POST',
      path: '/partner/customer/enable',
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      description:
        'The `/partner/customer/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
    })
    .input(PartnerCustomerEnableRequestSchema)
    .output(PartnerCustomerEnableResponseSchema),
  postPartnerCustomerRemove: oc
    .route({
      method: 'POST',
      path: '/partner/customer/remove',
      tags: ['plaid'],
      summary: "Removes a Plaid reseller's end customer.",
      description:
        'The `/partner/customer/remove` endpoint is used by reseller partners to remove an end customer. Removing an end customer will remove it from view in the Plaid Dashboard and deactivate its API keys. This endpoint can only be used to remove an end customer that has not yet been enabled in full Production.',
    })
    .input(PartnerCustomerRemoveRequestSchema)
    .output(PartnerCustomerRemoveResponseSchema),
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
  postBetaPartnerCustomerV1Create: oc
    .route({
      method: 'POST',
      path: '/beta/partner/customer/v1/create',
      tags: ['plaid'],
      summary: 'Creates a new end customer for a Plaid reseller.',
      description:
        'The `/beta/partner/customer/v1/create` endpoint creates a new end customer record. You can provide as much information as you have available. If any required information is missing for the products you intend to use, it will be listed in the `requirements_due` field of the response.',
    })
    .input(BetaPartnerCustomerV1CreateRequestSchema)
    .output(BetaPartnerCustomerV1CreateResponseSchema),
  postBetaPartnerCustomerV1Get: oc
    .route({
      method: 'POST',
      path: '/beta/partner/customer/v1/get',
      tags: ['plaid'],
      summary: "Retrieves the details of a Plaid reseller's end customer.",
      description:
        'The `/beta/partner/customer/v1/get` endpoint is used by reseller partners to retrieve data about a single end customer.',
    })
    .input(BetaPartnerCustomerV1GetRequestSchema)
    .output(BetaPartnerCustomerV1GetResponseSchema),
  postBetaPartnerCustomerV1Update: oc
    .route({
      method: 'POST',
      path: '/beta/partner/customer/v1/update',
      tags: ['plaid'],
      summary: 'Updates an existing end customer.',
      description:
        'The `/beta/partner/customer/v1/update` endpoint updates an existing end customer record.',
    })
    .input(BetaPartnerCustomerV1UpdateRequestSchema)
    .output(BetaPartnerCustomerV1UpdateResponseSchema),
  postBetaPartnerCustomerV1Enable: oc
    .route({
      method: 'POST',
      path: '/beta/partner/customer/v1/enable',
      tags: ['plaid'],
      summary: "Enables a Plaid reseller's end customer in the Production environment.",
      description:
        'The `/beta/partner/customer/v1/enable` endpoint is used by reseller partners to enable an end customer in the full Production environment.',
    })
    .input(BetaPartnerCustomerV1EnableRequestSchema)
    .output(BetaPartnerCustomerV1EnableResponseSchema),
  postFdxNotifications: oc
    .route({
      method: 'POST',
      path: '/fdx/notifications',
      tags: ['plaid'],
      summary: 'Webhook receiver for fdx notifications',
      description: 'A generic webhook receiver endpoint for FDX Event Notifications',
    })
    .input(FDXNotificationSchema),
  getFdxRecipients: oc
    .route({
      method: 'GET',
      path: '/fdx/recipients',
      tags: ['plaid'],
      summary: 'Get Recipients',
      description:
        "Returns metadata for every recipient (application) your customers have connected to via Plaid's App Directory.",
    })
    .output(GetRecipientsResponseSchema),
  getFdxConsents: oc
    .route({
      method: 'GET',
      path: '/fdx/consents',
      tags: ['plaid'],
      summary: 'List FDX consent grants for a customer',
      description:
        'Returns zero or more consent grants associated with the given data provider customer, optionally filtered by status.',
    })
    .input(v.object({ customerId: v.string(), status: v.optional(FDXConsentGrantStatusSchema) }))
    .output(GetConsentsResponseSchema),
  getFdxConsentsConsentIdRevocation: oc
    .route({
      method: 'GET',
      path: '/fdx/consents/{consentId}/revocation',
      tags: ['plaid'],
      summary: 'Retrieve FDX consent grant revocation records',
      description: 'Returns the revocation history of a consent grant.',
    })
    .input(v.object({ consentId: v.string() }))
    .output(FDXConsentRevocationsSchema),
  putFdxConsentsConsentIdRevocation: oc
    .route({
      method: 'PUT',
      path: '/fdx/consents/{consentId}/revocation',
      tags: ['plaid'],
      summary: 'Revoke FDX consent grant',
      description:
        "Revokes a consent grant, ending the data recipient's ongoing access to the customer's data.",
      successStatus: 204,
    })
    .input(
      v.object({
        consentId: v.string(),
        initiator: FDXPartyTypeSchema,
        reason: FDXUpdateReasonSchema,
        otherReason: v.optional(
          v.pipe(
            v.string(),
            v.description('Additional information or description of an `OTHER` reason'),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("When the revocation was effected on the initiator's side"),
          ),
        ),
      }),
    ),
  getFdxConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/fdx/consents/{consentId}',
      tags: ['plaid'],
      summary: 'Get FDX consent grant',
      description: 'Returns a consent grant by its identifier.',
    })
    .input(v.object({ consentId: v.string() }))
    .output(FDXConsentGrantSchema),
  getFdxRecipientRecipientId: oc
    .route({
      method: 'GET',
      path: '/fdx/recipient/{recipientId}',
      tags: ['plaid'],
      summary: 'Get Recipient',
      description:
        'Returns metadata for a single recipient (application), identified by `recipientId`.',
    })
    .input(v.object({ recipientId: v.string() }))
    .output(GetRecipientResponseSchema),
}
