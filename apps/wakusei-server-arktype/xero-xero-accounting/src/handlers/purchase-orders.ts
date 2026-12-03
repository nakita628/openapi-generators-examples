import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AttachmentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  ValidationErrorSchema,
} from '../components'

export const getPurchaseOrders = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders',
    tags: ['Accounting'],
    summary: 'Retrieves purchase orders',
    successDescription:
      'Success - return response of type PurchaseOrder array of all PurchaseOrder',
  })
  .input(
    type({
      'Status?': type("'DRAFT' | 'SUBMITTED' | 'AUTHORISED' | 'BILLED' | 'DELETED'"),
      'DateFrom?': type('string'),
      'DateTo?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPurchaseOrders = os
  .route({
    method: 'POST',
    path: '/PurchaseOrders',
    tags: ['Accounting'],
    summary: 'Updates or creates one or more purchase orders',
    successDescription:
      'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
  })
  .input(
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'PurchaseOrders?': type(PurchaseOrderSchema).array(),
    }),
  )
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPurchaseOrders = os
  .route({
    method: 'PUT',
    path: '/PurchaseOrders',
    tags: ['Accounting'],
    summary: 'Creates one or more purchase orders',
    successDescription:
      'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
  })
  .input(
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'PurchaseOrders?': type(PurchaseOrderSchema).array(),
    }),
  )
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderIDPdf = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/pdf',
    tags: ['Accounting'],
    summary: 'Retrieves specific purchase order as PDF files using a unique purchase order Id',
    successDescription:
      'Success - return response of byte array pdf version of specified Purchase Orders',
  })
  .input(type({ PurchaseOrderID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderID = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific purchase order using a unique purchase order Id',
    successDescription:
      'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
  })
  .input(type({ PurchaseOrderID: type('string.uuid') }))
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPurchaseOrdersPurchaseOrderID = os
  .route({
    method: 'POST',
    path: '/PurchaseOrders/{PurchaseOrderID}',
    tags: ['Accounting'],
    summary: 'Updates a specific purchase order',
    successDescription:
      'Success - return response of type PurchaseOrder array for updated PurchaseOrder',
  })
  .input(
    type({
      PurchaseOrderID: type('string.uuid'),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'PurchaseOrders?': type(PurchaseOrderSchema).array(),
    }),
  )
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderNumber = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderNumber}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific purchase order using purchase order number',
    successDescription:
      'Success - return response of type PurchaseOrder array for specified PurchaseOrder',
  })
  .input(type({ PurchaseOrderNumber: type('string') }))
  .output(PurchaseOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderIDHistory = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history for a specific purchase order',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(type({ PurchaseOrderID: type('string.uuid') }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPurchaseOrdersPurchaseOrderIDHistory = os
  .route({
    method: 'PUT',
    path: '/PurchaseOrders/{PurchaseOrderID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific purchase orders',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    type({
      PurchaseOrderID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderIDAttachments = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific purchase order',
    successDescription: 'Success - return response of type Attachments array of Purchase Orders',
  })
  .input(type({ PurchaseOrderID: type('string.uuid') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderIDAttachmentsAttachmentID = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{AttachmentID}',
    tags: ['Accounting'],
    summary:
      'Retrieves specific attachment for a specific purchase order using a unique attachment Id',
    successDescription: 'Success - return response of attachment for Account as binary data',
  })
  .input(type({ PurchaseOrderID: type('string.uuid'), AttachmentID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment for a specific purchase order by filename',
    successDescription: 'Success - return response of attachment for Purchase Order as binary data',
  })
  .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment for a specific purchase order by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates attachment for a specific purchase order',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(type({ PurchaseOrderID: type('string.uuid'), FileName: type('string') }))
  .output(AttachmentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
