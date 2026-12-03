import { initTRPC, TRPCError } from '@trpc/server'
import { RebootInstanceRequestSchema, RebootInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RebootInstanceRouter = t.router({
  postXAmzTargetLightsail20161128RebootInstance: t.procedure
    .input(RebootInstanceRequestSchema)
    .output(RebootInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
