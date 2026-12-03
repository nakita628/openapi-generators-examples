import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteTestGridProjectRequestSchema,
  DeleteTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteTestGridProject: t.procedure
    .input(DeleteTestGridProjectRequestSchema)
    .output(DeleteTestGridProjectResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
