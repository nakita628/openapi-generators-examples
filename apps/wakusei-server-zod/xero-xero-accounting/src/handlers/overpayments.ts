import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ OverpaymentID: z.uuid() }))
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
    z.object({
      OverpaymentID: z.uuid(),
      summarizeErrors: z.stringbool().default(false).exactOptional(),
      Allocations: z.array(AllocationSchema).exactOptional(),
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
  .input(z.object({ OverpaymentID: z.uuid(), AllocationID: z.uuid() }))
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
  .input(z.object({ OverpaymentID: z.uuid() }))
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
    z.object({
      OverpaymentID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
