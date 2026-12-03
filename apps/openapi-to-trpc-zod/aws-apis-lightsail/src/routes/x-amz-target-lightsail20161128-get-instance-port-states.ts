import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetInstancePortStatesRequestSchema,
  GetInstancePortStatesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstancePortStatesRouter = t.router({
  postXAmzTargetLightsail20161128GetInstancePortStates: t.procedure
    .input(GetInstancePortStatesRequestSchema)
    .output(GetInstancePortStatesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
