import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAttachmentsAttachmentIdAccept = os.postAttachmentsAttachmentIdAccept.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAttachmentsAttachmentId = os.deleteAttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAttachments = os.getAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAttachmentsAttachmentIdReject = os.postAttachmentsAttachmentIdReject.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
