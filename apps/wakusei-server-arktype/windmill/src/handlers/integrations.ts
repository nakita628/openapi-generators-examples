import { os } from '@orpc/server'
import { type } from 'arktype'

export const getIntegrationsHubList = os
  .route({
    method: 'GET',
    path: '/integrations/hub/list',
    tags: ['integration'],
    summary: 'list hub integrations',
    successDescription: 'integrations details',
  })
  .input(type({ 'kind?': type('string') }))
  .output(
    type(
      type({
        name: 'string',
        'documented?': type('boolean').describe(
          'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
        ),
        'picks?': type('number.integer').describe(
          'how often the integration has been picked, absent on a hub that does not count picks',
        ),
        'display_name?': type('string | null').describe(
          'the label the hub curates for the integration, null or absent where it names none',
        ),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIntegrationsHubAppMeta = os
  .route({
    method: 'GET',
    path: '/integrations/hub/{app}/meta',
    tags: ['integration'],
    summary: 'get hub integration metadata',
    successDescription: 'integration metadata',
  })
  .input(type({ app: type('string') }))
  .output(
    type({
      app: 'string',
      display_name: 'string',
      'description?': 'string | null',
      'docs_url?': 'string | null',
      'curated?': type('boolean | null').describe(
        'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
      ),
      'metadata_source?': type("'curated' | 'derived'").describe(
        'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
      ),
      'meta?': type('unknown | null').describe(
        "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
      ),
      'meta_updated_at?': 'string | null',
      'derived?': type({
        api_hosts: type(type({ host: 'string', count: 'number' })).array(),
        style: "'fetch' | 'sdk' | 'mixed' | 'unknown'",
        languages: type({ '[string]': 'number' }),
        script_counts: type({ total: 'number', by_kind: type({ '[string]': 'number' }) }),
        top_scripts: type(
          type({
            path: 'string',
            'ask_id?': 'number',
            'version_id?': 'number',
            summary: 'string',
            'description?': 'string | null',
            kind: 'string',
            'language?': 'string | null',
            'views?': 'number',
            'votes?': 'number',
          }),
        ).array(),
      }).describe("facts computed from the integration's shipped scripts"),
      'resource_types?': type(
        type({
          'id?': 'number',
          name: 'string',
          'description?': 'string | null',
          schema: type('unknown').describe(
            "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
