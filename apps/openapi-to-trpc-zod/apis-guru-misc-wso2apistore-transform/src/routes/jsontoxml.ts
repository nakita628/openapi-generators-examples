import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const jsontoxmlRouter = t.router({
  postJsontoxml: t.procedure.input(z.string().default('{"foo":"bar"}')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
