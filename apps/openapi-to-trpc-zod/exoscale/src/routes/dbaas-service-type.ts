import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasServiceTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceTypeRouter = t.router({
  getDbaasServiceType: t.procedure
    .output(z.object({ 'dbaas-service-types': z.array(DbaasServiceTypeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasServiceTypeServiceTypeName: t.procedure
    .input(z.object({ 'service-type-name': z.string() }))
    .output(DbaasServiceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
