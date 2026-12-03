import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateTableObjectsResponseSchema, WriteOperationSchema } from '../components'

const t = initTRPC.create()

export const UpdateTableObjectsRouter = t.router({
  postUpdateTableObjects: t.procedure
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
        TableName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The governed table to update.' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
