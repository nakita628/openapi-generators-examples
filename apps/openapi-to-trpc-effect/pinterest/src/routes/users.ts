import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InterestSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsernameInterestsFollow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(Schema.isPattern(/(?!^\d+$)^.+$/)),
          bookmark: Schema.optionalKey(Schema.String),
          page_size: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookmark: Schema.optionalKey(Schema.NullOr(Schema.String)),
          items: Schema.Array(InterestSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
