import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateUserProfileRequestSchema, UpdateUserProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateUserProfileRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateUserProfile: t.procedure
    .input(UpdateUserProfileRequestSchema)
    .output(UpdateUserProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
