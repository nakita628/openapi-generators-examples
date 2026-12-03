import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const searchMessagesRouter = t.router({
  getSearchMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          highlight: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          query: Schema.String,
          sort: Schema.optionalKey(Schema.String),
          sort_dir: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
          description:
            'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
