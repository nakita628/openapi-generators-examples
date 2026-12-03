import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            iso_3166_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
            english_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['United States of America'] }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
