import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AnchoreErrorCodeSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  GateSpecSchema,
  ServiceListSchema,
  SystemStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystem: t.procedure.output(SystemStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemErrorCodes: t.procedure
    .output(
      z.array(AnchoreErrorCodeSchema).meta({ description: 'List of Error Code Descriptions' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFeeds: t.procedure.output(z.array(FeedMetadataSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemFeeds: t.procedure
    .input(z.object({ flush: z.boolean().exactOptional(), sync: z.boolean().exactOptional() }))
    .output(FeedSyncResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFeedsFeed: t.procedure
    .input(z.object({ feed: z.string(), enabled: z.boolean() }))
    .output(FeedMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeed: t.procedure.input(z.object({ feed: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemFeedsFeedGroup: t.procedure
    .input(z.object({ feed: z.string(), group: z.string(), enabled: z.boolean() }))
    .output(z.array(FeedMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeedGroup: t.procedure
    .input(z.object({ feed: z.string(), group: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemPolicySpec: t.procedure
    .output(z.array(GateSpecSchema).meta({ description: 'List of Gate specifications' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServices: t.procedure.output(ServiceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemServicesServicename: t.procedure
    .input(z.object({ servicename: z.string() }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServicesServicenameHostid: t.procedure
    .input(z.object({ servicename: z.string(), hostid: z.string() }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemServicesServicenameHostid: t.procedure
    .input(z.object({ servicename: z.string(), hostid: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemWebhooksWebhookTypeTest: t.procedure
    .input(
      z.object({
        webhook_type: z.string(),
        notification_type: z
          .enum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'])
          .default('tag_update')
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
