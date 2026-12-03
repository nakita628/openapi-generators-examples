import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterContainerImageRequestSchema,
  RegisterContainerImageResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RegisterContainerImageRouter = t.router({
  postXAmzTargetLightsail20161128RegisterContainerImage: t.procedure
    .input(RegisterContainerImageRequestSchema)
    .output(RegisterContainerImageResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
