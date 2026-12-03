import { initTRPC, TRPCError } from '@trpc/server'
import { GetInstanceProfileRequestSchema, GetInstanceProfileResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetInstanceProfile: t.procedure
    .input(GetInstanceProfileRequestSchema)
    .output(GetInstanceProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
