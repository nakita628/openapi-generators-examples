import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateBlueprintRequestSchema, UpdateBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateBlueprintRouter = t.router({
  postXAmzTargetAWSGlueUpdateBlueprint: t.procedure
    .input(UpdateBlueprintRequestSchema)
    .output(UpdateBlueprintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
