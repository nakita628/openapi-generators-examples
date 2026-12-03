import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The Catalog ID of the table.' })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Name of the database where the table is present.' }),
      TableName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
      StorageOptimizerConfig: z
        .record(z.string(), StorageOptimizerConfigSchema)
        .meta({ description: 'Name of the table for which to enable the storage optimizer.' }),
    }),
  )
  .output(UpdateTableStorageOptimizerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
