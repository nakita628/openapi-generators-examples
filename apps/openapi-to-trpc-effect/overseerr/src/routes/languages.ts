import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            iso_639_1: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
            english_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['English'] }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['English'] })),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
