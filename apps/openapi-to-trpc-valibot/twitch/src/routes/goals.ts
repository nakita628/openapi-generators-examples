import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCreatorGoalsResponseSchema } from '../components'

const t = initTRPC.create()

export const goalsRouter = t.router({
  getGoals: t.procedure
    .input(v.object({ broadcaster_id: v.string() }))
    .output(GetCreatorGoalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
