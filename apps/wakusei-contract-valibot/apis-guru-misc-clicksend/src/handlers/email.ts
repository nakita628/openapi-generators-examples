import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const putEmailAddressVerifyEmailAddressIdSend =
  os.putEmailAddressVerifyEmailAddressIdSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putEmailAddressVerifyEmailAddressIdVerifyActivationToken =
  os.putEmailAddressVerifyEmailAddressIdVerifyActivationToken.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailAddresses = os.getEmailAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailAddresses = os.postEmailAddresses.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailAddressesEmailAddressId = os.getEmailAddressesEmailAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEmailAddressesEmailAddressId = os.deleteEmailAddressesEmailAddressId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailHistory = os.getEmailHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailHistoryExportFilenameFilename =
  os.getEmailHistoryExportFilenameFilename.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailMasterTemplates = os.getEmailMasterTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailMasterTemplatesCategories = os.getEmailMasterTemplatesCategories.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailMasterTemplatesCategoriesCategoryId =
  os.getEmailMasterTemplatesCategoriesCategoryId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates =
  os.getEmailMasterTemplatesCategoriesCategoryIdMasterTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailMasterTemplatesTemplateId = os.getEmailMasterTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postEmailPrice = os.postEmailPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailReceipts = os.postEmailReceipts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailSend = os.postEmailSend.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailTemplates = os.getEmailTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailTemplates = os.postEmailTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailTemplatesImagesTemplateId = os.postEmailTemplatesImagesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailTemplatesTemplateId = os.getEmailTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putEmailTemplatesTemplateId = os.putEmailTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteEmailTemplatesTemplateId = os.deleteEmailTemplatesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
