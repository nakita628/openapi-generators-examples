import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.annotate({ jsonSchemaExamples: ['https://blockfrost.io/'] }),
          version: Schema.String.annotate({ jsonSchemaExamples: ['0.1.0'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
