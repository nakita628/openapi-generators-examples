import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthPoll: t.procedure
    .input(v.partial(v.object({ token: v.string() })))
    .output(
      v.partial(
        v.object({
          apikey: v.pipe(v.string(), v.description("The user's API key")),
          username: v.pipe(v.string(), v.description("The user's username")),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthStart: t.procedure
    .input(
      v.object({
        email: v.optional(v.pipe(v.string(), v.description("The user's email address"))),
        email_confirmation: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to email the user a confirmation link'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          confirm_url: v.pipe(
            v.string(),
            v.description('URL where the user can confirm the authentication request'),
          ),
          token: v.pipe(
            v.string(),
            v.description('Authentication token to use in the `poll` endpoint'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthValidate: t.procedure
    .output(
      v.partial(
        v.object({
          premium: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The user's premium level; 1 for Bronze, 2 for Silver, 3 for Gold; or 0 for none",
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
