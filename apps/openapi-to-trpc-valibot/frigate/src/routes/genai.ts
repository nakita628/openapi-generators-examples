import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GenAIProbeBodySchema } from '../components'

const t = initTRPC.create()

export const genaiRouter = t.router({
  getGenaiModels: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGenaiRoles: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGenaiProbe: t.procedure
    .input(GenAIProbeBodySchema)
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
