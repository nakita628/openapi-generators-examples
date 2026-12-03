import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenAIProbeBodySchema } from '../components'

const t = initTRPC.create()

export const genaiRouter = t.router({
  getGenaiModels: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenaiRoles: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGenaiProbe: t.procedure
    .input(GenAIProbeBodySchema)
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
