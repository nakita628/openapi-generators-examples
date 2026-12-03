import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateTableStorageOptimizerRouter = t.router({
  postUpdateTableStorageOptimizer: t.procedure
    .input(
      v.object({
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
          v.description('Name of the table for which to enable the storage optimizer.'),
        ),
        StorageOptimizerConfig: v.pipe(
          v.record(v.string(), StorageOptimizerConfigSchema),
          v.description('Name of the table for which to enable the storage optimizer.'),
        ),
      }),
    )
    .output(UpdateTableStorageOptimizerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
