import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'include_deprecated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(CursorPaginationSchema).and(
      type({
        integrations: type(WorkflowIntegrationSchema).array(),
        'limit?': 'number.integer',
        'next_cursor?': 'string | null',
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
  .input(type({ id: type('string') }))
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(
    type(CursorPaginationSchema).and(
      type({
        connections: type(WorkflowIntegrationConnectionSchema).array(),
        'limit?': 'number.integer',
        'next_cursor?': 'string | null',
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
    type({
      integration_id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(
    type(CursorPaginationSchema).and(
      type({
        connections: type(WorkflowIntegrationConnectionSchema).array(),
        'limit?': 'number.integer',
        'next_cursor?': 'string | null',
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
    type({
      integration_id: type('string'),
      'id?': type('string').describe('The ID of the connection'),
      'type?': type('string').describe('The type of the connection'),
      name: type('string').describe('The name given to the connection'),
      'service_url?': type('string').describe(
        'The URL of the service that this connection is associated with',
      ),
      'external_id?': type('string').describe(
        'The ID of the external system that this connection is used to connect to',
      ),
      'external_id_label?': type('string').describe(
        'The label of the external system that this connection is used to connect to',
      ),
      'scopes?': type(
        type('string').describe('The scopes that this connection has access to'),
      ).array(),
      'is_default?': type('boolean').describe(
        'Whether or not this connection is the default connection for this integration',
      ),
      'health?': type({
        'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
        'health_message?': type('string').describe(
          'A message describing the health of the connection',
        ),
        'last_checked_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp of the last health check'),
      }),
      'configuration?': type({}).describe(
        "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
      ),
      secrets: type({}).describe(
        "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
      ),
      'teams?': type(
        type({
          'team_id?': type('string').describe('The ID of the team'),
          'type?': "'team_reference'",
        }),
      )
        .array()
        .describe('The teams whose managers are allowed to use or edit this connection'),
      'apps?': type(
        type({
          'app_id?': type('string').describe('The ID of the app'),
          'type?': "'pd_app_reference'",
        }),
      )
        .array()
        .describe('The app IDs for this connection'),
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
  .input(type({ integration_id: type('string'), id: type('string') }))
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
  .input(type({ integration_id: type('string'), id: type('string') }))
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
    type({
      integration_id: type('string'),
      id: type('string'),
      'type?': type('string').describe('The type of the connection'),
      name: type('string').describe('The name given to the connection'),
      'service_url?': type('string').describe(
        'The URL of the service that this connection is associated with',
      ),
      'external_id?': type('string').describe(
        'The ID of the external system that this connection is used to connect to',
      ),
      'external_id_label?': type('string').describe(
        'The label of the external system that this connection is used to connect to',
      ),
      'scopes?': type(
        type('string').describe('The scopes that this connection has access to'),
      ).array(),
      'is_default?': type('boolean').describe(
        'Whether or not this connection is the default connection for this integration',
      ),
      'health?': type({
        'is_healthy?': type('boolean').describe('Whether or not the connection is healthy'),
        'health_message?': type('string').describe(
          'A message describing the health of the connection',
        ),
        'last_checked_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The timestamp of the last health check'),
      }),
      'configuration?': type({}).describe(
        "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
      ),
      secrets: type({}).describe(
        "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
      ),
      'teams?': type(
        type({
          'team_id?': type('string').describe('The ID of the team'),
          'type?': "'team_reference'",
        }),
      )
        .array()
        .describe('The teams whose managers are allowed to use or edit this connection'),
      'apps?': type(
        type({
          'app_id?': type('string').describe('The ID of the app'),
          'type?': "'pd_app_reference'",
        }),
      )
        .array()
        .describe('The app IDs for this connection'),
    }),
  )
  .output(WorkflowIntegrationConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
