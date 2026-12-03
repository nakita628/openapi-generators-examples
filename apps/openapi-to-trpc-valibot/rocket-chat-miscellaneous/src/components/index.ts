import * as v from 'valibot'

export const ContactSchema = v.pipe(
  v.partial(
    v.object({
      _id: v.string(),
      source: v.pipe(
        v.picklist(['local', 'outlook']),
        v.description(
          '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
        ),
      ),
      displayName: v.string(),
      givenName: v.string(),
      surname: v.string(),
      companyName: v.string(),
      officeLocation: v.string(),
      emails: v.array(
        v.partial(
          v.object({
            address: v.string(),
            label: v.pipe(
              v.string(),
              v.description('Present on local contacts. Exchange imports may omit it.'),
            ),
          }),
        ),
      ),
      phones: v.array(
        v.partial(
          v.object({
            raw: v.string(),
            e164: v.pipe(
              v.string(),
              v.description('E.164 form when `raw` includes a resolvable country code.'),
            ),
            label: v.string(),
          }),
        ),
      ),
      categories: v.array(v.string()),
      favorite: v.boolean(),
      syncProvider: v.pipe(
        v.picklist(['ews', 'graph']),
        v.description('Set on Outlook-synced contacts. Either `ews` or `graph`.'),
      ),
      _updatedAt: v.string(),
    }),
  ),
  v.description(
    'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
  ),
)

export type ContactSchema = v.InferOutput<typeof ContactSchema>
