import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(v.object({ data: v.array(IntegrationSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure
    .input(
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to forward webhooks received for this integration. Defaults to true.',
            ),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            v.union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]),
            v.description(
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            ),
          ),
        ),
        integration_config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            ),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsQuickstart: t.procedure
    .input(
      v.object({
        unique_key: v.pipe(
          v.string(),
          v.description(
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
          ),
        ),
        provider: v.pipe(v.string(), v.description('The provider unique name.')),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(v.boolean(), v.description('Whether to forward webhooks for this integration.')),
        ),
      }),
    )
    .output(v.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKey: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        include: v.optional(v.array(v.picklist(['webhook', 'credentials']))),
      }),
    )
    .output(v.object({ data: IntegrationFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKey: t.procedure
    .input(v.object({ uniqueKey: v.string() }))
    .output(v.object({ success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsUniqueKey: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        unique_key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
            ),
          ),
        ),
        display_name: v.optional(
          v.pipe(v.string(), v.description('The integration display name.')),
        ),
        forward_webhooks: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to forward webhooks received for this integration.'),
          ),
        ),
        credentials: v.optional(
          v.pipe(
            IntegrationCredentialsInputSchema,
            v.description(
              'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            ),
          ),
        ),
        integration_config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            ),
          ),
        ),
        custom: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            ),
          ),
        ),
      }),
    )
    .output(v.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctions: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
        search: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .output(
      v.object({
        data: v.array(ListedNangoFunctionSchema),
        pagination: v.object({
          total: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        name: v.string(),
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
      }),
    )
    .output(v.object({ data: ListedNangoFunctionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        name: v.string(),
        type: v.picklist(['action', 'sync', 'tool', 'function']),
      }),
    )
    .output(v.object({ data: v.object({ success: v.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsNameCode: t.procedure
    .input(
      v.object({
        uniqueKey: v.string(),
        name: v.string(),
        type: v.optional(v.picklist(['sync', 'on-event', 'tool'])),
      }),
    )
    .output(
      v.object({
        type: v.pipe(
          v.picklist(['sync', 'action', 'on-event', 'tool']),
          v.description('The function type. `action` is deprecated.'),
        ),
        code: v.pipe(v.string(), v.description('The TypeScript source code of the function.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
