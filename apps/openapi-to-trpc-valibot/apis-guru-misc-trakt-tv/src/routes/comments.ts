import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const commentsRouter = t.router({
  postComments: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            comment: v.string(),
            movie: v.partial(
              v.object({
                ids: v.partial(
                  v.object({
                    imdb: v.string(),
                    slug: v.string(),
                    tmdb: v.number(),
                    trakt: v.number(),
                  }),
                ),
                title: v.string(),
                year: v.number(),
              }),
            ),
            sharing: v.partial(
              v.object({ medium: v.boolean(), tumblr: v.boolean(), twitter: v.boolean() }),
            ),
            spoiler: v.boolean(),
          }),
        ),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsRecentCommentTypeType: t.procedure
    .input(
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsTrendingCommentTypeType: t.procedure
    .input(
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsUpdatesCommentTypeType: t.procedure
    .input(
      v.object({
        comment_type: v.picklist(['all', 'reviews', 'shouts']),
        type: v.picklist(['all', 'movies', 'shows', 'seasons', 'episodes', 'lists']),
        include_replies: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        comment: v.optional(v.string()),
        spoiler: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommentsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdItem: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommentsIdLike: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteCommentsIdLike: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCommentsIdLikes: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommentsIdReplies: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommentsIdReplies: t.procedure
    .input(
      v.object({
        id: v.string(),
        comment: v.optional(v.string()),
        spoiler: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
