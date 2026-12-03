import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const incidentsRouter = t.router({
  getIncidents: t.procedure
    .input(
      v.partial(
        v.object({
          state: v.string(),
          id: v.pipe(v.number(), v.integer()),
          weboob_id: v.string(),
          start_date: v.string(),
          end_date: v.string(),
          page: v.pipe(v.number(), v.integer()),
          size: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
