import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateOrganizationTailnetResponseSchema,
  ListOrganizationTailnetsResponseSchema,
} from '../components'

export const getOrganizationsOrganizationTailnets = os
  .route({
    method: 'GET',
    path: '/organizations/{organization}/tailnets',
    tags: ['Organizations'],
    summary: 'List tailnets',
    description:
      'List all tailnets in the organization, including the original tailnet and any\n[API-only tailnets](https://tailscale.com/docs/features/tailnet-creation-api) created with the tailnet creation\nAPI.\n\nOAuth Scope: `tailnets:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    v.object({
      organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      cursor: v.optional(v.string()),
    }),
  )
  .output(ListOrganizationTailnetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationTailnets = os
  .route({
    method: 'POST',
    path: '/organizations/{organization}/tailnets',
    tags: ['Organizations'],
    summary: 'Create a tailnet',
    description:
      'Create an [API-only tailnet](https://tailscale.com/docs/features/tailnet-creation-api) in the organization.\nAPI-only tailnets have no human users and do not appear in the admin console. Use them for applications and\ninfrastructure that manage tailnets entirely through the API.\n\nAll plans can create a maximum of 10 tailnets, including their original tailnet. If your use case requires\nmore than 10 tailnets, [contact sales](https://tailscale.com/contact/sales).\n\nThe response includes an OAuth client for the new tailnet. The client secret is returned only in this response\nand cannot be retrieved later, so be sure to record it.\n\nOAuth Scope: `tailnets`.\n',
    successDescription: 'Successful operation.',
  })
  .input(
    v.object({
      organization: v.pipe(v.string(), v.metadata({ examples: ['-'] })),
      displayName: v.pipe(
        v.string(),
        v.description(
          'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
        ),
        v.metadata({ examples: ['Production staging'] }),
      ),
    }),
  )
  .output(CreateOrganizationTailnetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
