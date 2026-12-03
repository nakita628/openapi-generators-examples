import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateTestGridProjectRequestSchema,
  CreateTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateTestGridProject: t.procedure
    .input(CreateTestGridProjectRequestSchema)
    .output(CreateTestGridProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
