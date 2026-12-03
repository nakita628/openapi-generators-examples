import * as z from 'zod'

export const ContactSchema = z
  .object({
    _id: z.string().exactOptional(),
    source: z
      .enum(['local', 'outlook'])
      .meta({
        description:
          '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
      })
      .exactOptional(),
    displayName: z.string().exactOptional(),
    givenName: z.string().exactOptional(),
    surname: z.string().exactOptional(),
    companyName: z.string().exactOptional(),
    officeLocation: z.string().exactOptional(),
    emails: z
      .array(
        z.object({
          address: z.string().exactOptional(),
          label: z
            .string()
            .meta({ description: 'Present on local contacts. Exchange imports may omit it.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    phones: z
      .array(
        z.object({
          raw: z.string().exactOptional(),
          e164: z
            .string()
            .meta({ description: 'E.164 form when `raw` includes a resolvable country code.' })
            .exactOptional(),
          label: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    categories: z.array(z.string()).exactOptional(),
    favorite: z.boolean().exactOptional(),
    syncProvider: z
      .enum(['ews', 'graph'])
      .meta({ description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.' })
      .exactOptional(),
    _updatedAt: z.string().exactOptional(),
  })
  .meta({
    description:
      'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  })

export type ContactSchema = z.infer<typeof ContactSchema>
