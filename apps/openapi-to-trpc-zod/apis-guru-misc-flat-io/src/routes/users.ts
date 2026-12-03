import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScoreDetailsSchema, UserPublicSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUser: t.procedure
    .input(z.object({ user: z.string() }))
    .output(UserPublicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserLikes: t.procedure
    .input(z.object({ user: z.string(), ids: z.boolean().exactOptional() }))
    .output(z.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserScores: t.procedure
    .input(z.object({ user: z.string(), parent: z.string().exactOptional() }))
    .output(z.array(ScoreDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
