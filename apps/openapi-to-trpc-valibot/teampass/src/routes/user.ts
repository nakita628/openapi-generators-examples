import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserList: t.procedure
    .input(
      v.partial(
        v.object({ limit: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(500)) }),
      ),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
