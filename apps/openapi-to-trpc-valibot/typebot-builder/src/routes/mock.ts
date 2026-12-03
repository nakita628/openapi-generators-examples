import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mockRouter = t.router({
  postMockFail: t.procedure
    .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMockMirrorBody: t.procedure
    .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
