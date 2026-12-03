import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateVerificationRequestSchema,
  VerificationRequestSchema,
  VerificationResponseSchema,
  VerificationStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verificationRouter = t.router({
  getVerification: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          providerAccountId: Schema.optionalKey(Schema.String),
          verificationType: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerificationStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVerification: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateVerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(VerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerification: t.procedure
    .input(Schema.toStandardSchemaV1(VerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(VerificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
