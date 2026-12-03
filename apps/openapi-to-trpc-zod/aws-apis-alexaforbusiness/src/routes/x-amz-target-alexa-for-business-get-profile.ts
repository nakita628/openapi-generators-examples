import { initTRPC, TRPCError } from '@trpc/server'
import { GetProfileRequestSchema, GetProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessGetProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessGetProfile: t.procedure
    .input(GetProfileRequestSchema)
    .output(GetProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
