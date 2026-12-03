import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsConvertToPrivateRouter = t.router({
  postAdminConversationsConvertToPrivate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))),
          )
          .annotate({
            description: 'Schema for successful response of admin.conversations.convertToPrivate',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
