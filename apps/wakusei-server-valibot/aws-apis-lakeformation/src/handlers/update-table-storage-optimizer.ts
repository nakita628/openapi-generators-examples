import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

export const postUpdateTableStorageOptimizer = os
  .route({
    method: 'POST',
    path: '/UpdateTableStorageOptimizer',
    description: 'Updates the configuration of the storage optimizers for a table.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
