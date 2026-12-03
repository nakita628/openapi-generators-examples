import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        opt_pretty: v.optional(v.boolean()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        offset: v.optional(v.string()),
        workspace: v.string(),
        resource: v.optional(v.string()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.array(WebhookResponseSchema), next_page: NextPageSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          opt_pretty: v.boolean(),
          opt_fields: v.array(
            v.picklist([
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
          ),
          data: WebhookRequestSchema,
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: WebhookResponseSchema,
          'X-Hook-Secret': v.pipe(
            v.string(),
            v.description('The secret to be used to verify future webhook event signatures.'),
            v.metadata({
              examples: ['b537207f20cbfa02357cf448134da559e8bd39d61597dcd5631b8012eae53e81'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookGid: t.procedure
    .input(
      v.object({
        webhook_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: WebhookResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWebhooksWebhookGid: t.procedure
    .input(
      v.object({
        webhook_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(
          v.array(
            v.picklist([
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
          ),
        ),
        data: v.optional(WebhookUpdateRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: WebhookResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookGid: t.procedure
    .input(v.object({ webhook_gid: v.string(), opt_pretty: v.optional(v.boolean()) }))
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
