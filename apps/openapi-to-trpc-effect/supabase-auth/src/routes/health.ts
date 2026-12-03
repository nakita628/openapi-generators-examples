import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v2.40.1'] })),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GoTrue'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['GoTrue is a user registration and authentication API'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
