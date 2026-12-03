import { initTRPC, TRPCError } from '@trpc/server'
import { GetTestGridSessionRequestSchema, GetTestGridSessionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetTestGridSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetTestGridSession: t.procedure
    .input(GetTestGridSessionRequestSchema)
    .output(GetTestGridSessionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
