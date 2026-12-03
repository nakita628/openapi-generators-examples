import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DocumentIdSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTableUpdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          table: Schema.String,
          id: DocumentIdSchema,
          doc: Schema.Unknown.annotate({
            description: 'Object containing the new document data to replace the existing one.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
