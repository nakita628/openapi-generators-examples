import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.0.0'] })),
          commitTag: Schema.optionalKey(Schema.String),
          updateAvailable: Schema.optionalKey(Schema.Boolean),
          commitsBehind: Schema.optionalKey(Schema.Number),
          restartRequired: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusAppdata: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appData: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          appDataPath: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/app/config'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
