import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const jsontoxmlRouter = t.router({
  postJsontoxml: t.procedure.input(v.optional(v.string(), '{"foo":"bar"}')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
