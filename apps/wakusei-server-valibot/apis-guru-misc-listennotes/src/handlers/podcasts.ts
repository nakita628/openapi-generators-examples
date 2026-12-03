import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      next_episode_pub_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['recent_first', 'oldest_first']), 'recent_first')),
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
  .input(v.object({ id: v.string(), reason: v.optional(v.string()) }))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      safe_mode: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
    }),
  )
  .output(GetPodcastRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
