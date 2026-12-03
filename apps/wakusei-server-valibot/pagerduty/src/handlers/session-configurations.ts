import { os } from '@orpc/server'
import * as v from 'valibot'

export const getSessionConfigurations = os
  .route({
    method: 'GET',
    path: '/session_configurations',
    tags: ['Session Configurations'],
    summary: "Get an account's session configurations",
    description:
      'Retrieves session configurations for a PagerDuty account. Returns an array containing\nthe requested configurations. If a specific type is requested, the array contains one item.\nIf no type is specified, the array contains all available configurations (mobile and web).\nIf no configurations exist, a 404 Not Found error will be returned.\n\nA Session Configuration needs to be created before it can be retrieved and used.\n\nScoped OAuth requires: `session_configurations.read`\n',
    successDescription: 'Session Configurations retrieved successfully',
  })
  .input(v.object({ type: v.optional(v.picklist(['mobile', 'web'])) }))
  .output(
    v.object({
      session_configurations: v.array(
        v.object({
          type: v.pipe(
            v.picklist(['mobile', 'web']),
            v.description('The session configuration type (mobile or web)'),
            v.metadata({ examples: ['web'] }),
          ),
          absolute_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
            v.description('Absolute session time to live in seconds'),
            v.metadata({ examples: [3600] }),
          ),
          idle_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
            v.description('Idle session time to live in seconds'),
            v.metadata({ examples: [1800] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSessionConfigurations = os
  .route({
    method: 'PUT',
    path: '/session_configurations',
    tags: ['Session Configurations'],
    summary: "Configure an account's session configurations",
    description:
      'Creates or updates session configurations for a PagerDuty Account. The configurations will take effect immediately for new sessions, while existing sessions for the specified `types` are immediately revoked.\n\nScoped OAuth requires: `session_configurations.write`\n',
    successDescription: 'Session Configurations updated successfully',
  })
  .input(
    v.object({
      type: v.picklist(['mobile', 'web']),
      session_configuration: v.object({
        absolute_session_ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
          v.description('Absolute session time to live in seconds'),
          v.metadata({ examples: [3600] }),
        ),
        idle_session_ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(15552000)),
          v.description('Idle session time to live in seconds'),
          v.metadata({ examples: [600] }),
        ),
      }),
    }),
  )
  .output(
    v.object({
      session_configurations: v.array(
        v.object({
          type: v.pipe(
            v.picklist(['mobile', 'web']),
            v.description('The session configuration type (mobile or web)'),
            v.metadata({ examples: ['web'] }),
          ),
          absolute_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(600), v.maxValue(18144000)),
            v.description('Absolute session time to live in seconds'),
            v.metadata({ examples: [3600] }),
          ),
          idle_session_ttl: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
            v.description('Idle session time to live in seconds'),
            v.metadata({ examples: [1800] }),
          ),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionConfigurations = os
  .route({
    method: 'DELETE',
    path: '/session_configurations',
    tags: ['Session Configurations'],
    summary: "Delete an account's session configurations.",
    description:
      "Deletes the session configurations for a PagerDuty account that was previously set.\nThe type parameter is required and specifies which configurations to delete.\nA single type ('mobile' or 'web') or comma-separated list may be passed in.\n\nScoped OAuth requires: `session_configurations.write`\n",
    successStatus: 204,
    successDescription: 'Session Configurations deleted successfully',
  })
  .input(v.object({ type: v.picklist(['mobile', 'web']) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
