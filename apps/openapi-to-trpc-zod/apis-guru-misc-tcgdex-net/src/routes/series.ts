import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SerieResumeSchema, SerieSchema } from '../components'

const t = initTRPC.create()

export const seriesRouter = t.router({
  getSeries: t.procedure.output(z.array(SerieResumeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSeriesSerie: t.procedure
    .input(z.object({ serie: z.string() }))
    .output(SerieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
