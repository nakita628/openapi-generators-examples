import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CompatGenerateRequestSchema, GenerateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(CompatGenerateRequestSchema)
    .output(z.array(GenerateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
