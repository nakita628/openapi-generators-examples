import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsId: t.procedure.input(v.object({ id: v.pipe(v.number(), v.integer()) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsIdCommentsSort: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        sort: v.picklist(['newest', 'oldest', 'likes', 'replies']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdItemsType: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: v.picklist(['movie', 'show', 'season', 'episode', 'person']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdLikes: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
