import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GoogleSearchIdeahubV1alphaIdeaActivitySchema,
  GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema,
  GoogleSearchIdeahubV1alphaListIdeasResponseSchema,
  GoogleSearchIdeahubV1alphaTopicStateSchema,
} from '../components'

const t = initTRPC.create()

export const v1alphaRouter = t.router({
  getV1alphaIdeas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
    )
    .output(GoogleSearchIdeahubV1alphaListIdeasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alphaName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        dismissed: z
          .boolean()
          .meta({ description: 'Whether the topic is dismissed.' })
          .exactOptional(),
        saved: z.boolean().meta({ description: 'Whether the topic is saved.' }).exactOptional(),
      }),
    )
    .output(GoogleSearchIdeahubV1alphaTopicStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alphaParentIdeaActivities: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        ideas: z
          .array(z.string())
          .meta({ description: 'The Idea IDs for this entry. If empty, topics should be set.' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Unique identifier for the idea activity. The name is ignored when creating an idea activity. Format: platforms/{platform}/properties/{property}/ideaActivities/{idea_activity}',
          })
          .exactOptional(),
        topics: z
          .array(z.string())
          .meta({ description: 'The Topic IDs for this entry. If empty, ideas should be set.' })
          .exactOptional(),
        type: z
          .enum([
            'TYPE_UNSPECIFIED',
            'POST_DRAFTED',
            'POST_PUBLISHED',
            'POST_DELETED',
            'POST_UNPUBLISHED',
          ])
          .meta({ description: 'The type of activity performed.' })
          .exactOptional(),
        uri: z.string().meta({ description: 'The uri the activity relates to.' }).exactOptional(),
      }),
    )
    .output(GoogleSearchIdeahubV1alphaIdeaActivitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alphaParentIdeas: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleSearchIdeahubV1alphaListIdeasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alphaParentLocales: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleSearchIdeahubV1alphaListAvailableLocalesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
