import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterInstanceRequestSchema, RegisterInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314RegisterInstanceRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314RegisterInstance: t.procedure
    .input(RegisterInstanceRequestSchema)
    .output(RegisterInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
