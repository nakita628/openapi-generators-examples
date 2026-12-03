import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUser: t.procedure
    .input(v.object({ user: v.string() }))
    .output(UserPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserLikes: t.procedure
    .input(v.object({ user: v.string(), ids: v.optional(v.boolean()) }))
    .output(v.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserScores: t.procedure
    .input(v.object({ user: v.string(), parent: v.optional(v.string()) }))
    .output(v.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
