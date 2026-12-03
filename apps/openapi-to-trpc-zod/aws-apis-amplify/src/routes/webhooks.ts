import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteWebhookResultSchema,
  GetWebhookResultSchema,
  UpdateWebhookResultSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255),
      }),
    )
    .output(GetWebhookResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255),
        branchName: z
          .string()
          .regex(/\(\?s\).\+/)
          .min(1)
          .max(255)
          .meta({ description: ' The name for a branch that is part of an Amplify app. ' })
          .exactOptional(),
        description: z
          .string()
          .regex(/\(\?s\).*/)
          .max(1000)
          .meta({ description: ' The description for a webhook. ' })
          .exactOptional(),
      }),
    )
    .output(UpdateWebhookResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z
          .string()
          .regex(/\(\?s\).*/)
          .max(255),
      }),
    )
    .output(DeleteWebhookResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
