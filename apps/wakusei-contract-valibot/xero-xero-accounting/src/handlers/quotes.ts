import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getQuotes = os.getQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotes = os.postQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotes = os.putQuotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteID = os.getQuotesQuoteID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postQuotesQuoteID = os.postQuotesQuoteID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIDHistory = os.getQuotesQuoteIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putQuotesQuoteIDHistory = os.putQuotesQuoteIDHistory.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIDPdf = os.getQuotesQuoteIDPdf.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIDAttachments = os.getQuotesQuoteIDAttachments.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getQuotesQuoteIDAttachmentsAttachmentID =
  os.getQuotesQuoteIDAttachmentsAttachmentID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getQuotesQuoteIDAttachmentsFileName = os.getQuotesQuoteIDAttachmentsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postQuotesQuoteIDAttachmentsFileName = os.postQuotesQuoteIDAttachmentsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putQuotesQuoteIDAttachmentsFileName = os.putQuotesQuoteIDAttachmentsFileName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
