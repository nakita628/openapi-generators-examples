import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SerieResumeSchema, SerieSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SerieResumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSeriesSerie: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ serie: Schema.String })))
    .output(Schema.toStandardSchemaV1(SerieSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
