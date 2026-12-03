import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const curatedSetsRouter = t.router({
  getCuratedSetsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
