import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserIdForUsername: t.procedure
    .input(z.object({ username: z.string().meta({ examples: ['nishu-jain'] }) }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'Unique hash id of the user.', examples: ['1985b61817c3'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        allow_notes: z.boolean().exactOptional(),
        bio: z
          .string()
          .meta({
            examples: [
              'Obsessed with Tech Biz Arts &amp; Words; Does NOT dumb down the writing; Skilled Wordsmith; Delivers the best',
            ],
          })
          .exactOptional(),
        followers_count: z
          .int32()
          .meta({ examples: [450] })
          .exactOptional(),
        following_count: z
          .int32()
          .meta({ examples: [4] })
          .exactOptional(),
        fullname: z
          .string()
          .meta({ examples: ['Nishu Jain'] })
          .exactOptional(),
        has_list: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1985b61817c3'] })
          .exactOptional(),
        image_url: z
          .string()
          .meta({ examples: ['https://miro.medium.com/1*C92Hx7k9nRM7TPlrmhgW9w.jpeg'] })
          .exactOptional(),
        is_book_author: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_suspended: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_writer_program_enrolled: z.boolean().exactOptional(),
        medium_member_at: z
          .string()
          .meta({ examples: ['2020-06-24 16:05:46'] })
          .exactOptional(),
        top_writer_in: z.array(z.string().meta({ examples: ['programming'] })).exactOptional(),
        twitter_username: z
          .string()
          .meta({ examples: ['one_anachronism'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['nishu-jain'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdArticles: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        associated_articles: z
          .array(z.string().meta({ examples: ['562c5821b5f0'] }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowers: t.procedure
    .input(
      z.object({
        user_id: z.string().meta({ examples: ['1985b61817c3'] }),
        count: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        followers: z.array(z.string().meta({ examples: ['105e6602fb79'] })).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdFollowing: t.procedure
    .input(
      z.object({
        user_id: z.string().meta({ examples: ['14d5c41e0264'] }),
        count: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        following: z.array(z.string().meta({ examples: ['c61f93eeb8a5'] })).exactOptional(),
        id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdInterests: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        tags_followed: z
          .array(z.string().meta({ examples: ['software-engineering'] }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdLists: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['5142451174a3'] }) }))
    .output(
      z.object({
        lists: z.array(z.string().meta({ examples: ['95b41261bee0'] })).exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['5142451174a3'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdPublications: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) }))
    .output(
      z.object({
        publications: z.array(z.string().meta({ examples: ['bff2346ccdf1'] })).exactOptional(),
        user_id: z
          .string()
          .meta({ examples: ['14d5c41e0264'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserIdTopArticles: t.procedure
    .input(z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) }))
    .output(
      z.object({
        associated_articles: z
          .array(z.string().meta({ examples: ['562c5821b5f0'] }))
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
