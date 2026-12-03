import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreditNotes = os.getCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditNotes = os.postCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCreditNotes = os.putCreditNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesCreditNoteID = os.getCreditNotesCreditNoteID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCreditNotesCreditNoteID = os.postCreditNotesCreditNoteID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCreditNotesCreditNoteIDAttachments =
  os.getCreditNotesCreditNoteIDAttachments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesCreditNoteIDAttachmentsAttachmentID =
  os.getCreditNotesCreditNoteIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesCreditNoteIDAttachmentsFileName =
  os.getCreditNotesCreditNoteIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreditNotesCreditNoteIDAttachmentsFileName =
  os.postCreditNotesCreditNoteIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCreditNotesCreditNoteIDAttachmentsFileName =
  os.putCreditNotesCreditNoteIDAttachmentsFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesCreditNoteIDPdf = os.getCreditNotesCreditNoteIDPdf.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCreditNotesCreditNoteIDAllocations =
  os.putCreditNotesCreditNoteIDAllocations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCreditNotesCreditNoteIDAllocationsAllocationID =
  os.deleteCreditNotesCreditNoteIDAllocationsAllocationID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCreditNotesCreditNoteIDHistory = os.getCreditNotesCreditNoteIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putCreditNotesCreditNoteIDHistory = os.putCreditNotesCreditNoteIDHistory.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
