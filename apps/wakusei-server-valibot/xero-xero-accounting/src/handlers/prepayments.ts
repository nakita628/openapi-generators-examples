import { os } from '@orpc/server'
import * as v from 'valibot'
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
      unitdp: v.optional(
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
      InvoiceNumbers: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      References: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
  .input(
    v.object({
      PrepaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PrepaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      Allocations: v.optional(v.array(AllocationSchema)),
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
  .input(
    v.object({
      PrepaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      AllocationID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      PrepaymentID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      PrepaymentID: v.pipe(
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
