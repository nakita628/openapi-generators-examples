import { os } from '@orpc/server'
import * as z from 'zod'
import { PolicySchema, ShareSchema } from '../components'

export const postSharesUpdate = os
  .route({
    method: 'POST',
    path: '/shares.update',
    tags: ['Shares'],
    summary: 'Update a share',
    description:
      "Allows changing an existing share's published status, which removes authentication and makes it available to anyone with the link.",
  })
  .input(
    z.object({
      id: z.uuid(),
      published: z.boolean(),
      title: z
        .string()
        .max(255)
        .nullable()
        .meta({
          description:
            'Override title displayed on the publicly shared page. If not set the source document or collection title is used.',
        })
        .exactOptional(),
      iconUrl: z
        .url()
        .max(4096)
        .nullable()
        .meta({
          description:
            'URL of an icon to display on the publicly shared page, overriding the workspace branding.',
        })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({
          description:
            'Date and time when the share link should expire and no longer be usable. Set to `null` to remove an existing expiry.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: ShareSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
