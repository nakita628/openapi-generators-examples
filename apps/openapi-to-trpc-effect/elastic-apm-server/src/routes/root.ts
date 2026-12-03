import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_date: Schema.optionalKey(Schema.String),
          build_sha: Schema.optionalKey(Schema.String),
          publish_ready: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          build_date: Schema.optionalKey(Schema.String),
          build_sha: Schema.optionalKey(Schema.String),
          publish_ready: Schema.optionalKey(Schema.Boolean),
          version: Schema.optionalKey(Schema.String),
        }).annotate({
          description:
            'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
