import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMe: t.procedure
    .input(
      v.partial(
        v.object({
          civility: v.string(),
          firstname: v.string(),
          lastname: v.string(),
          password: v.string(),
          email: v.pipe(v.string(), v.email()),
          image: v.file(),
          metadata: v.nullable(v.array(v.any())),
        }),
      ),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
