import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSapiV1MarginBorrowRepay = os.getSapiV1MarginBorrowRepay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MarginBorrowRepay = os.postSapiV1MarginBorrowRepay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginTransfer = os.getSapiV1MarginTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginAllAssets = os.getSapiV1MarginAllAssets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginAllPairs = os.getSapiV1MarginAllPairs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginPriceIndex = os.getSapiV1MarginPriceIndex.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginOrder = os.getSapiV1MarginOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1MarginOrder = os.postSapiV1MarginOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSapiV1MarginOrder = os.deleteSapiV1MarginOrder.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginInterestHistory = os.getSapiV1MarginInterestHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginForceLiquidationRec = os.getSapiV1MarginForceLiquidationRec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginAccount = os.getSapiV1MarginAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginOpenOrders = os.getSapiV1MarginOpenOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSapiV1MarginOpenOrders = os.deleteSapiV1MarginOpenOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginAllOrders = os.getSapiV1MarginAllOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1MarginOrderOco = os.postSapiV1MarginOrderOco.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginOrderList = os.getSapiV1MarginOrderList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSapiV1MarginOrderList = os.deleteSapiV1MarginOrderList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginAllOrderList = os.getSapiV1MarginAllOrderList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginOpenOrderList = os.getSapiV1MarginOpenOrderList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginMyTrades = os.getSapiV1MarginMyTrades.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginMaxBorrowable = os.getSapiV1MarginMaxBorrowable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginMaxTransferable = os.getSapiV1MarginMaxTransferable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginTradeCoeff = os.getSapiV1MarginTradeCoeff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginIsolatedAccount = os.getSapiV1MarginIsolatedAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MarginIsolatedAccount = os.postSapiV1MarginIsolatedAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSapiV1MarginIsolatedAccount = os.deleteSapiV1MarginIsolatedAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginIsolatedAccountLimit = os.getSapiV1MarginIsolatedAccountLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginIsolatedAllPairs = os.getSapiV1MarginIsolatedAllPairs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1BnbBurn = os.getSapiV1BnbBurn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1BnbBurn = os.postSapiV1BnbBurn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginInterestRateHistory = os.getSapiV1MarginInterestRateHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginCrossMarginData = os.getSapiV1MarginCrossMarginData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginIsolatedMarginData = os.getSapiV1MarginIsolatedMarginData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginIsolatedMarginTier = os.getSapiV1MarginIsolatedMarginTier.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginRateLimitOrder = os.getSapiV1MarginRateLimitOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginCrossMarginCollateralRatio =
  os.getSapiV1MarginCrossMarginCollateralRatio.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginExchangeSmallLiability =
  os.getSapiV1MarginExchangeSmallLiability.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginExchangeSmallLiabilityHistory =
  os.getSapiV1MarginExchangeSmallLiabilityHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginNextHourlyInterestRate =
  os.getSapiV1MarginNextHourlyInterestRate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MarginCapitalFlow = os.getSapiV1MarginCapitalFlow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginDelistSchedule = os.getSapiV1MarginDelistSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginAvailableInventory = os.getSapiV1MarginAvailableInventory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MarginManualLiquidation = os.postSapiV1MarginManualLiquidation.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MarginOrderOto = os.postSapiV1MarginOrderOto.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1MarginOrderOtoco = os.postSapiV1MarginOrderOtoco.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MarginMaxLeverage = os.postSapiV1MarginMaxLeverage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MarginLeverageBracket = os.getSapiV1MarginLeverageBracket.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SystemStatus = os.getSapiV1SystemStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1CapitalConfigGetall = os.getSapiV1CapitalConfigGetall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AccountSnapshot = os.getSapiV1AccountSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AccountDisableFastWithdrawSwitch =
  os.postSapiV1AccountDisableFastWithdrawSwitch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AccountEnableFastWithdrawSwitch =
  os.postSapiV1AccountEnableFastWithdrawSwitch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1CapitalWithdrawApply = os.postSapiV1CapitalWithdrawApply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalDepositHisrec = os.getSapiV1CapitalDepositHisrec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalWithdrawHistory = os.getSapiV1CapitalWithdrawHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalDepositAddress = os.getSapiV1CapitalDepositAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AccountStatus = os.getSapiV1AccountStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1AccountApiTradingStatus = os.getSapiV1AccountApiTradingStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetDribblet = os.getSapiV1AssetDribblet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AssetDustBtc = os.postSapiV1AssetDustBtc.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AssetDust = os.postSapiV1AssetDust.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1AssetAssetDividend = os.getSapiV1AssetAssetDividend.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetAssetDetail = os.getSapiV1AssetAssetDetail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetTradeFee = os.getSapiV1AssetTradeFee.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1AssetTransfer = os.getSapiV1AssetTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AssetTransfer = os.postSapiV1AssetTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1AssetGetFundingAsset = os.postSapiV1AssetGetFundingAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV3AssetGetUserAsset = os.postSapiV3AssetGetUserAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1AssetConvertTransfer = os.postSapiV1AssetConvertTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetConvertTransferQueryByPage =
  os.getSapiV1AssetConvertTransferQueryByPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1AssetLedgerTransferCloudMiningQueryByPage =
  os.getSapiV1AssetLedgerTransferCloudMiningQueryByPage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1AccountApiRestrictions = os.getSapiV1AccountApiRestrictions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalContractConvertibleCoins =
  os.getSapiV1CapitalContractConvertibleCoins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1CapitalContractConvertibleCoins =
  os.postSapiV1CapitalContractConvertibleCoins.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountVirtualSubAccount =
  os.postSapiV1SubAccountVirtualSubAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountList = os.getSapiV1SubAccountList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountSubTransferHistory =
  os.getSapiV1SubAccountSubTransferHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountFuturesInternalTransfer =
  os.getSapiV1SubAccountFuturesInternalTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountFuturesInternalTransfer =
  os.postSapiV1SubAccountFuturesInternalTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV3SubAccountAssets = os.getSapiV3SubAccountAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SubAccountSpotSummary = os.getSapiV1SubAccountSpotSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalDepositSubAddress = os.getSapiV1CapitalDepositSubAddress.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalDepositSubHisrec = os.getSapiV1CapitalDepositSubHisrec.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1CapitalDepositCreditApply = os.postSapiV1CapitalDepositCreditApply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetWalletBalance = os.getSapiV1AssetWalletBalance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AssetCustodyTransferHistory = os.getSapiV1AssetCustodyTransferHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalDepositAddressList = os.getSapiV1CapitalDepositAddressList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SpotDelistSchedule = os.getSapiV1SpotDelistSchedule.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1CapitalWithdrawAddressList = os.getSapiV1CapitalWithdrawAddressList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AccountInfo = os.getSapiV1AccountInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountStatus = os.getSapiV1SubAccountStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SubAccountMarginEnable = os.postSapiV1SubAccountMarginEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SubAccountMarginAccount = os.getSapiV1SubAccountMarginAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SubAccountMarginAccountSummary =
  os.getSapiV1SubAccountMarginAccountSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountFuturesEnable = os.postSapiV1SubAccountFuturesEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SubAccountFuturesAccount = os.getSapiV1SubAccountFuturesAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SubAccountFuturesAccountSummary =
  os.getSapiV1SubAccountFuturesAccountSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountFuturesPositionRisk =
  os.getSapiV1SubAccountFuturesPositionRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountFuturesTransfer = os.postSapiV1SubAccountFuturesTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SubAccountMarginTransfer = os.postSapiV1SubAccountMarginTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SubAccountTransferSubToSub = os.postSapiV1SubAccountTransferSubToSub.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SubAccountTransferSubToMaster =
  os.postSapiV1SubAccountTransferSubToMaster.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountTransferSubUserHistory =
  os.getSapiV1SubAccountTransferSubUserHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountUniversalTransfer = os.getSapiV1SubAccountUniversalTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SubAccountUniversalTransfer =
  os.postSapiV1SubAccountUniversalTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV2SubAccountFuturesAccount = os.getSapiV2SubAccountFuturesAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2SubAccountFuturesAccountSummary =
  os.getSapiV2SubAccountFuturesAccountSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV2SubAccountFuturesPositionRisk =
  os.getSapiV2SubAccountFuturesPositionRisk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountBlvtEnable = os.postSapiV1SubAccountBlvtEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ManagedSubaccountDeposit = os.postSapiV1ManagedSubaccountDeposit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ManagedSubaccountAsset = os.getSapiV1ManagedSubaccountAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ManagedSubaccountWithdraw = os.postSapiV1ManagedSubaccountWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ManagedSubaccountAccountSnapshot =
  os.getSapiV1ManagedSubaccountAccountSnapshot.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountQueryTransLogForInvestor =
  os.getSapiV1ManagedSubaccountQueryTransLogForInvestor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountQueryTransLogForTradeParent =
  os.getSapiV1ManagedSubaccountQueryTransLogForTradeParent.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountFetchFutureAsset =
  os.getSapiV1ManagedSubaccountFetchFutureAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountMarginAsset =
  os.getSapiV1ManagedSubaccountMarginAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountInfo = os.getSapiV1ManagedSubaccountInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ManagedSubaccountDepositAddress =
  os.getSapiV1ManagedSubaccountDepositAddress.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ManagedSubaccountQueryTransLog =
  os.getSapiV1ManagedSubaccountQueryTransLog.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountSubAccountApiIpRestriction =
  os.getSapiV1SubAccountSubAccountApiIpRestriction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList =
  os.deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SubAccountTransactionStatistics =
  os.getSapiV1SubAccountTransactionStatistics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SubAccountEoptionsEnable = os.postSapiV1SubAccountEoptionsEnable.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV2SubAccountSubAccountApiIpRestriction =
  os.postSapiV2SubAccountSubAccountApiIpRestriction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV4SubAccountAssets = os.getSapiV4SubAccountAssets.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1UserDataStream = os.postSapiV1UserDataStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSapiV1UserDataStream = os.putSapiV1UserDataStream.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSapiV1UserDataStream = os.deleteSapiV1UserDataStream.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1UserDataStreamIsolated = os.postSapiV1UserDataStreamIsolated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putSapiV1UserDataStreamIsolated = os.putSapiV1UserDataStreamIsolated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSapiV1UserDataStreamIsolated = os.deleteSapiV1UserDataStreamIsolated.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1FiatOrders = os.getSapiV1FiatOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1FiatPayments = os.getSapiV1FiatPayments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingProjectList = os.getSapiV1LendingProjectList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LendingCustomizedFixedPurchase =
  os.postSapiV1LendingCustomizedFixedPurchase.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingProjectPositionList = os.getSapiV1LendingProjectPositionList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LendingPositionChanged = os.postSapiV1LendingPositionChanged.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningPubAlgoList = os.getSapiV1MiningPubAlgoList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningPubCoinList = os.getSapiV1MiningPubCoinList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningWorkerDetail = os.getSapiV1MiningWorkerDetail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningWorkerList = os.getSapiV1MiningWorkerList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningPaymentList = os.getSapiV1MiningPaymentList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningPaymentOther = os.getSapiV1MiningPaymentOther.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningHashTransferConfigDetailsList =
  os.getSapiV1MiningHashTransferConfigDetailsList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MiningHashTransferProfitDetails =
  os.getSapiV1MiningHashTransferProfitDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1MiningHashTransferConfig = os.postSapiV1MiningHashTransferConfig.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1MiningHashTransferConfigCancel =
  os.postSapiV1MiningHashTransferConfigCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1MiningStatisticsUserStatus = os.getSapiV1MiningStatisticsUserStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningStatisticsUserList = os.getSapiV1MiningStatisticsUserList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1MiningPaymentUid = os.getSapiV1MiningPaymentUid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1FuturesTransfer = os.getSapiV1FuturesTransfer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1FuturesTransfer = os.postSapiV1FuturesTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1FuturesHistDataLink = os.getSapiV1FuturesHistDataLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1AlgoFuturesNewOrderVp = os.postSapiV1AlgoFuturesNewOrderVp.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1AlgoFuturesNewOrderTwap = os.postSapiV1AlgoFuturesNewOrderTwap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSapiV1AlgoFuturesOrder = os.deleteSapiV1AlgoFuturesOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoFuturesOpenOrders = os.getSapiV1AlgoFuturesOpenOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoFuturesHistoricalOrders = os.getSapiV1AlgoFuturesHistoricalOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoFuturesSubOrders = os.getSapiV1AlgoFuturesSubOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1AlgoSpotNewOrderTwap = os.postSapiV1AlgoSpotNewOrderTwap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteSapiV1AlgoSpotOrder = os.deleteSapiV1AlgoSpotOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoSpotOpenOrders = os.getSapiV1AlgoSpotOpenOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoSpotHistoricalOrders = os.getSapiV1AlgoSpotHistoricalOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1AlgoSpotSubOrders = os.getSapiV1AlgoSpotSubOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PortfolioAccount = os.getSapiV1PortfolioAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PortfolioCollateralRate = os.getSapiV1PortfolioCollateralRate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2PortfolioCollateralRate = os.getSapiV2PortfolioCollateralRate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PortfolioPmLoan = os.getSapiV1PortfolioPmLoan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1PortfolioRepay = os.postSapiV1PortfolioRepay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1PortfolioInterestHistory = os.getSapiV1PortfolioInterestHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PortfolioAssetIndexPrice = os.getSapiV1PortfolioAssetIndexPrice.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1PortfolioAutoCollection = os.postSapiV1PortfolioAutoCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1PortfolioBnbTransfer = os.postSapiV1PortfolioBnbTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PortfolioRepayFuturesSwitch = os.getSapiV1PortfolioRepayFuturesSwitch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1PortfolioRepayFuturesSwitch =
  os.postSapiV1PortfolioRepayFuturesSwitch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1PortfolioRepayFuturesNegativeBalance =
  os.postSapiV1PortfolioRepayFuturesNegativeBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1PortfolioMarginAssetLeverage =
  os.getSapiV1PortfolioMarginAssetLeverage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1PortfolioAssetCollection = os.postSapiV1PortfolioAssetCollection.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1BlvtTokenInfo = os.getSapiV1BlvtTokenInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1BlvtSubscribe = os.postSapiV1BlvtSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1BlvtSubscribeRecord = os.getSapiV1BlvtSubscribeRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1BlvtRedeem = os.postSapiV1BlvtRedeem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1BlvtRedeemRecord = os.getSapiV1BlvtRedeemRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1BlvtUserLimit = os.getSapiV1BlvtUserLimit.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1C2cOrderMatchListUserOrderHistory =
  os.getSapiV1C2cOrderMatchListUserOrderHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanVipOngoingOrders = os.getSapiV1LoanVipOngoingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanVipRepay = os.postSapiV1LoanVipRepay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanVipRepayHistory = os.getSapiV1LoanVipRepayHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanVipCollateralAccount = os.getSapiV1LoanVipCollateralAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanVipBorrow = os.postSapiV1LoanVipBorrow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanVipLoanableData = os.getSapiV1LoanVipLoanableData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanVipCollateralData = os.getSapiV1LoanVipCollateralData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanVipRequestData = os.getSapiV1LoanVipRequestData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanVipRequestInterestRate = os.getSapiV1LoanVipRequestInterestRate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanVipRenew = os.postSapiV1LoanVipRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanIncome = os.getSapiV1LoanIncome.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1LoanBorrow = os.postSapiV1LoanBorrow.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanBorrowHistory = os.getSapiV1LoanBorrowHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanOngoingOrders = os.getSapiV1LoanOngoingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanRepay = os.postSapiV1LoanRepay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanRepayHistory = os.getSapiV1LoanRepayHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanAdjustLtv = os.postSapiV1LoanAdjustLtv.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LoanLtvAdjustmentHistory = os.getSapiV1LoanLtvAdjustmentHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanLoanableData = os.getSapiV1LoanLoanableData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanCollateralData = os.getSapiV1LoanCollateralData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LoanRepayCollateralRate = os.getSapiV1LoanRepayCollateralRate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LoanCustomizeMarginCall = os.postSapiV1LoanCustomizeMarginCall.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV2LoanFlexibleBorrow = os.postSapiV2LoanFlexibleBorrow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2LoanFlexibleOngoingOrders = os.getSapiV2LoanFlexibleOngoingOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2LoanFlexibleBorrowHistory = os.getSapiV2LoanFlexibleBorrowHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV2LoanFlexibleRepay = os.postSapiV2LoanFlexibleRepay.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2LoanFlexibleRepayHistory = os.getSapiV2LoanFlexibleRepayHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV2LoanFlexibleAdjustLtv = os.postSapiV2LoanFlexibleAdjustLtv.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2LoanFlexibleLtvAdjustmentHistory =
  os.getSapiV2LoanFlexibleLtvAdjustmentHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV2LoanFlexibleLoanableData = os.getSapiV2LoanFlexibleLoanableData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV2LoanFlexibleCollateralData = os.getSapiV2LoanFlexibleCollateralData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1PayTransactions = os.getSapiV1PayTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1ConvertExchangeInfo = os.getSapiV1ConvertExchangeInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ConvertAssetInfo = os.getSapiV1ConvertAssetInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ConvertGetQuote = os.postSapiV1ConvertGetQuote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ConvertAcceptQuote = os.postSapiV1ConvertAcceptQuote.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ConvertOrderStatus = os.getSapiV1ConvertOrderStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ConvertLimitPlaceOrder = os.postSapiV1ConvertLimitPlaceOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1ConvertLimitCancelOrder = os.postSapiV1ConvertLimitCancelOrder.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ConvertLimitQueryOpenOrders = os.getSapiV1ConvertLimitQueryOpenOrders.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1ConvertTradeFlow = os.getSapiV1ConvertTradeFlow.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1RebateTaxQuery = os.getSapiV1RebateTaxQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1NftHistoryTransactions = os.getSapiV1NftHistoryTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1NftHistoryDeposit = os.getSapiV1NftHistoryDeposit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1NftHistoryWithdraw = os.getSapiV1NftHistoryWithdraw.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1NftUserGetAsset = os.getSapiV1NftUserGetAsset.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1GiftcardCreateCode = os.postSapiV1GiftcardCreateCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1GiftcardRedeemCode = os.postSapiV1GiftcardRedeemCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1GiftcardVerify = os.getSapiV1GiftcardVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1GiftcardCryptographyRsaPublicKey =
  os.getSapiV1GiftcardCryptographyRsaPublicKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1GiftcardBuyCode = os.postSapiV1GiftcardBuyCode.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1GiftcardBuyCodeTokenLimit = os.getSapiV1GiftcardBuyCodeTokenLimit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestTargetAssetList =
  os.getSapiV1LendingAutoInvestTargetAssetList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingAutoInvestTargetAssetRoiList =
  os.getSapiV1LendingAutoInvestTargetAssetRoiList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingAutoInvestAllAsset = os.getSapiV1LendingAutoInvestAllAsset.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestSourceAssetList =
  os.getSapiV1LendingAutoInvestSourceAssetList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1LendingAutoInvestPlanAdd = os.postSapiV1LendingAutoInvestPlanAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LendingAutoInvestPlanEdit = os.postSapiV1LendingAutoInvestPlanEdit.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1LendingAutoInvestPlanEditStatus =
  os.postSapiV1LendingAutoInvestPlanEditStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingAutoInvestPlanList = os.getSapiV1LendingAutoInvestPlanList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestPlanId = os.getSapiV1LendingAutoInvestPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestHistoryList =
  os.getSapiV1LendingAutoInvestHistoryList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingAutoInvestIndexInfo = os.getSapiV1LendingAutoInvestIndexInfo.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestIndexUserSummary =
  os.getSapiV1LendingAutoInvestIndexUserSummary.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1LendingAutoInvestOneOff = os.postSapiV1LendingAutoInvestOneOff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestOneOffStatus =
  os.getSapiV1LendingAutoInvestOneOffStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1LendingAutoInvestRedeem = os.postSapiV1LendingAutoInvestRedeem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1LendingAutoInvestRedeemHistory =
  os.getSapiV1LendingAutoInvestRedeemHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1LendingAutoInvestRebalanceHistory =
  os.getSapiV1LendingAutoInvestRebalanceHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV2EthStakingEthStake = os.postSapiV2EthStakingEthStake.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1EthStakingEthRedeem = os.postSapiV1EthStakingEthRedeem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1EthStakingEthHistoryStakingHistory =
  os.getSapiV1EthStakingEthHistoryStakingHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1EthStakingEthHistoryRedemptionHistory =
  os.getSapiV1EthStakingEthHistoryRedemptionHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1EthStakingEthHistoryRewardsHistory =
  os.getSapiV1EthStakingEthHistoryRewardsHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1EthStakingEthQuota = os.getSapiV1EthStakingEthQuota.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1EthStakingEthHistoryRateHistory =
  os.getSapiV1EthStakingEthHistoryRateHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV2EthStakingAccount = os.getSapiV2EthStakingAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1EthStakingWbethWrap = os.postSapiV1EthStakingWbethWrap.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1EthStakingWbethHistoryWrapHistory =
  os.getSapiV1EthStakingWbethHistoryWrapHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1EthStakingWbethHistoryUnwrapHistory =
  os.getSapiV1EthStakingWbethHistoryUnwrapHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1EthStakingEthHistoryWbethRewardsHistory =
  os.getSapiV1EthStakingEthHistoryWbethRewardsHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1CopyTradingFuturesUserStatus =
  os.getSapiV1CopyTradingFuturesUserStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1CopyTradingFuturesLeadSymbol =
  os.getSapiV1CopyTradingFuturesLeadSymbol.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleList = os.getSapiV1SimpleEarnFlexibleList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SimpleEarnLockedList = os.getSapiV1SimpleEarnLockedList.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SimpleEarnFlexibleSubscribe =
  os.postSapiV1SimpleEarnFlexibleSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SimpleEarnLockedSubscribe = os.postSapiV1SimpleEarnLockedSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SimpleEarnFlexibleRedeem = os.postSapiV1SimpleEarnFlexibleRedeem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1SimpleEarnLockedRedeem = os.postSapiV1SimpleEarnLockedRedeem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SimpleEarnFlexiblePosition = os.getSapiV1SimpleEarnFlexiblePosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SimpleEarnLockedPosition = os.getSapiV1SimpleEarnLockedPosition.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SimpleEarnAccount = os.getSapiV1SimpleEarnAccount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord =
  os.getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedHistorySubscriptionRecord =
  os.getSapiV1SimpleEarnLockedHistorySubscriptionRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord =
  os.getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedHistoryRedemptionRecord =
  os.getSapiV1SimpleEarnLockedHistoryRedemptionRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleHistoryRewardsRecord =
  os.getSapiV1SimpleEarnFlexibleHistoryRewardsRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedHistoryRewardsRecord =
  os.getSapiV1SimpleEarnLockedHistoryRewardsRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SimpleEarnFlexibleSetAutoSubscribe =
  os.postSapiV1SimpleEarnFlexibleSetAutoSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1SimpleEarnLockedSetAutoSubscribe =
  os.postSapiV1SimpleEarnLockedSetAutoSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexiblePersonalLeftQuota =
  os.getSapiV1SimpleEarnFlexiblePersonalLeftQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedPersonalLeftQuota =
  os.getSapiV1SimpleEarnLockedPersonalLeftQuota.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleSubscriptionPreview =
  os.getSapiV1SimpleEarnFlexibleSubscriptionPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedSubscriptionPreview =
  os.getSapiV1SimpleEarnLockedSubscriptionPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnLockedSetRedeemOption =
  os.getSapiV1SimpleEarnLockedSetRedeemOption.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleHistoryRateHistory =
  os.getSapiV1SimpleEarnFlexibleHistoryRateHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1SimpleEarnFlexibleHistoryCollateralRecord =
  os.getSapiV1SimpleEarnFlexibleHistoryCollateralRecord.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSapiV1DciProductList = os.getSapiV1DciProductList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSapiV1DciProductSubscribe = os.postSapiV1DciProductSubscribe.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1DciProductPositions = os.getSapiV1DciProductPositions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getSapiV1DciProductAccounts = os.getSapiV1DciProductAccounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postSapiV1DciProductAutoCompoundEditStatus =
  os.postSapiV1DciProductAutoCompoundEditStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
