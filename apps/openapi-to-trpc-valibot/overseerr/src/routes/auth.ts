import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuthMe: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthPlex: t.procedure
    .input(v.object({ authToken: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLocal: t.procedure
    .input(v.object({ email: v.string(), password: v.string() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPassword: t.procedure
    .input(v.object({ email: v.string() }))
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthResetPasswordGuid: t.procedure
    .input(
      v.object({
        guid: v.pipe(
          v.string(),
          v.metadata({ examples: ['9afef5a7-ec89-4d5f-9397-261e96970b50'] }),
        ),
        password: v.string(),
      }),
    )
    .output(v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
