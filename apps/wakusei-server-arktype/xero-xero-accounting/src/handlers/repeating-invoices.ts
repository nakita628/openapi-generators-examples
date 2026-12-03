import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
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
  .input(type({ RepeatingInvoiceID: type('string.uuid') }))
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
    type({
      RepeatingInvoiceID: type('string.uuid'),
      'RepeatingInvoices?': type(RepeatingInvoiceSchema).array(),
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
  .input(type({ RepeatingInvoiceID: type('string.uuid') }))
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
  .input(type({ RepeatingInvoiceID: type('string.uuid'), AttachmentID: type('string.uuid') }))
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
  .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ RepeatingInvoiceID: type('string.uuid'), FileName: type('string') }))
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
  .input(type({ RepeatingInvoiceID: type('string.uuid') }))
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
    type({
      RepeatingInvoiceID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
