import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResponsivityListSchema } from '../components'

const t = initTRPC.create()

export const responsivityRouter = t.router({
  getResponsivity: t.procedure
    .input(v.object({ period: v.optional(v.picklist(['monthly', 'weekly']), 'monthly') }))
    .output(ResponsivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
