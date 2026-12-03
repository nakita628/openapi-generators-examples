import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ search: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsCsv: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsJson: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.array(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsJsonl: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsNmapXml: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsServicenowCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsServicenowJson: t.procedure.output(v.array(AssetServiceNowSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsSyncCreatedAssetsJson: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsSyncUpdatedAssetsJson: t.procedure
    .input(
      v.partial(
        v.object({
          search: v.string(),
          fields: v.string(),
          since: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1576300370] }),
          ),
        }),
      ),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesCsv: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesJson: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.array(ServiceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesJsonl: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.file())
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
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.array(SiteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgSitesJsonl: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessCsv: t.procedure
    .input(v.partial(v.object({ search: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessJson: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.array(WirelessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessJsonl: t.procedure
    .input(v.partial(v.object({ search: v.string(), fields: v.string() })))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
