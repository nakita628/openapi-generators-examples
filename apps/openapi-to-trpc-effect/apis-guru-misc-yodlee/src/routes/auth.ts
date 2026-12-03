import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ApiKeyRequestSchema,
  ApiKeyResponseSchema,
  ClientCredentialTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  getAuthApiKey: t.procedure.output(Schema.toStandardSchemaV1(ApiKeyResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthApiKey: t.procedure
    .input(Schema.toStandardSchemaV1(ApiKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(ApiKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthApiKeyKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .output(Schema.toStandardSchemaV1(ClientCredentialTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
