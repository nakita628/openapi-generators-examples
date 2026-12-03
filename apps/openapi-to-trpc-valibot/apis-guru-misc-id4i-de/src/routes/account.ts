import { initTRPC, TRPCError } from '@trpc/server'
import {
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  SimpleMessageResponseSchema,
  UserRegistrationRequestSchema,
  UserRegistrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  putAccountPassword: t.procedure
    .input(PasswordResetVerificationRequestSchema)
    .output(SimpleMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountPassword: t.procedure
    .input(PasswordResetRequestSchema)
    .output(SimpleMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRegistration: t.procedure.input(CompleteUserRegistrationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccountRegistration: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(UserRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerification: t.procedure
    .input(RegistrationVerificationTokenPresentationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
