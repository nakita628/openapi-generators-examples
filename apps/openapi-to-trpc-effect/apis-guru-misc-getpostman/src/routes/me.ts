import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          operations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                limit: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [1000000] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['mock_usage'] }),
                ),
                overage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
                usage: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2382] })),
              }),
            ),
          ),
          user: Schema.optionalKey(
            Schema.Struct({
              avatar: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://www.gravatar.com/avatar/e1f3994f2632af3d1c8c2dcc168a10e6',
                  ],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['janedoe@example.com'] }),
              ),
              fullName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] }),
              ),
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['631643'] })),
              isPublic: Schema.optionalKey(
                Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
              ),
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['janedoe'] }),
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
