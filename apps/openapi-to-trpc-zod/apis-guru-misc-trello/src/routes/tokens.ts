import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        fields: z.string().default('all').exactOptional(),
        webhooks: z.string().exactOptional(),
        key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure
    .input(z.object({ token: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(
      z.object({
        token: z.string(),
        fields: z.string().default('all').exactOptional(),
        key: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMemberField: t.procedure
    .input(z.object({ token: z.string(), field: z.string(), key: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(z.object({ token: z.string(), key: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooks: t.procedure
    .input(
      z.object({
        token: z.string(),
        key: z.string(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model to be monitored' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      z.object({
        token: z.string(),
        key: z.string(),
        callbackURL: z
          .string()
          .meta({ description: 'A valid URL that is reachable with a HEAD request' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a string with a length from 0 to 16384' })
          .exactOptional(),
        idModel: z
          .string()
          .meta({ description: 'id of the model to be monitored' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(z.object({ token: z.string(), idWebhook: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenField: t.procedure
    .input(z.object({ token: z.string(), field: z.string(), key: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
