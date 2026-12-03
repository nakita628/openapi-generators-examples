import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsOpenRouter = t.router({
  postConversationsOpen: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            already_open: Schema.optionalKey(Schema.Boolean),
            channel: Schema.Unknown,
            no_op: Schema.optionalKey(Schema.Boolean),
            ok: DefsOkTrueSchema,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['already_open', 'channel', 'no_op', 'ok'].includes(key),
              ),
            ),
          )
          .annotate({
            description:
              'Schema for successful response from conversations.open method when opening channels, ims, mpims',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
