import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthInit: t.procedure
    .output(
      v.object({
        auth_token: v.pipe(
          v.string(),
          v.description('new token created for the new anonymous user'),
        ),
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('duration in seconds of the token validity'),
          ),
        ),
        type: v.pipe(v.string(), v.description('type of the token')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthJwt: t.procedure
    .output(
      v.object({
        jwt_token: v.pipe(v.string(), v.description('the jwt token')),
        payload: v.pipe(v.object({}), v.description('the payload contained in the jwt token')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRenew: t.procedure
    .output(
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description('the access token transformed from the temporary one'),
        ),
        token_type: v.pipe(v.string(), v.description('the access token type')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthToken: t.procedure
    .output(
      v.object({
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('duration in seconds of the token validity'),
          ),
        ),
        scope: v.pipe(v.string(), v.description('the token scope')),
        token: v.pipe(v.string(), v.description('the requested token')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthTokenAccess: t.procedure
    .output(
      v.object({
        access_token: v.pipe(
          v.string(),
          v.description('the access token transformed from the temporary one'),
        ),
        token_type: v.pipe(v.string(), v.description('the access token type')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokenCode: t.procedure
    .output(
      v.object({
        access: v.pipe(
          v.string(),
          v.description('the reusability of a token (standard or single use)'),
        ),
        code: v.pipe(v.string(), v.description('the temporary token')),
        expires_in: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('duration in seconds of the token validity'),
        ),
        type: v.pipe(v.object({}), v.description('the token type')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
