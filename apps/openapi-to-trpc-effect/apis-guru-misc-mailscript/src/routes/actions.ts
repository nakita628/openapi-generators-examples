import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getActions: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllActionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(AddActionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.String,
          body: Schema.Union([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsAction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
