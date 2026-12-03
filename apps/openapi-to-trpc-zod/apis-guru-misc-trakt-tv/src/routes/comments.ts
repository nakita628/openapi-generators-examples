import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const commentsRouter = t.router({
  postComments: t.procedure
    .input(
      z
        .object({
          comment: z.string().exactOptional(),
          movie: z
            .object({
              ids: z
                .object({
                  imdb: z.string().exactOptional(),
                  slug: z.string().exactOptional(),
                  tmdb: z.number().exactOptional(),
                  trakt: z.number().exactOptional(),
                })
                .exactOptional(),
              title: z.string().exactOptional(),
              year: z.number().exactOptional(),
            })
            .exactOptional(),
          sharing: z
            .object({
              medium: z.boolean().exactOptional(),
              tumblr: z.boolean().exactOptional(),
              twitter: z.boolean().exactOptional(),
            })
            .exactOptional(),
          spoiler: z.boolean().exactOptional(),
        })
        .meta({
          examples: [
            {
              comment: "Oh, I wasn't really listening.",
              movie: {
                ids: {
                  imdb: 'tt2015381',
                  slug: 'guardians-of-the-galaxy-2014',
                  tmdb: 118340,
                  trakt: 28,
                },
                title: 'Guardians of the Galaxy',
                year: 2014,
              },
              sharing: { medium: true, tumblr: false, twitter: true },
              spoiler: false,
            },
          ],
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsRecentCommentTypeType: t.procedure
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsTrendingCommentTypeType: t.procedure
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsUpdatesCommentTypeType: t.procedure
    .input(
      z.object({
        comment_type: z.enum(['all', 'reviews', 'shouts']),
        type: z.enum(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        comment: z.string().exactOptional(),
        spoiler: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdItem: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommentsIdLike: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCommentsIdLike: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdLikes: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdReplies: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommentsIdReplies: t.procedure
    .input(
      z.object({
        id: z.string(),
        comment: z.string().exactOptional(),
        spoiler: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
