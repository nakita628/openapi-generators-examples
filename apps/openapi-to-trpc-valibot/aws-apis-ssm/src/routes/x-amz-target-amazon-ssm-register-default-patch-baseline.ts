import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterDefaultPatchBaselineRequestSchema,
  RegisterDefaultPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterDefaultPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMRegisterDefaultPatchBaseline: t.procedure
    .input(RegisterDefaultPatchBaselineRequestSchema)
    .output(RegisterDefaultPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
