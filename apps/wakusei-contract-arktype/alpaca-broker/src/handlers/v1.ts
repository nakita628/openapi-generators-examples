import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Accounts = os.getV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Accounts = os.postV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountId = os.getV1AccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AccountsAccountId = os.patchV1AccountsAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdAchRelationships =
  os.getV1AccountsAccountIdAchRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdAchRelationships =
  os.postV1AccountsAccountIdAchRelationships.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId =
  os.deleteV1AccountsAccountIdAchRelationshipsAchRelationshipId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdActionsClose = os.postV1AccountsAccountIdActionsClose.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdCip = os.getV1AccountsAccountIdCip.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountsAccountIdCip = os.postV1AccountsAccountIdCip.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdDocuments = os.getV1AccountsAccountIdDocuments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdDocumentsDocumentIdDownload =
  os.getV1AccountsAccountIdDocumentsDocumentIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdDocumentsUpload =
  os.postV1AccountsAccountIdDocumentsUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdDocumentsW8benDocumentIdDownload =
  os.getV1AccountsAccountIdDocumentsW8benDocumentIdDownload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AccountsAccountIdOnfidoSdk = os.patchV1AccountsAccountIdOnfidoSdk.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdOnfidoSdkTokens =
  os.getV1AccountsAccountIdOnfidoSdkTokens.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdOptionsApproval =
  os.postV1AccountsAccountIdOptionsApproval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdRecipientBanks = os.getV1AccountsAccountIdRecipientBanks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountsAccountIdRecipientBanks =
  os.postV1AccountsAccountIdRecipientBanks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccountsAccountIdRecipientBanksBankId =
  os.deleteV1AccountsAccountIdRecipientBanksBankId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdTokenizationCallbackMint =
  os.postV1AccountsAccountIdTokenizationCallbackMint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdTokenizationCallbackRedeem =
  os.postV1AccountsAccountIdTokenizationCallbackRedeem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdTokenizationMint =
  os.postV1AccountsAccountIdTokenizationMint.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdTokenizationRequests =
  os.getV1AccountsAccountIdTokenizationRequests.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId =
  os.getV1AccountsAccountIdTokenizationRequestsTokenizationRequestId.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1AccountsAccountIdTokenizationRequestsByClientRequestId =
  os.getV1AccountsAccountIdTokenizationRequestsByClientRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId =
  os.getV1AccountsAccountIdTokenizationRequestsByIssuerRequestId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdTransfers = os.getV1AccountsAccountIdTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountsAccountIdTransfers = os.postV1AccountsAccountIdTransfers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AccountsAccountIdTransfersTransferId =
  os.deleteV1AccountsAccountIdTransfersTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdWallets = os.getV1AccountsAccountIdWallets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsAccountIdWalletsTransfers =
  os.getV1AccountsAccountIdWalletsTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdWalletsTransfers =
  os.postV1AccountsAccountIdWalletsTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdWalletsTransfersTransferId =
  os.getV1AccountsAccountIdWalletsTransfersTransferId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountIdWalletsWhitelists =
  os.getV1AccountsAccountIdWalletsWhitelists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsAccountIdWalletsWhitelists =
  os.postV1AccountsAccountIdWalletsWhitelists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId =
  os.deleteV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo =
  os.patchV1AccountsAccountIdWalletsWhitelistsWhitelistedAddressIdTravelRuleInfo.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1AccountsActivities = os.getV1AccountsActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsActivitiesActivityType = os.getV1AccountsActivitiesActivityType.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsIraExcessContributions = os.getV1AccountsIraExcessContributions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsOptionsApprovals = os.getV1AccountsOptionsApprovals.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountsPositions = os.getV1AccountsPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Agreements = os.postV1Agreements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Assets = os.getV1Assets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AssetsSymbolOrAssetId = os.getV1AssetsSymbolOrAssetId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AssetsEntryRequirements = os.getV1AssetsEntryRequirements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AssetsFixedIncomeUsCorporates = os.getV1AssetsFixedIncomeUsCorporates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AssetsFixedIncomeUsTreasuries = os.getV1AssetsFixedIncomeUsTreasuries.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Calendar = os.getV1Calendar.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CashInterestAprTiers = os.getV1CashInterestAprTiers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Clock = os.getV1Clock.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CorporateActionsAnnouncements = os.getV1CorporateActionsAnnouncements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CorporateActionsAnnouncementsId = os.getV1CorporateActionsAnnouncementsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CountryInfo = os.getV1CountryInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventsAccountsStatus = os.getV1EventsAccountsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EventsJournalsStatus = os.getV1EventsJournalsStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1EventsNta = os.getV1EventsNta.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EventsTransfersStatus = os.getV1EventsTransfersStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FpslAnalyticsAccountIdLoans = os.getV1FpslAnalyticsAccountIdLoans.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1FpslLoans = os.getV1FpslLoans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FpslTiers = os.getV1FpslTiers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InstantFunding = os.getV1InstantFunding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1InstantFunding = os.postV1InstantFunding.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InstantFundingInstantFundingId = os.getV1InstantFundingInstantFundingId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1InstantFundingInstantFundingId =
  os.deleteV1InstantFundingInstantFundingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InstantFundingLimits = os.getV1InstantFundingLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InstantFundingLimitsAccounts = os.getV1InstantFundingLimitsAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InstantFundingReports = os.getV1InstantFundingReports.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InstantFundingSettlements = os.getV1InstantFundingSettlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InstantFundingSettlements = os.postV1InstantFundingSettlements.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InstantFundingSettlementsSettlementId =
  os.getV1InstantFundingSettlementsSettlementId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Ipos = os.getV1Ipos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1IposOfferingReference = os.getV1IposOfferingReference.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1JitSettlements = os.getV1JitSettlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JitSettlements = os.postV1JitSettlements.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JitSettlementsSettlementId = os.getV1JitSettlementsSettlementId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Journals = os.getV1Journals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Journals = os.postV1Journals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JournalsJournalId = os.getV1JournalsJournalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1JournalsJournalId = os.deleteV1JournalsJournalId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JournalsBatch = os.postV1JournalsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1JournalsReverseBatch = os.postV1JournalsReverseBatch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OauthAuthorize = os.postV1OauthAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OauthClientsClientId = os.getV1OauthClientsClientId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OauthToken = os.postV1OauthToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OptionsContracts = os.getV1OptionsContracts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OptionsContractsSymbolOrId = os.getV1OptionsContractsSymbolOrId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RebalancingPortfolios = os.getV1RebalancingPortfolios.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RebalancingPortfolios = os.postV1RebalancingPortfolios.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RebalancingPortfoliosPortfolioId =
  os.getV1RebalancingPortfoliosPortfolioId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1RebalancingPortfoliosPortfolioId =
  os.deleteV1RebalancingPortfoliosPortfolioId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1RebalancingPortfoliosPortfolioId =
  os.patchV1RebalancingPortfoliosPortfolioId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RebalancingRuns = os.getV1RebalancingRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RebalancingRuns = os.postV1RebalancingRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RebalancingRunsRunId = os.getV1RebalancingRunsRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1RebalancingRunsRunId = os.deleteV1RebalancingRunsRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RebalancingSubscriptions = os.getV1RebalancingSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RebalancingSubscriptions = os.postV1RebalancingSubscriptions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RebalancingSubscriptionsSubscriptionId =
  os.getV1RebalancingSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1RebalancingSubscriptionsSubscriptionId =
  os.deleteV1RebalancingSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ReportingEodAggregatePositions = os.getV1ReportingEodAggregatePositions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReportingEodCashInterest = os.getV1ReportingEodCashInterest.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ReportingEodPositions = os.getV1ReportingEodPositions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TestingIncomingWires = os.postV1TestingIncomingWires.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TradingAccountsAccountIdAccount = os.getV1TradingAccountsAccountIdAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV1TradingAccountsAccountIdAccountConfigurations =
  os.patchV1TradingAccountsAccountIdAccountConfigurations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdAccountPortfolioHistory =
  os.getV1TradingAccountsAccountIdAccountPortfolioHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdLimits = os.getV1TradingAccountsAccountIdLimits.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TradingAccountsAccountIdOrders = os.getV1TradingAccountsAccountIdOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1TradingAccountsAccountIdOrders = os.postV1TradingAccountsAccountIdOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1TradingAccountsAccountIdOrders =
  os.deleteV1TradingAccountsAccountIdOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdOrdersOrderId =
  os.getV1TradingAccountsAccountIdOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TradingAccountsAccountIdOrdersOrderId =
  os.deleteV1TradingAccountsAccountIdOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1TradingAccountsAccountIdOrdersOrderId =
  os.patchV1TradingAccountsAccountIdOrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TradingAccountsAccountIdOrdersEstimation =
  os.postV1TradingAccountsAccountIdOrdersEstimation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdOrdersByClientOrderId =
  os.getV1TradingAccountsAccountIdOrdersByClientOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdPositions =
  os.getV1TradingAccountsAccountIdPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TradingAccountsAccountIdPositions =
  os.deleteV1TradingAccountsAccountIdPositions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdPositionsSymbolOrAssetId =
  os.getV1TradingAccountsAccountIdPositionsSymbolOrAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId =
  os.deleteV1TradingAccountsAccountIdPositionsSymbolOrAssetId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise =
  os.postV1TradingAccountsAccountIdPositionsSymbolOrContractIdDoNotExercise.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise =
  os.postV1TradingAccountsAccountIdPositionsSymbolOrContractIdExercise.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1TradingAccountsAccountIdWatchlists =
  os.getV1TradingAccountsAccountIdWatchlists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TradingAccountsAccountIdWatchlists =
  os.postV1TradingAccountsAccountIdWatchlists.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TradingAccountsAccountIdWatchlistsWatchlistId =
  os.getV1TradingAccountsAccountIdWatchlistsWatchlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1TradingAccountsAccountIdWatchlistsWatchlistId =
  os.postV1TradingAccountsAccountIdWatchlistsWatchlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TradingAccountsAccountIdWatchlistsWatchlistId =
  os.putV1TradingAccountsAccountIdWatchlistsWatchlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistId =
  os.deleteV1TradingAccountsAccountIdWatchlistsWatchlistId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol =
  os.deleteV1TradingAccountsAccountIdWatchlistsWatchlistIdSymbol.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransfersJitLedgerIdBalances = os.getV1TransfersJitLedgerIdBalances.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1TransfersJitLedgers = os.getV1TransfersJitLedgers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransfersJitLimits = os.getV1TransfersJitLimits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransfersJitReports = os.getV1TransfersJitReports.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WalletsFeesEstimate = os.getV1WalletsFeesEstimate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1WalletsTravelRuleVasps = os.getV1WalletsTravelRuleVasps.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
