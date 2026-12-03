import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchPaymentDeleteSchema,
  BatchPaymentSchema,
  BatchPaymentsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

export const getBatchPayments = os
  .route({
    method: 'GET',
    path: '/BatchPayments',
    tags: ['Accounting'],
    summary: 'Retrieves either one or many batch payments for invoices',
    successDescription:
      'Success - return response of type BatchPayments array of BatchPayment objects',
  })
  .input(v.object({ where: v.optional(v.string()), order: v.optional(v.string()) }))
  .output(BatchPaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBatchPayments = os
  .route({
    method: 'POST',
    path: '/BatchPayments',
    tags: ['Accounting'],
    summary: 'Updates a specific batch payment for invoices and credit notes',
    successDescription:
      'Success - return response of type BatchPayments array for updated BatchPayment',
  })
  .input(BatchPaymentDeleteSchema)
  .output(BatchPaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBatchPayments = os
  .route({
    method: 'PUT',
    path: '/BatchPayments',
    tags: ['Accounting'],
    summary: 'Creates one or many batch payments for invoices',
    successDescription:
      'Success - return response of type BatchPayments array of BatchPayment objects',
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
      BatchPayments: v.optional(v.array(BatchPaymentSchema)),
    }),
  )
  .output(BatchPaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchPaymentsBatchPaymentID = os
  .route({
    method: 'GET',
    path: '/BatchPayments/{BatchPaymentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific batch payment using a unique batch payment Id',
    successDescription:
      'Success - return response of type BatchPayments array with matching batch payment Id',
  })
  .input(
    v.object({
      BatchPaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BatchPaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBatchPaymentsBatchPaymentID = os
  .route({
    method: 'POST',
    path: '/BatchPayments/{BatchPaymentID}',
    tags: ['Accounting'],
    summary: 'Updates a specific batch payment for invoices and credit notes',
    successDescription:
      'Success - return response of type BatchPayments array for updated BatchPayment',
  })
  .input(
    v.object({
      BatchPaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Status: v.pipe(
        v.optional(v.string(), 'DELETED'),
        v.description('The status of the batch payment.'),
      ),
    }),
  )
  .output(BatchPaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBatchPaymentsBatchPaymentIDHistory = os
  .route({
    method: 'GET',
    path: '/BatchPayments/{BatchPaymentID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history from a specific batch payment',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      BatchPaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBatchPaymentsBatchPaymentIDHistory = os
  .route({
    method: 'PUT',
    path: '/BatchPayments/{BatchPaymentID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific batch payment',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    v.object({
      BatchPaymentID: v.pipe(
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
