import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

const t = initTRPC.create()

export const analyzeLocationRouter = t.router({
  postAnalyzeLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          catalogFileName: Schema.optionalKey(Schema.String),
          location: LocationInputSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnalyzeLocationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
