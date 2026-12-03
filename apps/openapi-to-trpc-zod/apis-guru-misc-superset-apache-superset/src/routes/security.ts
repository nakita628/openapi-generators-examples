import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurityCsrfToken: t.procedure
    .output(z.object({ result: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityLogin: t.procedure
    .input(
      z.object({
        password: z
          .string()
          .meta({ description: 'The password for authentication', examples: ['complex-password'] })
          .exactOptional(),
        provider: z
          .enum(['db', 'ldap'])
          .meta({ description: 'Choose an authentication provider', examples: ['db'] })
          .exactOptional(),
        refresh: z
          .boolean()
          .meta({ description: 'If true a refresh token is provided also', examples: [true] })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: 'The username for authentication', examples: ['admin'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        access_token: z.string().exactOptional(),
        refresh_token: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityRefresh: t.procedure
    .output(
      z.object({
        access_token: z
          .string()
          .meta({ description: 'A new refreshed access token' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
