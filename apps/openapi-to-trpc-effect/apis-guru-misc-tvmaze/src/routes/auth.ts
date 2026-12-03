import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthPoll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apikey: Schema.optionalKey(Schema.String.annotate({ description: "The user's API key" })),
          username: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's username" }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The user's email address" }),
          ),
          email_confirmation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to email the user a confirmation link' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirm_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL where the user can confirm the authentication request',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Authentication token to use in the `poll` endpoint',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthValidate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          premium: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
