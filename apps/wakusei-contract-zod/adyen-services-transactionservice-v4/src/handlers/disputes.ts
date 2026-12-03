import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDisputes = os.getDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDisputes = os.postDisputes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisputesDisputeIdAttachments = os.getDisputesDisputeIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDisputesDisputeIdAttachments = os.postDisputesDisputeIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDisputesDisputeIdAttachmentsAttachmentId =
  os.getDisputesDisputeIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDisputesDisputeIdAttachmentsAttachmentId =
  os.deleteDisputesDisputeIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDisputesId = os.getDisputesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDisputesId = os.patchDisputesId.handler(async ({ input }) => { throw new Error('Not implemented') })
