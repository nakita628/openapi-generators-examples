import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const oauthAuthenticationsDeleteRouter = t.router({
  postOauthAuthenticationsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauthClientId: Schema.String.check(Schema.isUUID()),
          scope: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
