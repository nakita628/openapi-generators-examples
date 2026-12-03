import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { URLInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const urlInfoRouter = t.router({
  getUrlInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          'fetch-content': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          'ignore-certificate-errors': Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          timeout: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(60)),
          ),
          retry: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(URLInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
