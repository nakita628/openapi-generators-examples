import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterPatchBaselineForPatchGroupRequestSchema,
  RegisterPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMRegisterPatchBaselineForPatchGroup: t.procedure
    .input(RegisterPatchBaselineForPatchGroupRequestSchema)
    .output(RegisterPatchBaselineForPatchGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
