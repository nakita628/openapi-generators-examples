import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserIdForUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['nishu-jain'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique hash id of the user.',
              jsonSchemaExamples: ['1985b61817c3'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_notes: Schema.optionalKey(Schema.Boolean),
          bio: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
              ],
            }),
          ),
          followers_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [450] }),
          ),
          following_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [4] }),
          ),
          fullname: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Nishu Jain'] }),
          ),
          has_list: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
          image_url: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'],
            }),
          ),
          is_book_author: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          is_suspended: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          is_writer_program_enrolled: Schema.optionalKey(Schema.Boolean),
          medium_member_at: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2020-06-24 16:05:46'] }),
          ),
          top_writer_in: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['programming'] })),
          ),
          twitter_username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['one_anachronism'] }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['nishu-jain'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associated_articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          followers: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['105e6602fb79'] })),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] }),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          following: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['c61f93eeb8a5'] })),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdInterests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags_followed: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['software-engineering'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdLists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['5142451174a3'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lists: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['95b41261bee0'] })),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['5142451174a3'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publications: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['bff2346ccdf1'] })),
          ),
          user_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['14d5c41e0264'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTopArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          associated_articles: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
