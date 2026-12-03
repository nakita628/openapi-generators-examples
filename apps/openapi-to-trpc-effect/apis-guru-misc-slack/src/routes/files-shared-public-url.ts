import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema, ObjsFileSchema } from '../components'

const t = initTRPC.create()

export const filesSharedPublicURLRouter = t.router({
  postFilesSharedPublicURL: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ file: ObjsFileSchema, ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['file', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response from files.sharedPublicURL method',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
