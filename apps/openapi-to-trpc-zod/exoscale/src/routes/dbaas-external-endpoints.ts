import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasExternalEndpointSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointsRouter = t.router({
  getDbaasExternalEndpoints: t.procedure
    .output(z.object({ 'dbaas-endpoints': z.array(DbaasExternalEndpointSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
