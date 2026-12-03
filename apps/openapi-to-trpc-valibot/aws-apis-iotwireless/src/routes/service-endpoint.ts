import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetServiceEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceEndpointRouter = t.router({
  getServiceEndpoint: t.procedure
    .input(v.partial(v.object({ serviceType: v.picklist(['CUPS', 'LNS']) })))
    .output(GetServiceEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
