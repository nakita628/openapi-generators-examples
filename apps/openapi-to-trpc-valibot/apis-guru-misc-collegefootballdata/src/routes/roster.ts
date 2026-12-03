import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlayerSchema } from '../components'

const t = initTRPC.create()

export const rosterRouter = t.router({
  getRoster: t.procedure
    .input(
      v.partial(
        v.object({ team: v.string(), year: v.pipe(v.number(), v.integer(), v.minValue(2009)) }),
      ),
    )
    .output(v.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
