import { initTRPC, TRPCError } from '@trpc/server'
import { StartBlueprintRunRequestSchema, StartBlueprintRunResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueStartBlueprintRunRouter = t.router({
  postXAmzTargetAWSGlueStartBlueprintRun: t.procedure
    .input(StartBlueprintRunRequestSchema)
    .output(StartBlueprintRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
