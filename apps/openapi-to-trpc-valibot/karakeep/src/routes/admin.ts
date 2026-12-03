import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminUsersUserId: t.procedure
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
      v.object({
        success: v.pipe(v.boolean(), v.description('Whether the update was successful.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerRecrawl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerReindex: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerInference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
