import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const openapiJsonRouter = t.router({
  getOpenapiJson: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'OpenAPI 3.0 document.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
