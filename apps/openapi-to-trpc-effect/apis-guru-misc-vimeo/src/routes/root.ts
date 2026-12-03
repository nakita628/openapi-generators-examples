import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EndpointSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          openapi: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
