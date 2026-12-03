import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AiSessionsSchema } from '../components'

const t = initTRPC.create()

export const aiSessionsRouter = t.router({
  getAiSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.Literal('api'),
          marker: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['created_at', 'updated_at', 'name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('updated_at')),
          ),
          direction: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          limit: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          client_ids: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AiSessionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiSessionsAiSessionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ai_session_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
