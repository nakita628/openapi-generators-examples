import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The Catalog ID of the table.'),
        ),
      ),
      DatabaseName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the database where the table is present.'),
      ),
      TableName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Name of the table.'),
      ),
      StorageOptimizerType: v.optional(
        v.pipe(
          v.picklist(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL']),
          v.description(
            'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          ),
        ),
      ),
    }),
  )
  .output(ListTableStorageOptimizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
