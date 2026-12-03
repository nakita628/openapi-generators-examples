import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePatchBaselineRequestSchema, UpdatePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMUpdatePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMUpdatePatchBaseline: t.procedure
    .input(UpdatePatchBaselineRequestSchema)
    .output(UpdatePatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
