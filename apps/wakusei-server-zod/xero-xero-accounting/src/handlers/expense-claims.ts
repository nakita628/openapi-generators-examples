import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ where: z.string().exactOptional(), order: z.string().exactOptional() }))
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
  .input(z.object({ ExpenseClaimID: z.uuid() }))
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
    z.object({
      ExpenseClaimID: z.uuid(),
      ExpenseClaims: z.array(ExpenseClaimSchema).exactOptional(),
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
  .input(z.object({ ExpenseClaimID: z.uuid() }))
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
    z.object({
      ExpenseClaimID: z.uuid(),
      HistoryRecords: z.array(HistoryRecordSchema).exactOptional(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
