import { initTRPC, TRPCError } from '@trpc/server'
import { GetProjectRequestSchema, GetProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetProject: t.procedure
    .input(GetProjectRequestSchema)
    .output(GetProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
