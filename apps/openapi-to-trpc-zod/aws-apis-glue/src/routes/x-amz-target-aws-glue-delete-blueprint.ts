import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBlueprintRequestSchema, DeleteBlueprintResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteBlueprintRouter = t.router({
  postXAmzTargetAWSGlueDeleteBlueprint: t.procedure
    .input(DeleteBlueprintRequestSchema)
    .output(DeleteBlueprintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
