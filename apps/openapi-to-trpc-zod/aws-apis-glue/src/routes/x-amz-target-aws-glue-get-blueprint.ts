import { initTRPC, TRPCError } from '@trpc/server'
import { GetBlueprintRequestSchema, GetBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprint: t.procedure
    .input(GetBlueprintRequestSchema)
    .output(GetBlueprintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
