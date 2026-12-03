import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueUpdateTableRouter = t.router({
  postXAmzTargetAWSGlueUpdateTable: t.procedure
    .input(UpdateTableRequestSchema)
    .output(UpdateTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
