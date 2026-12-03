import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppPkgInfoModificationsSchema, AppPkgInfoSchema, CreateAppPkgSchema } from '../components'

const t = initTRPC.create()

export const appPackagesRouter = t.router({
  getAppPackages: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.string(),
          all_fields: v.string(),
          fields: v.string(),
          exclude_fields: v.string(),
          exclude_default: v.string(),
        }),
      ),
    )
    .output(v.array(AppPkgInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppPackages: t.procedure
    .input(CreateAppPkgSchema)
    .output(v.array(AppPkgInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgId: t.procedure
    .input(v.object({ appPkgId: v.string() }))
    .output(AppPkgInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppPackagesAppPkgId: t.procedure.input(v.object({ appPkgId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppPackagesAppPkgId: t.procedure
    .input(v.object({ appPkgId: v.string(), operationState: v.picklist(['DISABLED', 'ENABLED']) }))
    .output(AppPkgInfoModificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdAppd: t.procedure
    .input(
      v.object({
        appPkgId: v.string(),
        filter: v.optional(v.string()),
        all_fields: v.optional(v.string()),
        fields: v.optional(v.string()),
        exclude_fields: v.optional(v.string()),
        exclude_default: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdPackageContent: t.procedure
    .input(v.object({ appPkgId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppPackagesAppPkgIdPackageContent: t.procedure
    .input(v.object({ appPkgId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
