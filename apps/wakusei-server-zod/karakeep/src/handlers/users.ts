import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.string(),
      name: z.string().nullable().exactOptional(),
      email: z.string().nullable().exactOptional(),
      image: z.string().nullable().exactOptional(),
      localUser: z.boolean(),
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
    z.object({
      numBookmarks: z.number(),
      numFavorites: z.number(),
      numArchived: z.number(),
      numTags: z.number(),
      numLists: z.number(),
      numHighlights: z.number(),
      bookmarksByType: z.object({ link: z.number(), text: z.number(), asset: z.number() }),
      topDomains: z.array(z.object({ domain: z.string(), count: z.number() })).max(10),
      totalAssetSize: z.number(),
      assetsByType: z.array(
        z.object({ type: z.string(), count: z.number(), totalSize: z.number() }),
      ),
      bookmarkingActivity: z.object({
        thisWeek: z.number(),
        thisMonth: z.number(),
        thisYear: z.number(),
        byHour: z.array(z.object({ hour: z.number(), count: z.number() })),
        byDayOfWeek: z.array(z.object({ day: z.number(), count: z.number() })),
      }),
      tagUsage: z.array(z.object({ name: z.string(), count: z.number() })).max(10),
      bookmarksBySource: z.array(
        z.object({
          source: z
            .enum(['api', 'web', 'cli', 'mobile', 'extension', 'singlefile', 'rss', 'import'])
            .nullable(),
          count: z.number(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
