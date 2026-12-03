import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema, PostSignUpSchema, SignUpSchema } from '../components'

const t = initTRPC.create()

export const signupRouter = t.router({
  postSignup: t.procedure
    .input(Schema.toStandardSchemaV1(PostSignUpSchema))
    .output(Schema.toStandardSchemaV1(SignUpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsSignup: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
