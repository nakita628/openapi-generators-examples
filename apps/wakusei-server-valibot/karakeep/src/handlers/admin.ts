import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user to update.'),
        v.metadata({ examples: ['user_123'] }),
      ),
      role: v.optional(v.picklist(['user', 'admin'])),
      bookmarkQuota: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      storageQuota: v.optional(v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0)))),
      browserCrawlingEnabled: v.optional(v.nullable(v.boolean())),
    }),
  )
  .output(
    v.object({ success: v.pipe(v.boolean(), v.description('Whether the update was successful.')) }),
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
    v.pipe(
      v.object({
        crawlStatus: v.pipe(
          v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
          v.description(
            "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
          ),
        ),
        runInference: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to run AI inference after crawling.'),
        ),
        modifiedWithinSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0)),
            v.description(
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            ),
          ),
        ),
      }),
      v.metadata({
        examples: [{ crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 }],
      }),
    ),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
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
    v.pipe(
      v.partial(
        v.object({
          modifiedWithinSeconds: v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0)),
            v.description(
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            ),
          ),
        }),
      ),
      v.metadata({ examples: [{ modifiedWithinSeconds: 3600 }] }),
    ),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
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
    v.pipe(
      v.object({
        type: v.pipe(
          v.picklist(['tag', 'summarize']),
          v.description(
            "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
          ),
        ),
        status: v.pipe(
          v.optional(v.picklist(['success', 'failure', 'pending', 'all']), 'all'),
          v.description(
            "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
          ),
        ),
        modifiedWithinSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.gtValue(0)),
            v.description(
              'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            ),
          ),
        ),
      }),
      v.metadata({ examples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }] }),
    ),
  )
  .output(
    v.object({
      success: v.pipe(v.boolean(), v.description('Whether the job was triggered successfully.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
