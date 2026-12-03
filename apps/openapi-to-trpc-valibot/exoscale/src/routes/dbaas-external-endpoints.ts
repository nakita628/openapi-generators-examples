import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasExternalEndpointSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointsRouter = t.router({
  getDbaasExternalEndpoints: t.procedure
    .output(v.partial(v.object({ 'dbaas-endpoints': v.array(DbaasExternalEndpointSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
