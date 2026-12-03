import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetDefaultPatchBaselineRequestSchema,
  GetDefaultPatchBaselineResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetDefaultPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMGetDefaultPatchBaseline: t.procedure
    .input(GetDefaultPatchBaselineRequestSchema)
    .output(GetDefaultPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
