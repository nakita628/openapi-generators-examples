import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivityFeedSchema,
  ActivitySchema,
  CommentFeedSchema,
  PeopleFeedSchema,
} from '../components'

const t = initTRPC.create()

export const activitiesRouter = t.router({
  getActivities: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        query: z.string(),
        language: z.string().exactOptional(),
        maxResults: z.int().min(1).max(20).exactOptional(),
        orderBy: z.enum(['best', 'recent']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        activityId: z.string(),
      }),
    )
    .output(ActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdComments: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        activityId: z.string(),
        maxResults: z.int().min(0).max(500).exactOptional(),
        pageToken: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    )
    .output(CommentFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdPeopleCollection: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        activityId: z.string(),
        collection: z.enum(['plusoners', 'resharers']),
        maxResults: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
