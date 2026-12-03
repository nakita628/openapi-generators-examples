import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportOrgAssetsCiscoCsv: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsCsv: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsJson: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsJsonl: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsNmapXml: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsServicenowCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsServicenowJson: t.procedure.output(z.array(AssetServiceNowSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsSyncCreatedAssetsJson: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
      }),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsSyncUpdatedAssetsJson: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1576300370] })
          .exactOptional(),
      }),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesCsv: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesJson: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesJsonl: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesServicenowCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgSitesCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgSitesJson: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgSitesJsonl: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessCsv: t.procedure
    .input(z.object({ search: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessJson: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.array(WirelessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessJsonl: t.procedure
    .input(z.object({ search: z.string().exactOptional(), fields: z.string().exactOptional() }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
