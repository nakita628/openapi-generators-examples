import { initTRPC, TRPCError } from '@trpc/server'
import {
  CloseInstancePublicPortsRequestSchema,
  CloseInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CloseInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128CloseInstancePublicPorts: t.procedure
    .input(CloseInstancePublicPortsRequestSchema)
    .output(CloseInstancePublicPortsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
