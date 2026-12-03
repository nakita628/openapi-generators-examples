import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  GetAllVerificationsResponseSchema,
  VerifyEmailRequestSchema,
  VerifySmsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const verificationsRouter = t.router({
  getVerifications: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllVerificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([AddEmailVerificationRequestSchema, AddSmsVerificationRequestSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddVerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerificationsVerificationVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          verification: Schema.String,
          body: Schema.Union([VerifyEmailRequestSchema, VerifySmsRequestSchema]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
