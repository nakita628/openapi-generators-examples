import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthAuthenticatePayloadSchema,
  AuthAuthenticateResponseSchema,
  AuthOauthPayloadSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(Schema.toStandardSchemaV1(AuthAuthenticatePayloadSchema))
    .output(Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthOauthValidate: t.procedure
    .input(Schema.toStandardSchemaV1(AuthOauthPayloadSchema))
    .output(Schema.toStandardSchemaV1(AuthAuthenticateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
