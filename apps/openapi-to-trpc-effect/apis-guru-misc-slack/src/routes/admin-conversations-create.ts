import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const adminConversationsCreateRouter = t.router({
  postAdminConversationsCreate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            channel_id: Schema.optionalKey(DefsChannelIdSchema),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['channel_id', 'ok'].includes(key)),
            ),
          )
          .annotate({
            description: 'Schema for successful response of admin.conversations.create',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
