import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      LinkedTransactionID: z.uuid().exactOptional(),
      SourceTransactionID: z.uuid().exactOptional(),
      ContactID: z.uuid().exactOptional(),
      Status: z.string().exactOptional(),
      TargetTransactionID: z.uuid().exactOptional(),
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
  .input(z.object({ LinkedTransactionID: z.uuid() }))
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
    z.object({
      LinkedTransactionID: z.uuid(),
      LinkedTransactions: z.array(LinkedTransactionSchema).exactOptional(),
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
  .input(z.object({ LinkedTransactionID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
