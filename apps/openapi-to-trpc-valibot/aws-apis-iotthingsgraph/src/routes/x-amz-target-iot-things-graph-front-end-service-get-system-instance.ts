import { initTRPC, TRPCError } from '@trpc/server'
import { GetSystemInstanceRequestSchema, GetSystemInstanceResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceGetSystemInstanceRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceGetSystemInstance: t.procedure
    .input(GetSystemInstanceRequestSchema)
    .output(GetSystemInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
