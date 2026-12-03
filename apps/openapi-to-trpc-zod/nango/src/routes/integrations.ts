import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IntegrationCredentialsInputSchema,
  IntegrationFullSchema,
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationSchema,
  ListedNangoFunctionSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrations: t.procedure.output(z.object({ data: z.array(IntegrationSchema) })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIntegrations: t.procedure
    .input(
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({
            description:
              'Whether to forward webhooks received for this integration. Defaults to true.',
          })
          .exactOptional(),
        credentials: z
          .xor([IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema])
          .meta({
            description:
              'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
          })
          .exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIntegrationsQuickstart: t.procedure
    .input(
      z.object({
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        provider: z.string().meta({ description: 'The provider unique name.' }),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks for this integration.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKey: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        include: z.array(z.enum(['webhook', 'credentials'])).exactOptional(),
      }),
    )
    .output(z.object({ data: IntegrationFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKey: t.procedure
    .input(z.object({ uniqueKey: z.string() }))
    .output(z.object({ success: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchIntegrationsUniqueKey: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        unique_key: z
          .string()
          .meta({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'The integration display name.' })
          .exactOptional(),
        forward_webhooks: z
          .boolean()
          .meta({ description: 'Whether to forward webhooks received for this integration.' })
          .exactOptional(),
        credentials: IntegrationCredentialsInputSchema.meta({
          description:
            'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
        }).exactOptional(),
        integration_config: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
          })
          .exactOptional(),
        custom: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: IntegrationSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctions: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
        search: z.string().min(1).max(255).exactOptional(),
        page: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ListedNangoFunctionSchema),
        pagination: z.object({ total: z.int(), page: z.int(), limit: z.int() }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        name: z.string(),
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
      }),
    )
    .output(z.object({ data: ListedNangoFunctionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIntegrationsUniqueKeyFunctionsName: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        name: z.string(),
        type: z.enum(['action', 'sync', 'tool', 'function']),
      }),
    )
    .output(z.object({ data: z.object({ success: z.boolean() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsUniqueKeyFunctionsNameCode: t.procedure
    .input(
      z.object({
        uniqueKey: z.string(),
        name: z.string(),
        type: z.enum(['sync', 'on-event', 'tool']).exactOptional(),
      }),
    )
    .output(
      z.object({
        type: z
          .enum(['sync', 'action', 'on-event', 'tool'])
          .meta({ description: 'The function type. `action` is deprecated.' }),
        code: z.string().meta({ description: 'The TypeScript source code of the function.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
