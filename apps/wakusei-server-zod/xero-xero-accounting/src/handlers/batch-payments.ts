import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
    z.object({
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      BatchPayments: z.array(BatchPaymentSchema).exactOptional(),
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
  .input(z.object({ BatchPaymentID: z.uuid() }))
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
    z.object({
      BatchPaymentID: z.uuid(),
      Status: z
        .string()
        .default('DELETED')
        .meta({ description: 'The status of the batch payment.' }),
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
  .input(z.object({ BatchPaymentID: z.uuid() }))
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
    z.object({
      BatchPaymentID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
