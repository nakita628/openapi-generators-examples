import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const asyncEventRouter = t.router({
  getAsyncEvent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ last_id: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                channel_id: Schema.optionalKey(Schema.String),
                errors: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                id: Schema.optionalKey(Schema.String),
                job_id: Schema.optionalKey(Schema.String),
                result_url: Schema.optionalKey(Schema.String),
                status: Schema.optionalKey(Schema.String),
                user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
