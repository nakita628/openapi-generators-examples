import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlansId: t.procedure
    .input(
      v.object({
        id: v.string(),
        device: v.optional(v.string(), 'web_browser'),
        sub: v.optional(v.string()),
        segments: v.optional(v.array(v.string())),
        ff: v.optional(v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd']))),
        lang: v.optional(v.string()),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
