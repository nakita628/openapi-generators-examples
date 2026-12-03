import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateContainerServiceRequestSchema,
  UpdateContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128UpdateContainerService: t.procedure
    .input(UpdateContainerServiceRequestSchema)
    .output(UpdateContainerServiceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
