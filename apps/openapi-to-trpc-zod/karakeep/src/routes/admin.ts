import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminUsersUserId: t.procedure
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
      z.object({
        success: z.boolean().meta({ description: 'Whether the update was successful.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerRecrawl: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerReindex: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerInference: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
