import { os } from '@orpc/server'
import * as z from 'zod'

export const putAdminUsersUserId = os
  .route({
    method: 'PUT',
    path: '/admin/users/{userId}',
    tags: ['Admin'],
    summary: 'Update a user (admin)',
    description:
      "Update a user's role, bookmark quota, storage quota, or browser crawling setting. Requires admin role. You cannot update your own user account via this endpoint.",
    successDescription: 'User updated successfully.',
  })
  .input(
    z.object({
      userId: z
        .string()
        .meta({ description: 'The ID of the user to update.', examples: ['user_123'] }),
      role: z.enum(['user', 'admin']).exactOptional(),
      bookmarkQuota: z.int().min(0).nullable().exactOptional(),
      storageQuota: z.int().min(0).nullable().exactOptional(),
      browserCrawlingEnabled: z.boolean().nullable().exactOptional(),
    }),
  )
  .output(
    z.object({ success: z.boolean().meta({ description: 'Whether the update was successful.' }) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminJobsTriggerRecrawl = os
  .route({
    method: 'POST',
    path: '/admin/jobs/trigger/recrawl',
    tags: ['Admin'],
    summary: 'Trigger recrawl of links (admin)',
    description:
      'Trigger a recrawl of link bookmarks. You can filter by crawl status to target specific bookmarks (e.g., only failed ones) and by how recently they were modified. Optionally run AI inference after crawling. Requires admin role.',
    successDescription: 'Recrawl jobs triggered successfully.',
  })
  .input(
    z
      .object({
        crawlStatus: z
          .enum(['success', 'failure', 'pending', 'all'])
          .default('all')
          .meta({
            description:
              "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
          })
          .exactOptional(),
        runInference: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to run AI inference after crawling.' })
          .exactOptional(),
        modifiedWithinSeconds: z
          .int()
          .positive()
          .meta({
            description:
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          })
          .exactOptional(),
      })
      .meta({
        examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
      }),
  )
  .output(
    z.object({
      success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminJobsTriggerReindex = os
  .route({
    method: 'POST',
    path: '/admin/jobs/trigger/reindex',
    tags: ['Admin'],
    summary: 'Trigger reindex of all bookmarks (admin)',
    description:
      'Trigger a reindex of bookmarks in the search engine. Without modifiedWithinSeconds, this clears the existing index and re-queues all bookmarks. When set, only bookmarks modified within that many seconds are re-queued and the existing index is preserved. Requires admin role.',
    successDescription: 'Reindex jobs triggered successfully.',
  })
  .input(
    z
      .object({
        modifiedWithinSeconds: z
          .int()
          .positive()
          .meta({
            description:
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          })
          .exactOptional(),
      })
      .meta({ examples: [{ modifiedWithinSeconds: 3600 }] }),
  )
  .output(
    z.object({
      success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminJobsTriggerInference = os
  .route({
    method: 'POST',
    path: '/admin/jobs/trigger/inference',
    tags: ['Admin'],
    summary: 'Trigger AI inference on bookmarks (admin)',
    description:
      'Trigger AI inference (tagging or summarization) on bookmarks. You can filter by status and by how recently bookmarks were modified. Requires admin role.',
    successDescription: 'Inference jobs triggered successfully.',
  })
  .input(
    z
      .object({
        type: z
          .enum(['tag', 'summarize'])
          .meta({
            description:
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
          }),
        status: z
          .enum(['success', 'failure', 'pending', 'all'])
          .default('all')
          .meta({
            description:
              "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
          })
          .exactOptional(),
        modifiedWithinSeconds: z
          .int()
          .positive()
          .meta({
            description:
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
          })
          .exactOptional(),
      })
      .meta({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
  )
  .output(
    z.object({
      success: z.boolean().meta({ description: 'Whether the job was triggered successfully.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
