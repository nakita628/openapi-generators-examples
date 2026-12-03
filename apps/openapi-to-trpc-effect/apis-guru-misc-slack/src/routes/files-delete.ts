import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesDeleteRouter = t.router({
  postFilesDelete: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))),
          )
          .annotate({ description: 'Schema for successful response files.delete method' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
