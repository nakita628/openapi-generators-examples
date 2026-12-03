import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CategoryInputResourceIdentifierSchema,
  GetTransactionResponseSchema,
  ListTransactionsResponseSchema,
  TagInputResourceIdentifierSchema,
  TransactionStatusEnumSchema,
} from '../components'

export const getTransactions = os
  .route({
    method: 'GET',
    path: '/transactions',
    tags: ['Transactions'],
    summary: 'List transactions',
    description:
      'Retrieve a list of all transactions across all accounts for the currently\nauthenticated user. The returned list is [paginated](#pagination) and can\nbe scrolled by following the `next` and `prev` links where present. To\nnarrow the results to a specific date range pass one or both of\n`filter[since]` and `filter[until]` in the query string. These filter\nparameters **should not** be used for pagination. Results are ordered\nnewest first to oldest last.\n',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'filter[status]': TransactionStatusEnumSchema.exactOptional(),
      'filter[since]': z.iso.datetime({ offset: true }).exactOptional(),
      'filter[until]': z.iso.datetime({ offset: true }).exactOptional(),
      'filter[category]': z.string().exactOptional(),
      'filter[tag]': z.string().exactOptional(),
    }),
  )
  .output(ListTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsId = os
  .route({
    method: 'GET',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Retrieve transaction',
    description: 'Retrieve a specific transaction by providing its unique identifier.\n',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.string() }))
  .output(GetTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTransactionsTransactionIdRelationshipsCategory = os
  .route({
    method: 'PATCH',
    path: '/transactions/{transactionId}/relationships/category',
    tags: ['Categories'],
    summary: 'Categorize transaction',
    description:
      'Updates the category associated with a transaction. Only transactions\nfor which `isCategorizable` is set to true support this operation. The\n`id` is taken from the list exposed on `/categories` and cannot be one of\nthe top-level (parent) categories. To de-categorize a transaction, set\nthe entire `data` key to `null`. An HTTP `204` is returned on success.\nThe associated category, along with its request URL is also exposed via\nthe `category` relationship on the transaction resource returned from\n`/transactions/{id}`.\n',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      transactionId: z.string(),
      data: CategoryInputResourceIdentifierSchema.nullable().meta({
        description:
          'The category to set on the transaction. Set this entire key to `null`\nde-categorize a transaction.\n',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsTransactionIdRelationshipsTags = os
  .route({
    method: 'POST',
    path: '/transactions/{transactionId}/relationships/tags',
    tags: ['Tags'],
    summary: 'Add tags to transaction',
    description:
      'Associates one or more tags with a specific transaction. No more than 6\ntags may be present on any single transaction. Duplicate tags are\nsilently ignored. An HTTP `204` is returned on success. The associated\ntags, along with this request URL, are also exposed via the `tags`\nrelationship on the transaction resource returned from\n`/transactions/{id}`.\n',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      transactionId: z.string(),
      data: z
        .array(TagInputResourceIdentifierSchema)
        .meta({ description: 'The tags to add to or remove from the transaction.\n' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsTransactionIdRelationshipsTags = os
  .route({
    method: 'DELETE',
    path: '/transactions/{transactionId}/relationships/tags',
    tags: ['Tags'],
    summary: 'Remove tags from transaction',
    description:
      'Disassociates one or more tags from a specific transaction. Tags that are\nnot associated are silently ignored. An HTTP `204` is returned on\nsuccess. The associated tags, along with this request URL, are also\nexposed via the `tags` relationship on the transaction resource returned\nfrom `/transactions/{id}`.\n',
    successStatus: 204,
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      transactionId: z.string(),
      data: z
        .array(TagInputResourceIdentifierSchema)
        .meta({ description: 'The tags to add to or remove from the transaction.\n' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
