import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetInstanceAccessDetailsRequestSchema,
  GetInstanceAccessDetailsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetInstanceAccessDetailsRouter = t.router({
  postXAmzTargetLightsail20161128GetInstanceAccessDetails: t.procedure
    .input(GetInstanceAccessDetailsRequestSchema)
    .output(GetInstanceAccessDetailsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
