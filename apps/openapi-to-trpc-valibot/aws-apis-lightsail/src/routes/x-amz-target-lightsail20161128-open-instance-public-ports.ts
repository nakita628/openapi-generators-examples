import { initTRPC, TRPCError } from '@trpc/server'
import {
  OpenInstancePublicPortsRequestSchema,
  OpenInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128OpenInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128OpenInstancePublicPorts: t.procedure
    .input(OpenInstancePublicPortsRequestSchema)
    .output(OpenInstancePublicPortsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
