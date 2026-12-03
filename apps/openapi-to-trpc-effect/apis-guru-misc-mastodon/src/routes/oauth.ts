import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          response_type: Schema.String,
          client_id: Schema.String,
          redirect_uri: Schema.String,
          scope: Schema.optionalKey(Schema.String),
          force_login: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ZA-Yj3aBD8U8Cm7lKUp-lm9O9BmDgdhHzDeqsY8tlL0'],
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'UNIX timestamp',
              jsonSchemaExamples: [1573979017],
            }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['read write follow push'] }),
          ),
          token_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bearer'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
