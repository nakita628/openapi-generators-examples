import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  RenewTokenResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2ClientsClientIdAccessTokenRenew: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        access_token: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(1024)),
            v.description('The token you want to renew.'),
          ),
        ),
      }),
    )
    .output(RenewTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Revoke: t.procedure
    .input(RevokeTokenRequestSchema)
    .output(RevokeTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Token: t.procedure
    .input(ObtainTokenRequestSchema)
    .output(ObtainTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
