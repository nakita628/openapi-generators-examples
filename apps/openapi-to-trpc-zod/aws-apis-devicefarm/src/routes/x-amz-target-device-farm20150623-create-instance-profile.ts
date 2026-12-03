import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateInstanceProfileRequestSchema,
  CreateInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateInstanceProfile: t.procedure
    .input(CreateInstanceProfileRequestSchema)
    .output(CreateInstanceProfileResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
