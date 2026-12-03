import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cqactionsHtmlRouter = t.router({
  postCqactionsHtml: t.procedure
    .input(v.object({ authorizableId: v.string(), changelog: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
