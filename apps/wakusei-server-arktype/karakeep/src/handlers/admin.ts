import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      userId: type('string').describe('The ID of the user to update.'),
      'role?': type("'user' | 'admin'"),
      'bookmarkQuota?': type('number.integer >= 0 | null'),
      'storageQuota?': type('number.integer >= 0 | null'),
      'browserCrawlingEnabled?': type('boolean | null'),
    }),
  )
  .output(type({ success: type('boolean').describe('Whether the update was successful.') }))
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
    type({
      'crawlStatus?': type("'success' | 'failure' | 'pending' | 'all'").describe(
        "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
      ),
      'runInference?': type('boolean').describe('Whether to run AI inference after crawling.'),
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    }),
  )
  .output(
    type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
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
    type({
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    }),
  )
  .output(
    type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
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
    type({
      type: type("'tag' | 'summarize'").describe(
        "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
      ),
      'status?': type("'success' | 'failure' | 'pending' | 'all'").describe(
        "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
      ),
      'modifiedWithinSeconds?': type('number.integer > 0').describe(
        'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
      ),
    }),
  )
  .output(
    type({ success: type('boolean').describe('Whether the job was triggered successfully.') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
