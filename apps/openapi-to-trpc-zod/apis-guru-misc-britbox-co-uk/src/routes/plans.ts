import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlansId: t.procedure
    .input(
      z.object({
        id: z.string(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
