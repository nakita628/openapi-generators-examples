import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetKeyRotationStatusRequestSchema,
  GetKeyRotationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceGetKeyRotationStatusRouter = t.router({
  postXAmzTargetTrentServiceGetKeyRotationStatus: t.procedure
    .input(GetKeyRotationStatusRequestSchema)
    .output(GetKeyRotationStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
