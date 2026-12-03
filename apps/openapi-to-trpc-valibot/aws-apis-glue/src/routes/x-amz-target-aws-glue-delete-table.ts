import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteTableRequestSchema, DeleteTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueDeleteTableRouter = t.router({
  postXAmzTargetAWSGlueDeleteTable: t.procedure
    .input(DeleteTableRequestSchema)
    .output(DeleteTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
