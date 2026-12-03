import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      DateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      DateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ExpiryDateFrom: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ExpiryDateTo: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      ContactID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      Status: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      order: v.optional(v.string()),
      QuoteNumber: v.optional(v.string()),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      Quotes: v.optional(v.array(QuoteSchema)),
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
    v.object({
      summarizeErrors: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      Quotes: v.optional(v.array(QuoteSchema)),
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Quotes: v.optional(v.array(QuoteSchema)),
    }),
  )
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      HistoryRecords: v.optional(v.array(HistoryRecordSchema)),
    }),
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachments = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific quote',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      AttachmentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of attachment for Quote as binary data',
  })
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postQuotesQuoteIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/Quotes/{QuoteID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific quote by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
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
  .input(
    v.object({
      QuoteID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
