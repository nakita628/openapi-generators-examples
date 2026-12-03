import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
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
      Payments: v.optional(v.array(PaymentSchema)),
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
  .input(
    v.object({
      PaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.pipe(
        v.optional(v.string(), 'DELETED'),
        v.description('The status of the payment.'),
      ),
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
  .input(
    v.object({
      PaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PaymentID: v.pipe(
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
