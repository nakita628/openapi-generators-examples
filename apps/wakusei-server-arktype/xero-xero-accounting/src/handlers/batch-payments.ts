import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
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
    type({
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'BatchPayments?': type(BatchPaymentSchema).array(),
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
  .input(type({ BatchPaymentID: type('string.uuid') }))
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
    type({
      BatchPaymentID: type('string.uuid'),
      Status: type('string').describe('The status of the batch payment.'),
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
  .input(type({ BatchPaymentID: type('string.uuid') }))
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
    type({
      BatchPaymentID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
