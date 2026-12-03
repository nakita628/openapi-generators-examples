import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTestGridUrlRequestSchema, CreateTestGridUrlResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateTestGridUrlRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateTestGridUrl: t.procedure
    .input(CreateTestGridUrlRequestSchema)
    .output(CreateTestGridUrlResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
