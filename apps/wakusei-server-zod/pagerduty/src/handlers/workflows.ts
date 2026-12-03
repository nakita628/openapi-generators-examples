import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CursorPaginationSchema,
  WorkflowIntegrationConnectionSchema,
  WorkflowIntegrationSchema,
} from '../components'

export const getWorkflowsIntegrations = os
  .route({
    method: 'GET',
    path: '/workflows/integrations',
    tags: ['Workflow Integrations'],
    summary: 'List Workflow Integrations',
    description:
      'List available Workflow Integrations.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
    successDescription: 'A paginated list of Workflow Integrations.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      include_deprecated: z.stringbool().default(false).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIntegrationsId = os
  .route({
    method: 'GET',
    path: '/workflows/integrations/{id}',
    tags: ['Workflow Integrations'],
    summary: 'Get Workflow Integration',
    description:
      'Get details about a Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations.read`\n',
    successDescription: 'The Workflow Integration requested.',
  })
  .input(z.object({ id: z.string() }))
  .output(WorkflowIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIntegrationsConnections = os
  .route({
    method: 'GET',
    path: '/workflows/integrations/connections',
    tags: ['Workflow Integrations'],
    summary: 'List all Workflow Integration Connections',
    description:
      'List all Workflow Integration Connections.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
    successDescription: 'A paginated list of Workflow Integration Connections.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIntegrationsIntegrationIdConnections = os
  .route({
    method: 'GET',
    path: '/workflows/integrations/{integration_id}/connections',
    tags: ['Workflow Integrations'],
    summary: 'List Workflow Integration Connections',
    description:
      'List all Workflow Integration Connections for a specific Workflow Integration.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
    successDescription: 'A paginated list of Workflow Integration Connections.',
  })
  .input(
    z.object({
      integration_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWorkflowsIntegrationsIntegrationIdConnections = os
  .route({
    method: 'POST',
    path: '/workflows/integrations/{integration_id}/connections',
    tags: ['Workflow Integrations'],
    summary: 'Create Workflow Integration Connection',
    description:
      'Create a new Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
    successStatus: 201,
    successDescription: 'The Workflow Integration Connection that was created.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWorkflowsIntegrationsIntegrationIdConnectionsId = os
  .route({
    method: 'GET',
    path: '/workflows/integrations/{integration_id}/connections/{id}',
    tags: ['Workflow Integrations'],
    summary: 'Get Workflow Integration Connection',
    description:
      'Get details about a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.read`\n',
    successDescription: 'The Workflow Integration Connection requested.',
  })
  .input(z.object({ integration_id: z.string(), id: z.string() }))
  .output(WorkflowIntegrationConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWorkflowsIntegrationsIntegrationIdConnectionsId = os
  .route({
    method: 'DELETE',
    path: '/workflows/integrations/{integration_id}/connections/{id}',
    tags: ['Workflow Integrations'],
    summary: 'Delete Workflow Integration Connection',
    description:
      'Delete a Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
    successStatus: 204,
    successDescription: 'The Workflow Integration Connection was deleted successfully.',
  })
  .input(z.object({ integration_id: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWorkflowsIntegrationsIntegrationIdConnectionsId = os
  .route({
    method: 'PATCH',
    path: '/workflows/integrations/{integration_id}/connections/{id}',
    tags: ['Workflow Integrations'],
    summary: 'Update Workflow Integration Connection',
    description:
      'Update an existing Workflow Integration Connection.\n\nScoped OAuth requires: `workflow_integrations:connections.write`\n',
    successDescription: 'The updated Workflow Integration Connection.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
