import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExternalEventEntitySchema } from '../components'

const t = initTRPC.create()

export const externalEventsRouter = t.router({
  getExternalEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExternalEventEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExternalEvents: t.procedure
    .output(Schema.toStandardSchemaV1(ExternalEventEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExternalEventsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ExternalEventEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
