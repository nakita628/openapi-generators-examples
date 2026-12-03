import { initTRPC, TRPCError } from '@trpc/server'
import { CreateProfileRequestSchema, CreateProfileResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessCreateProfileRouter = t.router({
  postXAmzTargetAlexaForBusinessCreateProfile: t.procedure
    .input(CreateProfileRequestSchema)
    .output(CreateProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
