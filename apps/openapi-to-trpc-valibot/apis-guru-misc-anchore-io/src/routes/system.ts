import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.pipe(v.array(AnchoreErrorCodeSchema), v.description('List of Error Code Descriptions')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemFeeds: t.procedure.output(v.array(FeedMetadataSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemFeeds: t.procedure
    .input(v.partial(v.object({ flush: v.boolean(), sync: v.boolean() })))
    .output(FeedSyncResultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSystemFeedsFeed: t.procedure
    .input(v.object({ feed: v.string(), enabled: v.boolean() }))
    .output(FeedMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeed: t.procedure.input(v.object({ feed: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSystemFeedsFeedGroup: t.procedure
    .input(v.object({ feed: v.string(), group: v.string(), enabled: v.boolean() }))
    .output(v.array(FeedMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemFeedsFeedGroup: t.procedure
    .input(v.object({ feed: v.string(), group: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemPolicySpec: t.procedure
    .output(v.pipe(v.array(GateSpecSchema), v.description('List of Gate specifications')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServices: t.procedure.output(ServiceListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemServicesServicename: t.procedure
    .input(v.object({ servicename: v.string() }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemServicesServicenameHostid: t.procedure
    .input(v.object({ servicename: v.string(), hostid: v.string() }))
    .output(ServiceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSystemServicesServicenameHostid: t.procedure
    .input(v.object({ servicename: v.string(), hostid: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemWebhooksWebhookTypeTest: t.procedure
    .input(
      v.object({
        webhook_type: v.string(),
        notification_type: v.optional(
          v.picklist(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval']),
          'tag_update',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
