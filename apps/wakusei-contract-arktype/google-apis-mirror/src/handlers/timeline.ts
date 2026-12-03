import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTimeline = os.getTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTimeline = os.postTimeline.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimelineId = os.getTimelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putTimelineId = os.putTimelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTimelineId = os.deleteTimelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchTimelineId = os.patchTimelineId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTimelineItemIdAttachments = os.getTimelineItemIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTimelineItemIdAttachments = os.postTimelineItemIdAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTimelineItemIdAttachmentsAttachmentId =
  os.getTimelineItemIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTimelineItemIdAttachmentsAttachmentId =
  os.deleteTimelineItemIdAttachmentsAttachmentId.handler(async ({ input }) => { throw new Error('Not implemented') })
