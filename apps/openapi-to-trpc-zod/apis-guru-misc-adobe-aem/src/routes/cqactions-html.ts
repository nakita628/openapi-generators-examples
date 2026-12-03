import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cqactionsHtmlRouter = t.router({
  postCqactionsHtml: t.procedure
    .input(z.object({ authorizableId: z.string(), changelog: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
