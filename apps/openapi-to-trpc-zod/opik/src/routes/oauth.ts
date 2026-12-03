import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        client_id: z.string().min(1),
        redirect_uri: z.string().min(1),
        response_type: z.string().exactOptional(),
        code_challenge: z.string().exactOptional(),
        code_challenge_method: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        state: z.string().exactOptional(),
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
    .input(z.object({ client_id: z.string().min(1), redirect_uri: z.string().min(1) }))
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
