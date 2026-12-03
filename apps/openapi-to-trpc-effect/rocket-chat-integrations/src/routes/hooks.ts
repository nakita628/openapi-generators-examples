import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooksIntegrationIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ integrationId: Schema.String, token: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooksIntegrationIdToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          integrationId: Schema.String,
          token: Schema.String,
          text: Schema.String.annotate({ description: 'The message text to post.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
