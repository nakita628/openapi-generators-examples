import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'where?': type('string'), 'order?': type('string') }))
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
  .input(type({ ExpenseClaimID: type('string.uuid') }))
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
    type({
      ExpenseClaimID: type('string.uuid'),
      'ExpenseClaims?': type(ExpenseClaimSchema).array(),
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
  .input(type({ ExpenseClaimID: type('string.uuid') }))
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
    type({
      ExpenseClaimID: type('string.uuid'),
      'HistoryRecords?': type(HistoryRecordSchema).array(),
    }),
  )
  .output(HistoryRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
