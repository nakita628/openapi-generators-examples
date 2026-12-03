import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SerieResumeSchema, SerieSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure.output(v.array(SerieResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeriesSerie: t.procedure
    .input(v.object({ serie: v.string() }))
    .output(SerieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
