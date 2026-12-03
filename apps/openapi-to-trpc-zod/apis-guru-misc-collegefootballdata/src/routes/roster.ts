import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlayerSchema } from '../components'

const t = initTRPC.create()

export const rosterRouter = t.router({
  getRoster: t.procedure
    .input(z.object({ team: z.string().exactOptional(), year: z.int().min(2009).exactOptional() }))
    .output(z.array(PlayerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
