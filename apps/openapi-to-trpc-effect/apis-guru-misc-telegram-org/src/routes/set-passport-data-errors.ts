import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { PassportElementErrorSchema } from '../components'

const t = initTRPC.create()

export const setPassportDataErrorsRouter = t.router({
  postSetPassportDataErrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.Array(PassportElementErrorSchema).annotate({
            description: 'A JSON-serialized array describing the errors',
          }),
          user_id: Schema.Number.check(Schema.isInt()).annotate({ description: 'User identifier' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
