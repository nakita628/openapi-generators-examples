import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateTestGridProjectRequestSchema,
  UpdateTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateTestGridProject: t.procedure
    .input(UpdateTestGridProjectRequestSchema)
    .output(UpdateTestGridProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
