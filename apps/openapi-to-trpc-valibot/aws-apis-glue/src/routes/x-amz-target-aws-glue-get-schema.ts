import { initTRPC, TRPCError } from '@trpc/server'
import { GetSchemaInputSchema, GetSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSchemaRouter = t.router({
  postXAmzTargetAWSGlueGetSchema: t.procedure
    .input(GetSchemaInputSchema)
    .output(GetSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
