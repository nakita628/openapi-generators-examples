import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      organization: z.string().meta({ examples: ['-'] }),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      cursor: z.string().exactOptional(),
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
    z.object({
      organization: z.string().meta({ examples: ['-'] }),
      displayName: z
        .string()
        .meta({
          description:
            'A custom name for the tailnet. It can contain letters, numbers, spaces, apostrophes, and hyphens, and must\nbe unique within the organization.\n',
          examples: ['Production staging'],
        }),
    }),
  )
  .output(CreateOrganizationTailnetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
