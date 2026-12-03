import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminJwt: t.procedure
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['jwt_token', 'payload'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
