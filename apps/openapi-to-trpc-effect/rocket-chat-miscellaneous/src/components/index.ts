import { Schema } from 'effect'

export const ContactSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(
    Schema.Literals(['local', 'outlook']).annotate({
      description:
        '`local` for contacts created in Rocket.Chat. `outlook` for contacts imported by Microsoft Exchange server-to-server sync.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String),
  givenName: Schema.optionalKey(Schema.String),
  surname: Schema.optionalKey(Schema.String),
  companyName: Schema.optionalKey(Schema.String),
  officeLocation: Schema.optionalKey(Schema.String),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address: Schema.optionalKey(Schema.String),
        label: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Present on local contacts. Exchange imports may omit it.',
          }),
        ),
      }),
    ),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        raw: Schema.optionalKey(Schema.String),
        e164: Schema.optionalKey(
          Schema.String.annotate({
            description: 'E.164 form when `raw` includes a resolvable country code.',
          }),
        ),
        label: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  categories: Schema.optionalKey(Schema.Array(Schema.String)),
  favorite: Schema.optionalKey(Schema.Boolean),
  syncProvider: Schema.optionalKey(
    Schema.Literals(['ews', 'graph']).annotate({
      description: 'Set on Outlook-synced contacts. Either `ews` or `graph`.',
    }),
  ),
  _updatedAt: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'A personal contact returned by the Contacts API. Sync-only fields (`uid`, `externalId`, `folderId`, `lastSyncAt`) are never included.',
})

export type ContactSchema = Schema.Schema.Type<typeof ContactSchema>
