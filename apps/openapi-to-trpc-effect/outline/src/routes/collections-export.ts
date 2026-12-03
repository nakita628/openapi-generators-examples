import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const collectionsExportRouter = t.router({
  postCollectionsExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['outline-markdown', 'json', 'html', 'okf'])),
          id: Schema.String.check(Schema.isUUID()),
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
