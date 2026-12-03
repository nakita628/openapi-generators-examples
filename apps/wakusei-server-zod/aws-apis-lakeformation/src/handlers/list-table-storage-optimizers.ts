import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
