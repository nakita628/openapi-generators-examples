import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      unitdp: z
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
      InvoiceNumbers: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      References: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ PrepaymentID: z.uuid() }))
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
    z.object({
      PrepaymentID: z.uuid(),
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      Allocations: z.array(AllocationSchema).exactOptional(),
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
  .input(z.object({ PrepaymentID: z.uuid(), AllocationID: z.uuid() }))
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
  .input(z.object({ PrepaymentID: z.uuid() }))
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
    z.object({
      PrepaymentID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
