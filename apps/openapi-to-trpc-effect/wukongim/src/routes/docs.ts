import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsOpenapiJson: t.procedure.output(Schema.toStandardSchemaV1(Schema.Struct({}))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDocsHealth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
          service: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['docs'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['WuKongIM API Documentation Service'] }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Struct({
              swagger_ui: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/docs'] }),
              ),
              openapi_spec: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/docs/openapi.json'] }),
              ),
              health_check: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/docs/health'] }),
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
