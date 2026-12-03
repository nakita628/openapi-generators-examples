import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const blockchainRouter = t.router({
  getBlockchain: t.procedure.output(EmptySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  optionsBlockchain: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBlockchainId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsBlockchainId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
