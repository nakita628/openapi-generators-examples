import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const whoamiRouter = t.router({
  getWhoami: t.procedure
    .output(
      z
        .object({
          client_ip: z
            .string()
            .meta({
              description:
                'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
              examples: ['127.0.0.1'],
            })
            .exactOptional(),
          user_agent: z
            .string()
            .meta({
              description: 'The incoming request HTTP user agent header.',
              examples: [
                'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
              ],
            })
            .exactOptional(),
          account: z
            .string()
            .meta({
              description: 'The account attribute of the client provided access token.',
              examples: ['dev'],
            })
            .exactOptional(),
          username: z
            .string()
            .meta({
              description: 'The username attribute of the provided access token.',
              examples: ['admin'],
            })
            .exactOptional(),
          token_issued_at: z
            .string()
            .meta({
              description:
                'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
              examples: ['2017-08-04T22:27:20+00:00'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Information about the client making a request' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
