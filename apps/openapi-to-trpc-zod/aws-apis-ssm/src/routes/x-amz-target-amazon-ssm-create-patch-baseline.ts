import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePatchBaselineRequestSchema, CreatePatchBaselineResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreatePatchBaselineRouter = t.router({
  postXAmzTargetAmazonSSMCreatePatchBaseline: t.procedure
    .input(CreatePatchBaselineRequestSchema)
    .output(CreatePatchBaselineResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
