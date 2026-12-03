import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAttachmentsAttachmentGid = os.getAttachmentsAttachmentGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAttachmentsAttachmentGid = os.deleteAttachmentsAttachmentGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAttachments = os.getAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttachments = os.postAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
