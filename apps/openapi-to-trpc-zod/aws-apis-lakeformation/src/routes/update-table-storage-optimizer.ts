import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  StorageOptimizerConfigSchema,
  UpdateTableStorageOptimizerResponseSchema,
} from '../components'

const t = initTRPC.create()

export const UpdateTableStorageOptimizerRouter = t.router({
  postUpdateTableStorageOptimizer: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
