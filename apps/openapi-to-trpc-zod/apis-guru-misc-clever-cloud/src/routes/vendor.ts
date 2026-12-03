import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const vendorRouter = t.router({
  postVendorAddons: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVendorAppsAddonIdLogscollector: t.procedure
    .input(z.object({ addonId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorApps: t.procedure
    .input(z.object({ offset: z.int32().exactOptional() }))
    .output(z.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorAppsAddonId: t.procedure.input(z.object({ addonId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVendorAppsAddonId: t.procedure.input(z.object({ addonId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVendorAppsAddonIdConsumptions: t.procedure
    .input(z.object({ addonId: z.string(), cost: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVendorAppsAddonIdMigrationCallback: t.procedure
    .input(
      z.object({
        addonId: z.string(),
        plan_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
