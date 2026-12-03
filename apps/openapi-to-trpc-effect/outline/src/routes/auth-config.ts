import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authConfigRouter = t.router({
  postAuthConfig: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Acme Inc'] }),
              ),
              hostname: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['acme-inc.getoutline.com'] }),
              ),
              services: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['slack'] }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Slack'] }),
                    ),
                    authUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['https://acme-inc.getoutline.com/auth/slack'],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
