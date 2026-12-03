import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getManualJournals = os.getManualJournals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postManualJournals = os.postManualJournals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putManualJournals = os.putManualJournals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManualJournalsManualJournalID = os.getManualJournalsManualJournalID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postManualJournalsManualJournalID = os.postManualJournalsManualJournalID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getManualJournalsManualJournalIDAttachments =
  os.getManualJournalsManualJournalIDAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManualJournalsManualJournalIDAttachmentsAttachmentID =
  os.getManualJournalsManualJournalIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManualJournalsManualJournalIDAttachmentsFileName =
  os.getManualJournalsManualJournalIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postManualJournalsManualJournalIDAttachmentsFileName =
  os.postManualJournalsManualJournalIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putManualJournalsManualJournalIDAttachmentsFileName =
  os.putManualJournalsManualJournalIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getManualJournalsManualJournalIDHistory =
  os.getManualJournalsManualJournalIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putManualJournalsManualJournalIDHistory =
  os.putManualJournalsManualJournalIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
