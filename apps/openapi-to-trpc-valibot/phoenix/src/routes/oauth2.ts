import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oauth2Router = t.router({
  getOauth2IdpNameLogin: t.procedure
    .input(
      v.object({
        idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
        returnUrl: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2IdpNameLogin: t.procedure
    .input(
      v.object({
        idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
        returnUrl: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauth2IdpNameTokens: t.procedure
    .input(
      v.object({
        idp_name: v.pipe(v.string(), v.regex(/[a-z0-9_]+/), v.minCodePoints(1)),
        state: v.string(),
        code: v.optional(v.union([v.string(), v.null()])),
        error: v.optional(v.union([v.string(), v.null()])),
        error_description: v.optional(v.union([v.string(), v.null()])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
