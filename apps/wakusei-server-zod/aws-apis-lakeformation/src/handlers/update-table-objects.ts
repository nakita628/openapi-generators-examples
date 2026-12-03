import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateTableObjectsResponseSchema, WriteOperationSchema } from '../components'

export const postUpdateTableObjects = os
  .route({
    method: 'POST',
    path: '/UpdateTableObjects',
    description:
      'Updates the manifest of Amazon S3 objects that make up the specified governed table.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CatalogId: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The catalog containing the governed table to update. Defaults to the caller’s account ID.',
        })
        .exactOptional(),
      DatabaseName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The database containing the governed table to update.' }),
      TableName: z.string().min(1).max(255).meta({ description: 'The governed table to update.' }),
      TransactionId: z
        .string()
        .regex(/[\p{L}\p{N}\p{P}]*/u)
        .min(1)
        .max(255)
        .meta({ description: 'The transaction at which to do the write.' })
        .exactOptional(),
      WriteOperations: z
        .array(WriteOperationSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'A list of <code>WriteOperation</code> objects that define an object to add to or delete from the manifest for a governed table.',
        }),
    }),
  )
  .output(UpdateTableObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
