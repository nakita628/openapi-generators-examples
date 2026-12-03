import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        token: v.string(),
        fields: v.optional(TokenFieldsSchema, 'all'),
        webhooks: v.optional(v.boolean(), false),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenMember: t.procedure
    .input(v.object({ token: v.string(), fields: v.optional(MemberFieldsSchema, 'all') }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooks: t.procedure
    .input(v.object({ token: v.string() }))
    .output(v.array(WebhookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensTokenWebhooks: t.procedure
    .input(
      v.object({
        token: v.string(),
        description: v.optional(v.string()),
        callbackURL: v.pipe(v.string(), v.url()),
        idModel: TrelloIDSchema,
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensTokenWebhooksIdWebhook: t.procedure
    .input(v.object({ token: v.string(), idWebhook: TrelloIDSchema }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTokensTokenWebhooksIdWebhook: t.procedure
    .input(
      v.object({
        token: v.string(),
        idWebhook: TrelloIDSchema,
        description: v.optional(v.string()),
        callbackURL: v.optional(v.pipe(v.string(), v.url())),
        idModel: v.optional(TrelloIDSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensTokenWebhooksIdWebhook: t.procedure
    .input(v.object({ token: v.string(), idWebhook: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokensToken: t.procedure.input(v.object({ token: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
