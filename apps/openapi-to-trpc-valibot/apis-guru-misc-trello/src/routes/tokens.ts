import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(
      v.object({
        token: v.string(),
        fields: v.optional(v.string(), 'all'),
        webhooks: v.optional(v.string()),
        key: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure
    .input(v.object({ token: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(v.object({ token: v.string(), fields: v.optional(v.string(), 'all'), key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMemberField: t.procedure
    .input(v.object({ token: v.string(), field: v.string(), key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(v.object({ token: v.string(), key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooks: t.procedure
    .input(
      v.object({
        token: v.string(),
        key: v.string(),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      v.object({
        token: v.string(),
        key: v.string(),
        callbackURL: v.optional(
          v.pipe(v.string(), v.description('A valid URL that is reachable with a HEAD request')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a string with a length from 0 to 16384')),
        ),
        idModel: v.optional(v.pipe(v.string(), v.description('id of the model to be monitored'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(v.object({ token: v.string(), idWebhook: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenField: t.procedure
    .input(v.object({ token: v.string(), field: v.string(), key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
