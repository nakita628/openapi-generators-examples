import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CursorPaginationSchema,
  WorkflowIntegrationConnectionSchema,
  WorkflowIntegrationSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflowsIntegrations: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        include_deprecated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          integrations: z.array(WorkflowIntegrationSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(WorkflowIntegrationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsConnections: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          connections: z.array(WorkflowIntegrationConnectionSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      z.object({
        integration_id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['PagerDuty'] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        CursorPaginationSchema,
        z.object({
          connections: z.array(WorkflowIntegrationConnectionSchema),
          limit: z.int().exactOptional(),
          next_cursor: z.string().nullable().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsIntegrationsIntegrationIdConnections: t.procedure
    .input(
      z.object({
        integration_id: z.string(),
        id: z
          .string()
          .meta({ description: 'The ID of the connection', readOnly: true })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of the connection', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The name given to the connection' }),
        service_url: z
          .string()
          .meta({ description: 'The URL of the service that this connection is associated with' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description: 'The ID of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        external_id_label: z
          .string()
          .meta({
            description:
              'The label of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        scopes: z
          .array(z.string().meta({ description: 'The scopes that this connection has access to' }))
          .exactOptional(),
        is_default: z
          .boolean()
          .meta({
            description:
              'Whether or not this connection is the default connection for this integration',
          })
          .exactOptional(),
        health: z
          .object({
            is_healthy: z
              .boolean()
              .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
              .exactOptional(),
            health_message: z
              .string()
              .meta({
                description: 'A message describing the health of the connection',
                readOnly: true,
              })
              .exactOptional(),
            last_checked_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The timestamp of the last health check', readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        configuration: z
          .object({})
          .meta({
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          })
          .exactOptional(),
        secrets: z
          .object({})
          .meta({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
        teams: z
          .array(
            z.object({
              team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
              type: z.literal('team_reference').exactOptional(),
            }),
          )
          .meta({
            description: 'The teams whose managers are allowed to use or edit this connection',
          })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
              type: z.literal('pd_app_reference').exactOptional(),
            }),
          )
          .meta({ description: 'The app IDs for this connection' })
          .exactOptional(),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(z.object({ integration_id: z.string(), id: z.string() }))
    .output(WorkflowIntegrationConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(z.object({ integration_id: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsIntegrationsIntegrationIdConnectionsId: t.procedure
    .input(
      z.object({
        integration_id: z.string(),
        id: z.string(),
        type: z
          .string()
          .meta({ description: 'The type of the connection', readOnly: true })
          .exactOptional(),
        name: z.string().meta({ description: 'The name given to the connection' }),
        service_url: z
          .string()
          .meta({ description: 'The URL of the service that this connection is associated with' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description: 'The ID of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        external_id_label: z
          .string()
          .meta({
            description:
              'The label of the external system that this connection is used to connect to',
          })
          .exactOptional(),
        scopes: z
          .array(z.string().meta({ description: 'The scopes that this connection has access to' }))
          .exactOptional(),
        is_default: z
          .boolean()
          .meta({
            description:
              'Whether or not this connection is the default connection for this integration',
          })
          .exactOptional(),
        health: z
          .object({
            is_healthy: z
              .boolean()
              .meta({ description: 'Whether or not the connection is healthy', readOnly: true })
              .exactOptional(),
            health_message: z
              .string()
              .meta({
                description: 'A message describing the health of the connection',
                readOnly: true,
              })
              .exactOptional(),
            last_checked_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'The timestamp of the last health check', readOnly: true })
              .exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        configuration: z
          .object({})
          .meta({
            description:
              "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          })
          .exactOptional(),
        secrets: z
          .object({})
          .meta({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
        teams: z
          .array(
            z.object({
              team_id: z.string().meta({ description: 'The ID of the team' }).exactOptional(),
              type: z.literal('team_reference').exactOptional(),
            }),
          )
          .meta({
            description: 'The teams whose managers are allowed to use or edit this connection',
          })
          .exactOptional(),
        apps: z
          .array(
            z.object({
              app_id: z.string().meta({ description: 'The ID of the app' }).exactOptional(),
              type: z.literal('pd_app_reference').exactOptional(),
            }),
          )
          .meta({ description: 'The app IDs for this connection' })
          .exactOptional(),
      }),
    )
    .output(WorkflowIntegrationConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
