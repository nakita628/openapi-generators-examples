import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteObjectsOnCancelResponseSchema, VirtualObjectSchema } from '../components'

const t = initTRPC.create()

export const DeleteObjectsOnCancelRouter = t.router({
  postDeleteObjectsOnCancel: t.procedure
    .input(
      z.object({
        CatalogId: z
          .string()
          .min(1)
          .max(255)
          .meta({
            description:
              'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
          })
          .exactOptional(),
        DatabaseName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The database that contains the governed table.' }),
        TableName: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The name of the governed table.' }),
        TransactionId: z
          .string()
          .regex(/[\p{L}\p{N}\p{P}]*/u)
          .min(1)
          .max(255)
          .meta({ description: 'ID of the transaction that the writes occur in.' }),
        Objects: z
          .array(VirtualObjectSchema)
          .min(1)
          .max(100)
          .meta({
            description:
              'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
          }),
      }),
    )
    .output(DeleteObjectsOnCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
