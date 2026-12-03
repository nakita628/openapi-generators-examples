import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ApplePayDomains = os.postV2ApplePayDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BankAccounts = os.getV2BankAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BankAccountsByV1IdV1BankAccountId =
  os.getV2BankAccountsByV1IdV1BankAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BankAccountsBankAccountId = os.getV2BankAccountsBankAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Bookings = os.postV2Bookings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BookingsAvailabilitySearch = os.postV2BookingsAvailabilitySearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsBusinessBookingProfile = os.getV2BookingsBusinessBookingProfile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2BookingsTeamMemberBookingProfiles =
  os.getV2BookingsTeamMemberBookingProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BookingsTeamMemberBookingProfilesTeamMemberId =
  os.getV2BookingsTeamMemberBookingProfilesTeamMemberId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2BookingsBookingId = os.getV2BookingsBookingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2BookingsBookingId = os.putV2BookingsBookingId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2BookingsBookingIdCancel = os.postV2BookingsBookingIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Cards = os.getV2Cards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Cards = os.postV2Cards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CardsCardId = os.getV2CardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CardsCardIdDisable = os.postV2CardsCardIdDisable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CashDrawersShifts = os.getV2CashDrawersShifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CashDrawersShiftsShiftId = os.getV2CashDrawersShiftsShiftId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CashDrawersShiftsShiftIdEvents = os.getV2CashDrawersShiftsShiftIdEvents.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CatalogBatchDelete = os.postV2CatalogBatchDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CatalogBatchRetrieve = os.postV2CatalogBatchRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CatalogBatchUpsert = os.postV2CatalogBatchUpsert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CatalogInfo = os.getV2CatalogInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CatalogList = os.getV2CatalogList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CatalogObject = os.postV2CatalogObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CatalogObjectObjectId = os.getV2CatalogObjectObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2CatalogObjectObjectId = os.deleteV2CatalogObjectObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CatalogSearch = os.postV2CatalogSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CatalogSearchCatalogItems = os.postV2CatalogSearchCatalogItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CatalogUpdateItemModifierLists = os.postV2CatalogUpdateItemModifierLists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CatalogUpdateItemTaxes = os.postV2CatalogUpdateItemTaxes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Customers = os.getV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Customers = os.postV2Customers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersGroups = os.getV2CustomersGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2CustomersGroups = os.postV2CustomersGroups.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersGroupsGroupId = os.getV2CustomersGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2CustomersGroupsGroupId = os.putV2CustomersGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2CustomersGroupsGroupId = os.deleteV2CustomersGroupsGroupId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CustomersSearch = os.postV2CustomersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersSegments = os.getV2CustomersSegments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2CustomersSegmentsSegmentId = os.getV2CustomersSegmentsSegmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2CustomersCustomerId = os.getV2CustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2CustomersCustomerId = os.putV2CustomersCustomerId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerId = os.deleteV2CustomersCustomerId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2CustomersCustomerIdCards = os.postV2CustomersCustomerIdCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2CustomersCustomerIdCardsCardId =
  os.deleteV2CustomersCustomerIdCardsCardId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2CustomersCustomerIdGroupsGroupId =
  os.putV2CustomersCustomerIdGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2CustomersCustomerIdGroupsGroupId =
  os.deleteV2CustomersCustomerIdGroupsGroupId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DevicesCodes = os.getV2DevicesCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DevicesCodes = os.postV2DevicesCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DevicesCodesId = os.getV2DevicesCodesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Disputes = os.getV2Disputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2DisputesDisputeId = os.getV2DisputesDisputeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DisputesDisputeIdAccept = os.postV2DisputesDisputeIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DisputesDisputeIdEvidence = os.getV2DisputesDisputeIdEvidence.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2DisputesDisputeIdEvidenceText = os.postV2DisputesDisputeIdEvidenceText.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2DisputesDisputeIdEvidenceEvidenceId =
  os.getV2DisputesDisputeIdEvidenceEvidenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2DisputesDisputeIdEvidenceEvidenceId =
  os.deleteV2DisputesDisputeIdEvidenceEvidenceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2DisputesDisputeIdSubmitEvidence =
  os.postV2DisputesDisputeIdSubmitEvidence.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Employees = os.getV2Employees.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2EmployeesId = os.getV2EmployeesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2GiftCards = os.getV2GiftCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2GiftCards = os.postV2GiftCards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2GiftCardsActivities = os.getV2GiftCardsActivities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2GiftCardsActivities = os.postV2GiftCardsActivities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2GiftCardsFromGan = os.postV2GiftCardsFromGan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2GiftCardsFromNonce = os.postV2GiftCardsFromNonce.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2GiftCardsGiftCardIdLinkCustomer =
  os.postV2GiftCardsGiftCardIdLinkCustomer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2GiftCardsGiftCardIdUnlinkCustomer =
  os.postV2GiftCardsGiftCardIdUnlinkCustomer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2GiftCardsId = os.getV2GiftCardsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InventoryAdjustmentAdjustmentId = os.getV2InventoryAdjustmentAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InventoryAdjustmentsAdjustmentId =
  os.getV2InventoryAdjustmentsAdjustmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InventoryBatchChange = os.postV2InventoryBatchChange.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InventoryBatchRetrieveChanges = os.postV2InventoryBatchRetrieveChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InventoryBatchRetrieveCounts = os.postV2InventoryBatchRetrieveCounts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InventoryChangesBatchCreate = os.postV2InventoryChangesBatchCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InventoryChangesBatchRetrieve = os.postV2InventoryChangesBatchRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InventoryCountsBatchRetrieve = os.postV2InventoryCountsBatchRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InventoryPhysicalCountPhysicalCountId =
  os.getV2InventoryPhysicalCountPhysicalCountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InventoryPhysicalCountsPhysicalCountId =
  os.getV2InventoryPhysicalCountsPhysicalCountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InventoryTransfersTransferId = os.getV2InventoryTransfersTransferId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InventoryCatalogObjectId = os.getV2InventoryCatalogObjectId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2InventoryCatalogObjectIdChanges = os.getV2InventoryCatalogObjectIdChanges.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Invoices = os.getV2Invoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Invoices = os.postV2Invoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2InvoicesSearch = os.postV2InvoicesSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2InvoicesInvoiceId = os.getV2InvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2InvoicesInvoiceId = os.putV2InvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2InvoicesInvoiceId = os.deleteV2InvoicesInvoiceId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InvoicesInvoiceIdCancel = os.postV2InvoicesInvoiceIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2InvoicesInvoiceIdPublish = os.postV2InvoicesInvoiceIdPublish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LaborBreakTypes = os.getV2LaborBreakTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LaborBreakTypes = os.postV2LaborBreakTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LaborBreakTypesId = os.getV2LaborBreakTypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2LaborBreakTypesId = os.putV2LaborBreakTypesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2LaborBreakTypesId = os.deleteV2LaborBreakTypesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LaborEmployeeWages = os.getV2LaborEmployeeWages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LaborEmployeeWagesId = os.getV2LaborEmployeeWagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LaborShifts = os.postV2LaborShifts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LaborShiftsSearch = os.postV2LaborShiftsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LaborShiftsId = os.getV2LaborShiftsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2LaborShiftsId = os.putV2LaborShiftsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2LaborShiftsId = os.deleteV2LaborShiftsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LaborTeamMemberWages = os.getV2LaborTeamMemberWages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LaborTeamMemberWagesId = os.getV2LaborTeamMemberWagesId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LaborWorkweekConfigs = os.getV2LaborWorkweekConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2LaborWorkweekConfigsId = os.putV2LaborWorkweekConfigsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Locations = os.getV2Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Locations = os.postV2Locations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LocationsLocationId = os.getV2LocationsLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2LocationsLocationId = os.putV2LocationsLocationId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LocationsLocationIdCheckouts = os.postV2LocationsLocationIdCheckouts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LocationsLocationIdRefunds = os.getV2LocationsLocationIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LocationsLocationIdTransactions = os.getV2LocationsLocationIdTransactions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LocationsLocationIdTransactions =
  os.postV2LocationsLocationIdTransactions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LocationsLocationIdTransactionsTransactionId =
  os.getV2LocationsLocationIdTransactionsTransactionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LocationsLocationIdTransactionsTransactionIdCapture =
  os.postV2LocationsLocationIdTransactionsTransactionIdCapture.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LocationsLocationIdTransactionsTransactionIdRefund =
  os.postV2LocationsLocationIdTransactionsTransactionIdRefund.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LocationsLocationIdTransactionsTransactionIdVoid =
  os.postV2LocationsLocationIdTransactionsTransactionIdVoid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoyaltyAccounts = os.postV2LoyaltyAccounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoyaltyAccountsSearch = os.postV2LoyaltyAccountsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LoyaltyAccountsAccountId = os.getV2LoyaltyAccountsAccountId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LoyaltyAccountsAccountIdAccumulate =
  os.postV2LoyaltyAccountsAccountIdAccumulate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoyaltyAccountsAccountIdAdjust = os.postV2LoyaltyAccountsAccountIdAdjust.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LoyaltyEventsSearch = os.postV2LoyaltyEventsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LoyaltyPrograms = os.getV2LoyaltyPrograms.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2LoyaltyProgramsProgramId = os.getV2LoyaltyProgramsProgramId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LoyaltyProgramsProgramIdCalculate =
  os.postV2LoyaltyProgramsProgramIdCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoyaltyRewards = os.postV2LoyaltyRewards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2LoyaltyRewardsSearch = os.postV2LoyaltyRewardsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2LoyaltyRewardsRewardId = os.getV2LoyaltyRewardsRewardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV2LoyaltyRewardsRewardId = os.deleteV2LoyaltyRewardsRewardId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2LoyaltyRewardsRewardIdRedeem = os.postV2LoyaltyRewardsRewardIdRedeem.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Merchants = os.getV2Merchants.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2MerchantsMerchantId = os.getV2MerchantsMerchantId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Orders = os.postV2Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OrdersBatchRetrieve = os.postV2OrdersBatchRetrieve.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2OrdersCalculate = os.postV2OrdersCalculate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OrdersSearch = os.postV2OrdersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2OrdersOrderId = os.getV2OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2OrdersOrderId = os.putV2OrdersOrderId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2OrdersOrderIdPay = os.postV2OrdersOrderIdPay.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Payments = os.getV2Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Payments = os.postV2Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsCancel = os.postV2PaymentsCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PaymentsPaymentId = os.getV2PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2PaymentsPaymentId = os.putV2PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2PaymentsPaymentIdCancel = os.postV2PaymentsPaymentIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PaymentsPaymentIdComplete = os.postV2PaymentsPaymentIdComplete.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Refunds = os.getV2Refunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Refunds = os.postV2Refunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2RefundsRefundId = os.getV2RefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Sites = os.getV2Sites.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SitesSiteIdSnippet = os.getV2SitesSiteIdSnippet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SitesSiteIdSnippet = os.postV2SitesSiteIdSnippet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2SitesSiteIdSnippet = os.deleteV2SitesSiteIdSnippet.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Subscriptions = os.postV2Subscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SubscriptionsSearch = os.postV2SubscriptionsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SubscriptionsSubscriptionId = os.getV2SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2SubscriptionsSubscriptionId = os.putV2SubscriptionsSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SubscriptionsSubscriptionIdCancel =
  os.postV2SubscriptionsSubscriptionIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SubscriptionsSubscriptionIdEvents =
  os.getV2SubscriptionsSubscriptionIdEvents.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2SubscriptionsSubscriptionIdResume =
  os.postV2SubscriptionsSubscriptionIdResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TeamMembers = os.postV2TeamMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TeamMembersBulkCreate = os.postV2TeamMembersBulkCreate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TeamMembersBulkUpdate = os.postV2TeamMembersBulkUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TeamMembersSearch = os.postV2TeamMembersSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TeamMembersTeamMemberId = os.getV2TeamMembersTeamMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2TeamMembersTeamMemberId = os.putV2TeamMembersTeamMemberId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TeamMembersTeamMemberIdWageSetting =
  os.getV2TeamMembersTeamMemberIdWageSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2TeamMembersTeamMemberIdWageSetting =
  os.putV2TeamMembersTeamMemberIdWageSetting.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TerminalsCheckouts = os.postV2TerminalsCheckouts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TerminalsCheckoutsSearch = os.postV2TerminalsCheckoutsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TerminalsCheckoutsCheckoutId = os.getV2TerminalsCheckoutsCheckoutId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2TerminalsCheckoutsCheckoutIdCancel =
  os.postV2TerminalsCheckoutsCheckoutIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TerminalsRefunds = os.postV2TerminalsRefunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TerminalsRefundsSearch = os.postV2TerminalsRefundsSearch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2TerminalsRefundsTerminalRefundId =
  os.getV2TerminalsRefundsTerminalRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TerminalsRefundsTerminalRefundIdCancel =
  os.postV2TerminalsRefundsTerminalRefundIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
