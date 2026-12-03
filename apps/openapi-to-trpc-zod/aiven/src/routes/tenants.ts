import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tenantsRouter = t.router({
  getTenantsTenantPrivatelinkAvailability: t.procedure
    .input(z.object({ tenant: z.string() }))
    .output(PublicPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantStaticIpAvailability: t.procedure
    .input(z.object({ tenant: z.string() }))
    .output(PublicStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantOsAvailablePlugins: t.procedure
    .input(z.object({ tenant: z.string() }))
    .output(OsAvailablePluginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantPgAvailableExtensions: t.procedure
    .input(z.object({ tenant: z.string() }))
    .output(PgAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
