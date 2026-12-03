import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InstallIDSchema,
  LicenseRequestSchema,
  LicenseSchema,
  LicenseSummarySchema,
  LicenseUserCountsSchema,
  PaginatedLicenseListSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const enterpriseRouter = t.router({
  getEnterpriseLicense: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedLicenseListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEnterpriseLicense: t.procedure
    .input(LicenseRequestSchema)
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterpriseLicenseLicenseUuid: t.procedure
    .input(z.object({ license_uuid: z.uuid() }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnterpriseLicenseLicenseUuid: t.procedure
    .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1) }))
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnterpriseLicenseLicenseUuid: t.procedure
    .input(z.object({ license_uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEnterpriseLicenseLicenseUuid: t.procedure
    .input(z.object({ license_uuid: z.uuid(), key: z.string().min(1).exactOptional() }))
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterpriseLicenseLicenseUuidUsedBy: t.procedure
    .input(z.object({ license_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterpriseLicenseInstallId: t.procedure.output(InstallIDSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEnterpriseLicenseSummary: t.procedure
    .input(z.object({ cached: z.boolean().default(true).exactOptional() }))
    .output(LicenseSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnterpriseLicenseUserCounts: t.procedure
    .input(
      z.object({
        count_steps: z.array(z.string().min(1)).max(20).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(LicenseUserCountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
