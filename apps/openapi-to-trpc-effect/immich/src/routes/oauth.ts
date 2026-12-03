import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LoginResponseDtoSchema,
  OAuthAuthorizeResponseDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
  UserAdminResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  postOauthAuthorize: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthConfigDtoSchema))
    .output(Schema.toStandardSchemaV1(OAuthAuthorizeResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthBackchannelLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthCallback: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthCallbackDtoSchema))
    .output(Schema.toStandardSchemaV1(LoginResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLink: t.procedure
    .input(Schema.toStandardSchemaV1(OAuthCallbackDtoSchema))
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthMobileRedirect: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthUnlink: t.procedure
    .output(Schema.toStandardSchemaV1(UserAdminResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
