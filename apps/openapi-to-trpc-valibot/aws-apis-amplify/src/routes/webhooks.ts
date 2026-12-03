import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteWebhookResultSchema,
  GetWebhookResultSchema,
  UpdateWebhookResultSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
    .output(GetWebhookResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookId: t.procedure
    .input(
      v.object({
        webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)),
        branchName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(' The name for a branch that is part of an Amplify app. '),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for a webhook. '),
          ),
        ),
      }),
    )
    .output(UpdateWebhookResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }))
    .output(DeleteWebhookResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
