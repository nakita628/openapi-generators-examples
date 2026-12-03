import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActivityFeedSchema, PeopleFeedSchema, PersonSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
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
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userId: v.string(),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdActivitiesCollection: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userId: v.string(),
        collection: v.literal('public'),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdPeopleCollection: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        userId: v.string(),
        collection: v.picklist(['connected', 'visible']),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        orderBy: v.optional(v.picklist(['alphabetical', 'best'])),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
