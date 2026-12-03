import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateContainerServiceRequestSchema,
  CreateContainerServiceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerService: t.procedure
    .input(CreateContainerServiceRequestSchema)
    .output(CreateContainerServiceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
