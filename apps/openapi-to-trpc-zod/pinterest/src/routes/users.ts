import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InterestSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsersUsernameInterestsFollow: t.procedure
    .input(
      z.object({
        username: z.string().regex(/(?!^\d+$)^.+$/),
        bookmark: z.string().exactOptional(),
        page_size: z.int().min(1).max(250).default(25).exactOptional(),
      }),
    )
    .output(
      z.object({ bookmark: z.string().nullable().exactOptional(), items: z.array(InterestSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
