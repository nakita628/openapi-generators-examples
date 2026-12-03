import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileOperationSchema } from '../components'

const t = initTRPC.create()

export const fileOperationsInfoRouter = t.router({
  postFileOperationsInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the file operation.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(FileOperationSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
