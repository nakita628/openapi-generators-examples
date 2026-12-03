import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(IdentityVerificationCreateRequestSchema)
    .output(IdentityVerificationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationGet: t.procedure
    .input(IdentityVerificationGetRequestSchema)
    .output(IdentityVerificationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationList: t.procedure
    .input(IdentityVerificationListRequestSchema)
    .output(IdentityVerificationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationRetry: t.procedure
    .input(IdentityVerificationRetryRequestSchema)
    .output(IdentityVerificationRetryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIdentityVerificationAutofillCreate: t.procedure
    .input(IdentityVerificationAutofillCreateRequestSchema)
    .output(IdentityVerificationAutofillCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
