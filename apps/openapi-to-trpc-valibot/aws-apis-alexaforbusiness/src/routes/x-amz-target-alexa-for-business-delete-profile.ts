import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteProfileRequestSchema, DeleteProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessDeleteProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessDeleteProfile: t.procedure
    .input(DeleteProfileRequestSchema)
    .output(DeleteProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
