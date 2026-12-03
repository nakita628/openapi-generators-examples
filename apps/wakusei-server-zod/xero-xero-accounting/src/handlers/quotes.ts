import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  QuoteSchema,
  QuotesSchema,
} from '../components'

export const getQuotes = os
  .route({
    method: 'GET',
    path: '/Quotes',
    tags: ['Accounting'],
    summary: 'Retrieves sales quotes',
    successDescription: 'Success - return response of type quotes array with all quotes',
  })
  .input(
    z.object({
      DateFrom: z.iso.date().exactOptional(),
      DateTo: z.iso.date().exactOptional(),
      ExpiryDateFrom: z.iso.date().exactOptional(),
      ExpiryDateTo: z.iso.date().exactOptional(),
      ContactID: z.uuid().exactOptional(),
      Status: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      order: z.string().exactOptional(),
      QuoteNumber: z.string().exactOptional(),
    }),
  )
  .output(QuotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotes = os
  .route({
    method: 'POST',
    path: '/Quotes',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more quotes',
    successDescription:
      'Success - return response of type Quotes array with updated or created Quote',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      Quotes: z.array(QuoteSchema).exactOptional(),
    }),
  )
  .output(QuotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotes = os
  .route({
    method: 'PUT',
    path: '/Quotes',
    tags: ['Accounting'],
    summary: 'Create one or more quotes',
    successDescription:
      'Success - return response of type Quotes with array with newly created Quote',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      Quotes: z.array(QuoteSchema).exactOptional(),
    }),
  )
  .output(QuotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteID = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific quote using a unique quote Id',
    successDescription: 'Success - return response of type Quotes array with specified Quote',
  })
  .input(z.object({ QuoteID: z.uuid() }))
  .output(QuotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteID = os
  .route({
    method: 'POST',
    path: '/Quotes/{QuoteID}',
    tags: ['Accounting'],
    summary: 'Updates a specific quote',
    successDescription: 'Success - return response of type Quotes array with updated Quote',
  })
  .input(z.object({ QuoteID: z.uuid(), Quotes: z.array(QuoteSchema).exactOptional() }))
  .output(QuotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDHistory = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific quote',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ QuoteID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIDHistory = os
  .route({
    method: 'PUT',
    path: '/Quotes/{QuoteID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific quote',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({ QuoteID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDPdf = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/pdf',
    tags: ['Accounting'],
    summary: 'Retrieves a specific quote as a PDF file using a unique quote Id',
    successDescription: 'Success - return response of byte array pdf version of specified Quotes',
  })
  .input(z.object({ QuoteID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachments = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific quote',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(z.object({ QuoteID: z.uuid() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific quote using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Quote as binary data',
  })
  .input(z.object({ QuoteID: z.uuid(), AttachmentID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of attachment for Quote as binary data',
  })
  .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates attachment for a specific quote',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(z.object({ QuoteID: z.uuid(), FileName: z.string() }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
