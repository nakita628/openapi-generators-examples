import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AttachmentSchema,
  ContactSchema,
  LocationSchema,
  MenuItemSchema,
  NotificationConfigSchema,
} from '../components'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          bundleId: Schema.optionalKey(Schema.String),
          includeDeleted: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          orderBy: Schema.optionalKey(Schema.Literals(['displayTime', 'writeTime'])),
          pageToken: Schema.optionalKey(Schema.String),
          pinnedOnly: Schema.optionalKey(Schema.Boolean),
          sourceItemId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTimelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTimelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          id: Schema.String,
          attachments: Schema.optionalKey(
            Schema.Array(AttachmentSchema).annotate({
              description:
                'A list of media attachments associated with this item. As a convenience, you can refer to attachments in your HTML payloads with the attachment or cid scheme. For example:  \n- attachment: <img src="attachment:attachment_index"> where attachment_index is the 0-based index of this array. \n- cid: <img src="cid:attachment_id"> where attachment_id is the ID of the attachment.',
            }),
          ),
          bundleId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The bundle ID for this item. Services can specify a bundleId to group many items together. They appear under a single top-level item on the device.',
            }),
          ),
          canonicalUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A canonical URL pointing to the canonical/high quality version of the data represented by the timeline item.',
            }),
          ),
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which this item was created, formatted according to RFC 3339.',
            }),
          ),
          creator: Schema.optionalKey(
            ContactSchema.annotate({ description: 'The user or group that created this item.' }),
          ),
          displayTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "The time that should be displayed when this item is viewed in the timeline, formatted according to RFC 3339. This user's timeline is sorted chronologically on display time, so this will also determine where the item is displayed in the timeline. If not set by the service, the display time defaults to the updated time.",
            }),
          ),
          etag: Schema.optionalKey(Schema.String.annotate({ description: 'ETag for this item.' })),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "HTML content for this item. If both text and html are provided for an item, the html will be rendered in the timeline.\nAllowed HTML elements - You can use these elements in your timeline cards.\n \n- Headers: h1, h2, h3, h4, h5, h6 \n- Images: img \n- Lists: li, ol, ul \n- HTML5 semantics: article, aside, details, figure, figcaption, footer, header, nav, section, summary, time \n- Structural: blockquote, br, div, hr, p, span \n- Style: b, big, center, em, i, u, s, small, strike, strong, style, sub, sup \n- Tables: table, tbody, td, tfoot, th, thead, tr  \nBlocked HTML elements: These elements and their contents are removed from HTML payloads.\n \n- Document headers: head, title \n- Embeds: audio, embed, object, source, video \n- Frames: frame, frameset \n- Scripting: applet, script  \nOther elements: Any elements that aren't listed are removed, but their contents are preserved.",
            }),
          ),
          inReplyTo: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If this item was generated as a reply to another item, this field will be set to the ID of the item being replied to. This can be used to attach a reply to the appropriate conversation or post.',
            }),
          ),
          isBundleCover: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this item is a bundle cover.\n\nIf an item is marked as a bundle cover, it will be the entry point to the bundle of items that have the same bundleId as that item. It will be shown only on the main timeline — not within the opened bundle.\n\nOn the main timeline, items that are shown are:  \n- Items that have isBundleCover set to true  \n- Items that do not have a bundleId  In a bundle sub-timeline, items that are shown are:  \n- Items that have the bundleId in question AND isBundleCover set to false',
            }),
          ),
          isDeleted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, indicates this item is deleted, and only the ID property is set.',
            }),
          ),
          isPinned: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, indicates this item is pinned, which means it\'s grouped alongside "active" items like navigation and hangouts, on the opposite side of the home screen from historical (non-pinned) timeline items. You can allow the user to toggle the value of this property with the TOGGLE_PINNED built-in menu item.',
            }),
          ),
          kind: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('mirror#timelineItem')),
          ).annotate({ description: 'The type of resource. This is always mirror#timelineItem.' }),
          location: Schema.optionalKey(
            LocationSchema.annotate({
              description: 'The geographic location associated with this item.',
            }),
          ),
          menuItems: Schema.optionalKey(
            Schema.Array(MenuItemSchema).annotate({
              description:
                'A list of menu items that will be presented to the user when this item is selected in the timeline.',
            }),
          ),
          notification: Schema.optionalKey(
            NotificationConfigSchema.annotate({
              description:
                'Controls how notifications for this item are presented on the device. If this is missing, no notification will be generated.',
            }),
          ),
          pinScore: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'For pinned items, this determines the order in which the item is displayed in the timeline, with a higher score appearing closer to the clock. Note: setting this field is currently not supported.',
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Array(ContactSchema).annotate({
              description: 'A list of users or groups that this item has been shared with.',
            }),
          ),
          selfLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A URL that can be used to retrieve this item.',
            }),
          ),
          sourceItemId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Opaque string you can use to map a timeline item to data in your own service.',
            }),
          ),
          speakableText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The speakable version of the content of this item. Along with the READ_ALOUD menu item, use this field to provide text that would be clearer when read aloud, or to provide extended information to what is displayed visually on Glass.\n\nGlassware should also specify the speakableType field, which will be spoken before this text in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.',
            }),
          ),
          speakableType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A speakable description of the type of this item. This will be announced to the user prior to reading the content of the item in cases where the additional context is useful, for example when the user requests that the item be read aloud following a notification.\n\nThis should be a short, simple noun phrase such as "Email", "Text message", or "Daily Planet News Update".\n\nGlassware are encouraged to populate this field for every timeline item, even if the item does not contain speakableText or text so that the user can learn the type of the item without looking at the screen.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({ description: 'Text content of this item.' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of this item.' }),
          ),
          updated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The time at which this item was last modified, formatted according to RFC 3339.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineItemIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          itemId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTimelineItemIdAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          itemId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineItemIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          itemId: Schema.String,
          attachmentId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTimelineItemIdAttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          itemId: Schema.String,
          attachmentId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
