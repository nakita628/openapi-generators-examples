import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          image: Schema.optionalKey(Schema.NullOr(Schema.String)),
          localUser: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMeStats: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          numBookmarks: Schema.Number,
          numFavorites: Schema.Number,
          numArchived: Schema.Number,
          numTags: Schema.Number,
          numLists: Schema.Number,
          numHighlights: Schema.Number,
          bookmarksByType: Schema.Struct({
            link: Schema.Number,
            text: Schema.Number,
            asset: Schema.Number,
          }),
          topDomains: Schema.Array(
            Schema.Struct({ domain: Schema.String, count: Schema.Number }),
          ).check(Schema.isMaxLength(10)),
          totalAssetSize: Schema.Number,
          assetsByType: Schema.Array(
            Schema.Struct({ type: Schema.String, count: Schema.Number, totalSize: Schema.Number }),
          ),
          bookmarkingActivity: Schema.Struct({
            thisWeek: Schema.Number,
            thisMonth: Schema.Number,
            thisYear: Schema.Number,
            byHour: Schema.Array(Schema.Struct({ hour: Schema.Number, count: Schema.Number })),
            byDayOfWeek: Schema.Array(Schema.Struct({ day: Schema.Number, count: Schema.Number })),
          }),
          tagUsage: Schema.Array(
            Schema.Struct({ name: Schema.String, count: Schema.Number }),
          ).check(Schema.isMaxLength(10)),
          bookmarksBySource: Schema.Array(
            Schema.Struct({
              source: Schema.NullOr(
                Schema.Literals([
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
              count: Schema.Number,
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
