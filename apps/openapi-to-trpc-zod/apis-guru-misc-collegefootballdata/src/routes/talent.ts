import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TeamTalentSchema } from '../components'

const t = initTRPC.create()

export const talentRouter = t.router({
  getTalent: t.procedure
    .input(z.object({ year: z.int().min(2015).exactOptional() }))
    .output(z.array(TeamTalentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
