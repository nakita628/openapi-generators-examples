import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCreatorGoalsResponseSchema } from '../components'

const t = initTRPC.create()

export const goalsRouter = t.router({
  getGoals: t.procedure
    .input(z.object({ broadcaster_id: z.string() }))
    .output(GetCreatorGoalsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
