import { initTRPC, TRPCError } from '@trpc/server'
import { EmptySchema, PostSignUpSchema, SignUpSchema } from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(PostSignUpSchema)
    .output(SignUpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSignup: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
