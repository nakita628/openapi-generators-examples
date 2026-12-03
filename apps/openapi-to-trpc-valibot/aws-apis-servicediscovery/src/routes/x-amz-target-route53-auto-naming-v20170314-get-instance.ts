import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceRequestSchema, GetInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314GetInstanceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314GetInstance: t.procedure
    .input(GetInstanceRequestSchema)
    .output(GetInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
