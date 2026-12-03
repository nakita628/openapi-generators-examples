import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetServiceEndpointResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceEndpointRouter = t.router({
  getServiceEndpoint: t.procedure
    .input(z.object({ serviceType: z.enum(['CUPS', 'LNS']).exactOptional() }))
    .output(GetServiceEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
