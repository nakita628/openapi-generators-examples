import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppPkgInfoModificationsSchema, AppPkgInfoSchema, CreateAppPkgSchema } from '../components'

const t = initTRPC.create()

export const appPackagesRouter = t.router({
  getAppPackages: t.procedure
    .input(
      z.object({
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    )
    .output(z.array(AppPkgInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppPackages: t.procedure
    .input(CreateAppPkgSchema)
    .output(z.array(AppPkgInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgId: t.procedure
    .input(z.object({ appPkgId: z.string() }))
    .output(AppPkgInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppPackagesAppPkgId: t.procedure.input(z.object({ appPkgId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAppPackagesAppPkgId: t.procedure
    .input(z.object({ appPkgId: z.string(), operationState: z.enum(['DISABLED', 'ENABLED']) }))
    .output(AppPkgInfoModificationsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdAppd: t.procedure
    .input(
      z.object({
        appPkgId: z.string(),
        filter: z.string().exactOptional(),
        all_fields: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        exclude_fields: z.string().exactOptional(),
        exclude_default: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppPackagesAppPkgIdPackageContent: t.procedure
    .input(z.object({ appPkgId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppPackagesAppPkgIdPackageContent: t.procedure
    .input(z.object({ appPkgId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
