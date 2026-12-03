import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DocSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getYearMonthJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1851),
            Schema.isLessThanOrEqualTo(2030),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(2016))),
          month: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(12),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response: Schema.optionalKey(
            Schema.Struct({
              docs: Schema.optionalKey(Schema.Array(DocSchema)),
              meta: Schema.optionalKey(
                Schema.Struct({
                  hits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
