import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminUsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({
            description: 'The ID of the user to update.',
            jsonSchemaExamples: ['user_123'],
          }),
          role: Schema.optionalKey(Schema.Literals(['user', 'admin'])),
          bookmarkQuota: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          storageQuota: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
          ),
          browserCrawlingEnabled: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({ description: 'Whether the update was successful.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerRecrawl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          crawlStatus: Schema.Literals(['success', 'failure', 'pending', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({
              description:
                "Filter bookmarks by their crawl status. Use 'failure' to retry only failed crawls.",
            }),
          runInference: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether to run AI inference after crawling.' }),
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { crawlStatus: 'failure', runInference: false, modifiedWithinSeconds: 3600 },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Whether the job was triggered successfully.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerReindex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ modifiedWithinSeconds: 3600 }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Whether the job was triggered successfully.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminJobsTriggerInference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals(['tag', 'summarize']).annotate({
            description:
              "The type of inference to run: 'tag' for AI tagging, 'summarize' for AI summarization.",
          }),
          status: Schema.Literals(['success', 'failure', 'pending', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({
              description:
                "Filter bookmarks by their inference status. Use 'failure' to retry only failed ones.",
            }),
          modifiedWithinSeconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThan(0)).annotate({
              description:
                'Only process bookmarks modified within this many seconds. Omit to process all matching bookmarks.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ type: 'tag', status: 'failure', modifiedWithinSeconds: 3600 }],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Whether the job was triggered successfully.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
