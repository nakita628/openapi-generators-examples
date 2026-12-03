import { os } from '@orpc/server'
import * as z from 'zod'
import {
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentsSchema,
  ValidationErrorSchema,
} from '../components'

export const getPayments = os
  .route({
    method: 'GET',
    path: '/Payments',
    tags: ['Accounting'],
    summary: 'Retrieves payments for invoices and credit notes',
    successDescription: 'Success - return response of type Payments array for all Payments',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayments = os
  .route({
    method: 'POST',
    path: '/Payments',
    tags: ['Accounting'],
    summary: 'Creates a single payment for invoice or credit notes',
    successDescription:
      'Success - return response of type Payments array for newly created Payment',
  })
  .input(PaymentSchema)
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPayments = os
  .route({
    method: 'PUT',
    path: '/Payments',
    tags: ['Accounting'],
    summary: 'Creates multiple payments for invoices or credit notes',
    successDescription:
      'Success - return response of type Payments array for newly created Payment',
  })
  .input(
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      Warnings: z
        .array(ValidationErrorSchema)
        .meta({ description: 'Displays array of warning messages from the API' })
        .exactOptional(),
      Payments: z.array(PaymentSchema).exactOptional(),
    }),
  )
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsPaymentID = os
  .route({
    method: 'GET',
    path: '/Payments/{PaymentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific payment for invoices and credit notes using a unique payment Id',
    successDescription: 'Success - return response of type Payments array for specified Payment',
  })
  .input(z.object({ PaymentID: z.uuid() }))
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPaymentsPaymentID = os
  .route({
    method: 'POST',
    path: '/Payments/{PaymentID}',
    tags: ['Accounting'],
    summary: 'Updates a specific payment for invoices and credit notes',
    successDescription: 'Success - return response of type Payments array for updated Payment',
  })
  .input(
    z.object({
      PaymentID: z.uuid(),
      Status: z.string().default('DELETED').meta({ description: 'The status of the payment.' }),
    }),
  )
  .output(PaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsPaymentIDHistory = os
  .route({
    method: 'GET',
    path: '/Payments/{PaymentID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific payment',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(z.object({ PaymentID: z.uuid() }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPaymentsPaymentIDHistory = os
  .route({
    method: 'PUT',
    path: '/Payments/{PaymentID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific payment',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    z.object({ PaymentID: z.uuid(), HistoryRecords: z.array(HistoryRecordSchema).exactOptional() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
