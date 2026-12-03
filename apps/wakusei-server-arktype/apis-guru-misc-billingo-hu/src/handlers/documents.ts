import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'block_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'partner_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'payment_method?': PaymentMethodSchema,
      'payment_status?': PaymentStatusSchema,
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_number?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'end_year?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaymentHistorySchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaymentHistorySchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PaymentHistorySchema).array())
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'emails?': type('string[]'),
    }),
  )
  .output(SendDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
