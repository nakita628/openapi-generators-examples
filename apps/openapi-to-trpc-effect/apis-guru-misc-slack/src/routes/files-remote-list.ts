import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const filesRemoteListRouter = t.router({
  getFilesRemoteList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          ts_from: Schema.optionalKey(Schema.Number),
          ts_to: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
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
