import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'where?': type('string'),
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pagination?': PaginationSchema,
      'Warnings?': type(ValidationErrorSchema)
        .array()
        .describe('Displays array of warning messages from the API'),
      'Payments?': type(PaymentSchema).array(),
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
  .input(type({ PaymentID: type('string.uuid') }))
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
    type({
      PaymentID: type('string.uuid'),
      Status: type('string').describe('The status of the payment.'),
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
  .input(type({ PaymentID: type('string.uuid') }))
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
    type({ PaymentID: type('string.uuid'), 'HistoryRecords?': type(HistoryRecordSchema).array() }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
