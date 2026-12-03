import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthGetRequestSchema,
  AuthGetResponseSchema,
  AuthVerifyRequestSchema,
  AuthVerifyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthGet: t.procedure
    .input(Schema.toStandardSchemaV1(AuthGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(Schema.toStandardSchemaV1(AuthVerifyRequestSchema))
    .output(Schema.toStandardSchemaV1(AuthVerifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
