import { initTRPC, TRPCError } from '@trpc/server'
import { CreateKeyRequestSchema, CreateKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceCreateKeyRouter = t.router({
  postXAmzTargetTrentServiceCreateKey: t.procedure
    .input(CreateKeyRequestSchema)
    .output(CreateKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
