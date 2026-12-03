import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'DateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'DateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ExpiryDateFrom?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ExpiryDateTo?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'ContactID?': type('string.uuid'),
      'Status?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'order?': type('string'),
      'QuoteNumber?': type('string'),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Quotes?': type(QuoteSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Quotes?': type(QuoteSchema).array(),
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
  .input(type({ QuoteID: type('string.uuid') }))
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
  .input(type({ QuoteID: type('string.uuid'), 'Quotes?': type(QuoteSchema).array() }))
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
  .input(type({ QuoteID: type('string.uuid') }))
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
    type({ QuoteID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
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
  .input(type({ QuoteID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachments = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific quote',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ QuoteID: type('string.uuid') }))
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
  .input(type({ QuoteID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of attachment for Quote as binary data',
  })
  .input(type({ QuoteID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ QuoteID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ QuoteID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
