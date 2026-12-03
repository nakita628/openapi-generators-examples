import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MemberFieldsSchema,
  MemberSchema,
  TokenFieldsSchema,
  TokenSchema,
  TrelloIDSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  getTokensToken: t.procedure
    .input(
      z.object({
        token: z.string(),
        fields: TokenFieldsSchema.default('all').exactOptional(),
        webhooks: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(
      z.object({ token: z.string(), fields: MemberFieldsSchema.default('all').exactOptional() }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(z.object({ token: z.string() }))
    .output(z.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      z.object({
        token: z.string(),
        description: z.string().exactOptional(),
        callbackURL: z.url(),
        idModel: TrelloIDSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooksIdWebhook: t.procedure
    .input(
      z.object({
        token: z.string(),
        idWebhook: TrelloIDSchema,
        description: z.string().exactOptional(),
        callbackURL: z.url().exactOptional(),
        idModel: TrelloIDSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(z.object({ token: z.string(), idWebhook: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure.input(z.object({ token: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
