import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AccountingCodes = os.getV1AccountingCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountingCodes = os.postV1AccountingCodes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountingCodesAcId = os.getV1AccountingCodesAcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AccountingCodesAcId = os.putV1AccountingCodesAcId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1AccountingCodesAcId = os.deleteV1AccountingCodesAcId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingCodesAcIdActivate = os.putV1AccountingCodesAcIdActivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingCodesAcIdDeactivate = os.putV1AccountingCodesAcIdDeactivate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AccountingPeriods = os.getV1AccountingPeriods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountingPeriods = os.postV1AccountingPeriods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountingPeriodsApId = os.getV1AccountingPeriodsApId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingPeriodsApId = os.putV1AccountingPeriodsApId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AccountingPeriodsApId = os.deleteV1AccountingPeriodsApId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingPeriodsApIdClose = os.putV1AccountingPeriodsApIdClose.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingPeriodsApIdPendingClose =
  os.putV1AccountingPeriodsApIdPendingClose.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AccountingPeriodsApIdReopen = os.putV1AccountingPeriodsApIdReopen.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AccountingPeriodsApIdRunTrialBalance =
  os.putV1AccountingPeriodsApIdRunTrialBalance.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Accounts = os.postV1Accounts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AccountsBillingDocumentsFilesDeletionJobs =
  os.postV1AccountsBillingDocumentsFilesDeletionJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsBillingDocumentsFilesDeletionJobsJobId =
  os.getV1AccountsBillingDocumentsFilesDeletionJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountKey = os.getV1AccountsAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1AccountsAccountKey = os.putV1AccountsAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AccountsAccountKeySummary = os.getV1AccountsAccountKeySummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AccountsIdBillingDocumentsGenerate =
  os.postV1AccountsIdBillingDocumentsGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionAmend = os.postV1ActionAmend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionCreate = os.postV1ActionCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionDelete = os.postV1ActionDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionExecute = os.postV1ActionExecute.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionGenerate = os.postV1ActionGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionQuery = os.postV1ActionQuery.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionQueryMore = os.postV1ActionQueryMore.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionSubscribe = os.postV1ActionSubscribe.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ActionUpdate = os.postV1ActionUpdate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AmendmentsSubscriptionsSubscriptionId =
  os.getV1AmendmentsSubscriptionsSubscriptionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AmendmentsAmendmentKey = os.getV1AmendmentsAmendmentKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AsyncJobsJobId = os.getV1AsyncJobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AsyncOrders = os.postV1AsyncOrders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1AsyncOrdersPreview = os.postV1AsyncOrdersPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Attachments = os.postV1Attachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1AttachmentsAttachmentId = os.getV1AttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1AttachmentsAttachmentId = os.putV1AttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1AttachmentsAttachmentId = os.deleteV1AttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1AttachmentsObjectTypeObjectKey = os.getV1AttachmentsObjectTypeObjectKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1BillRunsBillRunIdEmails = os.postV1BillRunsBillRunIdEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1BillingDocuments = os.getV1BillingDocuments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1BillingPreviewRuns = os.postV1BillingPreviewRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BillingPreviewRunsBillingPreviewRunId =
  os.getV1BillingPreviewRunsBillingPreviewRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Bulk = os.postV1Bulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1BulkBulkKey = os.getV1BulkBulkKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1BulkBulkKeyStop = os.putV1BulkBulkKeyStop.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CatalogProductProductId = os.getV1CatalogProductProductId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CatalogProducts = os.getV1CatalogProducts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CatalogProductsProductIdShare = os.postV1CatalogProductsProductIdShare.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ChargeRevenueSummariesSubscriptionChargesChargeKey =
  os.getV1ChargeRevenueSummariesSubscriptionChargesChargeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ChargeRevenueSummariesCrsNumber = os.getV1ChargeRevenueSummariesCrsNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1Connections = os.postV1Connections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ContactsContactIdScrub = os.putV1ContactsContactIdScrub.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Creditmemos = os.getV1Creditmemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Creditmemos = os.postV1Creditmemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CreditmemosCreditMemoId = os.getV1CreditmemosCreditMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1CreditmemosCreditMemoId = os.putV1CreditmemosCreditMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1CreditmemosCreditMemoId = os.deleteV1CreditmemosCreditMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1CreditmemosCreditMemoIdApply = os.putV1CreditmemosCreditMemoIdApply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1CreditmemosCreditMemoIdCancel = os.putV1CreditmemosCreditMemoIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CreditmemosCreditMemoIdEmails = os.postV1CreditmemosCreditMemoIdEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CreditmemosCreditMemoIdFiles = os.postV1CreditmemosCreditMemoIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CreditmemosCreditMemoIdItems = os.getV1CreditmemosCreditMemoIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CreditmemosCreditMemoIdItemsCmitemid =
  os.getV1CreditmemosCreditMemoIdItemsCmitemid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems =
  os.getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CreditmemosCreditMemoIdParts = os.getV1CreditmemosCreditMemoIdParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CreditmemosCreditMemoIdPartsPartid =
  os.getV1CreditmemosCreditMemoIdPartsPartid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CreditmemosCreditMemoIdPartsPartidItemparts =
  os.getV1CreditmemosCreditMemoIdPartsPartidItemparts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid =
  os.getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1CreditmemosCreditMemoIdPdfs = os.postV1CreditmemosCreditMemoIdPdfs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1CreditmemosCreditMemoIdPost = os.putV1CreditmemosCreditMemoIdPost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CreditmemosCreditMemoIdTaxationitems =
  os.postV1CreditmemosCreditMemoIdTaxationitems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1CreditmemosCreditMemoIdUnapply = os.putV1CreditmemosCreditMemoIdUnapply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1CreditmemosCreditMemoIdUnpost = os.putV1CreditmemosCreditMemoIdUnpost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1CreditmemosCreditmemoIdRefunds = os.postV1CreditmemosCreditmemoIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1CustomExchangeRatesCurrency = os.getV1CustomExchangeRatesCurrency.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Debitmemos = os.getV1Debitmemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Debitmemos = os.postV1Debitmemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Debitmemos = os.putV1Debitmemos.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DebitmemosDebitMemoId = os.getV1DebitmemosDebitMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DebitmemosDebitMemoId = os.putV1DebitmemosDebitMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1DebitmemosDebitMemoId = os.deleteV1DebitmemosDebitMemoId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DebitmemosDebitMemoIdApplicationParts =
  os.getV1DebitmemosDebitMemoIdApplicationParts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DebitmemosDebitMemoIdCancel = os.putV1DebitmemosDebitMemoIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DebitmemosDebitMemoIdCollect = os.postV1DebitmemosDebitMemoIdCollect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DebitmemosDebitMemoIdEmails = os.postV1DebitmemosDebitMemoIdEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DebitmemosDebitMemoIdFiles = os.postV1DebitmemosDebitMemoIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DebitmemosDebitMemoIdItems = os.getV1DebitmemosDebitMemoIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DebitmemosDebitMemoIdItemsDmitemid =
  os.getV1DebitmemosDebitMemoIdItemsDmitemid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems =
  os.getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DebitmemosDebitMemoIdPdfs = os.postV1DebitmemosDebitMemoIdPdfs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1DebitmemosDebitMemoIdPost = os.putV1DebitmemosDebitMemoIdPost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1DebitmemosDebitMemoIdTaxationitems =
  os.postV1DebitmemosDebitMemoIdTaxationitems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DebitmemosDebitMemoIdUnpost = os.putV1DebitmemosDebitMemoIdUnpost.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1DescribeObject = os.getV1DescribeObject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1DocumentProperties = os.postV1DocumentProperties.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1DocumentPropertiesDocumentPropertiesId =
  os.putV1DocumentPropertiesDocumentPropertiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1DocumentPropertiesDocumentPropertiesId =
  os.deleteV1DocumentPropertiesDocumentPropertiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1DocumentPropertiesDocumentTypeDocumentId =
  os.getV1DocumentPropertiesDocumentTypeDocumentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Entities = os.getV1Entities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Entities = os.postV1Entities.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EntitiesId = os.getV1EntitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EntitiesId = os.putV1EntitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1EntitiesId = os.deleteV1EntitiesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EntitiesIdProvision = os.putV1EntitiesIdProvision.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1EntityConnections = os.getV1EntityConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1EntityConnections = os.postV1EntityConnections.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EntityConnectionsConnectionIdAccept =
  os.putV1EntityConnectionsConnectionIdAccept.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EntityConnectionsConnectionIdDeny =
  os.putV1EntityConnectionsConnectionIdDeny.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1EntityConnectionsConnectionIdDisconnect =
  os.putV1EntityConnectionsConnectionIdDisconnect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1FilesFileId = os.getV1FilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GatewaySettlementPaymentsPaymentIdChargeback =
  os.postV1GatewaySettlementPaymentsPaymentIdChargeback.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GatewaySettlementPaymentsPaymentIdReject =
  os.postV1GatewaySettlementPaymentsPaymentIdReject.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1GatewaySettlementPaymentsPaymentIdSettle =
  os.postV1GatewaySettlementPaymentsPaymentIdSettle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1HmacSignatures = os.postV1HmacSignatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Hostedpages = os.getV1Hostedpages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Invoices = os.postV1Invoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1Invoices = os.putV1Invoices.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1InvoicesInvoiceId = os.putV1InvoicesInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1InvoicesInvoiceIdApplicationParts =
  os.getV1InvoicesInvoiceIdApplicationParts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1InvoicesInvoiceIdCreditmemos = os.postV1InvoicesInvoiceIdCreditmemos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InvoicesInvoiceIdDebitmemos = os.postV1InvoicesInvoiceIdDebitmemos.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InvoicesInvoiceIdEmails = os.postV1InvoicesInvoiceIdEmails.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InvoicesInvoiceIdFiles = os.getV1InvoicesInvoiceIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InvoicesInvoiceIdFiles = os.postV1InvoicesInvoiceIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InvoicesInvoiceIdItems = os.getV1InvoicesInvoiceIdItems.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InvoicesInvoiceIdItemsItemIdTaxationItems =
  os.getV1InvoicesInvoiceIdItemsItemIdTaxationItems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1InvoicesInvoiceIdReverse = os.putV1InvoicesInvoiceIdReverse.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1InvoicesInvoiceIdWriteOff = os.putV1InvoicesInvoiceIdWriteOff.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JournalEntries = os.postV1JournalEntries.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JournalEntriesJournalRunsJrNumber =
  os.getV1JournalEntriesJournalRunsJrNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JournalEntriesJeNumber = os.getV1JournalEntriesJeNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1JournalEntriesJeNumber = os.deleteV1JournalEntriesJeNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1JournalEntriesJeNumberBasicInformation =
  os.putV1JournalEntriesJeNumberBasicInformation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1JournalEntriesJeNumberCancel = os.putV1JournalEntriesJeNumberCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1JournalRuns = os.postV1JournalRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1JournalRunsJrNumber = os.getV1JournalRunsJrNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1JournalRunsJrNumber = os.deleteV1JournalRunsJrNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1JournalRunsJrNumberCancel = os.putV1JournalRunsJrNumberCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationHistoryCallout = os.getV1NotificationHistoryCallout.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1NotificationHistoryEmail = os.getV1NotificationHistoryEmail.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectAccount = os.postV1ObjectAccount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectAccountId = os.getV1ObjectAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectAccountId = os.putV1ObjectAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectAccountId = os.deleteV1ObjectAccountId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectAmendmentId = os.getV1ObjectAmendmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectAmendmentId = os.putV1ObjectAmendmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectAmendmentId = os.deleteV1ObjectAmendmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectBillRun = os.postV1ObjectBillRun.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectBillRunId = os.getV1ObjectBillRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectBillRunId = os.putV1ObjectBillRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectBillRunId = os.deleteV1ObjectBillRunId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectCommunicationProfileId = os.getV1ObjectCommunicationProfileId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectContact = os.postV1ObjectContact.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectContactId = os.getV1ObjectContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectContactId = os.putV1ObjectContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectContactId = os.deleteV1ObjectContactId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectCreditBalanceAdjustment = os.postV1ObjectCreditBalanceAdjustment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectCreditBalanceAdjustmentId = os.getV1ObjectCreditBalanceAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectCreditBalanceAdjustmentId = os.putV1ObjectCreditBalanceAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectExport = os.postV1ObjectExport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectExportId = os.getV1ObjectExportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectFeature = os.postV1ObjectFeature.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectFeatureId = os.getV1ObjectFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectFeatureId = os.putV1ObjectFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectFeatureId = os.deleteV1ObjectFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectImport = os.postV1ObjectImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectImportId = os.getV1ObjectImportId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectInvoiceAdjustment = os.postV1ObjectInvoiceAdjustment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoiceAdjustmentId = os.getV1ObjectInvoiceAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectInvoiceAdjustmentId = os.putV1ObjectInvoiceAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectInvoiceAdjustmentId = os.deleteV1ObjectInvoiceAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoiceItemAdjustmentId = os.getV1ObjectInvoiceItemAdjustmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectInvoiceItemAdjustmentId =
  os.deleteV1ObjectInvoiceItemAdjustmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectInvoiceItemId = os.getV1ObjectInvoiceItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectInvoicePayment = os.postV1ObjectInvoicePayment.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoicePaymentId = os.getV1ObjectInvoicePaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectInvoicePaymentId = os.putV1ObjectInvoicePaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoiceSplitItemId = os.getV1ObjectInvoiceSplitItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoiceSplitId = os.getV1ObjectInvoiceSplitId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectInvoiceId = os.getV1ObjectInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectInvoiceId = os.putV1ObjectInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectInvoiceId = os.deleteV1ObjectInvoiceId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectPayment = os.postV1ObjectPayment.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectPaymentMethod = os.postV1ObjectPaymentMethod.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectPaymentMethodSnapshotId = os.getV1ObjectPaymentMethodSnapshotId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectPaymentMethodTransactionLogId =
  os.getV1ObjectPaymentMethodTransactionLogId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectPaymentMethodId = os.getV1ObjectPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectPaymentMethodId = os.putV1ObjectPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectPaymentMethodId = os.deleteV1ObjectPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectPaymentTransactionLogId = os.getV1ObjectPaymentTransactionLogId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectPaymentId = os.getV1ObjectPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectPaymentId = os.putV1ObjectPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectPaymentId = os.deleteV1ObjectPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectProduct = os.postV1ObjectProduct.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectProductFeatureId = os.getV1ObjectProductFeatureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectProductFeatureId = os.deleteV1ObjectProductFeatureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectProductRatePlan = os.postV1ObjectProductRatePlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectProductRatePlanCharge = os.postV1ObjectProductRatePlanCharge.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectProductRatePlanChargeTierId =
  os.getV1ObjectProductRatePlanChargeTierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectProductRatePlanChargeTierId =
  os.putV1ObjectProductRatePlanChargeTierId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectProductRatePlanChargeId = os.getV1ObjectProductRatePlanChargeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectProductRatePlanChargeId = os.putV1ObjectProductRatePlanChargeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectProductRatePlanChargeId =
  os.deleteV1ObjectProductRatePlanChargeId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectProductRatePlanId = os.getV1ObjectProductRatePlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectProductRatePlanId = os.putV1ObjectProductRatePlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectProductRatePlanId = os.deleteV1ObjectProductRatePlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectProductId = os.getV1ObjectProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectProductId = os.putV1ObjectProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectProductId = os.deleteV1ObjectProductId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectRatePlanChargeTierId = os.getV1ObjectRatePlanChargeTierId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectRatePlanChargeId = os.getV1ObjectRatePlanChargeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectRatePlanChargeId = os.putV1ObjectRatePlanChargeId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectRatePlanId = os.getV1ObjectRatePlanId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ObjectRefund = os.postV1ObjectRefund.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectRefundInvoicePaymentId = os.getV1ObjectRefundInvoicePaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectRefundTransactionLogId = os.getV1ObjectRefundTransactionLogId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectRefundId = os.getV1ObjectRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectRefundId = os.putV1ObjectRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectRefundId = os.deleteV1ObjectRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectSubscriptionProductFeatureId =
  os.getV1ObjectSubscriptionProductFeatureId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectSubscriptionId = os.getV1ObjectSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectSubscriptionId = os.putV1ObjectSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectSubscriptionId = os.deleteV1ObjectSubscriptionId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectTaxationItem = os.postV1ObjectTaxationItem.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectTaxationItemId = os.getV1ObjectTaxationItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectTaxationItemId = os.putV1ObjectTaxationItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectTaxationItemId = os.deleteV1ObjectTaxationItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectUnitOfMeasure = os.postV1ObjectUnitOfMeasure.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1ObjectUnitOfMeasureId = os.getV1ObjectUnitOfMeasureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ObjectUnitOfMeasureId = os.putV1ObjectUnitOfMeasureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ObjectUnitOfMeasureId = os.deleteV1ObjectUnitOfMeasureId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1ObjectUsage = os.postV1ObjectUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ObjectUsageId = os.getV1ObjectUsageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1ObjectUsageId = os.putV1ObjectUsageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1ObjectUsageId = os.deleteV1ObjectUsageId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1OperationsBillingPreview = os.postV1OperationsBillingPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OperationsInvoiceCollect = os.postV1OperationsInvoiceCollect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrderLineItemsBulk = os.postV1OrderLineItemsBulk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrderLineItemsItemId = os.getV1OrderLineItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1OrderLineItemsItemId = os.putV1OrderLineItemsItemId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Orders = os.getV1Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Orders = os.postV1Orders.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersInvoiceOwnerAccountNumber = os.getV1OrdersInvoiceOwnerAccountNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1OrdersPreview = os.postV1OrdersPreview.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersSubscriptionSubscriptionNumber =
  os.getV1OrdersSubscriptionSubscriptionNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersSubscriptionOwnerAccountNumber =
  os.getV1OrdersSubscriptionOwnerAccountNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersTermSubscriptionNumber = os.getV1OrdersTermSubscriptionNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrdersOrderNumber = os.getV1OrdersOrderNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1OrdersOrderNumber = os.deleteV1OrdersOrderNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1OrdersOrderNumberCustomFields = os.putV1OrdersOrderNumberCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber =
  os.getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1OrdersOrderNumberRampMetrics = os.getV1OrdersOrderNumberRampMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1OrdersOrderNumberTriggerDates = os.putV1OrdersOrderNumberTriggerDates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1PaymentMethods = os.postV1PaymentMethods.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsCreditCards = os.postV1PaymentMethodsCreditCards.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentMethodsCreditCardsAccountsAccountKey =
  os.getV1PaymentMethodsCreditCardsAccountsAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PaymentMethodsCreditCardsPaymentMethodId =
  os.putV1PaymentMethodsCreditCardsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsDecryption = os.postV1PaymentMethodsDecryption.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentMethodsPaymentMethodId = os.getV1PaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentMethodsPaymentMethodId = os.putV1PaymentMethodsPaymentMethodId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1PaymentMethodsPaymentMethodId =
  os.deleteV1PaymentMethodsPaymentMethodId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsPaymentMethodIdAuthorize =
  os.postV1PaymentMethodsPaymentMethodIdAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentMethodsPaymentMethodIdProfiles =
  os.getV1PaymentMethodsPaymentMethodIdProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsPaymentMethodIdProfiles =
  os.postV1PaymentMethodsPaymentMethodIdProfiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel =
  os.postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire =
  os.postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PaymentMethodsPaymentMethodIdScrub =
  os.putV1PaymentMethodsPaymentMethodIdScrub.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PaymentMethodsPaymentMethodIdVerify =
  os.putV1PaymentMethodsPaymentMethodIdVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentMethodsPaymentMethodIdVoidAuthorize =
  os.postV1PaymentMethodsPaymentMethodIdVoidAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentRuns = os.getV1PaymentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentRuns = os.postV1PaymentRuns.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentRunsPaymentRunId = os.getV1PaymentRunsPaymentRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentRunsPaymentRunId = os.putV1PaymentRunsPaymentRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1PaymentRunsPaymentRunId = os.deleteV1PaymentRunsPaymentRunId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentRunsPaymentRunIdData = os.getV1PaymentRunsPaymentRunIdData.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentRunsPaymentRunIdSummary = os.getV1PaymentRunsPaymentRunIdSummary.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Paymentgateways = os.getV1Paymentgateways.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Payments = os.getV1Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Payments = os.postV1Payments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentsPaymentId = os.getV1PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1PaymentsPaymentId = os.putV1PaymentsPaymentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1PaymentsPaymentId = os.deleteV1PaymentsPaymentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentsPaymentIdApply = os.putV1PaymentsPaymentIdApply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentsPaymentIdCancel = os.putV1PaymentsPaymentIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentsPaymentIdParts = os.getV1PaymentsPaymentIdParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentsPaymentIdPartsPartid = os.getV1PaymentsPaymentIdPartsPartid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1PaymentsPaymentIdPartsPartidItemparts =
  os.getV1PaymentsPaymentIdPartsPartidItemparts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1PaymentsPaymentIdPartsPartidItempartsItempartid =
  os.getV1PaymentsPaymentIdPartsPartidItempartsItempartid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1PaymentsPaymentIdRefunds = os.postV1PaymentsPaymentIdRefunds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentsPaymentIdTransfer = os.putV1PaymentsPaymentIdTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1PaymentsPaymentIdUnapply = os.putV1PaymentsPaymentIdUnapply.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1QuotesDocument = os.postV1QuotesDocument.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RampsRampNumber = os.getV1RampsRampNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RampsRampNumberRampMetrics = os.getV1RampsRampNumberRampMetrics.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RateplanProductIdProductRatePlan =
  os.getV1RateplanProductIdProductRatePlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1Refunds = os.getV1Refunds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RefundsRefundIdReconcile = os.postV1RefundsRefundIdReconcile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RefundsRefundId = os.getV1RefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RefundsRefundId = os.putV1RefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1RefundsRefundId = os.deleteV1RefundsRefundId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RefundsRefundIdCancel = os.putV1RefundsRefundIdCancel.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RefundsRefundIdParts = os.getV1RefundsRefundIdParts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RefundsRefundIdPartsRefundpartid =
  os.getV1RefundsRefundIdPartsRefundpartid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RefundsRefundIdPartsRefundpartidItemparts =
  os.getV1RefundsRefundIdPartsRefundpartidItemparts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RefundsRefundIdPartsRefundpartidItempartsItempartid =
  os.getV1RefundsRefundIdPartsRefundpartidItempartsItempartid.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueEventsRevenueSchedulesRsNumber =
  os.getV1RevenueEventsRevenueSchedulesRsNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueEventsEventNumber = os.getV1RevenueEventsEventNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1RevenueItemsChargeRevenueSummariesCrsNumber =
  os.getV1RevenueItemsChargeRevenueSummariesCrsNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueItemsRevenueEventsEventNumber =
  os.getV1RevenueItemsRevenueEventsEventNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RevenueItemsRevenueEventsEventNumber =
  os.putV1RevenueItemsRevenueEventsEventNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueItemsRevenueSchedulesRsNumber =
  os.getV1RevenueItemsRevenueSchedulesRsNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RevenueItemsRevenueSchedulesRsNumber =
  os.putV1RevenueItemsRevenueSchedulesRsNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueRecognitionRulesProductChargesChargeKey =
  os.getV1RevenueRecognitionRulesProductChargesChargeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueRecognitionRulesSubscriptionChargesChargeKey =
  os.getV1RevenueRecognitionRulesSubscriptionChargesChargeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueSchedulesCreditMemoItemsCmiId =
  os.getV1RevenueSchedulesCreditMemoItemsCmiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesCreditMemoItemsCmiId =
  os.postV1RevenueSchedulesCreditMemoItemsCmiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange =
  os.postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1RevenueSchedulesDebitMemoItemsDmiId =
  os.getV1RevenueSchedulesDebitMemoItemsDmiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesDebitMemoItemsDmiId =
  os.postV1RevenueSchedulesDebitMemoItemsDmiId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange =
  os.postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey =
  os.getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey =
  os.postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange =
  os.postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1RevenueSchedulesInvoiceItemsInvoiceItemId =
  os.getV1RevenueSchedulesInvoiceItemsInvoiceItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesInvoiceItemsInvoiceItemId =
  os.postV1RevenueSchedulesInvoiceItemsInvoiceItemId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange =
  os.postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1RevenueSchedulesProductChargesChargeKeyAccountKey =
  os.getV1RevenueSchedulesProductChargesChargeKeyAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueSchedulesSubscriptionChargesChargeKey =
  os.getV1RevenueSchedulesSubscriptionChargesChargeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RevenueSchedulesSubscriptionChargesChargeKey =
  os.postV1RevenueSchedulesSubscriptionChargesChargeKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1RevenueSchedulesRsNumber = os.getV1RevenueSchedulesRsNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1RevenueSchedulesRsNumber = os.deleteV1RevenueSchedulesRsNumber.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1RevenueSchedulesRsNumberBasicInformation =
  os.putV1RevenueSchedulesRsNumberBasicInformation.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods =
  os.putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate =
  os.putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange =
  os.putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1RevproAccountingCodes = os.putV1RevproAccountingCodes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1RsaSignatures = os.postV1RsaSignatures.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1RsaSignaturesDecrypt = os.postV1RsaSignaturesDecrypt.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SequenceSets = os.getV1SequenceSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1SequenceSets = os.postV1SequenceSets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SequenceSetsId = os.getV1SequenceSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SequenceSetsId = os.putV1SequenceSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1SequenceSetsId = os.deleteV1SequenceSetsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SettingsFinanceRevenueAutomationStartDate =
  os.getV1SettingsFinanceRevenueAutomationStartDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Subscriptions = os.postV1Subscriptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsAccountsAccountKey = os.getV1SubscriptionsAccountsAccountKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1SubscriptionsPreview = os.postV1SubscriptionsPreview.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1SubscriptionsSubscriptionKey = os.getV1SubscriptionsSubscriptionKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1SubscriptionsSubscriptionKey = os.putV1SubscriptionsSubscriptionKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1SubscriptionsSubscriptionKeyCancel =
  os.putV1SubscriptionsSubscriptionKeyCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsSubscriptionKeyRenew =
  os.putV1SubscriptionsSubscriptionKeyRenew.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsSubscriptionKeyResume =
  os.putV1SubscriptionsSubscriptionKeyResume.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsSubscriptionKeySuspend =
  os.putV1SubscriptionsSubscriptionKeySuspend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsSubscriptionKeyVersionsVersion =
  os.getV1SubscriptionsSubscriptionKeyVersionsVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsSubscriptionKeyRampMetrics =
  os.getV1SubscriptionsSubscriptionKeyRampMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1SubscriptionsSubscriptionKeyRamps =
  os.getV1SubscriptionsSubscriptionKeyRamps.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsSubscriptionNumberCustomFields =
  os.putV1SubscriptionsSubscriptionNumberCustomFields.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields =
  os.putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1TaxationitemsId = os.getV1TaxationitemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1TaxationitemsId = os.putV1TaxationitemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1TaxationitemsId = os.deleteV1TaxationitemsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransactionsInvoicesAccountsAccountKey =
  os.getV1TransactionsInvoicesAccountsAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1TransactionsPaymentsAccountsAccountKey =
  os.getV1TransactionsPaymentsAccountsAccountKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1Usage = os.postV1Usage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1UsageAccountsAccountKey = os.getV1UsageAccountsAccountKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1UsersUsernameAcceptAccess = os.putV1UsersUsernameAcceptAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1UsersUsernameAccessibleEntities = os.getV1UsersUsernameAccessibleEntities.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1UsersUsernameDenyAccess = os.putV1UsersUsernameDenyAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1UsersUsernameRequestAccess = os.putV1UsersUsernameRequestAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
