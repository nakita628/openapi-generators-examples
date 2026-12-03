import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const vendorRouter = t.router({
  postVendorAddons: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVendorAppsAddonIdLogscollector: t.procedure
    .input(v.object({ addonId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorApps: t.procedure
    .input(
      v.partial(
        v.object({
          offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(v.array(ApplicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVendorAppsAddonId: t.procedure.input(v.object({ addonId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putVendorAppsAddonId: t.procedure.input(v.object({ addonId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVendorAppsAddonIdConsumptions: t.procedure
    .input(v.object({ addonId: v.string(), cost: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVendorAppsAddonIdMigrationCallback: t.procedure
    .input(
      v.object({
        addonId: v.string(),
        plan_id: v.optional(v.string()),
        region: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
