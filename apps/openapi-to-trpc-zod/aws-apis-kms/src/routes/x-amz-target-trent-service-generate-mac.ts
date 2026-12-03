import { initTRPC, TRPCError } from '@trpc/server'
import { GenerateMacRequestSchema, GenerateMacResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGenerateMacRouter = t.router({
  postXAmzTargetTrentServiceGenerateMac: t.procedure
    .input(GenerateMacRequestSchema)
    .output(GenerateMacResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
