import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        client_id: z.string(),
        access_token: z
          .string()
          .min(2)
          .max(1024)
          .meta({ description: 'The token you want to renew.' })
          .exactOptional(),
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
