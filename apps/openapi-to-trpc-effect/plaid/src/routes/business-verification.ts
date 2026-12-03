import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationCreateResponseSchema,
  BusinessVerificationGetRequestSchema,
  BusinessVerificationGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const businessVerificationRouter = t.router({
  postBusinessVerificationGet: t.procedure
    .input(Schema.toStandardSchemaV1(BusinessVerificationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BusinessVerificationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessVerificationCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BusinessVerificationCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BusinessVerificationCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
