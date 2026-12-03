import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const securityRouter = t.router({
  getSecurityCsrfToken: t.procedure
    .output(v.partial(v.object({ result: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityLogin: t.procedure
    .input(
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description('The password for authentication'),
            v.metadata({ examples: ['complex-password'] }),
          ),
          provider: v.pipe(
            v.picklist(['db', 'ldap']),
            v.description('Choose an authentication provider'),
            v.metadata({ examples: ['db'] }),
          ),
          refresh: v.pipe(
            v.boolean(),
            v.description('If true a refresh token is provided also'),
            v.metadata({ examples: [true] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The username for authentication'),
            v.metadata({ examples: ['admin'] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ access_token: v.string(), refresh_token: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecurityRefresh: t.procedure
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('A new refreshed access token')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
