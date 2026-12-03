import { os } from '@orpc/server'
import { type } from 'arktype'

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Get current user info',
    description:
      'Retrieve profile information for the currently authenticated user, including their name, email, and avatar.',
    successDescription: "The current user's profile information.",
  })
  .output(
    type({
      id: 'string',
      'name?': 'string | null',
      'email?': 'string | null',
      'image?': 'string | null',
      localUser: 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMeStats = os
  .route({
    method: 'GET',
    path: '/users/me/stats',
    tags: ['Users'],
    summary: 'Get current user stats',
    description:
      'Retrieve usage statistics for the currently authenticated user, including bookmark counts by type, top domains, tag usage, bookmarking activity patterns, and storage usage.',
    successDescription: 'Detailed usage statistics for the current user.',
  })
  .output(
    type({
      numBookmarks: 'number',
      numFavorites: 'number',
      numArchived: 'number',
      numTags: 'number',
      numLists: 'number',
      numHighlights: 'number',
      bookmarksByType: type({ link: 'number', text: 'number', asset: 'number' }),
      topDomains: type(type(type({ domain: 'string', count: 'number' })).array()).and(
        type('unknown[] <= 10'),
      ),
      totalAssetSize: 'number',
      assetsByType: type(type({ type: 'string', count: 'number', totalSize: 'number' })).array(),
      bookmarkingActivity: type({
        thisWeek: 'number',
        thisMonth: 'number',
        thisYear: 'number',
        byHour: type(type({ hour: 'number', count: 'number' })).array(),
        byDayOfWeek: type(type({ day: 'number', count: 'number' })).array(),
      }),
      tagUsage: type(type(type({ name: 'string', count: 'number' })).array()).and(
        type('unknown[] <= 10'),
      ),
      bookmarksBySource: type(
        type({
          source:
            "'api' | 'web' | 'cli' | 'mobile' | 'extension' | 'singlefile' | 'rss' | 'import' | null",
          count: 'number',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
