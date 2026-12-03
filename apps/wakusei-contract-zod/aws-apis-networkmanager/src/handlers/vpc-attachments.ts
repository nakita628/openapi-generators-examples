import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postVpcAttachments = os.postVpcAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getVpcAttachmentsAttachmentId = os.getVpcAttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchVpcAttachmentsAttachmentId = os.patchVpcAttachmentsAttachmentId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
