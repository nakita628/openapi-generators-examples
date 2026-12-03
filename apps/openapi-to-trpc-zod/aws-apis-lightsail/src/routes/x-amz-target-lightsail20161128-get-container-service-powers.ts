import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetContainerServicePowersRequestSchema,
  GetContainerServicePowersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServicePowersRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServicePowers: t.procedure
    .input(GetContainerServicePowersRequestSchema)
    .output(GetContainerServicePowersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
