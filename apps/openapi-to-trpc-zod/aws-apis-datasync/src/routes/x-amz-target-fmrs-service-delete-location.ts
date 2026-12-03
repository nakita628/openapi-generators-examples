import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLocationRequestSchema, DeleteLocationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDeleteLocationRouter = t.router({
  postXAmzTargetFmrsServiceDeleteLocation: t.procedure
    .input(DeleteLocationRequestSchema)
    .output(DeleteLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
