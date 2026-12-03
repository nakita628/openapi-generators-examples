import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTableStorageOptimizersResponseSchema } from '../components'

export const postListTableStorageOptimizers = os
  .route({
    method: 'POST',
    path: '/ListTableStorageOptimizers',
    description:
      'Returns the configuration of all storage optimizers associated with a specified table.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CatalogId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The Catalog ID of the table.'),
      DatabaseName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the database where the table is present.'),
      TableName: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Name of the table.'),
      'StorageOptimizerType?': type("'COMPACTION' | 'GARBAGE_COLLECTION' | 'ALL'").describe(
        'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
      ),
    }),
  )
  .output(ListTableStorageOptimizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
