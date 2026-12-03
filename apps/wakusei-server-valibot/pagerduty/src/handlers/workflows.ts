import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      include_deprecated: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.object({
        integrations: v.array(WorkflowIntegrationSchema),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        next_cursor: v.optional(v.nullable(v.string())),
      }),
    ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] }))),
    }),
  )
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.object({
        connections: v.array(WorkflowIntegrationConnectionSchema),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        next_cursor: v.optional(v.nullable(v.string())),
      }),
    ]),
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
    v.object({
      integration_id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['PagerDuty'] }))),
    }),
  )
  .output(
    v.intersect([
      CursorPaginationSchema,
      v.object({
        connections: v.array(WorkflowIntegrationConnectionSchema),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        next_cursor: v.optional(v.nullable(v.string())),
      }),
    ]),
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
    v.object({
      integration_id: v.string(),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the connection'),
          v.metadata({ readOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the connection'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name given to the connection')),
      service_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the service that this connection is associated with'),
        ),
      ),
      external_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the external system that this connection is used to connect to'),
        ),
      ),
      external_id_label: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The label of the external system that this connection is used to connect to',
          ),
        ),
      ),
      scopes: v.optional(
        v.array(v.pipe(v.string(), v.description('The scopes that this connection has access to'))),
      ),
      is_default: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this connection is the default connection for this integration',
          ),
        ),
      ),
      health: v.optional(
        v.pipe(
          v.partial(
            v.object({
              is_healthy: v.pipe(
                v.boolean(),
                v.description('Whether or not the connection is healthy'),
                v.metadata({ readOnly: true }),
              ),
              health_message: v.pipe(
                v.string(),
                v.description('A message describing the health of the connection'),
                v.metadata({ readOnly: true }),
              ),
              last_checked_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The timestamp of the last health check'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      configuration: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          ),
        ),
      ),
      secrets: v.pipe(
        v.object({}),
        v.description(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
      ),
      teams: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                team_id: v.pipe(v.string(), v.description('The ID of the team')),
                type: v.literal('team_reference'),
              }),
            ),
          ),
          v.description('The teams whose managers are allowed to use or edit this connection'),
        ),
      ),
      apps: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                app_id: v.pipe(v.string(), v.description('The ID of the app')),
                type: v.literal('pd_app_reference'),
              }),
            ),
          ),
          v.description('The app IDs for this connection'),
        ),
      ),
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
  .input(v.object({ integration_id: v.string(), id: v.string() }))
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
  .input(v.object({ integration_id: v.string(), id: v.string() }))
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
    v.object({
      integration_id: v.string(),
      id: v.string(),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the connection'),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.description('The name given to the connection')),
      service_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the service that this connection is associated with'),
        ),
      ),
      external_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the external system that this connection is used to connect to'),
        ),
      ),
      external_id_label: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The label of the external system that this connection is used to connect to',
          ),
        ),
      ),
      scopes: v.optional(
        v.array(v.pipe(v.string(), v.description('The scopes that this connection has access to'))),
      ),
      is_default: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether or not this connection is the default connection for this integration',
          ),
        ),
      ),
      health: v.optional(
        v.pipe(
          v.partial(
            v.object({
              is_healthy: v.pipe(
                v.boolean(),
                v.description('Whether or not the connection is healthy'),
                v.metadata({ readOnly: true }),
              ),
              health_message: v.pipe(
                v.string(),
                v.description('A message describing the health of the connection'),
                v.metadata({ readOnly: true }),
              ),
              last_checked_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The timestamp of the last health check'),
                v.metadata({ readOnly: true }),
              ),
            }),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      configuration: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
          ),
        ),
      ),
      secrets: v.pipe(
        v.object({}),
        v.description(
          "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
        ),
      ),
      teams: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                team_id: v.pipe(v.string(), v.description('The ID of the team')),
                type: v.literal('team_reference'),
              }),
            ),
          ),
          v.description('The teams whose managers are allowed to use or edit this connection'),
        ),
      ),
      apps: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                app_id: v.pipe(v.string(), v.description('The ID of the app')),
                type: v.literal('pd_app_reference'),
              }),
            ),
          ),
          v.description('The app IDs for this connection'),
        ),
      ),
    }),
  )
  .output(WorkflowIntegrationConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
