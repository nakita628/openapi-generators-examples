import { Schema } from 'effect'

export const AttachmentSchema = Schema.Struct({
  ts: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['1970-01-01T00:00:00.000Z'] }),
  ),
  title: Schema.optionalKey(Schema.String),
  title_link: Schema.optionalKey(Schema.String),
  title_link_download: Schema.optionalKey(Schema.Boolean),
  image_dimensions: Schema.optionalKey(
    Schema.Struct({
      width: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [444] }),
      ),
      height: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [360] }),
      ),
    }),
  ),
  image_preview: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/9j/2wBDAAYEBQ...'] }),
  ),
  image_url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg'] }),
  ),
  image_type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['image/jpeg'] })),
  image_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [26674] }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['file'] })),
  description: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
})

export type AttachmentSchema = Schema.Schema.Type<typeof AttachmentSchema>

export const SubscriptionSchema = Schema.Struct({
  _id: Schema.optionalKey(Schema.String),
  open: Schema.optionalKey(Schema.Boolean),
  alert: Schema.optionalKey(Schema.Boolean),
  unread: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  groupMentions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ts: Schema.optionalKey(Schema.String),
  rid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  fname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  t: Schema.optionalKey(Schema.String),
  u: Schema.optionalKey(
    Schema.Struct({
      _id: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
    }),
  ),
  _updatedAt: Schema.optionalKey(Schema.String),
  ls: Schema.optionalKey(Schema.String),
  E2EKey: Schema.optionalKey(Schema.String),
  draft: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unfinished message draft for the room.' }),
  ),
  threadDrafts: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
    }),
  ),
})

export type SubscriptionSchema = Schema.Schema.Type<typeof SubscriptionSchema>

export const XmppFederationSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of the XMPP federation data.',
      jsonSchemaExamples: [1],
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
      jsonSchemaExamples: ['host-muc'],
    }),
  ),
  muc: Schema.optionalKey(
    Schema.String.annotate({
      description: "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
      jsonSchemaExamples: ['xmpp-public@conference.chat.example.com'],
    }),
  ),
  origin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The XMPP domain of the server that hosts the room.',
      jsonSchemaExamples: ['chat.example.com'],
    }),
  ),
}).annotate({
  description:
    'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
})

export type XmppFederationSchema = Schema.Schema.Type<typeof XmppFederationSchema>
