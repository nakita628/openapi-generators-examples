import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeletePodcastResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  SubmitPodcastResponseSchema,
} from '../components'

export const postPodcasts = os
  .route({
    method: 'POST',
    path: '/podcasts',
    tags: ['Directory API'],
    summary: 'Batch fetch basic meta data for podcasts',
    description:
      'Batch fetch basic meta data for up to 10 podcasts.\nThis endpoint could be used to build something like OPML import,\nallowing users to import a bunch of podcasts via rss urls.\nFor detailed meta data (including episodes) of an individual podcast, you need to use `GET /podcasts/{id}`. This endpoint is available only in the PRO/ENTERPRISE plan.\n',
  })
  .output(GetPodcastsInBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPodcastsSubmit = os
  .route({
    method: 'POST',
    path: '/podcasts/submit',
    tags: ['Podcaster API'],
    summary: 'Submit a podcast to Listen Notes database',
    description:
      'Podcast hosting services can use this endpoint to help your users directly submit a new podcast to Listen Notes database. If the podcast doesn\'t exist in the database, "status" in the response will be "in review", and we\'ll review it within 12 hours. If the podcast exists, "status" in the response will be "found". If this submission is rejected, "status" in the response will be "rejected". You can use `POST /podcasts` to check if multiple podcasts exist in the database. If you want to get a notification once the podcast is accepted, you can either specify the "email" parameter or configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
  })
  .output(SubmitPodcastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPodcastsId = os
  .route({
    method: 'GET',
    path: '/podcasts/{id}',
    tags: ['Directory API'],
    summary: 'Fetch detailed meta data and episodes for a podcast by id',
    description:
      'Fetch detailed meta data and episodes for a specific podcast (up to 10 episodes each time).\nYou can use the **next_episode_pub_date** parameter to do pagination and fetch more episodes.\n',
  })
  .input(
    z.object({
      id: z.string(),
      next_episode_pub_date: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.enum(['recent_first', 'oldest_first']).default('recent_first').exactOptional(),
    }),
  )
  .output(PodcastFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePodcastsId = os
  .route({
    method: 'DELETE',
    path: '/podcasts/{id}',
    tags: ['Podcaster API'],
    summary: 'Request to delete a podcast',
    description:
      'Podcast hosting services can use this endpoint to streamline the process of podcast deletion on behave of their users (podcasters). We will review the deletion request within 12 hours. If the podcast is already deleted, the "status" field in the response will be "deleted". Otherwise, the status field will be "in review". If you want to get a notification once the podcast is deleted, you can configure a webhook url in the dashboard: listennotes.com/api/dashboard/#webhooks\n',
  })
  .input(z.object({ id: z.string(), reason: z.string().exactOptional() }))
  .output(DeletePodcastResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPodcastsIdAudience = os
  .route({
    method: 'GET',
    path: '/podcasts/{id}/audience',
    tags: ['Insights API'],
    summary: 'Fetch audience demographics for a podcast',
    description:
      'Fetch audience demographics for a podcast - 1) directly measured on the Listen Notes platform; 2) only supports audience breakdown by regions for now; 3) not every podcast has data.',
  })
  .input(z.object({ id: z.string() }))
  .output(PodcastAudienceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPodcastsIdRecommendations = os
  .route({
    method: 'GET',
    path: '/podcasts/{id}/recommendations',
    tags: ['Directory API'],
    summary: 'Fetch recommendations for a podcast',
    description: 'Fetch up to 8 podcast recommendations based on the given podcast id.',
  })
  .input(
    z.object({
      id: z.string(),
      safe_mode: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
    }),
  )
  .output(GetPodcastRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
