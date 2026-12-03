import { initTRPC, TRPCError } from '@trpc/server'
import { GetBlueprintRunRequestSchema, GetBlueprintRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetBlueprintRunRouter = t.router({
  postXAmzTargetAWSGlueGetBlueprintRun: t.procedure
    .input(GetBlueprintRunRequestSchema)
    .output(GetBlueprintRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
