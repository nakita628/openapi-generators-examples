import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentInsertSchema,
  DocumentListSchema,
  DocumentPublicUrlSchema,
  DocumentSchema,
  OnlineSzamlaStatusSchema,
  PaymentHistorySchema,
  PaymentMethodSchema,
  PaymentStatusSchema,
  SendDocumentSchema,
} from '../components'

export const getDocuments = os
  .route({
    method: 'GET',
    path: '/documents',
    tags: ['Document'],
    summary: 'List all documents',
    description:
      'Returns a list of your documents. The documents are returned sorted by creation date, with the most recent documents appearing first.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      block_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      partner_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      payment_method: PaymentMethodSchema.exactOptional(),
      payment_status: PaymentStatusSchema.exactOptional(),
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      start_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_number: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      start_year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      end_year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DocumentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocuments = os
  .route({
    method: 'POST',
    path: '/documents',
    tags: ['Document'],
    summary: 'Create a document',
    description: 'Create a new document. Returns a document object if the create is succeded.',
    successStatus: 201,
    successDescription: 'Document created successfully.',
  })
  .input(DocumentInsertSchema)
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsId = os
  .route({
    method: 'GET',
    path: '/documents/{id}',
    tags: ['Document'],
    summary: 'Retrieve a document',
    description: 'Retrieves the details of an existing document.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsIdCancel = os
  .route({
    method: 'POST',
    path: '/documents/{id}/cancel',
    tags: ['Document'],
    summary: 'Cancel a document',
    description:
      'Cancel a document. Returns a cancellation document object if the cancellation is succeded.',
    successDescription: 'Document cancellation successfully. Cancel document returned.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsIdCreateFromProforma = os
  .route({
    method: 'POST',
    path: '/documents/{id}/create-from-proforma',
    tags: ['Document'],
    summary: 'Create a document from proforma.',
    description:
      'Create a new document from proforma. Returns a document object if the create is succeded.',
    successStatus: 201,
    successDescription: 'Document created successfully.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsIdDownload = os
  .route({
    method: 'GET',
    path: '/documents/{id}/download',
    tags: ['Document'],
    summary: 'Download a document in PDF format.',
    description: 'Download a document. Returns a document in PDF format.',
    successDescription: 'Document PDF file.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsIdOnlineSzamla = os
  .route({
    method: 'GET',
    path: '/documents/{id}/online-szamla',
    tags: ['Document'],
    summary: 'Retrieve a document Online Számla status',
    description: 'Retrieves the details of an existing document status.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(OnlineSzamlaStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsIdPayments = os
  .route({
    method: 'GET',
    path: '/documents/{id}/payments',
    tags: ['Document'],
    summary: 'Retrieve a payment histroy',
    description: 'Retrieves the details of payment history an existing document.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDocumentsIdPayments = os
  .route({
    method: 'PUT',
    path: '/documents/{id}/payments',
    tags: ['Document'],
    summary: 'Update payment history',
    description:
      'Update payment history an existing document. Returns a payment history object if the update is succeded.',
    successDescription: 'Payment history updated successfully.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDocumentsIdPayments = os
  .route({
    method: 'DELETE',
    path: '/documents/{id}/payments',
    tags: ['Document'],
    summary: 'Delete all payment history on document',
    description: 'Delete all exist payment history on document.',
    successDescription: 'Payment history deleted successfully.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(PaymentHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDocumentsIdPublicUrl = os
  .route({
    method: 'GET',
    path: '/documents/{id}/public-url',
    tags: ['Document'],
    summary: 'Retrieve a document download public url.',
    description: 'Retrieves public url to download an existing document.',
    successDescription: 'Success response',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(DocumentPublicUrlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDocumentsIdSend = os
  .route({
    method: 'POST',
    path: '/documents/{id}/send',
    tags: ['Document'],
    summary: 'Send invoice to given email adresses.',
    description: 'Returns a list of emails, where the invoice is sent.',
    successDescription: 'List of email adresses where the invoice sent.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      emails: z.array(z.string()).exactOptional(),
    }),
  )
  .output(SendDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
