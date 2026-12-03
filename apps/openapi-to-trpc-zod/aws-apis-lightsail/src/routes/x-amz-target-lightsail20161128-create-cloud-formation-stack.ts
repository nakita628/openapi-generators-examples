import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCloudFormationStackRequestSchema,
  CreateCloudFormationStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateCloudFormationStackRouter = t.router({
  postXAmzTargetLightsail20161128CreateCloudFormationStack: t.procedure
    .input(CreateCloudFormationStackRequestSchema)
    .output(CreateCloudFormationStackResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
