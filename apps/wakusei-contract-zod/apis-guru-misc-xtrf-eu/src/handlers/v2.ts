import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2JobsForExternalId = os.getV2JobsForExternalId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2JobsJobId = os.getV2JobsJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2JobsJobIdDates = os.putV2JobsJobIdDates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2JobsJobIdFilesAddExternalLink = os.postV2JobsJobIdFilesAddExternalLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2JobsJobIdFilesDelivered = os.getV2JobsJobIdFilesDelivered.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2JobsJobIdFilesDeliveredAdd = os.putV2JobsJobIdFilesDeliveredAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2JobsJobIdFilesDeliveredAddLink = os.postV2JobsJobIdFilesDeliveredAddLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2JobsJobIdFilesDeliveredUpload = os.postV2JobsJobIdFilesDeliveredUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2JobsJobIdFilesSharedReferenceFiles =
  os.getV2JobsJobIdFilesSharedReferenceFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2JobsJobIdFilesSharedReferenceFilesShare =
  os.putV2JobsJobIdFilesSharedReferenceFilesShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2JobsJobIdFilesSharedWorkFiles = os.getV2JobsJobIdFilesSharedWorkFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2JobsJobIdFilesSharedWorkFilesShare =
  os.putV2JobsJobIdFilesSharedWorkFilesShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2JobsJobIdFilesStopSharing = os.putV2JobsJobIdFilesStopSharing.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2JobsJobIdInstructions = os.putV2JobsJobIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2JobsJobIdStatus = os.putV2JobsJobIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2JobsJobIdVendor = os.putV2JobsJobIdVendor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Projects = os.postV2Projects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectsFilesArchive = os.postV2ProjectsFilesArchive.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsFilesFileId = os.getV2ProjectsFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProjectsFilesFileIdDownloadFileName =
  os.getV2ProjectsFilesFileIdDownloadFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProjectsForExternalIdExternalProjectId =
  os.getV2ProjectsForExternalIdExternalProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProjectsProjectId = os.getV2ProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectsProjectIdAddJob = os.postV2ProjectsProjectIdAddJob.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdCatToolProject = os.getV2ProjectsProjectIdCatToolProject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdClientContacts = os.getV2ProjectsProjectIdClientContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdClientContacts = os.putV2ProjectsProjectIdClientContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdClientDeadline = os.putV2ProjectsProjectIdClientDeadline.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdClientNotes = os.putV2ProjectsProjectIdClientNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdClientReferenceNumber =
  os.putV2ProjectsProjectIdClientReferenceNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProjectsProjectIdCustomFields = os.getV2ProjectsProjectIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdCustomFieldsKey =
  os.putV2ProjectsProjectIdCustomFieldsKey.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2ProjectsProjectIdFiles = os.getV2ProjectsProjectIdFiles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdFilesAdd = os.putV2ProjectsProjectIdFilesAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ProjectsProjectIdFilesAddExternalLink =
  os.postV2ProjectsProjectIdFilesAddExternalLink.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectsProjectIdFilesAddLink = os.postV2ProjectsProjectIdFilesAddLink.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdFilesDeliverable =
  os.getV2ProjectsProjectIdFilesDeliverable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectsProjectIdFilesUpload = os.postV2ProjectsProjectIdFilesUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdFinance = os.getV2ProjectsProjectIdFinance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2ProjectsProjectIdFinancePayables =
  os.postV2ProjectsProjectIdFinancePayables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ProjectsProjectIdFinancePayablesPayableId =
  os.putV2ProjectsProjectIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ProjectsProjectIdFinancePayablesPayableId =
  os.deleteV2ProjectsProjectIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ProjectsProjectIdFinanceReceivables =
  os.postV2ProjectsProjectIdFinanceReceivables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ProjectsProjectIdFinanceReceivablesReceivableId =
  os.putV2ProjectsProjectIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2ProjectsProjectIdFinanceReceivablesReceivableId =
  os.deleteV2ProjectsProjectIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ProjectsProjectIdInternalNotes = os.putV2ProjectsProjectIdInternalNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdJobs = os.getV2ProjectsProjectIdJobs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdOrderDate = os.putV2ProjectsProjectIdOrderDate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2ProjectsProjectIdProcess = os.getV2ProjectsProjectIdProcess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdSourceLanguage = os.putV2ProjectsProjectIdSourceLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdSpecialization = os.putV2ProjectsProjectIdSpecialization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdStatus = os.putV2ProjectsProjectIdStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2ProjectsProjectIdTargetLanguages =
  os.putV2ProjectsProjectIdTargetLanguages.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ProjectsProjectIdVendorInstructions =
  os.putV2ProjectsProjectIdVendorInstructions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2ProjectsProjectIdVolume = os.putV2ProjectsProjectIdVolume.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2Quotes = os.postV2Quotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2QuotesFilesArchive = os.postV2QuotesFilesArchive.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QuotesFilesFileId = os.getV2QuotesFilesFileId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QuotesFilesFileIdDownloadFileName =
  os.getV2QuotesFilesFileIdDownloadFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QuotesQuoteId = os.getV2QuotesQuoteId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdBusinessDays = os.putV2QuotesQuoteIdBusinessDays.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2QuotesQuoteIdClientContacts = os.getV2QuotesQuoteIdClientContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdClientContacts = os.putV2QuotesQuoteIdClientContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdClientNotes = os.putV2QuotesQuoteIdClientNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdClientReferenceNumber =
  os.putV2QuotesQuoteIdClientReferenceNumber.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QuotesQuoteIdCustomFields = os.getV2QuotesQuoteIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdCustomFieldsKey = os.putV2QuotesQuoteIdCustomFieldsKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdExpectedDeliveryDate =
  os.putV2QuotesQuoteIdExpectedDeliveryDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2QuotesQuoteIdFiles = os.getV2QuotesQuoteIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdFilesAdd = os.putV2QuotesQuoteIdFilesAdd.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2QuotesQuoteIdFilesUpload = os.postV2QuotesQuoteIdFilesUpload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2QuotesQuoteIdFinance = os.getV2QuotesQuoteIdFinance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2QuotesQuoteIdFinancePayables = os.postV2QuotesQuoteIdFinancePayables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdFinancePayablesPayableId =
  os.putV2QuotesQuoteIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2QuotesQuoteIdFinancePayablesPayableId =
  os.deleteV2QuotesQuoteIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2QuotesQuoteIdFinanceReceivables =
  os.postV2QuotesQuoteIdFinanceReceivables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdFinanceReceivablesReceivableId =
  os.putV2QuotesQuoteIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2QuotesQuoteIdFinanceReceivablesReceivableId =
  os.deleteV2QuotesQuoteIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdInternalNotes = os.putV2QuotesQuoteIdInternalNotes.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2QuotesQuoteIdJobs = os.getV2QuotesQuoteIdJobs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdQuoteExpiry = os.putV2QuotesQuoteIdQuoteExpiry.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdSourceLanguage = os.putV2QuotesQuoteIdSourceLanguage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdSpecialization = os.putV2QuotesQuoteIdSpecialization.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdStatus = os.putV2QuotesQuoteIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV2QuotesQuoteIdTargetLanguages = os.putV2QuotesQuoteIdTargetLanguages.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdVendorInstructions = os.putV2QuotesQuoteIdVendorInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV2QuotesQuoteIdVolume = os.putV2QuotesQuoteIdVolume.handler(async ({ input }) => { throw new Error('Not implemented') })
