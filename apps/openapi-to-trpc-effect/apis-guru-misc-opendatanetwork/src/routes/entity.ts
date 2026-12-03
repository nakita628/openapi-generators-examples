import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const entityRouter = t.router({
  getEntityV1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.optionalKey(Schema.String),
          entity_name: Schema.optionalKey(Schema.String),
          entity_type: Schema.optionalKey(Schema.String),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntityV1Relation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          relation: Schema.Literals(['parent', 'child', 'sibling', 'peer']),
          entity_id: Schema.String,
          variable_id: Schema.optionalKey(Schema.String),
          limit: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          app_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
