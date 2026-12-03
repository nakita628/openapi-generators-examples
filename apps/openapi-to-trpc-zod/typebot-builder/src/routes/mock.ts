import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mockRouter = t.router({
  postMockFail: t.procedure.output(z.union([z.any(), z.any()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMockMirrorBody: t.procedure.output(z.union([z.any(), z.any()])).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
