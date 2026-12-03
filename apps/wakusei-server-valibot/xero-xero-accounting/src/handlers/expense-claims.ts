import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExpenseClaimSchema,
  ExpenseClaimsSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
} from '../components'

export const getExpenseClaims = os
  .route({
    method: 'GET',
    path: '/ExpenseClaims',
    tags: ['Accounting'],
    summary: 'Retrieves expense claims',
    successDescription:
      'Success - return response of type ExpenseClaims array with all ExpenseClaims',
  })
  .input(v.object({ where: v.optional(v.string()), order: v.optional(v.string()) }))
  .output(ExpenseClaimsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExpenseClaims = os
  .route({
    method: 'PUT',
    path: '/ExpenseClaims',
    tags: ['Accounting'],
    summary: 'Creates expense claims',
    successDescription:
      'Success - return response of type ExpenseClaims array with newly created ExpenseClaim',
  })
  .input(ExpenseClaimsSchema)
  .output(ExpenseClaimsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExpenseClaimsExpenseClaimID = os
  .route({
    method: 'GET',
    path: '/ExpenseClaims/{ExpenseClaimID}',
    tags: ['Accounting'],
    summary: 'Retrieves a specific expense claim using a unique expense claim Id',
    successDescription:
      'Success - return response of type ExpenseClaims array with specified ExpenseClaim',
  })
  .input(
    v.object({
      ExpenseClaimID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(ExpenseClaimsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExpenseClaimsExpenseClaimID = os
  .route({
    method: 'POST',
    path: '/ExpenseClaims/{ExpenseClaimID}',
    tags: ['Accounting'],
    summary: 'Updates a specific expense claims',
    successDescription:
      'Success - return response of type ExpenseClaims array with updated ExpenseClaim',
  })
  .input(
    v.object({
      ExpenseClaimID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      ExpenseClaims: v.optional(v.array(ExpenseClaimSchema)),
    }),
  )
  .output(ExpenseClaimsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExpenseClaimsExpenseClaimIDHistory = os
  .route({
    method: 'GET',
    path: '/ExpenseClaims/{ExpenseClaimID}/History',
    tags: ['Accounting'],
    summary: 'Retrieves history records of a specific expense claim',
    successDescription: 'Success - return response of HistoryRecords array of 0 to N HistoryRecord',
  })
  .input(
    v.object({
      ExpenseClaimID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putExpenseClaimsExpenseClaimIDHistory = os
  .route({
    method: 'PUT',
    path: '/ExpenseClaims/{ExpenseClaimID}/History',
    tags: ['Accounting'],
    summary: 'Creates a history record for a specific expense claim',
    successDescription:
      'Success - return response of type HistoryRecords array of HistoryRecord objects',
  })
  .input(
    v.object({
      ExpenseClaimID: v.pipe(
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
