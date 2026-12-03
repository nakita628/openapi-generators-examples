import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteWebhookResultSchema,
  GetWebhookResultSchema,
  UpdateWebhookResultSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(
            Schema.isPattern(/\(\?s\).*/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetWebhookResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(
            Schema.isPattern(/\(\?s\).*/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          branchName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\(\?s\).\+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: ' The name for a branch that is part of an Amplify app. ' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/\(\?s\).*/),
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: ' The description for a webhook. ' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateWebhookResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          webhookId: Schema.String.check(
            Schema.isPattern(/\(\?s\).*/),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteWebhookResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
