import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        query: v.string(),
        language: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20))),
        orderBy: v.optional(v.picklist(['best', 'recent'])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        activityId: v.string(),
      }),
    )
    .output(ActivitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdComments: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        activityId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500))),
        pageToken: v.optional(v.string()),
        sortOrder: v.optional(v.picklist(['ascending', 'descending'])),
      }),
    )
    .output(CommentFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivitiesActivityIdPeopleCollection: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        activityId: v.string(),
        collection: v.picklist(['plusoners', 'resharers']),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
