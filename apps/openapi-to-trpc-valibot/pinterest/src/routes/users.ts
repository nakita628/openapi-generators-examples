import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InterestSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsernameInterestsFollow: t.procedure
    .input(
      v.object({
        username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)),
        bookmark: v.optional(v.string()),
        page_size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 25),
      }),
    )
    .output(
      v.object({ bookmark: v.optional(v.nullable(v.string())), items: v.array(InterestSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
