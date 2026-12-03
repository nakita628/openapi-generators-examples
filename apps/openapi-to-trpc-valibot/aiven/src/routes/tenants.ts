import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OsAvailablePluginsResponseSchema,
  PgAvailableExtensionsResponseSchema,
  PublicPrivatelinkAvailabilityListResponseSchema,
  PublicStaticIPAvailabilityListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const tenantsRouter = t.router({
  getTenantsTenantPrivatelinkAvailability: t.procedure
    .input(v.object({ tenant: v.string() }))
    .output(PublicPrivatelinkAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantStaticIpAvailability: t.procedure
    .input(v.object({ tenant: v.string() }))
    .output(PublicStaticIPAvailabilityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantOsAvailablePlugins: t.procedure
    .input(v.object({ tenant: v.string() }))
    .output(OsAvailablePluginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenantsTenantPgAvailableExtensions: t.procedure
    .input(v.object({ tenant: v.string() }))
    .output(PgAvailableExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
