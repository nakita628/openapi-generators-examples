import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.union([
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
      v.object({
        action: v.string(),
        body: v.union([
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
  deleteActionsAction: t.procedure.input(v.object({ action: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
