import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TeamTalentSchema } from '../components'

const t = initTRPC.create()

export const talentRouter = t.router({
  getTalent: t.procedure
    .input(v.partial(v.object({ year: v.pipe(v.number(), v.integer(), v.minValue(2015)) })))
    .output(v.array(TeamTalentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
