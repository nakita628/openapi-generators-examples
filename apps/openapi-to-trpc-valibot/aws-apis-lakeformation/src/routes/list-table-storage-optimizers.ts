import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTableStorageOptimizersResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTableStorageOptimizersRouter = t.router({
  postListTableStorageOptimizers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
