import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserCipherUseEntitySchema } from '../components'

const t = initTRPC.create()

export const userCipherUsesRouter = t.router({
  getUserCipherUses: t.procedure
    .input(
      v.partial(
        v.object({
          user_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(UserCipherUseEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
