import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAddonName: t.procedure
    .input(z.object({ addonName: z.string() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicesAddonNameManifest: t.procedure
    .input(z.object({ addonName: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
