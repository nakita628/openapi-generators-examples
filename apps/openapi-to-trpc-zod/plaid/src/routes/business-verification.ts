import { initTRPC, TRPCError } from '@trpc/server'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationCreateResponseSchema,
  BusinessVerificationGetRequestSchema,
  BusinessVerificationGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const businessVerificationRouter = t.router({
  postBusinessVerificationGet: t.procedure
    .input(BusinessVerificationGetRequestSchema)
    .output(BusinessVerificationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBusinessVerificationCreate: t.procedure
    .input(BusinessVerificationCreateRequestSchema)
    .output(BusinessVerificationCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
