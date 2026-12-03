import { initTRPC, TRPCError } from '@trpc/server'
import { StartInstanceRequestSchema, StartInstanceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128StartInstanceRouter = t.router({
  postXAmzTargetLightsail20161128StartInstance: t.procedure
    .input(StartInstanceRequestSchema)
    .output(StartInstanceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
