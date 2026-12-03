import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTableStorageOptimizersResponseSchema } from '../components'

const t = initTRPC.create()

export const ListTableStorageOptimizersRouter = t.router({
  postListTableStorageOptimizers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
        TableName: z.string().min(1).max(255).meta({ description: 'Name of the table.' }),
        StorageOptimizerType: z
          .enum(['COMPACTION', 'GARBAGE_COLLECTION', 'ALL'])
          .meta({
            description:
              'The specific type of storage optimizers to list. The supported value is <code>compaction</code>.',
          })
          .exactOptional(),
      }),
    )
    .output(ListTableStorageOptimizersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
