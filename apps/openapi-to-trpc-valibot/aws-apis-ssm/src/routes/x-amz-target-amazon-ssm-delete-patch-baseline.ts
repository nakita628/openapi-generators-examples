import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePatchBaselineRequestSchema, DeletePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDeletePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMDeletePatchBaseline: t.procedure
    .input(DeletePatchBaselineRequestSchema)
    .output(DeletePatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
