import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateAppImageConfigRequestSchema,
  UpdateAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerUpdateAppImageConfig: t.procedure
    .input(UpdateAppImageConfigRequestSchema)
    .output(UpdateAppImageConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
