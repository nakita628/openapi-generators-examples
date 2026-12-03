import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const contractRouter = t.router({
  postContract: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsContract: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContractId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContractId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsContractId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
