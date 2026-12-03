import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(OAuthConfigDtoSchema)
    .output(OAuthAuthorizeResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthBackchannelLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthCallback: t.procedure
    .input(OAuthCallbackDtoSchema)
    .output(LoginResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthLink: t.procedure
    .input(OAuthCallbackDtoSchema)
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthMobileRedirect: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthUnlink: t.procedure.output(UserAdminResponseDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
