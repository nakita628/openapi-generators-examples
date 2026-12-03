import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  postAccount: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsAccount: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAccountId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsAccountId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
