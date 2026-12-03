import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const htmlRenderRouter = t.router({
  postHtmlRender: t.procedure.output(v.optional(v.file(), '')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
