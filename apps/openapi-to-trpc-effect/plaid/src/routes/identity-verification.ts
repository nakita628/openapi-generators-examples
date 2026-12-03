import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  IdentityVerificationAutofillCreateRequestSchema,
  IdentityVerificationAutofillCreateResponseSchema,
  IdentityVerificationCreateRequestSchema,
  IdentityVerificationCreateResponseSchema,
  IdentityVerificationGetRequestSchema,
  IdentityVerificationGetResponseSchema,
  IdentityVerificationListRequestSchema,
  IdentityVerificationListResponseSchema,
  IdentityVerificationRetryRequestSchema,
  IdentityVerificationRetryResponseSchema,
} from '../components'

const t = initTRPC.create()

export const identityVerificationRouter = t.router({
  postIdentityVerificationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityVerificationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityVerificationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationGet: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityVerificationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityVerificationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationList: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityVerificationListRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityVerificationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationRetry: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityVerificationRetryRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityVerificationRetryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationAutofillCreate: t.procedure
    .input(Schema.toStandardSchemaV1(IdentityVerificationAutofillCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(IdentityVerificationAutofillCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
