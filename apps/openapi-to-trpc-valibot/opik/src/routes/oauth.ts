import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AuthorizeContextSchema,
  ClientRegistrationRequestSchema,
  ClientRegistrationResponseSchema,
  ConsentRequestSchema,
  ConsentResponseSchema,
  TokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauthRouter = t.router({
  getOauthAuthorize: t.procedure
    .input(
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
        response_type: v.optional(v.string()),
        code_challenge: v.optional(v.string()),
        code_challenge_method: v.optional(v.string()),
        resource: v.optional(v.string()),
        state: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthAuthorize: t.procedure
    .input(ConsentRequestSchema)
    .output(ConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthAuthorizeContext: t.procedure
    .input(
      v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        redirect_uri: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(AuthorizeContextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRegister: t.procedure
    .input(ClientRegistrationRequestSchema)
    .output(ClientRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauthRevoke: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOauthToken: t.procedure.output(TokenResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
