import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSchemaInputSchema, UpdateSchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateSchemaRouter = t.router({
  postXAmzTargetAWSGlueUpdateSchema: t.procedure
    .input(UpdateSchemaInputSchema)
    .output(UpdateSchemaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
