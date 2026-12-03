import { os } from '@orpc/server'
import * as v from 'valibot'

export const getArr = os
  .route({
    method: 'GET',
    path: '/arr',
    tags: ['Arr'],
    summary: 'List Arr Instances',
    description:
      'Returns all Arr instances (Radarr/Sonarr) with secrets stripped.\n\n**Use cases:**\n- Dashboard widgets showing connected instances\n- Automation scripts checking instance state\n- Prerequisite checks (e.g. onboarding)\n\n**Behavior:**\n- Returns an empty array if no instances are connected\n- The `api_key`, `basic_auth_username`, and `basic_auth_password` fields are never included\n',
    successDescription: 'List of Arr instances',
  })
  .output(
    v.array(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Instance ID')),
        name: v.pipe(v.string(), v.description('Display name')),
        type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Type of Arr instance')),
        url: v.pipe(
          v.string(),
          v.description("Instance URL used by Profilarr's backend for API calls"),
        ),
        external_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional external/browser-facing URL. When set, the UI uses this for\n"Open in Radarr/Sonarr" browser links while Profilarr\'s backend continues\nto call the instance using `url`. Useful for reverse-proxied deployments\nwhere the internal and external hostnames differ.\n',
            ),
            v.metadata({ examples: ['https://radarr.example.com'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.nullable(v.string()), v.description('JSON array of tags'))),
        enabled: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Whether the instance is active (0 or 1)'),
        ),
        library_refresh_interval: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Library cache refresh interval in minutes (0 = manual)'),
        ),
        library_last_refreshed_at: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Last library refresh timestamp')),
        ),
        detected_version: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'App version the instance reported on the last successful version probe,\ne.g. `5.0.0.2569`. Null until Profilarr has probed it.\n',
            ),
            v.metadata({ examples: ['5.0.0.2569'] }),
          ),
        ),
        detected_api: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "API generation the instance's unversioned `/api` route reported as\ncurrent on the last probe, e.g. `v3` or `v5`. Null when the instance\nhas no such route or has not been probed.\n",
            ),
            v.metadata({ examples: ['v5'] }),
          ),
        ),
        detected_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('When the last successful version probe ran'),
          ),
        ),
        created_at: v.pipe(v.string(), v.description('Creation timestamp')),
        updated_at: v.pipe(v.string(), v.description('Last update timestamp')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
