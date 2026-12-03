import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const revisionsExportRouter = t.router({
  postRevisionsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the revision.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({ fileOperation: Schema.optionalKey(FileOperationSchema) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
