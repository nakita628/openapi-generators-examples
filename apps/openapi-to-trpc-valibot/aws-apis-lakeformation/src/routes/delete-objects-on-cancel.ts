import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteObjectsOnCancelResponseSchema, VirtualObjectSchema } from '../components'

const t = initTRPC.create()

export const DeleteObjectsOnCancelRouter = t.router({
  postDeleteObjectsOnCancel: t.procedure
    .input(
      v.object({
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The Glue data catalog that contains the governed table. Defaults to the current account ID.',
            ),
          ),
        ),
        DatabaseName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The database that contains the governed table.'),
        ),
        TableName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the governed table.'),
        ),
        TransactionId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[\p{L}\p{N}\p{P}]*/u),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('ID of the transaction that the writes occur in.'),
        ),
        Objects: v.pipe(
          v.pipe(v.array(VirtualObjectSchema), v.minLength(1), v.maxLength(100)),
          v.description(
            'A list of VirtualObject structures, which indicates the Amazon S3 objects to be deleted if the transaction cancels.',
          ),
        ),
      }),
    )
    .output(DeleteObjectsOnCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
