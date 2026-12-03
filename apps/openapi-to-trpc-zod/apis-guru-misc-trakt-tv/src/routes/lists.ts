import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const listsRouter = t.router({
  getListsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsId: t.procedure.input(z.object({ id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getListsIdCommentsSort: t.procedure
    .input(z.object({ id: z.int(), sort: z.enum(['newest', 'oldest', 'likes', 'replies']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdItemsType: t.procedure
    .input(
      z.object({ id: z.string(), type: z.enum(['movie', 'show', 'season', 'episode', 'person']) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListsIdLikes: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
