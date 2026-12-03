import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(
      z.object({
        id: z.string(),
        name: z.string().nullable().exactOptional(),
        email: z.string().nullable().exactOptional(),
        image: z.string().nullable().exactOptional(),
        localUser: z.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeStats: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
