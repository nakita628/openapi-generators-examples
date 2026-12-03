import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FileOperationSchema, PermissionSchema } from '../components'

const t = initTRPC.create()

export const collectionsImportRouter = t.router({
  postCollectionsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier for the attachment that contains the file to import.',
          }),
          format: Schema.Literals(['outline-markdown', 'json'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('outline-markdown')))
            .annotate({ description: 'The format of the file being imported.' }),
          permission: Schema.optionalKey(PermissionSchema),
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
