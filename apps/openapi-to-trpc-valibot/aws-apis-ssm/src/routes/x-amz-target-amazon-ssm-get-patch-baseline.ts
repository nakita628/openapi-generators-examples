import { initTRPC, TRPCError } from '@trpc/server'
import { GetPatchBaselineRequestSchema, GetPatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetPatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMGetPatchBaseline: t.procedure
    .input(GetPatchBaselineRequestSchema)
    .output(GetPatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
