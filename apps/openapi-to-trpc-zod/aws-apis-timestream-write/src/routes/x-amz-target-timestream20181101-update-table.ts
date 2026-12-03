import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateTableRequestSchema, UpdateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101UpdateTableRouter = t.router({
  postXAmzTargetTimestream20181101UpdateTable: t.procedure
    .input(UpdateTableRequestSchema)
    .output(UpdateTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
