import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(PasswordResetVerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(SimpleMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountPassword: t.procedure
    .input(Schema.toStandardSchemaV1(PasswordResetRequestSchema))
    .output(Schema.toStandardSchemaV1(SimpleMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRegistration: t.procedure
    .input(Schema.toStandardSchemaV1(CompleteUserRegistrationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegistration: t.procedure
    .input(Schema.toStandardSchemaV1(UserRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(UserRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerification: t.procedure
    .input(Schema.toStandardSchemaV1(RegistrationVerificationTokenPresentationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
