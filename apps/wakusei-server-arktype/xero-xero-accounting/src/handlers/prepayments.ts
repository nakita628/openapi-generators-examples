import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AllocationSchema,
  AllocationsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  PrepaymentsSchema,
} from '../components'

export const getPrepayments = os
  .route({
    method: 'GET',
    path: '/Prepayments',
    tags: ['Accounting'],
    summary: 'Retrieves prepayments',
    successDescription: 'Success - return response of type Prepayments array for all Prepayment',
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
      'InvoiceNumbers?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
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
  .output(PrepaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrepaymentsPrepaymentID = os
  .route({
    method: 'GET',
    path: '/Prepayments/{PrepaymentID}',
    tags: ['Accounting'],
    summary: 'Allows you to retrieve a specified prepayments',
    successDescription:
      'Success - return response of type Prepayments array for a specified Prepayment',
  })
  .input(type({ PrepaymentID: type('string.uuid') }))
  .output(PrepaymentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrepaymentsPrepaymentIDAllocations = os
  .route({
    method: 'PUT',
    path: '/Prepayments/{PrepaymentID}/Allocations',
    tags: ['Accounting'],
    summary: 'Allows you to create an Allocation for prepayments',
    successDescription:
      'Success - return response of type Allocations array of Allocation for all Prepayment',
  })
  .input(
    type({
      PrepaymentID: type('string.uuid'),
      'summarizeErrors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Allocations?': type(AllocationSchema).array(),
    }),
  )
  .output(AllocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePrepaymentsPrepaymentIDAllocationsAllocationID = os
  .route({
    method: 'DELETE',
    path: '/Prepayments/{PrepaymentID}/Allocations/{AllocationID}',
    tags: ['Accounting'],
    summary: 'Deletes an Allocation from a Prepayment',
    successDescription:
      'Success - return response of type Allocation with the isDeleted flag as true',
  })
  .input(type({ PrepaymentID: type('string.uuid'), AllocationID: type('string.uuid') }))
  .output(AllocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPrepaymentsPrepaymentIDHistory = os
  .route({
    method: 'GET',
    path: '/Prepayments/{PrepaymentID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history record for a specific prepayment',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(type({ PrepaymentID: type('string.uuid') }))
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPrepaymentsPrepaymentIDHistory = os
  .route({
    method: 'PUT',
    path: '/Prepayments/{PrepaymentID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific prepayment',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    type({
      PrepaymentID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
