import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserIdForUsername: t.procedure
    .input(v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })) }))
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('Unique hash id of the user.'),
            v.metadata({ examples: ['1985b61817c3'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          allow_notes: v.boolean(),
          bio: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
              ],
            }),
          ),
          followers_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [450] }),
          ),
          following_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [4] }),
          ),
          fullname: v.pipe(v.string(), v.metadata({ examples: ['Nishu Jain'] })),
          has_list: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
          image_url: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] }),
          ),
          is_book_author: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          is_suspended: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          is_writer_program_enrolled: v.boolean(),
          medium_member_at: v.pipe(v.string(), v.metadata({ examples: ['2020-06-24 16:05:46'] })),
          top_writer_in: v.array(v.pipe(v.string(), v.metadata({ examples: ['programming'] }))),
          twitter_username: v.pipe(v.string(), v.metadata({ examples: ['one_anachronism'] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['nishu-jain'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdArticles: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          associated_articles: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowers: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })),
        count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          followers: v.array(v.pipe(v.string(), v.metadata({ examples: ['105e6602fb79'] }))),
          id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowing: t.procedure
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] }))),
      }),
    )
    .output(
      v.partial(
        v.object({
          following: v.array(v.pipe(v.string(), v.metadata({ examples: ['c61f93eeb8a5'] }))),
          id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdInterests: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          tags_followed: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['software-engineering'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdLists: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })) }))
    .output(
      v.partial(
        v.object({
          lists: v.array(v.pipe(v.string(), v.metadata({ examples: ['95b41261bee0'] }))),
          user_id: v.pipe(v.string(), v.metadata({ examples: ['5142451174a3'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPublications: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })) }))
    .output(
      v.partial(
        v.object({
          publications: v.array(v.pipe(v.string(), v.metadata({ examples: ['bff2346ccdf1'] }))),
          user_id: v.pipe(v.string(), v.metadata({ examples: ['14d5c41e0264'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTopArticles: t.procedure
    .input(v.object({ user_id: v.pipe(v.string(), v.metadata({ examples: ['1985b61817c3'] })) }))
    .output(
      v.partial(
        v.object({
          associated_articles: v.array(
            v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
