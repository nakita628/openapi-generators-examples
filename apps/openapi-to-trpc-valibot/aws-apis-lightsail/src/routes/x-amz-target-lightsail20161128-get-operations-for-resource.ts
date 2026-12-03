import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetOperationsForResourceRequestSchema,
  GetOperationsForResourceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetOperationsForResourceRouter = t.router({
  postXAmzTargetLightsail20161128GetOperationsForResource: t.procedure
    .input(GetOperationsForResourceRequestSchema)
    .output(GetOperationsForResourceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
