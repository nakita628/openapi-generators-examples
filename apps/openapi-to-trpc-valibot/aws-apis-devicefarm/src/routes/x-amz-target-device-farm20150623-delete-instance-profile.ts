import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteInstanceProfileRequestSchema,
  DeleteInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteInstanceProfile: t.procedure
    .input(DeleteInstanceProfileRequestSchema)
    .output(DeleteInstanceProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
