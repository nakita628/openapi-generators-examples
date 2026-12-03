import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getEmails = os.getEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmails = os.postEmails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsEmailId = os.getEmailsEmailId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchEmailsEmailId = os.patchEmailsEmailId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailsEmailIdCancel = os.postEmailsEmailIdCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailsEmailIdShare = os.postEmailsEmailIdShare.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postEmailsBatch = os.postEmailsBatch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsEmailIdAttachments = os.getEmailsEmailIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailsEmailIdAttachmentsAttachmentId =
  os.getEmailsEmailIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsReceiving = os.getEmailsReceiving.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsReceivingEmailId = os.getEmailsReceivingEmailId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailsReceivingEmailIdAttachments = os.getEmailsReceivingEmailIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getEmailsReceivingEmailIdAttachmentsAttachmentId =
  os.getEmailsReceivingEmailIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getEmailsMetrics = os.getEmailsMetrics.handler(async ({ input }) => { throw new Error('Not implemented') })
