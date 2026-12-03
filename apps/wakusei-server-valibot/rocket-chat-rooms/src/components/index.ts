import * as v from 'valibot'

export const AttachmentSchema = v.partial(
  v.object({
    ts: v.pipe(v.string(), v.metadata({ examples: ['1970-01-01T00:00:00.000Z'] })),
    title: v.string(),
    title_link: v.string(),
    title_link_download: v.boolean(),
    image_dimensions: v.partial(
      v.object({
        width: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [444] })),
        height: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [360] })),
      }),
    ),
    image_preview: v.pipe(v.string(), v.metadata({ examples: ['/9j/2wBDAAYEBQ...'] })),
    image_url: v.pipe(
      v.string(),
      v.metadata({ examples: ['/file-upload/PNTaE9SBQasdpAwk2/img_1.jpg'] }),
    ),
    image_type: v.pipe(v.string(), v.metadata({ examples: ['image/jpeg'] })),
    image_size: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [26674] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['file'] })),
    description: v.pipe(v.string(), v.metadata({ examples: [''] })),
  }),
)

export type AttachmentSchema = v.InferOutput<typeof AttachmentSchema>

export const SubscriptionSchema = v.partial(
  v.object({
    _id: v.string(),
    open: v.boolean(),
    alert: v.boolean(),
    unread: v.pipe(v.number(), v.integer()),
    userMentions: v.pipe(v.number(), v.integer()),
    groupMentions: v.pipe(v.number(), v.integer()),
    ts: v.string(),
    rid: v.string(),
    name: v.string(),
    fname: v.nullable(v.string()),
    t: v.string(),
    u: v.partial(v.object({ _id: v.string(), username: v.string(), name: v.string() })),
    _updatedAt: v.string(),
    ls: v.string(),
    E2EKey: v.string(),
    draft: v.pipe(v.string(), v.description('The unfinished message draft for the room.')),
    threadDrafts: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        "The unfinished thread reply drafts, keyed by the ID of each thread's main message.",
      ),
    ),
  }),
)

export type SubscriptionSchema = v.InferOutput<typeof SubscriptionSchema>

export const XmppFederationSchema = v.pipe(
  v.partial(
    v.object({
      version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version of the XMPP federation data.'),
        v.metadata({ examples: [1] }),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          "The workspace's role for the room. Rooms created on this workspace have the `host-muc` role.",
        ),
        v.metadata({ examples: ['host-muc'] }),
      ),
      muc: v.pipe(
        v.string(),
        v.description(
          "The room's XMPP address, built as `<room name>@<MUC subdomain>.<XMPP domain>`.",
        ),
        v.metadata({ examples: ['xmpp-public@conference.chat.example.com'] }),
      ),
      origin: v.pipe(
        v.string(),
        v.description('The XMPP domain of the server that hosts the room.'),
        v.metadata({ examples: ['chat.example.com'] }),
      ),
    }),
  ),
  v.description(
    'XMPP federation details of a room created with `extraData.xmppFederated` set to `true`. Returned only for XMPP federated rooms.',
  ),
)

export type XmppFederationSchema = v.InferOutput<typeof XmppFederationSchema>
