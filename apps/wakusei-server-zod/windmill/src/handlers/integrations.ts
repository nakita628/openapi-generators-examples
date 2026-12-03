import { os } from '@orpc/server'
import * as z from 'zod'

export const getIntegrationsHubList = os
  .route({
    method: 'GET',
    path: '/integrations/hub/list',
    tags: ['integration'],
    summary: 'list hub integrations',
    successDescription: 'integrations details',
  })
  .input(z.object({ kind: z.string().exactOptional() }))
  .output(
    z.array(
      z.object({
        name: z.string(),
        documented: z
          .boolean()
          .meta({
            description:
              'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
          })
          .exactOptional(),
        picks: z
          .int()
          .meta({
            description:
              'how often the integration has been picked, absent on a hub that does not count picks',
          })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'the label the hub curates for the integration, null or absent where it names none',
          })
          .exactOptional(),
      }),
    ),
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
  .input(z.object({ app: z.string() }))
  .output(
    z.object({
      app: z.string(),
      display_name: z.string(),
      description: z.string().nullable().exactOptional(),
      docs_url: z.string().nullable().exactOptional(),
      curated: z
        .boolean()
        .nullable()
        .meta({
          description:
            'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
        })
        .exactOptional(),
      metadata_source: z
        .enum(['curated', 'derived'])
        .meta({
          description:
            'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
        })
        .exactOptional(),
      meta: z
        .any()
        .nullable()
        .meta({
          description:
            "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
        })
        .exactOptional(),
      meta_updated_at: z.string().nullable().exactOptional(),
      derived: z
        .object({
          api_hosts: z.array(z.object({ host: z.string(), count: z.number() })),
          style: z.enum(['fetch', 'sdk', 'mixed', 'unknown']),
          languages: z.record(z.string(), z.number()),
          script_counts: z.object({ total: z.number(), by_kind: z.record(z.string(), z.number()) }),
          top_scripts: z.array(
            z.object({
              path: z.string(),
              ask_id: z.number().exactOptional(),
              version_id: z.number().exactOptional(),
              summary: z.string(),
              description: z.string().nullable().exactOptional(),
              kind: z.string(),
              language: z.string().nullable().exactOptional(),
              views: z.number().exactOptional(),
              votes: z.number().exactOptional(),
            }),
          ),
        })
        .meta({ description: "facts computed from the integration's shipped scripts" })
        .exactOptional(),
      resource_types: z
        .array(
          z.object({
            id: z.number().exactOptional(),
            name: z.string(),
            description: z.string().nullable().exactOptional(),
            schema: z
              .any()
              .meta({
                description:
                  "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
              }),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
