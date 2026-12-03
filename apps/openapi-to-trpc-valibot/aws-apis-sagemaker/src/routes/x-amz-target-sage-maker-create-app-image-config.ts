import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAppImageConfigRequestSchema,
  CreateAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerCreateAppImageConfig: t.procedure
    .input(CreateAppImageConfigRequestSchema)
    .output(CreateAppImageConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
