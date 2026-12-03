import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServiceSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .output(v.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAddonName: t.procedure
    .input(v.object({ addonName: v.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAddonNameManifest: t.procedure
    .input(v.object({ addonName: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
