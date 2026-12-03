import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
      LinkedTransactionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      SourceTransactionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ContactID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      Status: v.optional(v.string()),
      TargetTransactionID: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      LinkedTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      LinkedTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      LinkedTransactions: v.optional(v.array(LinkedTransactionSchema)),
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
  .input(
    v.object({
      LinkedTransactionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
