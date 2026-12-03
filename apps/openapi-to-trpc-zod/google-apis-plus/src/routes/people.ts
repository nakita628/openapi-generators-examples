import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActivityFeedSchema, PeopleFeedSchema, PersonSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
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
        maxResults: z.int().min(1).max(50).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserId: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userId: z.string(),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdActivitiesCollection: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userId: z.string(),
        collection: z.literal('public'),
        maxResults: z.int().min(1).max(100).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ActivityFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPeopleUserIdPeopleCollection: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        userId: z.string(),
        collection: z.enum(['connected', 'visible']),
        maxResults: z.int().min(1).max(100).exactOptional(),
        orderBy: z.enum(['alphabetical', 'best']).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(PeopleFeedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
