import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  RepeatingInvoiceSchema,
  RepeatingInvoicesSchema,
} from '../components'

export const getRepeatingInvoices = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices',
    tags: ['Accounting'],
    summary: 'Retrieves repeating invoices',
    successDescription:
      'Success - return response of type Repeating Invoices array for all Repeating Invoice',
  })
  .input(v.object({ where: v.optional(v.string()), order: v.optional(v.string()) }))
  .output(RepeatingInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepeatingInvoices = os
  .route({
    method: 'POST',
    path: '/RepeatingInvoices',
    tags: ['Accounting'],
    summary: 'Creates or deletes one or more repeating invoice templates',
    successDescription:
      'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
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
      RepeatingInvoices: v.optional(v.array(RepeatingInvoiceSchema)),
    }),
  )
  .output(RepeatingInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepeatingInvoices = os
  .route({
    method: 'PUT',
    path: '/RepeatingInvoices',
    tags: ['Accounting'],
    summary: 'Creates one or more repeating invoice templates',
    successDescription:
      'Success - return response of type RepeatingInvoices array with newly created RepeatingInvoice',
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
      RepeatingInvoices: v.optional(v.array(RepeatingInvoiceSchema)),
    }),
  )
  .output(RepeatingInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepeatingInvoicesRepeatingInvoiceID = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific repeating invoice by using a unique repeating invoice Id',
    successDescription:
      'Success - return response of type Repeating Invoices array with a specified Repeating Invoice',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(RepeatingInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepeatingInvoicesRepeatingInvoiceID = os
  .route({
    method: 'POST',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific repeating invoice template',
    successDescription:
      'Success - return response of type RepeatingInvoices array with deleted Invoice',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      RepeatingInvoices: v.optional(v.array(RepeatingInvoiceSchema)),
    }),
  )
  .output(RepeatingInvoicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepeatingInvoicesRepeatingInvoiceIDAttachments = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments from a specific repeating invoice',
    successDescription:
      'Success - return response of type Attachments array with all Attachments for a specified Repeating Invoice',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific repeating invoice',
    successDescription:
      'Success - return response of attachment for Repeating Invoice as binary data',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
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

export const getRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment from a specific repeating invoices by file name',
    successDescription:
      'Success - return response of attachment for Repeating Invoice as binary data',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment from a specific repeating invoices by file name',
    successDescription:
      'Success - return response of type Attachments array with specified Attachment for a specified Repeating Invoice',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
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

export const putRepeatingInvoicesRepeatingInvoiceIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates an attachment from a specific repeating invoices by file name',
    successDescription:
      'Success - return response of type Attachments array with updated Attachment for a specified Repeating Invoice',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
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

export const getRepeatingInvoicesRepeatingInvoiceIDHistory = os
  .route({
    method: 'GET',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history record for a specific repeating invoice',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepeatingInvoicesRepeatingInvoiceIDHistory = os
  .route({
    method: 'PUT',
    path: '/RepeatingInvoices/{RepeatingInvoiceID}/History',
    tags: ['Accounting'],
    summary: 'Creates a  history record for a specific repeating invoice',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    v.object({
      RepeatingInvoiceID: v.pipe(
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
