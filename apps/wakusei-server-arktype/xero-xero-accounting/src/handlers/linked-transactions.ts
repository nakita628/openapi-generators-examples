import { os } from '@orpc/server'
import { type } from 'arktype'
import { LinkedTransactionSchema, LinkedTransactionsSchema } from '../components'

export const getLinkedTransactions = os
  .route({
    method: 'GET',
    path: '/LinkedTransactions',
    tags: ['Accounting'],
    summary: 'Retrieves linked transactions (billable expenses)',
    successDescription:
      'Success - return response of type LinkedTransactions array with all LinkedTransaction',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'LinkedTransactionID?': type('string.uuid'),
      'SourceTransactionID?': type('string.uuid'),
      'ContactID?': type('string.uuid'),
      'Status?': type('string'),
      'TargetTransactionID?': type('string.uuid'),
    }),
  )
  .output(LinkedTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLinkedTransactions = os
  .route({
    method: 'PUT',
    path: '/LinkedTransactions',
    tags: ['Accounting'],
    summary: 'Creates linked transactions (billable expenses)',
    successDescription:
      'Success - return response of type LinkedTransactions array with newly created LinkedTransaction',
  })
  .input(LinkedTransactionSchema)
  .output(LinkedTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinkedTransactionsLinkedTransactionID = os
  .route({
    method: 'GET',
    path: '/LinkedTransactions/{LinkedTransactionID}',
    tags: ['Accounting'],
    summary:
      'Retrieves a specific linked transaction (billable expenses) using a unique linked transaction Id',
    successDescription:
      'Success - return response of type LinkedTransactions array with a specified LinkedTransaction',
  })
  .input(type({ LinkedTransactionID: type('string.uuid') }))
  .output(LinkedTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinkedTransactionsLinkedTransactionID = os
  .route({
    method: 'POST',
    path: '/LinkedTransactions/{LinkedTransactionID}',
    tags: ['Accounting'],
    summary: 'Updates a specific linked transactions (billable expenses)',
    successDescription:
      'Success - return response of type LinkedTransactions array with updated LinkedTransaction',
  })
  .input(
    type({
      LinkedTransactionID: type('string.uuid'),
      'LinkedTransactions?': type(LinkedTransactionSchema).array(),
    }),
  )
  .output(LinkedTransactionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLinkedTransactionsLinkedTransactionID = os
  .route({
    method: 'DELETE',
    path: '/LinkedTransactions/{LinkedTransactionID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific linked transactions (billable expenses)',
    successStatus: 204,
    successDescription: 'Success - return response 204 no content',
  })
  .input(type({ LinkedTransactionID: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
