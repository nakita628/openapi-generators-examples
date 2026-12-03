import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiKeyEntitySchema,
  DnsRecordEntitySchema,
  IpAddressEntitySchema,
  SiteEntitySchema,
  StatusEntitySchema,
  UsageSnapshotEntitySchema,
} from '../components'

const t = initTRPC.create()

export const siteRouter = t.router({
  getSite: t.procedure.output(SiteEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSite: t.procedure.output(SiteEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSiteApiKeys: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    )
    .output(z.array(ApiKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSiteApiKeys: t.procedure.output(ApiKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSiteDnsRecords: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(DnsRecordEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSiteIpAddresses: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(IpAddressEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSiteTestWebhook: t.procedure.output(StatusEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSiteUsage: t.procedure.output(UsageSnapshotEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
