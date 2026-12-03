import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetPatchBaselineForPatchGroupRequestSchema,
  GetPatchBaselineForPatchGroupResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetPatchBaselineForPatchGroupRouter = t.router({
  postXAmzTargetAmazonSSMGetPatchBaselineForPatchGroup: t.procedure
    .input(GetPatchBaselineForPatchGroupRequestSchema)
    .output(GetPatchBaselineForPatchGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
