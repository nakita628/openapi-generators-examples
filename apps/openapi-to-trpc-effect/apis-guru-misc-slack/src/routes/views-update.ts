import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const viewsUpdateRouter = t.router({
  getViewsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          view_id: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          view: Schema.optionalKey(Schema.String),
          hash: Schema.optionalKey(Schema.String),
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
