import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Status: v.optional(v.picklist(['DRAFT', 'SUBMITTED', 'AUTHORISED', 'BILLED', 'DELETED'])),
      DateFrom: v.optional(v.string()),
      DateTo: v.optional(v.string()),
      order: v.optional(v.string()),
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
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      PurchaseOrders: v.optional(v.array(PurchaseOrderSchema)),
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
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      PurchaseOrders: v.optional(v.array(PurchaseOrderSchema)),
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
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      pagination: v.optional(PaginationSchema),
      Warnings: v.optional(
        v.pipe(
          v.array(ValidationErrorSchema),
          v.description('Displays array of warning messages from the API'),
        ),
      ),
      PurchaseOrders: v.optional(v.array(PurchaseOrderSchema)),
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
  .input(v.object({ PurchaseOrderNumber: v.string() }))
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
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PurchaseOrderID: v.pipe(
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

export const getPurchaseOrdersPurchaseOrderIDAttachments = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments',
    tags: ['Accounting'],
    summary: 'Retrieves attachments for a specific purchase order',
    successDescription: 'Success - return response of type Attachments array of Purchase Orders',
  })
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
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

export const getPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'GET',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific attachment for a specific purchase order by filename',
    successDescription: 'Success - return response of attachment for Purchase Order as binary data',
  })
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      FileName: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'POST',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Updates a specific attachment for a specific purchase order by filename',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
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

export const putPurchaseOrdersPurchaseOrderIDAttachmentsFileName = os
  .route({
    method: 'PUT',
    path: '/PurchaseOrders/{PurchaseOrderID}/Attachments/{FileName}',
    tags: ['Accounting'],
    summary: 'Creates attachment for a specific purchase order',
    successDescription: 'Success - return response of type Attachments array of Attachment',
  })
  .input(
    v.object({
      PurchaseOrderID: v.pipe(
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
