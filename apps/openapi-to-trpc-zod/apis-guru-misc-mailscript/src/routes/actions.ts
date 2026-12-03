import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddActionAliasRequestSchema,
  AddActionCombineRequestSchema,
  AddActionDaemonRequestSchema,
  AddActionForwardRequestSchema,
  AddActionReplyAllRequestSchema,
  AddActionReplyRequestSchema,
  AddActionResponseSchema,
  AddActionSendRequestSchema,
  AddActionSmsRequestSchema,
  AddActionWebhookRequestSchema,
  GetAllActionsResponseSchema,
  KeySchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActions: t.procedure.output(GetAllActionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postActions: t.procedure
    .input(
      z.xor([
        AddActionCombineRequestSchema,
        AddActionSmsRequestSchema,
        AddActionWebhookRequestSchema,
        AddActionDaemonRequestSchema,
        AddActionSendRequestSchema,
        AddActionForwardRequestSchema,
        AddActionForwardRequestSchema,
        AddActionReplyRequestSchema,
        AddActionReplyAllRequestSchema,
        AddActionAliasRequestSchema,
      ]),
    )
    .output(AddActionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsAction: t.procedure
    .input(
      z.object({
        action: z.string(),
        body: z.xor([
          AddActionCombineRequestSchema,
          AddActionSmsRequestSchema,
          AddActionWebhookRequestSchema,
          AddActionDaemonRequestSchema,
          AddActionSendRequestSchema,
          AddActionForwardRequestSchema,
          AddActionForwardRequestSchema,
          AddActionReplyRequestSchema,
          AddActionReplyAllRequestSchema,
          AddActionAliasRequestSchema,
        ]),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsAction: t.procedure.input(z.object({ action: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
