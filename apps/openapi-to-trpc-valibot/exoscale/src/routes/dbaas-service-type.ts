import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DbaasServiceTypeSchema } from '../components'

const t = initTRPC.create()

export const dbaasServiceTypeRouter = t.router({
  getDbaasServiceType: t.procedure
    .output(v.partial(v.object({ 'dbaas-service-types': v.array(DbaasServiceTypeSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasServiceTypeServiceTypeName: t.procedure
    .input(v.object({ 'service-type-name': v.string() }))
    .output(DbaasServiceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
