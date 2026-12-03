import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(
      v.object({
        id: v.string(),
        name: v.optional(v.nullable(v.string())),
        email: v.optional(v.nullable(v.string())),
        image: v.optional(v.nullable(v.string())),
        localUser: v.boolean(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeStats: t.procedure
    .output(
      v.object({
        numBookmarks: v.number(),
        numFavorites: v.number(),
        numArchived: v.number(),
        numTags: v.number(),
        numLists: v.number(),
        numHighlights: v.number(),
        bookmarksByType: v.object({ link: v.number(), text: v.number(), asset: v.number() }),
        topDomains: v.pipe(
          v.array(v.object({ domain: v.string(), count: v.number() })),
          v.maxLength(10),
        ),
        totalAssetSize: v.number(),
        assetsByType: v.array(
          v.object({ type: v.string(), count: v.number(), totalSize: v.number() }),
        ),
        bookmarkingActivity: v.object({
          thisWeek: v.number(),
          thisMonth: v.number(),
          thisYear: v.number(),
          byHour: v.array(v.object({ hour: v.number(), count: v.number() })),
          byDayOfWeek: v.array(v.object({ day: v.number(), count: v.number() })),
        }),
        tagUsage: v.pipe(
          v.array(v.object({ name: v.string(), count: v.number() })),
          v.maxLength(10),
        ),
        bookmarksBySource: v.array(
          v.object({
            source: v.nullable(
              v.picklist([
                'api',
                'web',
                'cli',
                'mobile',
                'extension',
                'singlefile',
                'rss',
                'import',
              ]),
            ),
            count: v.number(),
          }),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
