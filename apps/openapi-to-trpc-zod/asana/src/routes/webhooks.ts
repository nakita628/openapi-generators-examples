import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  NextPageSchema,
  WebhookRequestSchema,
  WebhookResponseSchema,
  WebhookUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooks: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string(),
        resource: z.string().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'offset',
              'path',
              'resource',
              'resource.name',
              'target',
              'uri',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WebhookResponseSchema).exactOptional(),
        next_page: NextPageSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          )
          .exactOptional(),
        data: WebhookRequestSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        data: WebhookResponseSchema.exactOptional(),
        'X-Hook-Secret': z
          .string()
          .meta({
            description: 'The secret to be used to verify future webhook event signatures.',
            examples: ['b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookGid: t.procedure
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookGid: t.procedure
    .input(
      z.object({
        webhook_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z
          .array(
            z.enum([
              'active',
              'created_at',
              'delivery_retry_count',
              'failure_deletion_timestamp',
              'filters',
              'filters.action',
              'filters.fields',
              'filters.resource_subtype',
              'last_failure_at',
              'last_failure_content',
              'last_success_at',
              'next_attempt_after',
              'resource',
              'resource.name',
              'target',
            ]),
          )
          .exactOptional(),
        data: WebhookUpdateRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: WebhookResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookGid: t.procedure
    .input(z.object({ webhook_gid: z.string(), opt_pretty: z.boolean().exactOptional() }))
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
