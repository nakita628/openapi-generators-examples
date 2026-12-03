import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const mobileRouter = t.router({
  postMobileAuthorizationCode: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMobileAuthorizationCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMobileAuthorizationCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
