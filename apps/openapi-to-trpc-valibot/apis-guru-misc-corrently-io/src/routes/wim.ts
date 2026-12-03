import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const wimRouter = t.router({
  getWimStatus: t.procedure
    .input(v.partial(v.object({ vid: v.string() })))
    .output(
      v.partial(
        v.object({
          wim_started: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Starting time of process'),
            v.metadata({ examples: [1615914297977] }),
          ),
          wim_status: v.pipe(
            v.string(),
            v.description('Latest Status'),
            v.metadata({ examples: ['Erfolgreiche Prüfung'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
