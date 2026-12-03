import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateRequestSchema, GenerateResponseSchema } from '../components'

const t = initTRPC.create()

export const generateRouter = t.router({
  postGenerate: t.procedure
    .input(GenerateRequestSchema)
    .output(GenerateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
