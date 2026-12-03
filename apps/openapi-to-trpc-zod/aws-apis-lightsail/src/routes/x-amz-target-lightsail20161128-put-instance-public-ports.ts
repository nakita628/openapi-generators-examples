import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutInstancePublicPortsRequestSchema,
  PutInstancePublicPortsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128PutInstancePublicPortsRouter = t.router({
  postXAmzTargetLightsail20161128PutInstancePublicPorts: t.procedure
    .input(PutInstancePublicPortsRequestSchema)
    .output(PutInstancePublicPortsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
