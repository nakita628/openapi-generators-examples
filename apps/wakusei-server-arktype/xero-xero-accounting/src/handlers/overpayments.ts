import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  OverpaymentsSchema,
} from '../components'

export const getOverpayments = os
  .route({
    method: 'GET',
    path: '/Overpayments',
    tags: ['Accounting'],
    summary: 'Retrieves overpayments',
    successDescription:
      'Success - return response of type Overpayments array with all Overpayments',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'unitdp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'References?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(OverpaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOverpaymentsOverpaymentID = os
  .route({
    method: 'GET',
    path: '/Overpayments/{OverpaymentID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific overpayment using a unique overpayment Id',
    successDescription:
      'Success - return response of type Overpayments array with specified Overpayments',
  })
  .input(type({ OverpaymentID: type('string.uuid') }))
  .output(OverpaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOverpaymentsOverpaymentIDAllocations = os
  .route({
    method: 'PUT',
    path: '/Overpayments/{OverpaymentID}/Allocations',
    tags: ['Accounting'],
    summary: 'Creates a single allocation for a specific overpayment',
    successDescription:
      'Success - return response of type Allocations array with all Allocation for Overpayments',
  })
  .input(
    type({
      OverpaymentID: type('string.uuid'),
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Allocations?': type(AllocationSchema).array(),
    }),
  )
  .output(AllocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOverpaymentsOverpaymentIDAllocationsAllocationID = os
  .route({
    method: 'DELETE',
    path: '/Overpayments/{OverpaymentID}/Allocations/{AllocationID}',
    tags: ['Accounting'],
    summary: 'Deletes an Allocation from an overpayment',
    successDescription:
      'Success - return response of type Allocation with the isDeleted flag as true',
  })
  .input(type({ OverpaymentID: type('string.uuid'), AllocationID: type('string.uuid') }))
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOverpaymentsOverpaymentIDHistory = os
  .route({
    method: 'GET',
    path: '/Overpayments/{OverpaymentID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific overpayment',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(type({ OverpaymentID: type('string.uuid') }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOverpaymentsOverpaymentIDHistory = os
  .route({
    method: 'PUT',
    path: '/Overpayments/{OverpaymentID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific overpayment',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    type({
      OverpaymentID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
